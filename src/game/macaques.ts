// Snow monkeys: cheeky macaques that come down off the ridge, make for the
// pool with the most floating yuzu, squat on the rim and help themselves.
// They do not go away on their own until they have had their fill. A sweep
// of the rake or a hurried rush at them sends them scampering off, and a
// monkey shooed with fruit in its paws drops it back into the pool.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { furTexture } from './textures';
import type { World } from './world';

type Mode = 'off' | 'come' | 'steal' | 'leave' | 'flee';

interface Monkey {
  group: THREE.Group;
  body: THREE.Group;
  arms: THREE.Mesh[];
  legs: THREE.Mesh[];
  loot: THREE.Mesh;
  mode: Mode;
  x: number; z: number; y: number;
  heading: number;
  tx: number; tz: number;
  pool: number;
  timer: number;
  stolen: number;
  phase: number;
  hop: number;
  /** Seconds left of the moment it is seen making off with a yuzu. */
  thief: number;
}

/** What a monkey is doing, as the overlay names it: on its way, at a pool with
 * fruit in it, at a pool with nothing to take, or caught taking a yuzu. */
export type MonkeyState = 'coming' | 'watching' | 'waiting' | 'stealing';
export interface MonkeyMark { x: number; y: number; z: number; state: MonkeyState }

export interface MonkeyEvents {
  /** The pool with the most fruit, or -1 when no pool has any. */
  fruitiest(): number;
  /** Take one fruit from pool i. */
  steal(pool: number): boolean;
  stole(x: number, y: number, z: number): void;
}

export interface Troop {
  /** Monkeys on their way in or at a pool. */
  active(): number;
  spawn(): void;
  /** Scare every monkey within reach of the point. Returns, for each one shooed, the pool and fruit it had. */
  shoo(x: number, z: number, reach: number): Array<{ x: number; z: number; pool: number; fruit: number }>;
  reset(): void;
  update(dt: number, time: number, stealEvery: number, events: MonkeyEvents): void;
  /** Where the monkeys that are a nuisance are and what they are doing, for the overlay. */
  markers(out: MonkeyMark[], fruitAt: (pool: number) => number): void;
  /** Monkeys caught taking a yuzu just now. */
  thieves(): number;
}

const MAX = 4;

export function buildTroop(kit: Kit, scene: THREE.Scene, world: World): Troop {
  const fur = furTexture(kit);
  const coat = new THREE.MeshStandardMaterial({ map: fur, color: 0x9a8a7a, roughness: 0.95 });
  const face = new THREE.MeshStandardMaterial({ color: 0xe0707a, roughness: 0.6, emissive: 0x501010, emissiveIntensity: 0.3 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1c1612, roughness: 0.4 });
  const yuzu = new THREE.MeshStandardMaterial({ color: 0xffcf3a, roughness: 0.5, emissive: 0x402800, emissiveIntensity: 0.4 });
  const bodyGeo = new THREE.SphereGeometry(0.32, 14, 10);
  const headGeo = new THREE.SphereGeometry(0.22, 14, 10);
  const faceGeo = new THREE.SphereGeometry(0.15, 12, 8).scale(1, 0.95, 0.5);
  const limbGeo = new THREE.CylinderGeometry(0.06, 0.05, 0.36, 6).translate(0, -0.18, 0);
  const eyeGeo = new THREE.SphereGeometry(0.025, 6, 4);
  const tailGeo = new THREE.SphereGeometry(0.06, 6, 4);
  const lootGeo = new THREE.SphereGeometry(0.13, 10, 8);

  const troop: Monkey[] = [];
  for (let n = 0; n < MAX; n += 1) {
    const group = new THREE.Group();
    const body = new THREE.Group();
    group.add(body);
    const torso = new THREE.Mesh(bodyGeo, coat);
    torso.scale.set(1, 1.15, 0.95);
    torso.position.y = 0.55;
    torso.castShadow = true;
    body.add(torso);
    const head = new THREE.Mesh(headGeo, coat);
    head.position.set(0, 1.0, 0.08);
    head.castShadow = true;
    body.add(head);
    const mask = new THREE.Mesh(faceGeo, face);
    mask.position.set(0, 0.99, 0.24);
    body.add(mask);
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(eyeGeo, dark);
      eye.position.set(side * 0.06, 1.03, 0.31);
      body.add(eye);
    }
    const tail = new THREE.Mesh(tailGeo, coat);
    tail.position.set(0, 0.4, -0.3);
    body.add(tail);
    const arms: THREE.Mesh[] = [];
    const legs: THREE.Mesh[] = [];
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(limbGeo, coat);
      arm.position.set(side * 0.27, 0.78, 0.05);
      arm.castShadow = true;
      body.add(arm);
      arms.push(arm);
      const leg = new THREE.Mesh(limbGeo, coat);
      leg.position.set(side * 0.15, 0.35, 0);
      body.add(leg);
      legs.push(leg);
    }
    const loot = new THREE.Mesh(lootGeo, yuzu);
    loot.position.set(0, 0.68, 0.32);
    loot.visible = false;
    body.add(loot);
    group.scale.setScalar(0.9 + n * 0.05);
    group.visible = false;
    scene.add(group);
    troop.push({ group, body, arms, legs, loot, mode: 'off', x: 0, z: 0, y: 0, heading: 0, tx: 0, tz: 0, pool: -1, timer: 0, stolen: 0, phase: n, hop: 0, thief: 0 });
  }

  // The rim point of pool i nearest to (x, z).
  const rimOf = (m: Monkey, pool: number): void => {
    const site = world.pools[pool];
    const dx = m.x - site.x;
    const dz = m.z - site.z;
    const d = Math.hypot(dx, dz) || 1;
    m.tx = site.x + (dx / d) * (site.r + 0.55);
    m.tz = site.z + (dz / d) * (site.r + 0.55);
  };

  const exitTo = (m: Monkey): void => {
    // Back up the slope behind the spring, the way they came.
    const a = Math.atan2(m.z, m.x);
    const away = a + (Math.random() - 0.5) * 0.6;
    m.tx = Math.cos(away) * (world.bounds + 6);
    m.tz = Math.sin(away) * (world.bounds + 6);
  };

  return {
    active() {
      let n = 0;
      for (const m of troop) if (m.mode === 'come' || m.mode === 'steal') n += 1;
      return n;
    },
    spawn() {
      const m = troop.find((t) => t.mode === 'off');
      if (!m) return;
      // In over the back fence, from the mountain side of the valley.
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
      m.x = Math.cos(a) * (world.bounds + 4);
      m.z = Math.sin(a) * (world.bounds + 4);
      m.y = world.height(m.x, m.z);
      m.heading = Math.atan2(-m.x, -m.z);
      m.mode = 'come';
      m.pool = -1;
      m.stolen = 0;
      m.timer = 0;
      m.hop = 0;
      m.thief = 0;
      m.loot.visible = false;
      m.group.visible = true;
    },
    shoo(x, z, reach) {
      const out: Array<{ x: number; z: number; pool: number; fruit: number }> = [];
      for (const m of troop) {
        if (m.mode !== 'come' && m.mode !== 'steal' && m.mode !== 'leave') continue;
        if (Math.hypot(m.x - x, m.z - z) > reach) continue;
        out.push({ x: m.x, z: m.z, pool: m.pool, fruit: m.stolen });
        m.mode = 'flee';
        m.stolen = 0;
        m.thief = 0;
        m.loot.visible = false;
        m.hop = 1;
        // Bolt directly away from the keeper, then over the fence.
        const dx = m.x - x;
        const dz = m.z - z;
        const d = Math.hypot(dx, dz) || 1;
        m.tx = m.x + (dx / d) * 30;
        m.tz = m.z + (dz / d) * 30;
        m.timer = 4;
      }
      return out;
    },
    reset() {
      for (const m of troop) { m.mode = 'off'; m.group.visible = false; }
    },
    markers(out, fruitAt) {
      out.length = 0;
      for (const m of troop) {
        if (m.mode !== 'come' && m.mode !== 'steal') continue;
        const state: MonkeyState = m.mode === 'come' ? 'coming' : m.thief > 0 ? 'stealing' : m.pool >= 0 && fruitAt(m.pool) > 0 ? 'watching' : 'waiting';
        out.push({ x: m.x, y: m.y + 1.6, z: m.z, state });
      }
    },
    thieves() {
      let n = 0;
      for (const m of troop) if (m.mode === 'steal' && m.thief > 0) n += 1;
      return n;
    },
    update(dt, time, stealEvery, ev) {
      for (const m of troop) {
        if (m.mode === 'off') continue;
        m.phase += dt;
        m.thief = Math.max(0, m.thief - dt);
        if (m.mode === 'come') {
          if (m.pool < 0 || m.timer <= 0) {
            const p = ev.fruitiest();
            if (p >= 0) { m.pool = p; rimOf(m, p); } else if (m.pool < 0) { m.pool = Math.floor(Math.random() * world.pools.length); rimOf(m, m.pool); }
            m.timer = 3;
          }
          m.timer -= dt;
        }
        let speed = m.mode === 'flee' ? 6.5 : m.mode === 'leave' ? 2.2 : 2.6;
        let moving = false;
        if (m.mode === 'steal') {
          // Squat on the rim and reach for fruit.
          speed = 0;
          m.timer -= dt;
          if (m.timer <= 0) {
            if (m.stolen < 2 && ev.steal(m.pool)) {
              m.stolen += 1;
              m.loot.visible = true;
              m.thief = 2.5;
              ev.stole(m.x, m.y + 1, m.z);
              m.hop = 0.6;
              m.timer = stealEvery;
            } else if (m.stolen >= 2) {
              m.mode = 'leave';
              exitTo(m);
            } else {
              const p = ev.fruitiest();
              if (p >= 0 && p !== m.pool) { m.mode = 'come'; m.pool = p; rimOf(m, p); m.timer = 3; } else m.timer = stealEvery;
            }
          }
          const site = world.pools[m.pool];
          m.heading = Math.atan2(site.x - m.x, site.z - m.z);
        } else {
          let dx = m.tx - m.x;
          let dz = m.tz - m.z;
          const dist = Math.hypot(dx, dz);
          if (m.mode === 'come' && dist < 0.3) {
            m.mode = 'steal';
            m.timer = stealEvery * 0.6;
          } else if ((m.mode === 'leave' || m.mode === 'flee') && Math.hypot(m.x, m.z) > world.bounds + 4) {
            m.mode = 'off';
            m.group.visible = false;
            continue;
          } else if (dist > 0.01) {
            dx /= dist;
            dz /= dist;
            for (const o of world.obstacles) {
              const ox = m.x - o.x;
              const oz = m.z - o.z;
              const od = Math.hypot(ox, oz);
              const target = m.pool >= 0 && Math.abs(o.x - world.pools[m.pool].x) < 0.01 && Math.abs(o.z - world.pools[m.pool].z) < 0.01;
              if (target && m.mode === 'come') continue;
              if (od < o.r + 0.9 && od > 0.001) {
                const push = (o.r + 0.9 - od) / 0.9;
                dx += (ox / od) * push * 1.6;
                dz += (oz / od) * push * 1.6;
              }
            }
            const want = Math.atan2(dx, dz);
            let turn = want - m.heading;
            while (turn > Math.PI) turn -= Math.PI * 2;
            while (turn < -Math.PI) turn += Math.PI * 2;
            m.heading += turn * Math.min(1, dt * 7);
            m.x += Math.sin(m.heading) * speed * dt;
            m.z += Math.cos(m.heading) * speed * dt;
            moving = true;
          }
        }
        m.hop = Math.max(0, m.hop - dt * 2.2);
        const ground = Math.max(world.height(m.x, m.z), world.waterLevel);
        const bound = moving ? Math.abs(Math.sin(m.phase * (m.mode === 'flee' ? 14 : 9))) * 0.22 : 0;
        m.y = ground + bound + Math.sin(m.hop * Math.PI) * 0.45;
        m.group.position.set(m.x, m.y, m.z);
        m.group.rotation.y = m.heading;
        const swing = moving ? Math.sin(m.phase * 12) * 0.9 : 0;
        m.legs[0].rotation.x = swing;
        m.legs[1].rotation.x = -swing;
        if (m.mode === 'steal') {
          // Paws reach out over the water, one then the other.
          m.body.rotation.x = 0.25;
          m.arms[0].rotation.x = -1.2 + Math.sin(time * 5 + m.phase) * 0.4;
          m.arms[1].rotation.x = -1.2 - Math.sin(time * 5 + m.phase) * 0.4;
        } else {
          m.body.rotation.x = m.mode === 'flee' ? 0.45 : 0.2;
          m.arms[0].rotation.x = m.mode === 'flee' ? -2.6 : -swing;
          m.arms[1].rotation.x = m.mode === 'flee' ? -2.6 : swing;
        }
      }
    },
  };
}
