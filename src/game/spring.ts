// The state of the spring: how warm each pool is, the fruit floating in it,
// the warm stones stacked on its rim, the steam over it, the stones warming
// on the hearth and the fruit on the yuzu trees.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { peelTexture, puffTexture, rockTexture } from './textures';
import type { World } from './world';

export const MAX_FRUIT = 6;
const STEAM = 48;
const CAIRN = 5;
const STONE_WARMTH = 0.4;
const FRUIT_REGROW = 6.5;
const STONE_REHEAT = 4.5;

export interface Pool {
  warmth: number;
  fruit: number;
  leaves: number;
  guests: number;
}

export interface Spring {
  pools: Pool[];
  /** 0 to 1: how pleasant pool i is to a capybara. */
  comfort(i: number): number;
  addFruit(i: number): void;
  /** A warm stone on pool i's rim; a hot one from a roaring fire warms more. */
  addStone(i: number, hot: boolean): void;
  /** Cold wind: pool i loses warmth; a pool kept very warm loses half. */
  chill(i: number, amount: number): void;
  eatFruit(i: number): boolean;
  /** Stones on the hearth hot enough to carry. */
  readyStones(): number;
  takeStone(): boolean;
  treeFruit(t: number): number;
  pickFruit(t: number): boolean;
  reset(warmth: number): void;
  update(dt: number, time: number, cooling: number, reheat: number): void;
  /** Draw the share of steam a quality tier asks for. */
  setQuality(quality: 'low' | 'medium' | 'high'): void;
}

export function buildSpring(kit: Kit, scene: THREE.Scene, world: World): Spring {
  const rand = Math.random;
  const pools: Pool[] = world.pools.map(() => ({ warmth: 0.8, fruit: 0, leaves: 0, guests: 0 }));

  // Floating fruit: one instanced mesh for all pools.
  const fruitMesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.2, 14, 10),
    new THREE.MeshStandardMaterial({ map: peelTexture(kit), roughness: 0.5, emissive: 0x3a2400, emissiveIntensity: 0.25 }),
    world.pools.length * MAX_FRUIT,
  );
  fruitMesh.castShadow = true;
  scene.add(fruitMesh);
  const fruitSpots: Array<{ a: number; d: number; s: number }> = [];
  for (let i = 0; i < world.pools.length * MAX_FRUIT; i += 1) fruitSpots.push({ a: rand() * Math.PI * 2, d: 0.25 + rand() * 0.55, s: 0.05 + rand() * 0.08 });

  // Warm stone cairns on each rim.
  const rock = rockTexture(kit);
  const cairnGeo = new THREE.SphereGeometry(0.3, 12, 8).scale(1.1, 0.55, 0.9);
  const cairns: Array<{ stones: THREE.Mesh[]; material: THREE.MeshStandardMaterial }> = world.pools.map((p) => {
    const material = new THREE.MeshStandardMaterial({ map: rock, color: 0x6e6862, emissive: 0xff5a1a, emissiveIntensity: 0, roughness: 0.85 });
    const stones: THREE.Mesh[] = [];
    const y0 = world.height(p.cairnX, p.cairnZ);
    for (let k = 0; k < CAIRN; k += 1) {
      const s = new THREE.Mesh(cairnGeo, material);
      const sc = 1 - k * 0.12;
      s.scale.set(sc, sc, sc);
      s.position.set(p.cairnX + (rand() - 0.5) * 0.06, y0 + 0.12 + k * 0.3 * sc, p.cairnZ + (rand() - 0.5) * 0.06);
      s.rotation.y = rand() * 3;
      s.castShadow = true;
      scene.add(s);
      stones.push(s);
    }
    return { stones, material };
  });

  // Steam over each pool: more and thicker the warmer it is.
  const puff = puffTexture(kit);
  const steamCount = STEAM;
  const steams = world.pools.map((p) => {
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(steamCount * 3);
    const life: number[] = [];
    for (let k = 0; k < steamCount; k += 1) {
      const a = rand() * Math.PI * 2;
      const d = Math.sqrt(rand()) * p.r * 0.9;
      arr[k * 3] = p.x + Math.cos(a) * d;
      arr[k * 3 + 1] = world.waterLevel + rand() * 2.5;
      arr[k * 3 + 2] = p.z + Math.sin(a) * d;
      life.push(rand());
    }
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const material = new THREE.PointsMaterial({ map: puff, size: 1.6, color: 0xffffff, transparent: true, opacity: 0.3, depthWrite: false, sizeAttenuation: true });
    const points = new THREE.Points(geo, material);
    points.frustumCulled = false;
    scene.add(points);
    return { arr, geo, material, life, pool: p };
  });

  for (const st of steams) st.geo.setDrawRange(0, kit.quality === 'low' ? 24 : steamCount);

  // Hearth stones and tree fruit.
  const heat: number[] = world.hearth.stones.map(() => 1);
  const treeFruitCount: number[] = world.yuzu.map(() => 3);
  const regrow: number[] = world.yuzu.map(() => 0);

  const cold = new THREE.Color(0x6f9fb2);
  const warm = new THREE.Color(0x8fe0cf);
  const m4 = new THREE.Matrix4();
  const v = new THREE.Vector3();
  const qq = new THREE.Quaternion();
  const one = new THREE.Vector3(1, 1, 1);

  const comfort = (i: number): number => {
    const p = pools[i];
    const crowd = Math.max(0, p.guests - 4) * 0.06;
    return Math.max(0, Math.min(1, 0.5 * p.warmth + 0.3 * Math.min(p.fruit, 2) / 2 + 0.2 * (1 - Math.min(p.leaves, 8) / 8) - crowd));
  };

  return {
    pools,
    comfort,
    addFruit(i) { pools[i].fruit = Math.min(MAX_FRUIT, pools[i].fruit + 1); },
    addStone(i, hot) { pools[i].warmth = Math.min(1, pools[i].warmth + STONE_WARMTH * (hot ? 1.5 : 1)); },
    chill(i, amount) { pools[i].warmth = Math.max(0, pools[i].warmth - amount * (pools[i].warmth >= 0.8 ? 0.5 : 1)); },
    eatFruit(i) {
      if (pools[i].fruit <= 0) return false;
      pools[i].fruit -= 1;
      return true;
    },
    readyStones() { return heat.filter((h) => h >= 1).length; },
    takeStone() {
      const k = heat.findIndex((h) => h >= 1);
      if (k < 0) return false;
      heat[k] = 0;
      return true;
    },
    treeFruit(t) { return treeFruitCount[t]; },
    pickFruit(t) {
      if (treeFruitCount[t] <= 0) return false;
      treeFruitCount[t] -= 1;
      return true;
    },
    reset(warmth) {
      for (const p of pools) { p.warmth = warmth; p.fruit = 0; p.leaves = 0; p.guests = 0; }
      for (let k = 0; k < heat.length; k += 1) heat[k] = 1;
      for (let k = 0; k < treeFruitCount.length; k += 1) { treeFruitCount[k] = 3; regrow[k] = 0; }
    },
    setQuality(tier) {
      for (const st of steams) st.geo.setDrawRange(0, tier === 'low' ? 24 : steamCount);
    },
    update(dt, time, cooling, reheat) {
      pools.forEach((p, i) => {
        p.warmth = Math.max(0, p.warmth - dt * (cooling + p.guests * 0.0006));
        const site = world.pools[i];
        site.waterMaterial.color.copy(cold).lerp(warm, p.warmth);
        site.waterMaterial.emissiveIntensity = 0.15 + p.warmth * 0.45;
        const c = cairns[i];
        const shown = Math.ceil(p.warmth * CAIRN - 0.01);
        c.stones.forEach((s, k) => { s.visible = k < shown; });
        c.material.emissiveIntensity = 0.2 + p.warmth * 1.1 + Math.sin(time * 3 + i) * 0.08;
        for (let k = 0; k < MAX_FRUIT; k += 1) {
          const idx = i * MAX_FRUIT + k;
          const spot = fruitSpots[idx];
          if (k < p.fruit) {
            spot.a += dt * spot.s;
            const d = spot.d * site.r;
            v.set(site.x + Math.cos(spot.a) * d, world.waterLevel + 0.06 + Math.sin(time * 1.7 + idx) * 0.03, site.z + Math.sin(spot.a) * d);
            m4.compose(v, qq, one);
          } else {
            m4.makeScale(0, 0, 0);
          }
          fruitMesh.setMatrixAt(idx, m4);
        }
      });
      fruitMesh.instanceMatrix.needsUpdate = true;

      for (const s of steams) {
        const w = pools[world.pools.indexOf(s.pool)].warmth;
        s.material.opacity = 0.05 + w * 0.32;
        s.material.size = 1.1 + w * 1.0;
        for (let k = 0; k < s.life.length; k += 1) {
          s.life[k] += dt * (0.18 + w * 0.12);
          if (s.life[k] >= 1) {
            s.life[k] -= 1;
            const a = Math.random() * Math.PI * 2;
            const d = Math.sqrt(Math.random()) * s.pool.r * 0.9;
            s.arr[k * 3] = s.pool.x + Math.cos(a) * d;
            s.arr[k * 3 + 2] = s.pool.z + Math.sin(a) * d;
          }
          s.arr[k * 3] += Math.sin(time * 0.7 + k) * dt * 0.15 + dt * 0.12;
          s.arr[k * 3 + 1] = world.waterLevel + s.life[k] * 2.8;
        }
        s.geo.attributes.position.needsUpdate = true;
      }

      world.hearth.stones.forEach((stone, k) => {
        if (heat[k] < 1) heat[k] = Math.min(1, heat[k] + (dt * reheat) / STONE_REHEAT);
        stone.visible = heat[k] > 0.15;
        const mat = stone.material;
        if (mat instanceof THREE.MeshStandardMaterial) mat.emissiveIntensity = heat[k] >= 1 ? 1.0 + Math.sin(time * 4 + k) * 0.2 : heat[k] * 0.4;
      });

      world.yuzu.forEach((tree, t) => {
        if (treeFruitCount[t] < tree.fruits.length) {
          regrow[t] += dt;
          if (regrow[t] >= FRUIT_REGROW) { regrow[t] = 0; treeFruitCount[t] += 1; }
        }
        tree.fruits.forEach((f, k) => { f.visible = k < treeFruitCount[t]; });
      });
    },
  };
}
