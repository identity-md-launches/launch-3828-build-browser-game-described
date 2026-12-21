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
  ring: THREE.Mesh;
  ringMaterial: THREE.MeshBasicMaterial;
  update(dt: number): void;
  reset(): void;
}

export function buildFx(kit: Kit, scene: THREE.Scene): Fx {
  const heartMap = heartTexture(kit);
  const puffMap = puffTexture(kit);
  const sparks: Spark[] = [];
  const total = kit.quality === 'low' ? 50 : 90;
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
    next = (next + 1) % sparks.length;
    return s;
  };

  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 48).rotateX(-Math.PI / 2), ringMaterial);
  scene.add(ring);

  return {
    ring,
    ringMaterial,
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
    },
  };
}
