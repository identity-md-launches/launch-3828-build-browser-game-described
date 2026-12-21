// The valley: terrain, sky and the light of one day, the three pools, the
// warm-stone hearth, yuzu and maple trees, lanterns, fence and the gate the
// capybaras come in by. Everything is built from code.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { groundTexture, makeRng, rockTexture, woodTexture } from './textures';

export interface Circle { x: number; z: number; r: number }

export interface PoolSite extends Circle {
  name: string;
  water: THREE.Mesh;
  waterMaterial: THREE.MeshStandardMaterial;
  /** Where the warm stones are stacked, on the rim. */
  cairnX: number;
  cairnZ: number;
}

export interface YuzuTree { x: number; z: number; fruits: THREE.Mesh[] }

export interface Hearth { x: number; z: number; stones: THREE.Mesh[]; light: THREE.PointLight }

export interface World {
  height(x: number, z: number): number;
  pools: PoolSite[];
  yuzu: YuzuTree[];
  maples: Circle[];
  hearth: Hearth;
  gate: { x: number; z: number };
  obstacles: Circle[];
  /** Radius of the part of the valley the keeper may walk. */
  bounds: number;
  waterLevel: number;
  /** 0 is late morning, 1 is dusk. */
  setDay(t: number): void;
  /** The time of day last set. */
  dayNow(): number;
  animate(dt: number, time: number): void;
  /** Light colour of the sun now, for anything that wants to match it. */
  sun: THREE.DirectionalLight;
  /** Tree crowns, as spheres, for the follow camera to keep out of. */
  crowns: Array<{ x: number; y: number; z: number; r: number }>;
  /** Switch terrain and vegetation detail and shadow resolution to a quality tier. */
  setQuality(quality: 'low' | 'medium' | 'high'): void;
}

export const WATER_LEVEL = -0.12;
export const BOUNDS = 23;

const POOL_LIST: Array<{ name: string; x: number; z: number; r: number; cairn: number }> = [
  { name: 'Upper pool', x: 0, z: -8, r: 4.3, cairn: 0.6 },
  { name: 'Maple pool', x: -10.5, z: 2.5, r: 3.5, cairn: 2.3 },
  { name: 'Stone pool', x: 10, z: 3.5, r: 3.7, cairn: 0.9 },
];

const smooth = (a: number, b: number, x: number): number => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function terrainHeight(x: number, z: number): number {
  const r = Math.hypot(x, z);
  let h = 0.35 * Math.sin(x * 0.21 + 1.3) * Math.cos(z * 0.17) + 0.22 * Math.sin(x * 0.07 + z * 0.11);
  // The north side climbs gently, so the upper pool sits on a terrace.
  h += smooth(-2, -22, z) * 1.2 * smooth(26, 12, r);
  let basin = 0;
  for (const p of POOL_LIST) {
    const d = Math.hypot(x - p.x, z - p.z);
    const flat = smooth(p.r + 0.6, p.r + 4, d);
    h *= flat;
    if (d < p.r) basin = Math.min(basin, -0.25 - 0.85 * (1 - (d / p.r) * (d / p.r)));
  }
  // The mountains all round.
  if (r > 25) {
    const out = r - 25;
    const a = Math.atan2(z, x);
    const ridge = 0.6 + 0.4 * Math.sin(a * 5 + 0.7) * Math.cos(a * 3 - 1.1) + 0.15 * Math.sin(a * 17);
    h += out * out * 0.014 * ridge + out * 0.25;
    h += Math.sin(x * 0.13) * Math.cos(z * 0.11) * Math.min(out, 30) * 0.12;
  }
  return h + basin;
}

interface Key { t: number; elev: number; az: number; sun: number; sunI: number; zenith: number; horizon: number; fog: number; hemi: number; hemiI: number }

// The day in keyframes, from late morning to dusk.
const DAY: Key[] = [
  { t: 0, elev: 0.95, az: 0.9, sun: 0xfff1dc, sunI: 2.6, zenith: 0x4f8fd8, horizon: 0xcfe5f2, fog: 0xc9dce4, hemi: 0xbcd6f5, hemiI: 1.0 },
  { t: 0.55, elev: 0.62, az: 0.2, sun: 0xffe9c8, sunI: 2.5, zenith: 0x5a8fd2, horizon: 0xdfe8ea, fog: 0xd3dcdc, hemi: 0xc6d6ea, hemiI: 0.95 },
  { t: 0.82, elev: 0.26, az: -0.35, sun: 0xffbf7a, sunI: 2.1, zenith: 0x6a86c8, horizon: 0xffd09a, fog: 0xf0cda6, hemi: 0xe8c9a8, hemiI: 0.8 },
  { t: 1, elev: 0.05, az: -0.6, sun: 0xff875a, sunI: 1.25, zenith: 0x34417e, horizon: 0xff9c7c, fog: 0xb99096, hemi: 0x9c8fb0, hemiI: 0.55 },
];

export function buildWorld(kit: Kit, scene: THREE.Scene): World {
  const rand = makeRng(7);
  // Everything is built for the highest tier; setQuality then shows the share
  // the current tier asks for, and can switch at any time from Settings.
  const rock = rockTexture(kit);
  const wood = woodTexture(kit);

  // ---- sky ----------------------------------------------------------------
  const skyUniforms = {
    uZenith: { value: new THREE.Color(0x4f8fd8) },
    uHorizon: { value: new THREE.Color(0xcfe5f2) },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunColor: { value: new THREE.Color(0xffffff) },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(420, 32, 16),
    new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: [
        'uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSunColor; varying vec3 vDir;',
        'void main(){',
        '  float h = clamp(vDir.y, -0.2, 1.0);',
        '  vec3 col = mix(uHorizon, uZenith, pow(max(h, 0.0), 0.55));',
        '  float s = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);',
        '  col += uSunColor * (pow(s, 600.0) * 2.5 + pow(s, 12.0) * 0.35);',
        '  gl_FragColor = vec4(col, 1.0);',
        '  #include <colorspace_fragment>',
        '}',
      ].join('\n'),
    }),
  );
  sky.renderOrder = -1;
  scene.add(sky);
  scene.fog = new THREE.Fog(0xc9dce4, 40, 210);
  scene.background = new THREE.Color(0xc9dce4);

  // ---- light --------------------------------------------------------------
  const hemi = new THREE.HemisphereLight(0xbcd6f5, 0x5d6b3e, 1.0);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1dc, 2.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -30;
  sun.shadow.camera.right = 30;
  sun.shadow.camera.top = 30;
  sun.shadow.camera.bottom = -30;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 140;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.04;
  scene.add(sun);
  scene.add(sun.target);

  // ---- terrain ------------------------------------------------------------
  const size = 240;
  const makeGround = (segs: number): THREE.BufferGeometry => {
    const ground = new THREE.PlaneGeometry(size, size, segs, segs).rotateX(-Math.PI / 2);
    const pos = ground.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    const grass = new THREE.Color(0x9fb06c);
    const dryGrass = new THREE.Color(0xc5b77a);
    const stone = new THREE.Color(0x8e8478);
    const snow = new THREE.Color(0xf4f6fa);
    const poolFloor = new THREE.Color(0x9fc9c0);
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const h = terrainHeight(x, z);
      pos.setY(i, h);
      const n = 0.5 + 0.5 * Math.sin(x * 0.5 + Math.cos(z * 0.4) * 2);
      c.copy(grass).lerp(dryGrass, n * 0.55);
      if (h > 4) c.lerp(stone, smooth(4, 14, h));
      if (h > 26) c.lerp(snow, smooth(26, 36, h + Math.sin(x * 0.3) * 3));
      if (h < -0.2) c.lerp(poolFloor, smooth(-0.2, -0.5, h));
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    ground.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    ground.computeVertexNormals();
    return ground;
  };
  const grounds = new Map<number, THREE.BufferGeometry>();
  const groundFor = (segs: number): THREE.BufferGeometry => {
    let g = grounds.get(segs);
    if (!g) { g = makeGround(segs); grounds.set(segs, g); }
    return g;
  };
  const terrain = new THREE.Mesh(groundFor(kit.quality === 'low' ? 150 : 220), new THREE.MeshStandardMaterial({ map: groundTexture(kit), vertexColors: true, roughness: 0.95 }));
  terrain.receiveShadow = true;
  scene.add(terrain);

  const obstacles: Circle[] = [];

  // ---- rocks (one instanced mesh for every boulder and rim stone) ---------
  const rockGeo = new THREE.DodecahedronGeometry(1, 1);
  {
    const p = rockGeo.attributes.position;
    const rr = makeRng(3);
    // One factor per corner, shared by every face that meets there, so the
    // stone stays closed instead of tearing into loose triangles.
    const factors = new Map<string, number>();
    for (let i = 0; i < p.count; i += 1) {
      const key = `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`;
      let k = factors.get(key);
      if (k === undefined) { k = 0.85 + rr() * 0.3; factors.set(key, k); }
      p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.8, p.getZ(i) * k);
    }
    rockGeo.computeVertexNormals();
  }
  const rockMat = new THREE.MeshStandardMaterial({ map: rock, roughness: 0.9, color: 0xd8d0c4, flatShading: true });
  const rockMatrices: THREE.Matrix4[] = [];
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const addRock = (x: number, z: number, s: number, sy: number): void => {
    e.set(rand() * 0.4, rand() * Math.PI * 2, rand() * 0.4);
    q.setFromEuler(e);
    m4.compose(new THREE.Vector3(x, terrainHeight(x, z) + s * sy * 0.25, z), q, new THREE.Vector3(s, s * sy, s * (0.8 + rand() * 0.4)));
    rockMatrices.push(m4.clone());
  };

  // ---- pools --------------------------------------------------------------
  const pools: PoolSite[] = [];
  for (const p of POOL_LIST) {
    const count = Math.round(p.r * 5.5);
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * Math.PI * 2 + rand() * 0.1;
      const d = p.r + 0.15 + rand() * 0.25;
      addRock(p.x + Math.cos(a) * d, p.z + Math.sin(a) * d, 0.45 + rand() * 0.35, 0.7 + rand() * 0.4);
    }
    // Bigger stones behind the cairn for a backdrop.
    for (let i = 0; i < 3; i += 1) {
      const a = p.cairn + 0.9 + i * 0.45;
      addRock(p.x + Math.cos(a) * (p.r + 1.2), p.z + Math.sin(a) * (p.r + 1.2), 0.9 + rand() * 0.5, 1.1);
    }
    const waterMaterial = new THREE.MeshStandardMaterial({ color: 0x7fd0c8, roughness: 0.08, metalness: 0.05, transparent: true, opacity: 0.86, emissive: 0x1a4a48, emissiveIntensity: 0.4 });
    const water = new THREE.Mesh(new THREE.CircleGeometry(p.r + 0.1, 48).rotateX(-Math.PI / 2), waterMaterial);
    water.position.set(p.x, WATER_LEVEL, p.z);
    water.receiveShadow = true;
    scene.add(water);
    pools.push({ name: p.name, x: p.x, z: p.z, r: p.r, water, waterMaterial, cairnX: p.x + Math.cos(p.cairn) * (p.r + 0.95), cairnZ: p.z + Math.sin(p.cairn) * (p.r + 0.95) });
    obstacles.push({ x: p.x, z: p.z, r: p.r + 0.35 });
  }
  const rippleOffsets: number[] = pools.map((_, i) => i * 0.3);

  // Boulders scattered round the valley edge.
  for (let i = 0; i < 46; i += 1) {
    const a = rand() * Math.PI * 2;
    const d = 22 + rand() * 16;
    addRock(Math.cos(a) * d, Math.sin(a) * d, 0.8 + rand() * 1.8, 0.8 + rand() * 0.5);
  }

  // ---- hearth: where stones are warmed ------------------------------------
  const hearthX = 0;
  const hearthZ = 9.5;
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * Math.PI * 2;
    addRock(hearthX + Math.cos(a) * 1.35, hearthZ + Math.sin(a) * 1.35, 0.38, 0.8);
  }
  obstacles.push({ x: hearthX, z: hearthZ, r: 1.5 });
  const hy = terrainHeight(hearthX, hearthZ);
  const embers = new THREE.Mesh(new THREE.CircleGeometry(1.15, 24).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x3a1a10, emissive: 0xff6a2a, emissiveIntensity: 1.4, roughness: 1 }));
  embers.position.set(hearthX, hy + 0.12, hearthZ);
  scene.add(embers);
  const hearthLight = new THREE.PointLight(0xff8a4a, 6, 9, 1.6);
  hearthLight.position.set(hearthX, hy + 1.1, hearthZ);
  scene.add(hearthLight);
  const stoneGeo = new THREE.SphereGeometry(0.28, 12, 8).scale(1, 0.62, 0.85);
  const hearthStones: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i += 1) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const s = new THREE.Mesh(stoneGeo, new THREE.MeshStandardMaterial({ map: rock, color: 0x6a6460, emissive: 0xff5a1a, emissiveIntensity: 0.8, roughness: 0.8 }));
    s.position.set(hearthX + Math.cos(a) * 0.55, hy + 0.25, hearthZ + Math.sin(a) * 0.55);
    s.castShadow = true;
    scene.add(s);
    hearthStones.push(s);
  }

  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockMatrices.length);
  rockMatrices.forEach((m, i) => rocks.setMatrixAt(i, m));
  rocks.castShadow = true;
  rocks.receiveShadow = true;
  scene.add(rocks);

  // ---- trees --------------------------------------------------------------
  const trunkMat = new THREE.MeshStandardMaterial({ map: wood, color: 0x8a6a55, roughness: 0.9 });
  const crownGeo = new THREE.IcosahedronGeometry(1, 1);
  const mapleColors = [0xd9502e, 0xe8782f, 0xc23a2a, 0xf0a03a];
  const mapleMats = mapleColors.map((col) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.85, flatShading: true }));
  const leafGreen = new THREE.MeshStandardMaterial({ color: 0x6f9a4a, roughness: 0.85, flatShading: true });
  const leafGreen2 = new THREE.MeshStandardMaterial({ color: 0x86ad55, roughness: 0.85, flatShading: true });
  const fruitMat = new THREE.MeshStandardMaterial({ color: 0xffcf3a, roughness: 0.55, emissive: 0x402a00, emissiveIntensity: 0.3 });
  const fruitGeo = new THREE.SphereGeometry(0.2, 12, 8);

  // Every crown sways a little in the breeze.
  const swaying: Array<{ mesh: THREE.Mesh; x: number; z: number; phase: number }> = [];
  const crownSpheres: Array<{ x: number; y: number; z: number; r: number }> = [];
  const makeTree = (x: number, z: number, scale: number, crowns: THREE.MeshStandardMaterial[]): THREE.Group => {
    const g = new THREE.Group();
    const y = terrainHeight(x, z);
    g.position.set(x, y, z);
    const trunkH = 2.2 * scale;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * scale, 0.3 * scale, trunkH, 7), trunkMat);
    trunk.position.y = trunkH / 2;
    trunk.rotation.z = (rand() - 0.5) * 0.15;
    trunk.castShadow = true;
    g.add(trunk);
    const n = 5;
    for (let i = 0; i < n; i += 1) {
      const a = (i / n) * Math.PI * 2 + rand();
      const d = i === 0 ? 0 : 0.9 * scale;
      const crown = new THREE.Mesh(crownGeo, crowns[Math.floor(rand() * crowns.length)]);
      const s = (i === 0 ? 1.45 : 0.95 + rand() * 0.35) * scale;
      crown.scale.set(s, s * 0.85, s);
      crown.position.set(Math.cos(a) * d, trunkH + (i === 0 ? 0.6 : 0.1 + rand() * 0.5) * scale, Math.sin(a) * d);
      crown.castShadow = true;
      crown.receiveShadow = true;
      g.add(crown);
      swaying.push({ mesh: crown, x: crown.position.x, z: crown.position.z, phase: x * 0.3 + z * 0.2 + i });
    }
    scene.add(g);
    obstacles.push({ x, z, r: 0.45 * scale });
    crownSpheres.push({ x, y: y + trunkH + 0.5 * scale, z, r: 2.3 * scale });
    return g;
  };

  const maples: Circle[] = [];
  const maplePlaces: Array<[number, number, number]> = [[-15, -9, 1.25], [13, -13, 1.3], [-18, 9, 1.1], [17, 12, 1.15], [-5, -16, 1.0], [6, -17, 1.05], [-13, 15, 1.0]];
  for (const [x, z, s] of maplePlaces) {
    makeTree(x, z, s, mapleMats);
    maples.push({ x, z, r: 3.6 * s });
  }

  const yuzu: YuzuTree[] = [];
  const yuzuPlaces: Array<[number, number]> = [[-15, -2], [16, -4], [-7, 15], [8, 14]];
  for (const [x, z] of yuzuPlaces) {
    const g = makeTree(x, z, 0.85, [leafGreen, leafGreen2]);
    const fruits: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2 + 0.3;
      const f = new THREE.Mesh(fruitGeo, fruitMat);
      f.position.set(Math.cos(a) * 1.1, 1.9 + (i % 2) * 0.5, Math.sin(a) * 1.1);
      f.castShadow = true;
      g.add(f);
      fruits.push(f);
    }
    yuzu.push({ x, z, fruits });
  }

  // Pines on the slopes, instanced.
  const pineCount = 340;
  const pinesUpTo: number[] = [];
  const pineGeo = new THREE.ConeGeometry(1, 3, 7).translate(0, 1.5, 0);
  const pines = new THREE.InstancedMesh(pineGeo, new THREE.MeshStandardMaterial({ color: 0x3f5f3c, roughness: 0.9, flatShading: true }), pineCount * 2);
  let pi = 0;
  for (let i = 0; i < pineCount; i += 1) {
    const a = rand() * Math.PI * 2;
    const d = 27 + Math.pow(rand(), 0.8) * 60;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    const h = terrainHeight(x, z);
    if (h > 30) continue;
    const s = 1.2 + rand() * 1.6;
    for (let k = 0; k < 2; k += 1) {
      m4.compose(new THREE.Vector3(x, h + k * s * 1.3 - 0.3, z), q.identity(), new THREE.Vector3(s * (1 - k * 0.3), s * (1 - k * 0.15), s * (1 - k * 0.3)));
      pines.setMatrixAt(pi, m4);
      pi += 1;
    }
    pinesUpTo.push(pi);
  }
  pines.count = pi;
  pines.castShadow = true;
  scene.add(pines);

  // Grass tufts.
  const tuftCount = 1200;
  const tuftsUpTo: number[] = [];
  const tufts = new THREE.InstancedMesh(new THREE.ConeGeometry(0.08, 0.5, 4).translate(0, 0.25, 0), new THREE.MeshStandardMaterial({ color: 0x8fa35a, roughness: 1 }), tuftCount);
  let ti = 0;
  for (let i = 0; i < tuftCount; i += 1) {
    const x = (rand() - 0.5) * 50;
    const z = (rand() - 0.5) * 50;
    let ok = true;
    for (const p of POOL_LIST) if (Math.hypot(x - p.x, z - p.z) < p.r + 0.8) ok = false;
    if (!ok || Math.hypot(x - hearthX, z - hearthZ) < 2) { tuftsUpTo.push(ti); continue; }
    e.set((rand() - 0.5) * 0.5, rand() * 3, (rand() - 0.5) * 0.5);
    q.setFromEuler(e);
    const s = 0.6 + rand() * 0.9;
    m4.compose(new THREE.Vector3(x, terrainHeight(x, z), z), q, new THREE.Vector3(s, s, s));
    tufts.setMatrixAt(ti, m4);
    ti += 1;
    tuftsUpTo.push(ti);
  }
  tufts.count = ti;
  tufts.receiveShadow = true;
  scene.add(tufts);

  // ---- stepping stones from the gate ---------------------------------------
  const gate = { x: 0, z: 23 };
  const stepGeo = new THREE.CylinderGeometry(0.55, 0.6, 0.16, 9);
  const steps = new THREE.InstancedMesh(stepGeo, new THREE.MeshStandardMaterial({ map: rock, color: 0xcfc6b6, roughness: 0.95 }), 40);
  let si = 0;
  const path: Array<[number, number, number, number]> = [[0, 22, 0, 12], [0, 7, 0, -2.5], [-1.5, 6, -7, 3.5], [1.5, 6, 7, 4]];
  for (const [x0, z0, x1, z1] of path) {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const n = Math.floor(len / 1.25);
    for (let i = 0; i <= n && si < 40; i += 1) {
      const t = i / Math.max(1, n);
      const x = x0 + (x1 - x0) * t + (rand() - 0.5) * 0.3;
      const z = z0 + (z1 - z0) * t;
      m4.compose(new THREE.Vector3(x, terrainHeight(x, z) + 0.03, z), q.setFromEuler(e.set(0, rand() * 3, 0)), new THREE.Vector3(1, 1, 0.85));
      steps.setMatrixAt(si, m4);
      si += 1;
    }
  }
  steps.count = si;
  steps.receiveShadow = true;
  scene.add(steps);

  // ---- the gate -----------------------------------------------------------
  const gateMat = new THREE.MeshStandardMaterial({ color: 0xb8492f, roughness: 0.7 });
  const gy = terrainHeight(gate.x, gate.z);
  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 3.6, 10), gateMat);
    post.position.set(gate.x + side * 1.7, gy + 1.8, gate.z);
    post.castShadow = true;
    scene.add(post);
    obstacles.push({ x: gate.x + side * 1.7, z: gate.z, r: 0.3 });
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.26, 0.36), new THREE.MeshStandardMaterial({ color: 0x3a2a22, roughness: 0.8 }));
  beam.position.set(gate.x, gy + 3.75, gate.z);
  beam.castShadow = true;
  scene.add(beam);
  const beam2 = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.18, 0.24), gateMat);
  beam2.position.set(gate.x, gy + 3.1, gate.z);
  scene.add(beam2);

  // ---- bamboo fence along the edge ----------------------------------------
  const fenceGeo = new THREE.CylinderGeometry(0.07, 0.07, 1.4, 6).translate(0, 0.7, 0);
  const fence = new THREE.InstancedMesh(fenceGeo, new THREE.MeshStandardMaterial({ color: 0xb7a35f, roughness: 0.7 }), 400);
  let fi = 0;
  for (let a = 0; a < Math.PI * 2 && fi < 400; a += 0.0165) {
    const x = Math.cos(a) * (BOUNDS + 1.4);
    const z = Math.sin(a) * (BOUNDS + 1.4);
    if (Math.abs(x - gate.x) < 2.3 && z > 0) continue;
    m4.compose(new THREE.Vector3(x, terrainHeight(x, z) - 0.1, z), q.identity(), new THREE.Vector3(1, 0.8 + 0.3 * Math.sin(a * 37), 1));
    fence.setMatrixAt(fi, m4);
    fi += 1;
  }
  fence.count = fi;
  fence.castShadow = true;
  scene.add(fence);

  // ---- stone lanterns, lit at dusk ----------------------------------------
  const lanternMat = new THREE.MeshStandardMaterial({ map: rock, color: 0xc9c0b0, roughness: 0.9 });
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff0d0, emissive: 0xffb060, emissiveIntensity: 0 });
  const lanternLights: THREE.PointLight[] = [];
  const lanternPlaces: Array<[number, number]> = [[-5.5, -4], [5.5, -4], [-6, 7], [6, 8]];
  lanternPlaces.forEach(([x, z], i) => {
    const y = terrainHeight(x, z);
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.3, 6), lanternMat);
    base.position.y = 0.15;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.9, 6), lanternMat);
    pole.position.y = 0.75;
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 0.5), lampMat);
    box.position.y = 1.42;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.42, 4), lanternMat);
    roof.position.y = 1.85;
    roof.rotation.y = Math.PI / 4;
    for (const part of [base, pole, box, roof]) { part.castShadow = true; g.add(part); }
    scene.add(g);
    obstacles.push({ x, z, r: 0.45 });
    if (i < 4) {
      const l = new THREE.PointLight(0xffb060, 0, 8, 1.8);
      l.position.set(x, y + 1.45, z);
      scene.add(l);
      lanternLights.push(l);
    }
  });

  // ---- distant peaks: craggy, snow-capped, lit by the same sun -------------
  const peakMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, fog: true });
  const rockA = new THREE.Color(0x5d6676);
  const rockB = new THREE.Color(0x7b7468);
  const snowCol = new THREE.Color(0xf4f7fb);
  const tint = new THREE.Color();
  for (let i = 0; i < 11; i += 1) {
    const a = (i / 11) * Math.PI * 2 + 0.3 + rand() * 0.2;
    const height = 70 + rand() * 60;
    const geo = new THREE.ConeGeometry(38 + rand() * 30, height, 9, 6);
    const pos = geo.getAttribute('position');
    const colors = new Float32Array(pos.count * 3);
    const line = 0.55 + rand() * 0.15;
    for (let k = 0; k < pos.count; k += 1) {
      const y = pos.getY(k);
      const up = (y + height / 2) / height;
      if (up < 0.98) {
        // Ridges and gullies: push each vertex in or out, more near the foot.
        const j = 1 + (rand() - 0.5) * 0.35 * (1.2 - up);
        pos.setX(k, pos.getX(k) * j);
        pos.setZ(k, pos.getZ(k) * j);
        pos.setY(k, y + (rand() - 0.5) * height * 0.04);
      }
      const snowy = up > line + (rand() - 0.5) * 0.12;
      tint.copy(rockA).lerp(rockB, rand());
      if (snowy) tint.copy(snowCol).multiplyScalar(0.92 + rand() * 0.08);
      colors[k * 3] = tint.r;
      colors[k * 3 + 1] = tint.g;
      colors[k * 3 + 2] = tint.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const peak = new THREE.Mesh(geo, peakMat);
    const d = 150 + rand() * 25;
    peak.position.set(Math.cos(a) * d, height / 2 - 18, Math.sin(a) * d);
    peak.rotation.y = rand() * 3;
    scene.add(peak);
  }

  // ---- clouds: puffs merged into a few soft banks that drift round the sky --
  const puffs: THREE.BufferGeometry[] = [];
  const cloudCount = 10;
  for (let c = 0; c < cloudCount; c += 1) {
    const a = (c / cloudCount) * Math.PI * 2 + rand() * 0.4;
    const d = 120 + rand() * 60;
    const cx = Math.cos(a) * d;
    const cz = Math.sin(a) * d;
    const cy = 62 + rand() * 26;
    const n = 4 + Math.floor(rand() * 4);
    for (let k = 0; k < n; k += 1) {
      const r = 6 + rand() * 7;
      const puff = new THREE.IcosahedronGeometry(r, 1);
      puff.scale(1.4, 0.55, 1);
      puff.translate(cx + (k - n / 2) * 8 + rand() * 4, cy + rand() * 3, cz + (rand() - 0.5) * 8);
      puffs.push(puff);
    }
  }
  const cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.35, flatShading: true, fog: false, transparent: true, opacity: 0.92 });
  const merged = mergeGeometries(puffs);
  for (const p of puffs) p.dispose();
  const clouds = new THREE.Mesh(merged ?? new THREE.BufferGeometry(), cloudMat);
  scene.add(clouds);

  // ---- the day ------------------------------------------------------------
  const ca = new THREE.Color();
  const cb = new THREE.Color();
  const lerpHex = (out: THREE.Color, a: number, b: number, t: number): THREE.Color => out.copy(ca.set(a)).lerp(cb.set(b), t);
  const fogColor = new THREE.Color();
  const sunDir = new THREE.Vector3();
  let dusk = 0;

  let dayNow = 0;
  const setDay = (t: number): void => {
    const day = Math.max(0, Math.min(1, t));
    dayNow = day;
    let k = 0;
    while (k < DAY.length - 2 && day > DAY[k + 1].t) k += 1;
    const a = DAY[k];
    const b = DAY[k + 1];
    const f = (day - a.t) / (b.t - a.t);
    const elev = a.elev + (b.elev - a.elev) * f;
    const az = a.az + (b.az - a.az) * f;
    const dir = sunDir.set(Math.cos(elev) * Math.sin(az), Math.sin(elev), Math.cos(elev) * Math.cos(az) * -1);
    sun.position.copy(dir).multiplyScalar(70);
    sun.target.position.set(0, 0, 0);
    lerpHex(sun.color, a.sun, b.sun, f);
    sun.intensity = a.sunI + (b.sunI - a.sunI) * f;
    lerpHex(hemi.color, a.hemi, b.hemi, f);
    hemi.intensity = a.hemiI + (b.hemiI - a.hemiI) * f;
    lerpHex(skyUniforms.uZenith.value, a.zenith, b.zenith, f);
    lerpHex(skyUniforms.uHorizon.value, a.horizon, b.horizon, f);
    skyUniforms.uSunDir.value.copy(dir);
    skyUniforms.uSunColor.value.copy(sun.color);
    lerpHex(fogColor, a.fog, b.fog, f);
    if (scene.fog instanceof THREE.Fog) scene.fog.color.copy(fogColor);
    if (scene.background instanceof THREE.Color) scene.background.copy(fogColor);
    peakMat.color.set(0xffffff).lerp(fogColor, 0.25);
    // Clouds catch the low sun: white by day, peach and rose towards dusk.
    cloudMat.emissive.copy(fogColor).lerp(sun.color, 0.5);
    cloudMat.color.set(0xffffff).lerp(sun.color, 0.4);
    dusk = smooth(0.7, 0.98, day);
  };
  setDay(0);

  let flicker = 0;
  const animate = (dt: number, time: number): void => {
    flicker += dt;
    clouds.rotation.y = time * 0.004;
    const sway = kit.reducedMotion ? 0.03 : 0.09;
    for (const c of swaying) {
      c.mesh.position.x = c.x + Math.sin(time * 0.9 + c.phase) * sway;
      c.mesh.position.z = c.z + Math.cos(time * 0.7 + c.phase) * sway * 0.6;
    }
    hearthLight.intensity = 5.5 + Math.sin(flicker * 9) * 0.6 + Math.sin(flicker * 23) * 0.4;
    lampMat.emissiveIntensity = dusk * 2.2;
    for (const l of lanternLights) l.intensity = l.visible ? dusk * (5 + Math.sin(time * 7 + l.position.x) * 0.3) : 0;
    pools.forEach((p, i) => {
      rippleOffsets[i] += dt * 0.02;
    });
  };

  const setQuality = (tier: 'low' | 'medium' | 'high'): void => {
    terrain.geometry = groundFor(tier === 'low' ? 150 : 220);
    const shadow = tier === 'high' ? 2048 : tier === 'medium' ? 1536 : 1024;
    if (sun.shadow.mapSize.x !== shadow) {
      sun.shadow.mapSize.set(shadow, shadow);
      if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    }
    const pinesShown = tier === 'low' ? 140 : tier === 'medium' ? 240 : 340;
    pines.count = pinesUpTo[Math.min(pinesUpTo.length, pinesShown) - 1] ?? 0;
    const tuftsShown = tier === 'low' ? 300 : tier === 'medium' ? 700 : 1200;
    tufts.count = tuftsUpTo[Math.min(tuftsUpTo.length, tuftsShown) - 1] ?? 0;
    lanternLights.forEach((l, i) => { l.visible = i < (tier === 'low' ? 2 : 4); });
  };
  setQuality(kit.quality);

  return {
    crowns: crownSpheres,
    setQuality,
    height: terrainHeight,
    pools,
    yuzu,
    maples,
    hearth: { x: hearthX, z: hearthZ, stones: hearthStones, light: hearthLight },
    gate,
    obstacles,
    bounds: BOUNDS,
    waterLevel: WATER_LEVEL,
    setDay,
    dayNow: () => dayNow,
    animate,
    sun,
  };
}
