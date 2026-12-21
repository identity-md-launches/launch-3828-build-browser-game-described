// Maple leaves: they drift down from the maples on the wind, settle on the
// moss and float on the pools, and the rake sweeps them away.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { leafTexture } from './textures';
import type { World } from './world';

const enum State { Off, Falling, Ground, Pool, Swept }

interface Leaf {
  state: State;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  spin: number; tilt: number; turn: number;
  pool: number;
  age: number;
}

export interface Leaves {
  /** Leaves lying on the ground. */
  ground(): number;
  /** Leaves floating in pool i. */
  inPool(i: number): number;
  spawn(count: number): void;
  /** Sweep with the rake: every leaf within reach of the point. Returns how many were caught. */
  rake(x: number, z: number, reach: number): number;
  reset(): void;
  update(dt: number, time: number, wind: number): void;
}

export function buildLeaves(kit: Kit, scene: THREE.Scene, world: World): Leaves {
  // The same simulation on every quality tier, so play never depends on it.
  const max = 260;
  const mesh = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(0.42, 0.42),
    new THREE.MeshStandardMaterial({ map: leafTexture(kit), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8 }),
    max,
  );
  mesh.castShadow = true;
  mesh.frustumCulled = false;
  const palette = [0xd9502e, 0xe8782f, 0xc23a2a, 0xf0a03a, 0xb8432a].map((c) => new THREE.Color(c));
  const leaves: Leaf[] = [];
  for (let i = 0; i < max; i += 1) {
    leaves.push({ state: State.Off, x: 0, y: -50, z: 0, vx: 0, vy: 0, vz: 0, spin: 0, tilt: 0, turn: 0, pool: -1, age: 0 });
    mesh.setColorAt(i, palette[i % palette.length]);
  }
  scene.add(mesh);
  const poolCount: number[] = world.pools.map(() => 0);
  let groundCount = 0;

  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();

  const recount = (): void => {
    groundCount = 0;
    for (let i = 0; i < poolCount.length; i += 1) poolCount[i] = 0;
    for (const l of leaves) {
      if (l.state === State.Ground) groundCount += 1;
      else if (l.state === State.Pool) poolCount[l.pool] += 1;
    }
  };

  return {
    ground: () => groundCount,
    inPool: (i) => poolCount[i],
    spawn(count) {
      for (let n = 0; n < count; n += 1) {
        const free = leaves.find((l) => l.state === State.Off);
        if (!free) return;
        const a = Math.random() * Math.PI * 2;
        free.state = State.Falling;
        if (Math.random() < 0.45) {
          // From a maple in the valley.
          const tree = world.maples[Math.floor(Math.random() * world.maples.length)];
          const d = Math.random() * 2.2;
          free.x = tree.x + Math.cos(a) * d;
          free.z = tree.z + Math.sin(a) * d;
          free.y = world.height(free.x, free.z) + 3 + Math.random() * 1.6;
        } else {
          // Blown in from the maples on the mountainside, anywhere over the spring.
          const d = Math.sqrt(Math.random()) * 15;
          free.x = Math.cos(a) * d;
          free.z = Math.sin(a) * d;
          free.y = world.height(free.x, free.z) + 5 + Math.random() * 3;
        }
        free.vx = 0;
        free.vz = 0;
        free.vy = -(0.5 + Math.random() * 0.4);
        free.spin = Math.random() * 6;
        free.turn = 1 + Math.random() * 3;
        free.tilt = Math.random() * 6;
        free.age = 0;
      }
    },
    rake(x, z, reach) {
      let caught = 0;
      for (const l of leaves) {
        if (l.state !== State.Ground && l.state !== State.Pool && l.state !== State.Falling) continue;
        if (l.state === State.Falling && l.y - world.height(l.x, l.z) > 1.2) continue;
        const dx = l.x - x;
        const dz = l.z - z;
        if (dx * dx + dz * dz > reach * reach) continue;
        l.state = State.Swept;
        l.age = 0;
        const d = Math.hypot(dx, dz) || 1;
        l.vx = (dx / d) * 1.5 + (Math.random() - 0.5);
        l.vz = (dz / d) * 1.5 + (Math.random() - 0.5);
        l.vy = 2 + Math.random() * 1.5;
        caught += 1;
      }
      if (caught > 0) recount();
      return caught;
    },
    reset() {
      for (const l of leaves) { l.state = State.Off; l.y = -50; }
      recount();
    },
    update(dt, time, wind) {
      let changed = false;
      leaves.forEach((l, i) => {
        if (l.state === State.Falling) {
          l.age += dt;
          l.x += (Math.sin(l.age * l.turn + l.spin) * 0.8 + wind) * dt;
          l.z += Math.cos(l.age * l.turn * 0.7 + l.spin) * 0.6 * dt;
          l.y += l.vy * dt;
          l.tilt += dt * l.turn;
          const r = Math.hypot(l.x, l.z);
          if (r > world.bounds) { l.x *= world.bounds / r; l.z *= world.bounds / r; }
          let poolHit = -1;
          world.pools.forEach((site, k) => { if (Math.hypot(l.x - site.x, l.z - site.z) < site.r - 0.1) poolHit = k; });
          const floor = poolHit >= 0 ? world.waterLevel + 0.03 : world.height(l.x, l.z) + 0.04;
          if (l.y <= floor) {
            l.y = floor;
            l.state = poolHit >= 0 ? State.Pool : State.Ground;
            l.pool = poolHit;
            l.tilt = 0;
            l.age = -(45 + Math.random() * 30);
            changed = true;
          }
        } else if (l.state === State.Ground) {
          // Leaves on the moss blow away in time; leaves in a pool stay until raked.
          l.age += dt;
          if (l.age >= 0) {
            l.state = State.Swept;
            l.age = 0.2;
            l.vx = wind * 2 + Math.random();
            l.vz = (Math.random() - 0.5) * 2;
            l.vy = 1.5;
            changed = true;
          }
        } else if (l.state === State.Pool) {
          const site = world.pools[l.pool];
          const dx = l.x - site.x;
          const dz = l.z - site.z;
          // Slow swirl round the pool, drifting out to collect along the rim.
          const d = Math.hypot(dx, dz) || 1;
          const out = d < site.r - 0.5 ? 0.12 : 0;
          l.x += (-dz * 0.03 + (dx / d) * out) * dt;
          l.z += (dz === 0 && dx === 0 ? 0 : dx * 0.03 + (dz / d) * out) * dt;
          l.spin += dt * 0.2;
          l.y = world.waterLevel + 0.03 + Math.sin(time * 1.5 + i) * 0.015;
        } else if (l.state === State.Swept) {
          l.age += dt;
          l.x += l.vx * dt;
          l.y += l.vy * dt;
          l.z += l.vz * dt;
          l.vy -= 6 * dt;
          l.spin += dt * 8;
          if (l.age > 0.7) { l.state = State.Off; l.y = -50; }
        }
        if (l.state === State.Off) {
          m4.makeScale(0, 0, 0);
        } else {
          const flat = l.state === State.Ground || l.state === State.Pool;
          e.set(flat ? -Math.PI / 2 : l.tilt, l.spin, flat ? 0 : Math.sin(l.tilt) * 0.8);
          q.setFromEuler(e);
          const sc = l.state === State.Swept ? Math.max(0.01, 1 - l.age * 1.3) : 1;
          s.set(sc, sc, sc);
          p.set(l.x, l.y, l.z);
          m4.compose(p, q, s);
        }
        mesh.setMatrixAt(i, m4);
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (changed) recount();
    },
  };
}
