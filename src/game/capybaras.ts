// The guests. Capybaras come in by the gate, walk to the comfiest pool with
// room, settle up to their chins in the warm water, nibble floating yuzu, now
// and then climb out to stroll, and float hearts when they are content.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { furTexture } from './textures';
import type { World } from './world';

type Mood = 'arrive' | 'walk' | 'soak' | 'stroll';

interface Capy {
  group: THREE.Group;
  head: THREE.Group;
  hat: THREE.Mesh;
  legs: THREE.Mesh[];
  mood: Mood;
  x: number; z: number; y: number;
  heading: number;
  tx: number; tz: number;
  pool: number;
  timer: number;
  hunger: number;
  phase: number;
  size: number;
  heartIn: number;
}

export interface HerdEvents {
  /** Pool i has no room or is less pleasant: which pool should a guest head for? */
  choosePool(exclude: number): number;
  comfort(pool: number): number;
  eat(pool: number): boolean;
  heart(x: number, y: number, z: number): void;
  squeak(): void;
}

export interface Herd {
  count(): number;
  /** Guests soaking in each pool. */
  soaking(out: number[]): void;
  arrive(): void;
  reset(): void;
  update(dt: number, time: number, playerX: number, playerZ: number, events: HerdEvents): void;
  /** Where each guest is, for the overlay. */
  positions(): Array<{ x: number; z: number; mood: string }>;
}

const MAX = 18;

export function buildHerd(kit: Kit, scene: THREE.Scene, world: World): Herd {
  const fur = furTexture(kit);
  const tones = [0xa0724a, 0x8f6440, 0xb07e52, 0x94683f, 0xa77a4c];
  const dark = new THREE.MeshStandardMaterial({ color: 0x241a14, roughness: 0.4 });
  const nose = new THREE.MeshStandardMaterial({ color: 0x4a3226, roughness: 0.7 });
  const yuzuMat = new THREE.MeshStandardMaterial({ color: 0xffcf3a, roughness: 0.5 });
  const bodyGeo = new THREE.SphereGeometry(0.5, 16, 12);
  const headGeo = new THREE.BoxGeometry(0.42, 0.4, 0.55, 2, 2, 2);
  {
    // Round the box head a little.
    const p = headGeo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i += 1) {
      v.fromBufferAttribute(p, i);
      const n = v.clone().normalize();
      v.lerp(n.multiplyScalar(v.length() * 0.92), 0.35);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    headGeo.computeVertexNormals();
  }
  const legGeo = new THREE.CylinderGeometry(0.08, 0.07, 0.35, 6).translate(0, -0.17, 0);
  const earGeo = new THREE.SphereGeometry(0.07, 8, 6).scale(1, 1.2, 0.5);
  const eyeGeo = new THREE.SphereGeometry(0.035, 6, 4);
  const hatGeo = new THREE.SphereGeometry(0.13, 10, 8);

  const herd: Capy[] = [];
  const makeCapy = (n: number): Capy => {
    const tone = new THREE.MeshStandardMaterial({ map: fur, color: tones[n % tones.length], roughness: 0.95 });
    const snout = new THREE.MeshStandardMaterial({ map: fur, color: new THREE.Color(tones[n % tones.length]).multiplyScalar(0.8), roughness: 0.95 });
    const group = new THREE.Group();
    const body = new THREE.Mesh(bodyGeo, tone);
    body.scale.set(0.95, 0.85, 1.45);
    body.position.y = 0.62;
    body.castShadow = true;
    group.add(body);
    const head = new THREE.Group();
    head.position.set(0, 0.92, 0.72);
    const skull = new THREE.Mesh(headGeo, tone);
    skull.castShadow = true;
    head.add(skull);
    const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.2), snout);
    muzzle.position.set(0, -0.06, 0.3);
    head.add(muzzle);
    const nostril = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.02), nose);
    nostril.position.set(0, 0.03, 0.41);
    head.add(nostril);
    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(earGeo, snout);
      ear.position.set(side * 0.17, 0.2, -0.17);
      head.add(ear);
      const eye = new THREE.Mesh(eyeGeo, dark);
      eye.position.set(side * 0.2, 0.08, 0.08);
      head.add(eye);
    }
    const hat = new THREE.Mesh(hatGeo, yuzuMat);
    hat.position.set(0, 0.3, -0.04);
    hat.castShadow = true;
    hat.visible = false;
    head.add(hat);
    group.add(head);
    const legs: THREE.Mesh[] = [];
    for (const [lx, lz] of [[-0.28, 0.42], [0.28, 0.42], [-0.28, -0.45], [0.28, -0.45]]) {
      const leg = new THREE.Mesh(legGeo, tone);
      leg.position.set(lx, 0.38, lz);
      leg.castShadow = true;
      group.add(leg);
      legs.push(leg);
    }
    const size = 0.85 + ((n * 37) % 10) / 40;
    group.scale.setScalar(size);
    group.visible = false;
    scene.add(group);
    return { group, head, hat, legs, mood: 'arrive', x: 0, z: 0, y: 0, heading: 0, tx: 0, tz: 0, pool: 0, timer: 0, hunger: 0, phase: n * 1.7, size, heartIn: 3 };
  };
  for (let i = 0; i < MAX; i += 1) herd.push(makeCapy(i));
  let active = 0;

  const seat = (c: Capy, pool: number): void => {
    const site = world.pools[pool];
    const a = Math.random() * Math.PI * 2;
    const d = Math.sqrt(Math.random()) * (site.r - 1.0);
    c.pool = pool;
    c.tx = site.x + Math.cos(a) * d;
    c.tz = site.z + Math.sin(a) * d;
  };

  const inPool = (x: number, z: number): number => {
    for (let i = 0; i < world.pools.length; i += 1) {
      const p = world.pools[i];
      if (Math.hypot(x - p.x, z - p.z) < p.r - 0.2) return i;
    }
    return -1;
  };

  return {
    count: () => active,
    soaking(out) {
      for (let i = 0; i < out.length; i += 1) out[i] = 0;
      for (let k = 0; k < active; k += 1) {
        const c = herd[k];
        if (c.mood === 'soak' || ((c.mood === 'walk' || c.mood === 'arrive') && inPool(c.x, c.z) === c.pool)) out[c.pool] += 1;
      }
    },
    arrive() {
      if (active >= MAX) return;
      const c = herd[active];
      active += 1;
      c.x = world.gate.x + (Math.random() - 0.5) * 1.5;
      c.z = world.gate.z + 3;
      c.heading = Math.PI;
      c.mood = 'arrive';
      c.hunger = Math.random() * 30;
      c.timer = 0;
      c.group.visible = true;
      c.pool = -1;
    },
    reset() {
      for (const c of herd) c.group.visible = false;
      active = 0;
    },
    positions() {
      const out: Array<{ x: number; z: number; mood: string }> = [];
      for (let k = 0; k < active; k += 1) out.push({ x: herd[k].x, z: herd[k].z, mood: herd[k].mood });
      return out;
    },
    update(dt, time, playerX, playerZ, ev) {
      for (let k = 0; k < active; k += 1) {
        const c = herd[k];
        c.phase += dt;
        if (c.mood === 'arrive' && c.pool < 0) seat(c, ev.choosePool(-1));
        let moving = false;
        if (c.mood === 'arrive' || c.mood === 'walk' || c.mood === 'stroll') {
          let dx = c.tx - c.x;
          let dz = c.tz - c.z;
          const dist = Math.hypot(dx, dz);
          if (dist < 0.25) {
            if (c.mood === 'stroll') {
              c.timer -= dt;
              if (c.timer <= 0) { c.mood = 'walk'; seat(c, ev.choosePool(-1)); }
            } else {
              c.mood = 'soak';
              c.timer = 35 + Math.random() * 40;
              ev.squeak();
            }
          } else {
            dx /= dist;
            dz /= dist;
            // Step round rocks, trees, the hearth and the other pools.
            for (const o of world.obstacles) {
              const ox = c.x - o.x;
              const oz = c.z - o.z;
              const od = Math.hypot(ox, oz);
              const isTarget = c.pool >= 0 && Math.abs(o.x - world.pools[c.pool].x) < 0.01 && Math.abs(o.z - world.pools[c.pool].z) < 0.01;
              if (isTarget || (c.mood === 'stroll' && inPool(c.x, c.z) >= 0)) continue;
              if (od < o.r + 1.2 && od > 0.001) {
                const push = (o.r + 1.2 - od) / 1.2;
                dx += (ox / od) * push * 1.5;
                dz += (oz / od) * push * 1.5;
              }
            }
            const pdx = c.x - playerX;
            const pdz = c.z - playerZ;
            const pd = Math.hypot(pdx, pdz);
            if (pd < 1.3 && pd > 0.01) { dx += (pdx / pd) * 0.8; dz += (pdz / pd) * 0.8; }
            const want = Math.atan2(dx, dz);
            let turn = want - c.heading;
            while (turn > Math.PI) turn -= Math.PI * 2;
            while (turn < -Math.PI) turn += Math.PI * 2;
            c.heading += turn * Math.min(1, dt * 4);
            const speed = c.mood === 'stroll' ? 0.9 : 1.4;
            c.x += Math.sin(c.heading) * speed * dt;
            c.z += Math.cos(c.heading) * speed * dt;
            moving = true;
          }
        } else if (c.mood === 'soak') {
          c.timer -= dt;
          c.heading += Math.sin(c.phase * 0.3) * dt * 0.15;
          c.hunger += dt;
          if (c.hunger > 60 && ev.eat(c.pool)) { c.hunger = 0; ev.heart(c.x, world.waterLevel + 1.1, c.z); }
          const comfort = ev.comfort(c.pool);
          c.heartIn -= dt * (0.3 + comfort);
          if (c.heartIn <= 0) {
            c.heartIn = 6 + Math.random() * 6;
            if (comfort > 0.55) ev.heart(c.x, world.waterLevel + 1.1, c.z);
          }
          if (c.timer <= 0) {
            const better = ev.choosePool(c.pool);
            if (comfort < 0.35 && better !== c.pool) {
              c.mood = 'walk';
              seat(c, better);
            } else if (comfort < 0.75 || Math.random() < 0.4) {
              // Climb out for a little stroll on the moss.
              const site = world.pools[c.pool];
              const a = Math.random() * Math.PI * 2;
              c.mood = 'stroll';
              c.tx = site.x + Math.cos(a) * (site.r + 2.2);
              c.tz = site.z + Math.sin(a) * (site.r + 2.2);
              c.timer = 3 + Math.random() * 4;
            } else {
              c.timer = 20 + Math.random() * 30;
            }
          }
        }
        // Keep inside the fence.
        const r = Math.hypot(c.x, c.z);
        if (r > world.bounds && c.mood !== 'arrive') { c.x *= world.bounds / r; c.z *= world.bounds / r; }
        // Sink into the water when in a pool.
        const p = inPool(c.x, c.z);
        const ground = world.height(c.x, c.z);
        let wantY = ground;
        if (p >= 0) wantY = Math.max(ground, world.waterLevel - 0.62 * c.size) + (c.mood === 'soak' ? Math.sin(c.phase * 1.3) * 0.03 : 0);
        c.y += (wantY - c.y) * Math.min(1, dt * 5);
        c.group.position.set(c.x, c.y, c.z);
        c.group.rotation.y = c.heading;
        const step = moving ? Math.sin(c.phase * 10) * 0.5 : 0;
        c.legs[0].rotation.x = step;
        c.legs[3].rotation.x = step;
        c.legs[1].rotation.x = -step;
        c.legs[2].rotation.x = -step;
        c.head.rotation.x = c.mood === 'soak' ? -0.15 + Math.sin(c.phase * 0.5) * 0.05 : Math.sin(c.phase * 5) * 0.04 * (moving ? 1 : 0);
        c.hat.visible = c.mood === 'soak' && k % 2 === 0 && ev.comfort(c.pool) > 0.5;
      }
    },
  };
}
