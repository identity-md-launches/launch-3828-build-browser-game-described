// The keeper of the spring: a small figure in a straw hat with a bamboo rake
// and a basket on the back. The basket shows what is being carried.
import * as THREE from 'three';
import { woodTexture } from './textures';
import type { Kit } from '../platform/kit/types';

export type Carry = 'fruit' | 'stone';

export interface Keeper {
  group: THREE.Group;
  /** Pose the figure: walking speed 0 to 1, raking 0 to 1, time. */
  pose(dt: number, walk: number, raking: boolean, time: number): void;
  /** Show the basket's load. */
  showBasket(items: Carry[]): void;
}

export function buildKeeper(kit: Kit): Keeper {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const cloth = new THREE.MeshStandardMaterial({ color: 0x3f5f8f, roughness: 0.8 });
  const sash = new THREE.MeshStandardMaterial({ color: 0xe2b04a, roughness: 0.7 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xf0c9a0, roughness: 0.7 });
  const straw = new THREE.MeshStandardMaterial({ color: 0xe8cf8a, roughness: 0.9 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2a2622, roughness: 0.6 });
  const bamboo = new THREE.MeshStandardMaterial({ map: woodTexture(kit), color: 0xe9d08a, roughness: 0.7 });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 0.85, 12), cloth);
  torso.position.y = 0.85;
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.35, 0.12, 12), sash);
  belt.position.y = 0.78;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 12), skin);
  head.position.y = 1.5;
  const eyeGeo = new THREE.SphereGeometry(0.03, 6, 4);
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(eyeGeo, dark);
    eye.position.set(side * 0.09, 1.53, 0.22);
    body.add(eye);
  }
  const brim = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.28, 18, 1, true), straw);
  brim.position.y = 1.78;
  const brimUnder = new THREE.Mesh(new THREE.CircleGeometry(0.62, 18).rotateX(Math.PI / 2), straw);
  brimUnder.position.y = 1.64;
  for (const part of [torso, belt, head, brim, brimUnder]) { part.castShadow = true; body.add(part); }

  // Arms and legs swing from their tops.
  const limbGeo = new THREE.CylinderGeometry(0.08, 0.07, 0.55, 8).translate(0, -0.27, 0);
  const legGeo = new THREE.CylinderGeometry(0.1, 0.09, 0.45, 8).translate(0, -0.22, 0);
  const arms: THREE.Group[] = [];
  const legs: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(side * 0.34, 1.2, 0);
    const a = new THREE.Mesh(limbGeo, cloth);
    a.castShadow = true;
    arm.add(a);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), skin);
    hand.position.y = -0.56;
    arm.add(hand);
    body.add(arm);
    arms.push(arm);
    const leg = new THREE.Group();
    leg.position.set(side * 0.14, 0.45, 0);
    const l = new THREE.Mesh(legGeo, dark);
    l.castShadow = true;
    leg.add(l);
    body.add(leg);
    legs.push(leg);
  }

  // The rake, held in the right hand.
  const rake = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.7, 6), bamboo);
  handle.position.y = -0.3;
  rake.add(handle);
  const fan = new THREE.Group();
  fan.position.y = -1.15;
  for (let i = -4; i <= 4; i += 1) {
    const tine = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.4, 0.02), bamboo);
    tine.position.set(i * 0.045, -0.15, 0);
    tine.rotation.z = i * 0.09;
    fan.add(tine);
  }
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.05, 0.05), bamboo);
  fan.add(bar);
  rake.add(fan);
  rake.position.set(0, -0.5, 0.1);
  rake.rotation.x = 0.9;
  arms[1].add(rake);

  // The basket on the back, with room for four things.
  const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.22, 0.42, 12, 1, true), straw);
  basket.position.set(0, 1.05, -0.42);
  basket.rotation.x = -0.15;
  basket.castShadow = true;
  body.add(basket);
  const fruitMat = new THREE.MeshStandardMaterial({ color: 0xffcf3a, roughness: 0.55 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6a6460, emissive: 0xff5a1a, emissiveIntensity: 0.9, roughness: 0.8 });
  const slots: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i += 1) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), fruitMat);
    m.position.set(i < 3 ? (i - 1) * 0.14 : 0, i < 3 ? 1.3 + (i === 1 ? 0.08 : 0) : 1.5, i < 3 ? -0.42 : -0.46);
    m.visible = false;
    m.castShadow = true;
    body.add(m);
    slots.push(m);
  }

  let phase = 0;
  let rakeT = 0;
  const pose = (dt: number, walk: number, raking: boolean, time: number): void => {
    phase += dt * (4 + walk * 7) * (walk > 0.05 ? 1 : 0);
    const swing = Math.sin(phase) * 0.7 * walk;
    legs[0].rotation.x = swing;
    legs[1].rotation.x = -swing;
    arms[0].rotation.x = -swing * 0.8;
    body.position.y = Math.abs(Math.sin(phase)) * 0.07 * walk + Math.sin(time * 2) * 0.01;
    rakeT += raking ? dt : -rakeT;
    if (raking) {
      // Long sweeping pulls: the rake reaches out and draws back.
      const s = Math.sin(rakeT * 9);
      arms[1].rotation.x = -0.9 + s * 0.5;
      arms[1].rotation.z = Math.cos(rakeT * 4.5) * 0.35;
      body.rotation.y = Math.sin(rakeT * 4.5) * 0.25;
    } else {
      arms[1].rotation.x = swing * 0.6 - 0.15;
      arms[1].rotation.z = 0;
      body.rotation.y *= 0.8;
    }
  };

  const showBasket = (items: Carry[]): void => {
    slots.forEach((s, i) => {
      const item = items[i];
      s.visible = item !== undefined;
      if (item === 'stone') { s.material = stoneMat; s.scale.set(1.1, 0.7, 1); } else { s.material = fruitMat; s.scale.set(1, 1, 1); }
    });
  };

  return { group, pose, showBasket };
}
