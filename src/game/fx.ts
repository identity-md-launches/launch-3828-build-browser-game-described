// Little bursts of feedback in the world: hearts over happy capybaras,
// splashes where fruit lands, puffs of steam where a stone goes in, and a
// glowing ring under the keeper's feet that marks the spot being worked.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { heartTexture, puffTexture } from './textures';

interface Spark { sprite: THREE.Sprite; material: THREE.SpriteMaterial; vx: number; vy: number; vz: number; age: number; life: number; grow: number; on: boolean }

export interface Fx {
  heart(x: number, y: number, z: number): void;
  splash(x: number, y: number, z: number, color: number, count: number): void;
  /** A burst of coloured light at a point that fades in about half a second. */
  flash(x: number, y: number, z: number, color: number, strength: number): void;
  /** A soft column of light over the next thing to do, or hidden with visible false. */
  beacon(x: number, z: number, y: number, visible: boolean): void;
  /** Snow blowing over the valley on a cold wind, 0 to 1. */
  flurry(amount: number): void;
  /** How far into dusk it is, 0 to 1: fireflies come out over the pools. */
  dusk(amount: number): void;
  ring: THREE.Mesh;
  ringMaterial: THREE.MeshBasicMaterial;
  update(dt: number): void;
  reset(): void;
  /** Show the share of sparks, snow and fireflies a quality tier asks for. */
  setQuality(quality: 'low' | 'medium' | 'high'): void;
}

export function buildFx(kit: Kit, scene: THREE.Scene): Fx {
  const heartMap = heartTexture(kit);
  const puffMap = puffTexture(kit);
  const sparks: Spark[] = [];
  const total = 90;
  let inUse = kit.quality === 'low' ? 50 : total;
  for (let i = 0; i < total; i += 1) {
    const material = new THREE.SpriteMaterial({ map: puffMap, color: 0xffffff, transparent: true, depthWrite: false, opacity: 0 });
    const sprite = new THREE.Sprite(material);
    sprite.visible = false;
    scene.add(sprite);
    sparks.push({ sprite, material, vx: 0, vy: 0, vz: 0, age: 0, life: 1, grow: 0, on: false });
  }
  let next = 0;
  const take = (): Spark => {
    const s = sparks[next];
    next = (next + 1) % inUse;
    return s;
  };

  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 48).rotateX(-Math.PI / 2), ringMaterial);
  scene.add(ring);

  // Pooled lights for flashes, so the light count never changes.
  const lights: Array<{ light: THREE.PointLight; age: number; peak: number }> = [];
  for (let i = 0; i < 3; i += 1) {
    const light = new THREE.PointLight(0xffffff, 0, 7, 1.5);
    scene.add(light);
    lights.push({ light, age: 1, peak: 0 });
  }
  let nextLight = 0;

  // The guiding column.
  const beamMaterial = new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.85, 7, 20, 1, true).translate(0, 3.5, 0), beamMaterial);
  beam.visible = false;
  scene.add(beam);
  const beamRing = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.25, 40).rotateX(-Math.PI / 2), beamMaterial);
  beam.add(beamRing);
  let beamT = 0;

  // Snow on the cold wind: points in a box round the valley.
  const flakes = 700;
  const snowArr = new Float32Array(flakes * 3);
  for (let i = 0; i < flakes; i += 1) {
    snowArr[i * 3] = (Math.random() - 0.5) * 50;
    snowArr[i * 3 + 1] = Math.random() * 14;
    snowArr[i * 3 + 2] = (Math.random() - 0.5) * 50;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowArr, 3));
  const snowMaterial = new THREE.PointsMaterial({ map: puffMap, color: 0xeef6ff, size: 0.35, transparent: true, opacity: 0, depthWrite: false });
  const snow = new THREE.Points(snowGeo, snowMaterial);
  snow.frustumCulled = false;
  snow.visible = false;
  scene.add(snow);
  let snowAmount = 0;

  // Fireflies at dusk: soft additive points that drift and blink round the valley.
  const flies = 90;
  const flyArr = new Float32Array(flies * 3);
  const flyHome = new Float32Array(flies * 3);
  for (let i = 0; i < flies; i += 1) {
    const a = Math.random() * Math.PI * 2;
    const r = 3 + Math.random() * 20;
    flyHome[i * 3] = Math.cos(a) * r;
    flyHome[i * 3 + 1] = 0.6 + Math.random() * 2.2;
    flyHome[i * 3 + 2] = Math.sin(a) * r - 1;
  }
  flyArr.set(flyHome);
  const flyGeo = new THREE.BufferGeometry();
  flyGeo.setAttribute('position', new THREE.BufferAttribute(flyArr, 3));
  const flyMaterial = new THREE.PointsMaterial({ map: puffMap, color: 0xffe98a, size: 0.32, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const fireflies = new THREE.Points(flyGeo, flyMaterial);
  fireflies.frustumCulled = false;
  fireflies.visible = false;
  scene.add(fireflies);
  let duskAmount = 0;
  let flyT = 0;

  const setQuality = (tier: 'low' | 'medium' | 'high'): void => {
    const low = tier === 'low';
    inUse = low ? 50 : total;
    if (next >= inUse) next = 0;
    snowGeo.setDrawRange(0, low ? 300 : flakes);
    flyGeo.setDrawRange(0, low ? 36 : flies);
  };
  setQuality(kit.quality);

  return {
    setQuality,
    ring,
    ringMaterial,
    flash(x, y, z, color, strength) {
      const l = lights[nextLight];
      nextLight = (nextLight + 1) % lights.length;
      l.light.position.set(x, y, z);
      l.light.color.set(color);
      l.age = 0;
      // Less motion asked for: the bursts of light stay, but gentler.
      l.peak = kit.reducedMotion ? strength * 0.4 : strength;
      l.light.intensity = strength;
    },
    beacon(x, z, y, visible) {
      beam.visible = visible;
      if (visible) beam.position.set(x, y, z);
    },
    flurry(amount) { snowAmount = amount; },
    dusk(amount) { duskAmount = amount; },
    heart(x, y, z) {
      const s = take();
      s.on = true;
      s.material.map = heartMap;
      s.material.color.set(0xff7b8f);
      s.sprite.position.set(x, y, z);
      s.vx = (Math.random() - 0.5) * 0.2;
      s.vy = 0.6;
      s.vz = (Math.random() - 0.5) * 0.2;
      s.age = 0;
      s.life = 2;
      s.grow = 0.1;
      s.sprite.scale.setScalar(0.45);
      s.sprite.visible = true;
    },
    splash(x, y, z, color, count) {
      for (let i = 0; i < count; i += 1) {
        const s = take();
        s.on = true;
        s.material.map = puffMap;
        s.material.color.set(color);
        s.sprite.position.set(x, y, z);
        const a = Math.random() * Math.PI * 2;
        const v = 0.5 + Math.random() * 1.5;
        s.vx = Math.cos(a) * v;
        s.vz = Math.sin(a) * v;
        s.vy = 1 + Math.random() * 2;
        s.age = 0;
        s.life = 0.6 + Math.random() * 0.5;
        s.grow = 0.6;
        s.sprite.scale.setScalar(0.25 + Math.random() * 0.2);
        s.sprite.visible = true;
      }
    },
    update(dt) {
      for (const l of lights) {
        if (l.age >= 1) continue;
        l.age = Math.min(1, l.age + dt * 1.8);
        l.light.intensity = l.peak * (1 - l.age) * (1 - l.age);
      }
      beamT += dt;
      beamMaterial.opacity = 0.16 + Math.sin(beamT * 3.2) * 0.07;
      beamRing.scale.setScalar(1 + (beamT % 1.2) * 0.5);
      snowMaterial.opacity = Math.min(0.9, snowAmount * 0.9);
      snow.visible = snowAmount > 0.01;
      if (snow.visible) {
        for (let i = 0; i < flakes; i += 1) {
          snowArr[i * 3] += dt * (3.5 + Math.sin(i) * 1.2) * snowAmount;
          snowArr[i * 3 + 1] -= dt * (1.2 + (i % 5) * 0.2);
          snowArr[i * 3 + 2] += dt * Math.sin(beamT + i) * 0.6;
          if (snowArr[i * 3 + 1] < -1) snowArr[i * 3 + 1] += 14;
          if (snowArr[i * 3] > 25) snowArr[i * 3] -= 50;
        }
        snowGeo.attributes.position.needsUpdate = true;
      }
      flyT += dt;
      fireflies.visible = duskAmount > 0.02;
      if (fireflies.visible) {
        // Less motion asked for: they glow and drift slowly but do not blink.
        const blink = kit.reducedMotion ? 1 : 0.65 + Math.sin(flyT * 2.3) * 0.35;
        flyMaterial.opacity = duskAmount * blink;
        const pace = kit.reducedMotion ? 0.3 : 1;
        for (let i = 0; i < flies; i += 1) {
          const t = flyT * pace + i * 1.7;
          flyArr[i * 3] = flyHome[i * 3] + Math.sin(t * 0.37) * 1.6;
          flyArr[i * 3 + 1] = flyHome[i * 3 + 1] + Math.sin(t * 0.61) * 0.5;
          flyArr[i * 3 + 2] = flyHome[i * 3 + 2] + Math.cos(t * 0.29) * 1.6;
        }
        flyGeo.attributes.position.needsUpdate = true;
      }
      for (const s of sparks) {
        if (!s.on) continue;
        s.age += dt;
        if (s.age >= s.life) { s.on = false; s.sprite.visible = false; continue; }
        s.sprite.position.x += s.vx * dt;
        s.sprite.position.y += s.vy * dt;
        s.sprite.position.z += s.vz * dt;
        if (s.grow > 0.3) s.vy -= 3 * dt;
        const sc = s.sprite.scale.x + s.grow * dt;
        s.sprite.scale.setScalar(sc);
        const k = s.age / s.life;
        s.material.opacity = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85;
      }
    },
    reset() {
      for (const s of sparks) { s.on = false; s.sprite.visible = false; }
      for (const l of lights) { l.age = 1; l.light.intensity = 0; }
      snowAmount = 0;
      beam.visible = false;
    },
  };
}
