// Capybara Springs: look after a mountain hot spring for one autumn day.
//
// Pick yuzu and float them in the pools, carry warm stones from the hearth
// to the rims, and rake away the maple leaves that drift in. The nicer the
// spring, the more capybaras wander in. Every run ends with a picture of the
// spring at dusk. Welcome six guests by dusk for a good day, or twelve and the
// day hurries on to that picture early, with a full spring in it. Let every
// pool go cold and the guests go home: the day is lost, and ends early with a
// picture of an empty spring. A keeper who does nothing loses that way in
// under two minutes.
//
// Stage two adds what pushes back: snow monkeys that come down off the ridge
// to steal floating fruit (shoo them with the rake or a hurried rush), cold
// winds off the peak that knock warmth out of every pool and the hearth fire
// (a pool kept very warm loses only half), and the fire itself, which burns
// down through the day and roars again when fed the leaves the keeper rakes
// up. A roaring fire heats stones faster and hotter. The opening teaches each
// job in turn with a column of light over where to go next; monkeys come
// after the third guest, the cold winds after the fifth, and the ninth guest
// brings the evening chill, the peak of the day.
//
// This file is the rules of the run. The valley is in world.ts, the pools in
// spring.ts, the guests in capybaras.ts, leaves in leaves.ts, the keeper in
// keeper.ts, sound in audio.ts, effects in fx.ts and the HUD drawing in overlay.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { buildHerd, type HerdEvents } from './capybaras';
import { buildFire, ROARING } from './fire';
import { buildFx } from './fx';
import { buildKeeper, type Carry } from './keeper';
import { buildLeaves } from './leaves';
import { buildTroop, type MonkeyEvents, type MonkeyMark } from './macaques';
import { clearOverlay, drawOverlay, type PoolTag } from './overlay';
import { buildSpring, MAX_FRUIT } from './spring';
import { buildWorld } from './world';

type Phase = 'play' | 'sunset' | 'photo' | 'over';

const GOAL = 12;
/** Guests by dusk that make the day a good one. */
const ENOUGH = 6;
/** Below this average warmth the spring is going cold... */
const COLD_LINE = 0.15;
/** ...and after this many seconds of it the guests give up and go home. */
const COLD_GRACE = 15;
/** How long the finished picture is held before the results. */
const PHOTO_SETTLE = 1.6;
const PHOTO_HOLD = 4.6;
const CAPACITY = 4;
const SPEED = 4.3;
const HURRY_SPEED = 7.5;
const HURRY_TIME = 0.6;
const HURRY_RECHARGE = 1.6;
const RAKE_REACH = 1.8;
const RAKE_EVERY = 0.22;
const START_WARMTH = 0.75;
const COOLING = 0.0068;
const REACH_TREE = 2.3;
const REACH_HEARTH = 2.7;
const REACH_POOL = 1.9;

const SACK = 24;
const SHOO_REACH = 2.4;
const HURRY_SHOO = 1.8;

interface Tuning {
  cooling: number;
  day: number;
  stealEvery: number;
  monkeyGap: number;
  monkeyMax: number;
  chill: number;
  burn: number;
  warn: number;
  windGap: number;
}
const GENTLE: Tuning = { cooling: 0.88, day: 420, stealEvery: 5.5, monkeyGap: 55, monkeyMax: 2, chill: 0.1, burn: 0.003, warn: 14, windGap: 85 };
const STEADY: Tuning = { cooling: 1, day: 380, stealEvery: 3.8, monkeyGap: 40, monkeyMax: 2, chill: 0.16, burn: 0.004, warn: 11, windGap: 70 };
const BRISK: Tuning = { cooling: 1.18, day: 340, stealEvery: 2.7, monkeyGap: 30, monkeyMax: 3, chill: 0.22, burn: 0.005, warn: 8, windGap: 58 };
const tuningFor = (id: string): Tuning => (id === 'gentle' ? GENTLE : id === 'brisk' ? BRISK : STEADY);

// The opening: each job once, in order, with a column of light over where to go.
const LESSONS: string[] = [
  'pick a yuzu from a tree',
  'tip the yuzu into a pool',
  'take a warm stone from the hearth',
  'set the stone on a pool rim',
  'hold Rake to sweep up leaves',
  'feed the leaves to the hearth fire',
];

const minutes = (s: number): string => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 16 / 9, 0.1, 900);
  kit.renderer.toneMappingExposure = 1.0;

  const world = buildWorld(kit, scene);
  const spring = buildSpring(kit, scene, world);
  const leaves = buildLeaves(kit, scene, world);
  const herd = buildHerd(kit, scene, world);
  const fx = buildFx(kit, scene);
  const fire = buildFire(kit, scene, world);
  const troop = buildTroop(kit, scene, world);
  const sound = createSound(kit);
  const keeper = buildKeeper(kit);
  scene.add(keeper.group);

  // ---- run state ----------------------------------------------------------
  const start = new THREE.Vector3(0, 0, 15);
  const player = new THREE.Vector3().copy(start);
  const velocity = new THREE.Vector3();
  const focus = new THREE.Vector3();
  const camPos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const soaking: number[] = world.pools.map(() => 0);
  let facing = Math.PI;
  let camYaw = 0;
  let camPitch = 0.42;
  let phase: Phase = 'play';
  let phaseTime = 0;
  let time = 0;
  let clock = 0;
  let day = 0;
  let score = 0;
  let progress = 0;
  let won = false;
  let basket: Carry[] = [];
  let hurry = 0;
  let hurryCharge = 1;
  let rakeIn = 0;
  let arriveIn = 3;
  let gustIn = 40;
  let leafDebt = 0;
  let cooling = COOLING;
  let snow = false;
  let prompt = '';
  let walkAmount = 0;
  let raked = 0;
  let fruitFloated = 0;
  let stonesCarried = 0;
  let endTitle = '';
  let endReason = '';
  let started = false;
  let waiting = 0;
  let warnedCold = false;
  let tune: Tuning = STEADY;
  let sack = 0;
  let fed = 0;
  let hotInBasket = 0;
  let stonesPlaced = 0;
  let shooed = 0;
  let stolen = 0;
  let lesson = 0;
  let monkeyIn = 0;
  let monkeysOn = false;
  let windIn = 0;
  let windOn = false;
  let warnLeft = -1;
  let blowLeft = 0;
  let bigWind = false;
  let peaked = false;
  let bounce = 0;
  let sackFullSaid = false;
  const monkeyTags: MonkeyMark[] = [];
  let coldFor = 0;
  let wentCold = false;
  let camDist = 8.5;
  let camLift = 0;
  let quality = kit.quality;
  let guideX = 0;
  let guideZ = 0;
  let guideOn = false;
  let guideName = '';

  const niceness = (): number => {
    let sum = 0;
    for (let i = 0; i < spring.pools.length; i += 1) sum += spring.comfort(i);
    return 0.8 * (sum / spring.pools.length) + 0.2 * (1 - Math.min(leaves.ground(), 40) / 40);
  };
  const needFor = (guests: number): number => 0.22 + 0.022 * guests;
  const warmth = (): number => {
    let sum = 0;
    for (const p of spring.pools) sum += p.warmth;
    return sum / spring.pools.length;
  };

  const events: HerdEvents = {
    choosePool(exclude) {
      let best = 0;
      let bestScore = -1;
      for (let i = 0; i < spring.pools.length; i += 1) {
        if (i === exclude) continue;
        const s = spring.comfort(i) - spring.pools[i].guests * 0.08 + Math.random() * 0.05;
        if (s > bestScore) { bestScore = s; best = i; }
      }
      return exclude >= 0 && bestScore < spring.comfort(exclude) - spring.pools[exclude].guests * 0.08 ? exclude : best;
    },
    comfort: (i) => spring.comfort(i),
    eat(i) {
      const ok = spring.eatFruit(i);
      if (ok && phase === 'play') sound.play('pick');
      return ok;
    },
    heart(x, y, z) {
      fx.heart(x, y, z);
      if (phase === 'play') score += 2;
    },
    squeak() { sound.play('squeak'); },
  };

  const monkeyEvents: MonkeyEvents = {
    fruitiest() {
      let best = -1;
      for (let i = 0; i < spring.pools.length; i += 1) if (spring.pools[i].fruit > 0 && (best < 0 || spring.pools[i].fruit > spring.pools[best].fruit)) best = i;
      return best;
    },
    steal(i) { return phase === 'play' && spring.eatFruit(i); },
    stole(x, y, z) {
      stolen += 1;
      fx.splash(x, y, z, 0xffd23f, 4);
      sound.play('chatter');
    },
  };

  // Scare off any monkey in reach; fruit it was holding goes back in the pool.
  const shooAt = (x: number, z: number, reach: number): void => {
    const gone = troop.shoo(x, z, reach);
    if (gone.length === 0) return;
    let back = 0;
    for (const g of gone) {
      shooed += 1;
      score += 15;
      fx.splash(g.x, player.y + 0.8, g.z, 0xffffff, 8);
      fx.flash(g.x, player.y + 1.5, g.z, 0xfff0d0, 5);
      if (g.pool >= 0) for (let k = 0; k < g.fruit; k += 1) { if (spring.pools[g.pool].fruit < MAX_FRUIT) { spring.addFruit(g.pool); back += 1; } }
    }
    sound.play('shoo');
    bounce = 1;
    hud.say(back > 0 ? `Shoo! The monkey drops ${back} yuzu back into the pool.` : 'Shoo! Off it goes, over the fence.', 2.5);
  };

  // What is holding the next guest back, in a sentence.
  const hint = (): string => {
    let cold = 0;
    let bare = 0;
    let leafy = 0;
    for (let i = 1; i < spring.pools.length; i += 1) {
      if (spring.pools[i].warmth < spring.pools[cold].warmth) cold = i;
      if (spring.pools[i].fruit < spring.pools[bare].fruit) bare = i;
      if (spring.pools[i].leaves > spring.pools[leafy].leaves) leafy = i;
    }
    const fruitIn = spring.pools.reduce((n, p) => n + p.fruit, 0);
    if (troop.thieves() > 0) return 'A monkey is stealing the floating yuzu. Rake at it or hurry into it to shoo it away.';
    if (troop.active() > 0 && fruitIn > 0) return 'A monkey is after the floating yuzu. Rake at it or hurry into it to shoo it away.';
    if (fire.level() < 0.3) return 'The hearth fire is low, so stones warm slowly. Rake up leaves and feed them to it.';
    if (spring.pools[cold].warmth < 0.6) return `Guests are waiting for warmer water. The ${world.pools[cold].name.toLowerCase()} needs warm stones.`;
    if (spring.pools[bare].fruit < 2) return `The ${world.pools[bare].name.toLowerCase()} could use some floating yuzu.`;
    if (spring.pools[leafy].leaves > 2) return `Leaves are floating in the ${world.pools[leafy].name.toLowerCase()}. Rake them out from the rim.`;
    if (leaves.ground() > 12) return 'The paths are covered in leaves. A good rake would tidy the place up.';
    return 'Keep every pool warm, fruity and tidy, and more guests will come.';
  };

  const useWord = (input: InputState): string => (input.device === 'touch' ? 'Carry' : input.device === 'gamepad' ? 'X' : 'E');
  const rakeWord = (input: InputState): string => (input.device === 'touch' ? 'Rake' : input.device === 'gamepad' ? 'right trigger' : 'F or left click');

  // What the Carry action would do here, and where.
  type Target = { kind: 'tree' | 'hearth' | 'pool' | 'none'; index: number };
  const target = (): Target => {
    // A tree with fruit in reach comes first while the basket has room, so a
    // keeper filling the basket under a tree near a pool keeps picking.
    if (basket.length < CAPACITY) {
      for (let i = 0; i < world.yuzu.length; i += 1) {
        const t = world.yuzu[i];
        if (spring.treeFruit(i) > 0 && Math.hypot(player.x - t.x, player.z - t.z) < REACH_TREE) return { kind: 'tree', index: i };
      }
    }
    if (basket.length > 0) {
      for (let i = 0; i < world.pools.length; i += 1) {
        const p = world.pools[i];
        if (Math.hypot(player.x - p.x, player.z - p.z) < p.r + REACH_POOL) return { kind: 'pool', index: i };
      }
    }
    if (basket.length < CAPACITY || sack > 0) {
      if (Math.hypot(player.x - world.hearth.x, player.z - world.hearth.z) < REACH_HEARTH) return { kind: 'hearth', index: 0 };
    }
    if (basket.length < CAPACITY) {
      for (let i = 0; i < world.yuzu.length; i += 1) {
        const t = world.yuzu[i];
        if (Math.hypot(player.x - t.x, player.z - t.z) < REACH_TREE) return { kind: 'tree', index: i };
      }
    }
    return { kind: 'none', index: -1 };
  };

  const describe = (t: Target, input: InputState): string => {
    const key = useWord(input);
    if (t.kind === 'pool') return `${key}: tip your basket into the ${world.pools[t.index].name.toLowerCase()}`;
    if (t.kind === 'hearth') {
      const stone = spring.readyStones() > 0 ? (fire.level() >= ROARING ? 'take a hot stone' : 'take a warm stone') : '';
      if (sack > 0) return `${key}: feed ${sack} leaves to the fire${stone ? ` and ${stone}` : ''}`;
      return stone ? `${key}: ${stone}` : 'The stones are still warming. Feed the fire to speed them up.';
    }
    if (t.kind === 'tree') return spring.treeFruit(t.index) > 0 ? `${key}: pick a yuzu` : 'This tree is bare. Fruit grows back soon.';
    return '';
  };

  const doUse = (t: Target): void => {
    if (t.kind === 'tree') {
      if (spring.pickFruit(t.index)) {
        basket.push('fruit');
        sound.play('pick');
        const tr = world.yuzu[t.index];
        fx.splash(tr.x, world.height(tr.x, tr.z) + 2.2, tr.z, 0xa8d06a, 5);
        fx.flash(tr.x, world.height(tr.x, tr.z) + 2.4, tr.z, 0xffd870, 3);
        bounce = 1;
      } else sound.play('nope');
    } else if (t.kind === 'hearth') {
      const hy = world.height(world.hearth.x, world.hearth.z);
      let did = false;
      if (sack > 0) {
        fire.feed(sack);
        fed += sack;
        score += sack;
        sound.play('stoke');
        fx.splash(world.hearth.x, hy + 1.0, world.hearth.z, 0xffb050, Math.min(16, 6 + sack));
        fx.flash(world.hearth.x, hy + 1.6, world.hearth.z, 0xff9a3a, 14);
        hud.say(fire.level() >= ROARING ? 'The fire roars. Stones from it now come out hot.' : 'The fire takes the leaves and burns brighter.', 2.5);
        sack = 0;
        sackFullSaid = false;
        did = true;
      }
      if (basket.length < CAPACITY && spring.takeStone()) {
        basket.push('stone');
        if (fire.level() >= ROARING) hotInBasket += 1;
        stonesCarried += 1;
        sound.play('stone');
        fx.splash(world.hearth.x, hy + 0.6, world.hearth.z, 0xffa060, 6);
        if (!did) fx.flash(world.hearth.x, hy + 1.2, world.hearth.z, 0xff7a2a, 4);
        did = true;
      }
      if (did) bounce = 1;
      else sound.play('nope');
    } else if (t.kind === 'pool') {
      const i = t.index;
      const site = world.pools[i];
      const keep: Carry[] = [];
      let fruit = 0;
      let stones = 0;
      let hot = 0;
      for (const item of basket) {
        if (item === 'stone') { const h = hotInBasket > 0; if (h) { hotInBasket -= 1; hot += 1; } spring.addStone(i, h); stones += 1; } else if (spring.pools[i].fruit < MAX_FRUIT) { spring.addFruit(i); fruit += 1; } else keep.push(item);
      }
      basket = keep;
      hotInBasket = 0;
      fruitFloated += fruit;
      stonesPlaced += stones;
      score += fruit * 5 + stones * 8 + hot * 4;
      if (fruit + stones > 0) bounce = 1;
      const ax = site.x + (player.x - site.x) * 0.7;
      const az = site.z + (player.z - site.z) * 0.7;
      if (stones > 0) { sound.play('hiss'); fx.splash(site.cairnX, world.waterLevel + 0.6, site.cairnZ, 0xffffff, 14); fx.flash(site.cairnX, world.waterLevel + 1.2, site.cairnZ, 0xff8a3a, hot > 0 ? 10 : 6); }
      if (fruit > 0) { sound.play('plop'); fx.splash(ax, world.waterLevel + 0.1, az, 0xbfeee6, 8); fx.flash(ax, world.waterLevel + 1, az, 0xffe08a, 4); }
      if (keep.length > 0) kit.hud.say('That pool has all the fruit it can hold. Try another.', 3);
      else if (stones > 0 && fruit === 0) kit.hud.say(hot > 0 ? `Hot stones: the ${site.name.toLowerCase()} steams right up.` : `The ${site.name.toLowerCase()} steams up.`, 2);
    } else {
      sound.play('nope');
    }
    keeper.showBasket(basket);
  };

  // ---- camera ---------------------------------------------------------------
  const scenic = { pos: new THREE.Vector3(15, 9.5, 21), at: new THREE.Vector3(-1, 0.2, -2) };
  const ray = new THREE.Vector3();
  const toCrown = new THREE.Vector3();
  // How far the camera can sit behind the focus before a tree crown is in the way.
  const clearDistance = (pitch: number, yaw: number, want: number): number => {
    ray.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
    let best = want;
    for (const c of world.crowns) {
      toCrown.set(focus.x - c.x, focus.y - c.y, focus.z - c.z);
      const b = toCrown.dot(ray);
      const cc = toCrown.lengthSq() - c.r * c.r;
      if (cc < 0) continue; // the keeper is under this crown: no distance helps
      const disc = b * b - cc;
      if (disc <= 0) continue;
      const hit = -b - Math.sqrt(disc);
      if (hit > 0 && hit < best + 0.5) best = Math.min(best, hit - 0.5);
    }
    return Math.max(2.2, best);
  };
  const placeCamera = (dt: number, snap: boolean): void => {
    focus.lerp(look.set(player.x, player.y + 1.3, player.z), snap ? 1 : Math.min(1, dt * 8));
    // A tree crown between the camera and the keeper: first rise over it,
    // and only if that is not enough come in front of it. Move out of the way
    // quickly and ease back once it is clear.
    let wantLift = 0;
    let want = clearDistance(camPitch, camYaw, 8.5);
    if (want < 6.5) {
      let bestLift = 0;
      let bestDist = want;
      for (let lift = 0.15; lift <= 0.9 && bestDist < 6.5; lift += 0.15) {
        const d = clearDistance(Math.min(1.4, camPitch + lift), camYaw, 8.5);
        if (d > bestDist + 0.3) { bestDist = d; bestLift = lift; }
      }
      wantLift = bestLift;
      want = bestDist;
    }
    const ease = (from: number, to: number, closer: boolean): number => from + (to - from) * Math.min(1, dt * (closer ? 10 : 2.5));
    camLift = snap ? wantLift : ease(camLift, wantLift, wantLift > camLift);
    const pitch = Math.min(1.4, camPitch + camLift);
    const allowed = clearDistance(pitch, camYaw, 8.5);
    camDist = snap ? allowed : ease(camDist, allowed, allowed < camDist);
    const distance = camDist;
    const flat = Math.cos(pitch) * distance;
    camPos.set(focus.x + Math.sin(camYaw) * flat, focus.y + Math.sin(pitch) * distance, focus.z + Math.cos(camYaw) * flat);
    const floor = world.height(camPos.x, camPos.z) + 0.7;
    if (camPos.y < floor) camPos.y = floor;
    if (camPos.y < world.waterLevel + 0.7) camPos.y = world.waterLevel + 0.7;
    camera.position.copy(camPos);
    camera.lookAt(focus);
  };
  // The picture is fitted to the three pools for the view it is taken in: from
  // the south-east in a wide view, from the east and higher on an upright
  // phone, where the pools are stacked down the frame, and pulled back until
  // every rim sits inside the frame with room for the caption below.
  const fitCam = new THREE.PerspectiveCamera(55, 1, 0.1, 900);
  const rim: THREE.Vector3[] = [];
  for (const p of world.pools) for (let k = 0; k < 8; k += 1) rim.push(new THREE.Vector3(p.x + Math.cos((k / 8) * Math.PI * 2) * (p.r + 0.6), world.waterLevel + 0.4, p.z + Math.sin((k / 8) * Math.PI * 2) * (p.r + 0.6)));
  const fitDir = new THREE.Vector3();
  // Turn from the pools to the centre of the picture's window, which is not
  // the centre of the screen when the kit keeps room at one edge.
  const aim = { x: 0, y: 0 };
  const aimAt = (cam: THREE.PerspectiveCamera, at: THREE.Vector3): void => {
    cam.lookAt(at);
    cam.rotateY(aim.x);
    cam.rotateX(aim.y);
  };
  const ndc = new THREE.Vector3();
  const fitScenic = (): void => {
    const upright = camera.aspect < 0.85;
    const fov = upright ? 66 : 55;
    if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
    fitCam.fov = fov;
    fitCam.aspect = camera.aspect;
    fitCam.updateProjectionMatrix();
    scenic.at.set(-0.3, 0, -2.4);
    fitDir.set(upright ? 1 : 0.6, upright ? 1.25 : 0.38, upright ? 0.42 : 0.86).normalize();
    // The window of the picture: inside the cream frame drawn in the free
    // area (see overlay.ts), and above the caption on its lower edge.
    const lay = kit.hud.layout();
    const margin = lay.shape === 'upright' ? 8 : 12;
    const W = Math.max(1, lay.width);
    const H = Math.max(1, lay.height);
    const left = (2 * (lay.free.left + margin + 30)) / W - 1;
    const right = (2 * (lay.free.right - margin - 30)) / W - 1;
    const top = 1 - (2 * (lay.free.top + margin + 30)) / H;
    const bottom = 1 - (2 * (lay.free.bottom - margin - 24 - 46)) / H;
    const lim = { l: Math.min(-0.2, left), r: Math.max(0.2, right), t: Math.max(0.2, top), b: Math.min(-0.1, bottom) };
    const half = Math.tan(THREE.MathUtils.degToRad(fov / 2));
    aim.x = Math.atan(((lim.l + lim.r) / 2) * half * camera.aspect);
    aim.y = -Math.atan(((lim.t + lim.b) / 2) * half);
    let near = 8;
    let far = 120;
    for (let it = 0; it < 18; it += 1) {
      const d = (near + far) / 2;
      fitCam.position.copy(scenic.at).addScaledVector(fitDir, d);
      aimAt(fitCam, scenic.at);
      fitCam.updateMatrixWorld();
      let fits = true;
      for (const r of rim) {
        ndc.copy(r).project(fitCam);
        if (ndc.x < lim.l || ndc.x > lim.r || ndc.y < lim.b || ndc.y > lim.t) { fits = false; break; }
      }
      if (fits) far = d; else near = d;
    }
    scenic.pos.copy(scenic.at).addScaledVector(fitDir, far);
    const floor = Math.max(world.height(scenic.pos.x, scenic.pos.z), world.waterLevel) + 1.5;
    if (scenic.pos.y < floor) scenic.pos.y = floor;
  };
  const placeScenic = (dt: number, k: number): void => {
    fitScenic();
    camPos.copy(camera.position).lerp(scenic.pos, Math.min(1, dt * 1.5 * k));
    camera.position.copy(camPos);
    focus.lerp(scenic.at, Math.min(1, dt * 1.5 * k));
    aimAt(camera, focus);
  };
  const snapScenic = (): void => {
    fitScenic();
    camera.position.copy(scenic.pos);
    focus.copy(scenic.at);
    aimAt(camera, focus);
  };
  // The kit's read-outs and notices are put away for the picture.
  const clearReadouts = (): void => {
    hud.objective('');
    for (const id of ['warmth', 'fire', 'cozy', 'day']) hud.meter(id, '', null);
    for (const id of ['guests', 'basket', 'sack', 'wind', 'cold']) hud.counter(id, '', null);
    hud.say('');
  };
  const soakingNow = (): number => soaking.reduce((n, k) => n + k, 0);
  // The words of the end, written when the shutter fires, from what is in the picture.
  const writeEnd = (): void => {
    const n = herd.count();
    const inWater = soakingNow();
    const welcomed = `${n} capybara${n === 1 ? '' : 's'}`;
    const soak = inWater === n ? '' : ` ${inWater} ${inWater === 1 ? 'is' : 'are'} soaking in the picture.`;
    if (wentCold) {
      won = false;
      endTitle = 'The spring went cold';
      endReason = `Every pool went cold, so the guests went home. You welcomed ${welcomed} before it did.`;
    } else if (n >= GOAL) {
      won = true;
      endTitle = 'A full spring at dusk';
      endReason = `All twelve guests welcomed by ${minutes(time)}.${soak} The picture of the spring goes on the wall.`;
    } else if (n >= ENOUGH) {
      won = true;
      endTitle = n >= 9 ? 'A lively spring at dusk' : 'A cozy spring at dusk';
      endReason = `The sun set after welcoming ${welcomed}.${soak} The picture of the spring goes on the wall.`;
    } else {
      won = false;
      endTitle = 'A quiet spring at dusk';
      endReason = n === 0
        ? `The sun set over three empty pools. ${ENOUGH} guests would have made a good day.`
        : `The sun set after welcoming ${welcomed}. ${ENOUGH} would have made a good day.`;
    }
  };

  // ---- the living world, shared by play and the menus ----------------------
  const live = (dt: number, playing: boolean): void => {
    clock += dt;
    world.animate(dt, clock);
    herd.soaking(soaking);
    spring.pools.forEach((p, i) => { p.guests = soaking[i]; p.leaves = leaves.inPool(i); });
    spring.update(dt, clock, playing ? cooling * (1 + day * 0.4) : 0, fire.reheat());
    fire.update(dt, clock, playing ? tune.burn * (1 + day * 0.5) : 0);
    herd.update(dt, clock, player.x, player.z, events);
    troop.update(dt, clock, tune.stealEvery, monkeyEvents);
    leaves.update(dt, clock, 0.35 + Math.sin(clock * 0.2) * 0.25);
    fx.dusk(Math.max(0, Math.min(1, (world.dayNow() - 0.62) / 0.3)));
    fx.update(dt);
    const near = Math.max(0, 1 - Math.hypot(player.x - world.hearth.x, player.z - world.hearth.z) / 12);
    sound.hearth(playing ? near * (0.3 + fire.level()) : 0.15);
  };

  const finish = (): void => {
    phase = 'over';
    fx.beacon(0, 0, 0, false);
    fx.flurry(0);
    sound.gale(0);
    clearReadouts();
    sound.play(won ? 'win' : 'lose');
    const results = [
      { label: 'Guests welcomed', value: `${herd.count()} of ${GOAL}` },
      { label: 'Soaking in the picture', value: String(soakingNow()) },
      { label: 'Time', value: minutes(time) },
      { label: 'Yuzu floated', value: String(fruitFloated) },
      { label: 'Warm stones carried', value: String(stonesCarried) },
      { label: 'Leaves raked', value: String(raked) },
      { label: 'Monkeys shooed', value: `${shooed} (${stolen} yuzu lost)` },
    ];
    kit.end({ won, title: endTitle, reason: endReason, results });
  };

  const hud = kit.hud;

  // The column of light over where the current lesson wants the keeper.
  // It is also named, with the action for the device, in an arrow at the edge
  // of the view while the place is out of sight.
  const placeBeacon = (input: InputState): void => {
    let x = 0;
    let z = 0;
    let show = lesson < LESSONS.length;
    let name = '';
    if (lesson === 0) {
      let best = Infinity;
      world.yuzu.forEach((t, i) => {
        const d = Math.hypot(t.x - player.x, t.z - player.z);
        if (spring.treeFruit(i) > 0 && d < best) { best = d; x = t.x; z = t.z; }
      });
      if (best === Infinity) show = false;
      name = 'Yuzu tree';
    } else if (lesson === 1 || lesson === 3) {
      let best = Infinity;
      for (const p of world.pools) {
        const d = Math.hypot(p.x - player.x, p.z - player.z);
        if (d < best) { best = d; x = lesson === 3 ? p.cairnX : p.x; z = lesson === 3 ? p.cairnZ : p.z; name = p.name; }
      }
    } else if (lesson === 2 || lesson === 5) {
      x = world.hearth.x;
      z = world.hearth.z;
      name = 'Hearth';
      if (lesson === 5 && sack === 0) show = false;
    } else show = false;
    fx.beacon(x, z, Math.max(world.height(x, z), world.waterLevel), show);
    guideOn = show;
    guideX = x;
    guideZ = z;
    guideName = `${name}: ${input.device === 'touch' ? 'tap' : 'press'} ${useWord(input)}`;
  };
  const applyQuality = (): void => {
    quality = kit.quality;
    world.setQuality(quality);
    fx.setQuality(quality);
    spring.setQuality(quality);
  };
  const tags: PoolTag[] = world.pools.map((p) => ({ x: p.x, y: 1.6, z: p.z, warmth: 0, fruit: 0, leaves: 0, guests: 0, near: false }));

  const game: Game = {
    scene,
    camera,
    start(options: RunOptions) {
      snow = options.season === 'snow';
      tune = tuningFor(options.difficulty);
      cooling = COOLING * tune.cooling * (snow ? 1.3 : 1);
      sack = 0;
      fed = 0;
      coldFor = 0;
      wentCold = false;
      camDist = 8.5;
      camLift = 0;
      guideOn = false;
      if (camera.fov !== 55) { camera.fov = 55; camera.updateProjectionMatrix(); }
      kit.renderer.toneMappingExposure = 1.0;
      hotInBasket = 0;
      stonesPlaced = 0;
      shooed = 0;
      stolen = 0;
      lesson = 0;
      monkeyIn = 0;
      monkeysOn = false;
      windIn = 0;
      windOn = false;
      warnLeft = -1;
      blowLeft = 0;
      bigWind = false;
      peaked = false;
      bounce = 0;
      sackFullSaid = false;
      troop.reset();
      fire.reset(0.55);
      sound.gale(0);
      hud.counter('wind', '', null);
      started = true;
      phase = 'play';
      phaseTime = 0;
      time = 0;
      day = 0;
      score = 0;
      progress = 0;
      won = false;
      basket = [];
      hurry = 0;
      hurryCharge = 1;
      rakeIn = 0;
      arriveIn = 2.5;
      gustIn = 35;
      leafDebt = 0;
      waiting = 0;
      warnedCold = false;
      prompt = '';
      raked = 0;
      fruitFloated = 0;
      stonesCarried = 0;
      player.copy(start);
      player.y = world.height(player.x, player.z);
      velocity.set(0, 0, 0);
      facing = Math.PI;
      camYaw = 0;
      camPitch = 0.42;
      spring.reset(START_WARMTH);
      leaves.reset();
      leaves.spawn(14);
      herd.reset();
      fx.reset();
      keeper.showBasket(basket);
      world.setDay(0);
      placeCamera(0, true);
      hud.crosshair(false);
      hud.say(snow
        ? 'First snow in the hills: the pools cool faster today. Start by picking a yuzu from the glowing tree.'
        : 'Welcome six guests by dusk, twelve to fill the spring. Start by picking a yuzu from the glowing tree.', 6);
    },
    update(dt: number, input: InputState) {
      time += dt;
      if (kit.quality !== quality) applyQuality();
      if (phase === 'play') {
        day = Math.min(1, time / tune.day);
        world.setDay(day);

        // Turn the camera, move relative to it.
        camYaw -= input.look.x;
        camPitch = Math.max(0.12, Math.min(1.2, camPitch - input.look.y));
        const wantX = -Math.sin(camYaw) * input.move.y + Math.cos(camYaw) * input.move.x;
        const wantZ = -Math.cos(camYaw) * input.move.y - Math.sin(camYaw) * input.move.x;
        const amount = Math.min(1, Math.hypot(wantX, wantZ));
        hurryCharge = Math.min(1, hurryCharge + dt / HURRY_RECHARGE);
        if (input.pressed('dash') && hurryCharge >= 1 && amount > 0.1) { hurry = HURRY_TIME; hurryCharge = 0; sound.play('step'); fx.splash(player.x, player.y + 0.1, player.z, 0xe9dfc0, 5); }
        hurry = Math.max(0, hurry - dt);
        if (hurry > 0) shooAt(player.x, player.z, HURRY_SHOO);
        const raking = input.held('primary');
        const speed = (hurry > 0 ? HURRY_SPEED : SPEED) * (raking ? 0.55 : 1);
        const tx = amount > 0.01 ? (wantX / Math.max(1, Math.hypot(wantX, wantZ))) * speed : 0;
        const tz = amount > 0.01 ? (wantZ / Math.max(1, Math.hypot(wantX, wantZ))) * speed : 0;
        velocity.x += (tx - velocity.x) * Math.min(1, dt * 12);
        velocity.z += (tz - velocity.z) * Math.min(1, dt * 12);
        player.x += velocity.x * dt;
        player.z += velocity.z * dt;
        for (const o of world.obstacles) {
          const dx = player.x - o.x;
          const dz = player.z - o.z;
          const d = Math.hypot(dx, dz);
          const min = o.r + 0.35;
          if (d < min && d > 0.0001) { player.x = o.x + (dx / d) * min; player.z = o.z + (dz / d) * min; }
        }
        const r = Math.hypot(player.x, player.z);
        if (r > world.bounds) { player.x *= world.bounds / r; player.z *= world.bounds / r; }
        player.y = world.height(player.x, player.z);
        const moving = Math.hypot(velocity.x, velocity.z);
        if (moving > 0.3) {
          const want = Math.atan2(velocity.x, velocity.z);
          let turn = want - facing;
          while (turn > Math.PI) turn -= Math.PI * 2;
          while (turn < -Math.PI) turn += Math.PI * 2;
          facing += turn * Math.min(1, dt * 12);
        }
        walkAmount = Math.min(1, moving / SPEED);

        // Rake.
        const aheadX = player.x + Math.sin(facing) * 1.1;
        const aheadZ = player.z + Math.cos(facing) * 1.1;
        rakeIn -= dt;
        if (raking && rakeIn <= 0) {
          rakeIn = RAKE_EVERY;
          const caught = leaves.rake(aheadX, aheadZ, RAKE_REACH);
          sound.play('rake');
          if (caught > 0) {
            raked += caught;
            score += caught;
            sack = Math.min(SACK, sack + caught);
            fx.splash(aheadX, player.y + 0.2, aheadZ, 0xe8a060, Math.min(6, caught + 1));
            fx.flash(aheadX, player.y + 0.8, aheadZ, 0xffb060, 1.5 + Math.min(3, caught));
            if (sack >= SACK && !sackFullSaid) { sackFullSaid = true; hud.say('Your leaf sack is full. Feed it to the hearth fire.', 3); }
          }
          shooAt(aheadX, aheadZ, SHOO_REACH);
        }
        fx.ring.visible = raking;
        fx.ring.position.set(aheadX, Math.max(world.height(aheadX, aheadZ), world.waterLevel) + 0.06, aheadZ);
        fx.ring.scale.setScalar(RAKE_REACH);
        fx.ringMaterial.opacity = raking ? 0.35 + Math.sin(clock * 12) * 0.1 : 0;

        // Carry.
        const t = target();
        const words = describe(t, input);
        if (words !== prompt) { prompt = words; if (words) hud.say(words, 2.5); }
        if (input.pressed('use')) doUse(t);

        // The day presses on: leaves fall faster, and gusts bring flurries.
        leafDebt += dt * (0.12 + day * 0.35 + herd.count() * 0.015) * (snow ? 1.15 : 1);
        if (leafDebt >= 1) { const n = Math.floor(leafDebt); leaves.spawn(n); leafDebt -= n; }
        gustIn -= dt;
        if (gustIn <= 0) {
          gustIn = 32 + Math.random() * 18 - day * 10;
          leaves.spawn(8 + Math.floor(day * 10));
          hud.say('A gust shakes the maples. Leaves are coming down.', 3);
        }

        // Snow monkeys, from the third guest on.
        const guests = herd.count();
        if (!monkeysOn && (guests >= 3 || time > 85)) {
          monkeysOn = true;
          monkeyIn = 0;
          hud.say('A snow monkey is coming down off the ridge for your yuzu. Rake at it or hurry into it to shoo it.', 5);
          sound.play('warn');
        }
        if (monkeysOn) {
          monkeyIn -= dt;
          const cap = Math.min(tune.monkeyMax, guests >= 9 ? 3 : guests >= 6 ? 2 : 1);
          if (monkeyIn <= 0) {
            monkeyIn = tune.monkeyGap * (0.8 + Math.random() * 0.4) * (1 - day * 0.3);
            if (troop.active() < cap) { troop.spawn(); sound.play('chatter'); }
          }
        }

        // Cold winds off the peak, from the fifth guest on: warned, then they hit.
        if (!windOn && (guests >= 5 || time > 150)) { windOn = true; windIn = 4; }
        if (!peaked && guests >= 9) {
          // The evening chill: the strongest wind of the day and the whole troop.
          peaked = true;
          bigWind = true;
          warnLeft = tune.warn + 4;
          windIn = tune.windGap;
          troop.spawn();
          sound.play('warn');
          hud.say(`The evening chill is coming: the coldest wind of the day in ${Math.ceil(warnLeft)} s, and the monkeys are bold. Warm every pool now.`, 6);
        }
        if (windOn && warnLeft < 0) {
          windIn -= dt;
          if (windIn <= 0) {
            warnLeft = tune.warn;
            windIn = tune.windGap * (0.85 + Math.random() * 0.3);
            sound.play('warn');
            hud.say(`A cold wind is coming off the peak in ${Math.ceil(warnLeft)} s. A pool kept very warm loses only half.`, 4);
          }
        }
        if (warnLeft >= 0) {
          warnLeft -= dt;
          hud.counter('wind', 'Cold wind', `in ${Math.max(0, Math.ceil(warnLeft))} s`);
          sound.gale(0.15);
          if (warnLeft < 0) {
            const amount = tune.chill * (bigWind ? 1.25 : 1);
            for (let i = 0; i < spring.pools.length; i += 1) {
              spring.chill(i, amount);
              const site = world.pools[i];
              fx.flash(site.x, world.waterLevel + 1.5, site.z, 0x9cd0ff, 8);
              fx.splash(site.x, world.waterLevel + 0.4, site.z, 0xe6f4ff, 10);
            }
            fire.chill(amount * 0.6);
            leaves.spawn(8 + Math.floor(day * 8));
            blowLeft = bigWind ? 10 : 7;
            bigWind = false;
            sound.play('chill');
            hud.counter('wind', '', null);
            hud.say('The cold wind hits. Get warm stones into the coldest pools.', 3.5);
          }
        }
        blowLeft = Math.max(0, blowLeft - dt);
        const gale = Math.min(1, blowLeft / 3);
        fx.flurry(gale);
        if (warnLeft < 0) sound.gale(gale);

        // Guests arrive while the spring is nice enough for one more.
        arriveIn -= dt;
        if (arriveIn <= 0) {
          if (niceness() >= needFor(herd.count()) && herd.count() < GOAL) {
            herd.arrive();
            score += 25;
            sound.play('arrive');
            arriveIn = 10 + herd.count() * 1.0;
            waiting = 0;
            const n = herd.count();
            fx.flash(world.gate.x, world.height(world.gate.x, world.gate.z) + 2, world.gate.z - 1, 0xffe0a0, 6);
            hud.say(n === 1 ? 'Your first guest pads in through the gate.' : n === GOAL ? 'Twelve guests. The spring is full.' : `Guest ${n} has arrived.`, 3);
          } else {
            arriveIn = 2;
            waiting += 2;
            if (waiting >= 18 && herd.count() < GOAL) { waiting = 0; hud.say(hint(), 5); }
          }
        }

        // Warn once when the pools are getting cold, and again after they recover.
        if (!warnedCold && warmth() < 0.3) { warnedCold = true; hud.say('The pools are cooling, so guests are waiting. Fetch warm stones from the hearth.', 5); sound.play('nope'); }
        if (warnedCold && warmth() > 0.5) warnedCold = false;

        // Let the whole spring go cold and the guests give up and go home.
        if (warmth() < COLD_LINE) {
          if (coldFor === 0) { sound.play('warn'); hud.say(`The spring is going cold. Put a warm stone in a pool within ${COLD_GRACE} s or the guests go home.`, 5); }
          coldFor += dt;
          hud.counter('cold', 'Going cold', `${Math.max(0, Math.ceil(COLD_GRACE - coldFor))} s`);
        } else if (coldFor > 0) {
          coldFor = 0;
          hud.counter('cold', '', null);
          hud.say('Warm again. The guests settle back in.', 3);
        }

        // The opening lessons, done by doing.
        const before = lesson;
        if (lesson === 0 && (basket.includes('fruit') || fruitFloated > 0)) lesson = 1;
        if (lesson === 1 && fruitFloated > 0) lesson = 2;
        if (lesson === 2 && stonesCarried > 0) lesson = 3;
        if (lesson === 3 && stonesPlaced > 0) lesson = 4;
        if (lesson === 4 && (sack >= 5 || fed > 0)) lesson = 5;
        if (lesson === 5 && fed > 0) lesson = 6;
        if (lesson !== before) {
          sound.play('lesson');
          if (lesson < LESSONS.length) hud.say(lesson === 4 ? `Good. Now hold Rake (${rakeWord(input)}) to sweep up leaves into your sack.` : `Good. Next, ${LESSONS[lesson]}.`, 4);
          else hud.say('You know every job now. Keep the spring warm, fruity and tidy, and welcome twelve guests by dusk.', 5);
        }
        placeBeacon(input);

        // Points for every guest soaking happily.
        for (let i = 0; i < spring.pools.length; i += 1) score += dt * soaking[i] * spring.comfort(i) * 0.6;

        progress = Math.max(progress, Math.min(1, herd.count() / GOAL));
        const ending = herd.count() >= GOAL || day >= 1 || coldFor >= COLD_GRACE;
        if (ending) {
          wentCold = herd.count() < GOAL && day < 1;
          if (herd.count() >= GOAL) score += 100 + Math.floor((1 - day) * 200);
          else if (!wentCold) score += herd.count() * 10;
          if (wentCold) sound.play('chill');
          phase = 'sunset';
          phaseTime = 0;
          prompt = '';
          guideOn = false;
          fx.beacon(0, 0, 0, false);
          fx.flurry(0);
          fx.ring.visible = false;
          sound.gale(0);
          clearReadouts();
          if (wentCold) hud.say('Every pool has gone cold. The guests climb out and go home.', 4);
        }
        if (phase === 'play') placeCamera(dt, false);
      } else if (phase === 'sunset') {
        // The day hurries on to dusk for the picture, and the last arrivals
        // get to their pools before it is taken.
        phaseTime += dt;
        day = Math.min(1, day + dt * 0.4);
        world.setDay(day);
        walkAmount = 0;
        // Open the lens a little as the light goes, so the picture stays clear.
        kit.renderer.toneMappingExposure = 1 + 0.4 * Math.min(1, phaseTime / 2.5);
        placeScenic(dt, 1);
        const settled = wentCold || soakingNow() >= herd.count();
        if (day >= 1 && phaseTime > 2.5 && (settled || phaseTime > 10)) { phase = 'photo'; phaseTime = 0; hud.say(''); }
      } else if (phase === 'photo') {
        // Settle the camera on the fitted view, then the shutter, then hold
        // the still picture with its caption before the results.
        phaseTime += dt;
        walkAmount = 0;
        if (phaseTime < PHOTO_SETTLE) placeScenic(dt, 3);
        else if (phaseTime - dt < PHOTO_SETTLE) { snapScenic(); writeEnd(); sound.play('shutter'); }
        if (phaseTime > PHOTO_SETTLE + PHOTO_HOLD) {
          finish();
          clearOverlay(hud.canvas);
          return;
        }
      }

      // Once the shutter has fired the picture is still: nothing in it moves.
      const still = phase === 'photo' && phaseTime >= PHOTO_SETTLE;
      if (!still) live(dt, phase === 'play');
      if (!still) {
        keeper.group.position.copy(player);
        keeper.group.rotation.y = facing;
        bounce = Math.max(0, bounce - dt * 4);
        const squash = Math.sin(bounce * Math.PI) * 0.12;
        keeper.group.scale.set(1 + squash * 0.6, 1 - squash, 1 + squash * 0.6);
        keeper.pose(dt, walkAmount, phase === 'play' && input.held('primary'), clock);
      }
      sound.update(dt, herd.count() / GOAL, Math.max(0, (day - 0.7) / 0.3), walkAmount);

      // Read-outs, only while the day is being played.
      if (phase !== 'play') {
        const flash = phase === 'photo' && !kit.reducedMotion && phaseTime >= PHOTO_SETTLE ? Math.max(0, 0.85 - (phaseTime - PHOTO_SETTLE) * 2.2) : 0;
        drawOverlay(hud.canvas, hud.layout(), {
          camera,
          pools: tags,
          photo: phase === 'photo' ? Math.min(1, phaseTime / (PHOTO_SETTLE * 0.8)) : 0,
          flash,
          showCaption: phase === 'photo' && phaseTime >= PHOTO_SETTLE,
          caption: wentCold
            ? 'Capybara Springs at dusk: the pools went cold'
            : `Capybara Springs at dusk: ${soakingNow()} soaking`,
          reducedMotion: kit.reducedMotion,
          monkeys: [],
          guide: null,
          frost: 0,
        });
        return;
      }
      hud.objective(lesson < LESSONS.length
        ? `Next: ${LESSONS[lesson]}`
        : herd.count() < ENOUGH
          ? `Welcome ${ENOUGH} guests by dusk: ${herd.count()} so far`
          : `Fill the spring before dusk: ${herd.count()} of ${GOAL} guests`);
      hud.meter('warmth', 'Spring warmth', warmth());
      hud.meter('fire', 'Hearth fire', fire.level());
      hud.meter('cozy', 'Coziness', Math.min(1, niceness()));
      hud.meter('day', 'Daylight', 1 - day);
      hud.counter('guests', 'Guests', `${herd.count()} / ${GOAL}`);
      const fruit = basket.filter((b) => b === 'fruit').length;
      const stones = basket.length - fruit;
      hud.counter('basket', 'Basket', basket.length === 0 ? 'Empty' : [fruit > 0 ? `${fruit} yuzu` : '', stones > 0 ? `${stones} stone${stones > 1 ? 's' : ''}` : ''].filter((s) => s).join(', '));
      hud.counter('sack', 'Leaf sack', `${sack} / ${SACK}`);
      const near = target();
      tags.forEach((tag, i) => {
        const p = spring.pools[i];
        tag.warmth = p.warmth;
        tag.fruit = p.fruit;
        tag.leaves = p.leaves;
        tag.guests = p.guests;
        tag.near = near.kind === 'pool' && near.index === i;
      });
      troop.markers(monkeyTags, (i) => spring.pools[i].fruit);
      drawOverlay(hud.canvas, hud.layout(), {
        camera,
        pools: tags,
        photo: -1,
        flash: 0,
        showCaption: false,
        caption: '',
        reducedMotion: kit.reducedMotion,
        monkeys: monkeyTags,
        guide: guideOn ? { x: guideX, y: Math.max(world.height(guideX, guideZ), world.waterLevel) + 1.5, z: guideZ, label: guideName } : null,
        frost: Math.max(Math.min(1, blowLeft / 4), warnLeft >= 0 ? 0.25 : 0),
      });
    },
    idle(dt: number) {
      if (kit.quality !== quality) applyQuality();
      // The end screen: the picture of the spring stays still behind the results.
      if (phase === 'over') {
        sound.update(dt, herd.count() / GOAL, 1, 0);
        clearOverlay(kit.hud.canvas);
        return;
      }
      // The title: the spring stays alive behind the menu, and the camera
      // drifts round it unless less motion is asked for.
      {
        if (!kit.reducedMotion) camYaw += dt * 0.06;
        camPitch = 0.45;
        focus.set(0, 0.5, -2);
        const d = 22;
        camera.position.set(Math.sin(camYaw) * d, 9, -2 + Math.cos(camYaw) * d);
        camera.lookAt(focus);
      }
      live(dt, false);
      keeper.pose(dt, 0, false, clock);
      sound.update(dt, started ? herd.count() / GOAL : 0.3, 0, 0);
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health: Math.max(0, Math.min(1, warmth())),
        stats: {
          moveSpeed: SPEED,
          hurrySpeed: HURRY_SPEED,
          basketCapacity: CAPACITY,
          carrying: basket.length,
          rakeReach: RAKE_REACH,
          guests: herd.count(),
          warmStonesReady: spring.readyStones(),
          coolingPerMinute: Math.round(cooling * 60 * 1000) / 1000,
          coziness: Math.round(niceness() * 100) / 100,
          nextGuestNeeds: Math.round(needFor(herd.count()) * 100) / 100,
          groundLeaves: leaves.ground(),
          poolFruit: spring.pools.reduce((n, p) => n + p.fruit, 0),
          poolLeaves: spring.pools.reduce((n, p) => n + p.leaves, 0),
          hearthFire: Math.round(fire.level() * 100) / 100,
          leafSack: sack,
          leafSackSize: SACK,
          hotStonesCarried: hotInBasket,
          monkeys: troop.active(),
          monkeysShooed: shooed,
          yuzuStolen: stolen,
          coldWindIn: warnLeft >= 0 ? Math.round(warnLeft * 10) / 10 : -1,
          lesson,
          dayLength: tune.day,
          coldestPool: spring.pools.reduce((m, p, i) => (p.warmth < spring.pools[m].warmth ? i : m), 0),
          barestPool: spring.pools.reduce((m, p, i) => (p.fruit < spring.pools[m].fruit ? i : m), 0),
          leafiestPool: spring.pools.reduce((m, p, i) => (p.leaves > spring.pools[m].leaves ? i : m), 0),
          coldestWarmth: Math.round(Math.min(...spring.pools.map((p) => p.warmth)) * 100) / 100,
        },
      };
    },
  };

  // Something to look at behind the title: a few guests already soaking.
  spring.reset(0.9);
  for (let i = 0; i < world.pools.length; i += 1) { spring.addFruit(i); spring.addFruit(i); }
  for (let i = 0; i < 5; i += 1) herd.arrive();
  world.setDay(0.15);
  leaves.spawn(20);
  keeper.group.position.set(0, world.height(0, 15), 15);
  keeper.group.rotation.y = Math.PI;
  camera.position.set(0, 9, 20);
  camera.lookAt(0, 0.5, -2);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Capybara Springs',
  tagline: 'Warm pools, floating yuzu and sleepy capybaras.',
  briefing: 'Float yuzu, stack warm stones and rake leaves, and more capybaras wander in. Welcome six by dusk and never let every pool go cold. The day ends with a picture of the spring.',
  theme: { accent: '#f29a4a', ink: '#fbf3e4', surface: '#1f2a2e' },
  actions: { use: 'Carry', primary: 'Rake', dash: 'Hurry' },
  options: [
    { id: 'difficulty', label: 'Pace', choices: [{ id: 'gentle', label: 'Slow' }, { id: 'steady', label: 'Usual' }, { id: 'brisk', label: 'Fast' }] },
    { id: 'season', label: 'Season', choices: [{ id: 'autumn', label: 'Autumn' }, { id: 'snow', label: 'First snow' }] },
  ],
  setup,
};
