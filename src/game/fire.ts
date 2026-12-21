// The hearth fire that warms the stones. It burns down through the day and
// the cold winds knock it back; raked maple leaves fed to it make it roar.
// A roaring fire heats the stones quickly and makes them hot enough to warm
// a pool by half again as much.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { World } from './world';

export const FUEL_PER_LEAF = 0.045;
export const ROARING = 0.6;

export interface Fire {
  /** 0 to 1. */
  level(): number;
  feed(leaves: number): void;
  chill(amount: number): void;
  /** How fast stones reheat, as a multiple of the base speed. */
  reheat(): number;
  reset(level: number): void;
  update(dt: number, time: number, burn: number): void;
}

export function buildFire(kit: Kit, scene: THREE.Scene, world: World): Fire {
  const hx = world.hearth.x;
  const hz = world.hearth.z;
  const hy = world.height(hx, hz);
  const group = new THREE.Group();
  group.position.set(hx, hy + 0.15, hz);
  scene.add(group);
  const flameGeo = new THREE.ConeGeometry(0.22, 1, 8, 1, true).translate(0, 0.5, 0);
  const flames: Array<{ mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; speed: number; base: number }> = [];
  const colors = [0xff5a1a, 0xff8a2a, 0xffc04a, 0xff6a2a, 0xffd870];
  for (let i = 0; i < 5; i += 1) {
    const material = new THREE.MeshBasicMaterial({ color: colors[i], transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(flameGeo, material);
    const a = (i / 5) * Math.PI * 2;
    const d = i === 4 ? 0 : 0.28;
    mesh.position.set(Math.cos(a) * d, 0, Math.sin(a) * d);
    group.add(mesh);
    flames.push({ mesh, material, speed: 7 + i * 2.3, base: i === 4 ? 1.3 : 0.8 + (i % 2) * 0.25 });
  }
  let level = 0.6;
  let flare = 0;

  return {
    level: () => level,
    feed(leaves) {
      if (leaves <= 0) return;
      level = Math.min(1, level + leaves * FUEL_PER_LEAF);
      flare = 1;
    },
    chill(amount) { level = Math.max(0.1, level - amount); },
    reheat: () => 0.4 + level * 0.8,
    reset(l) { level = l; flare = 0; },
    update(dt, time, burn) {
      level = Math.max(0.1, level - burn * dt);
      flare = Math.max(0, flare - dt * 1.4);
      const size = 0.25 + level * 0.85 + flare * 0.6;
      flames.forEach((f, i) => {
        const lick = 1 + Math.sin(time * f.speed + i) * 0.18 + Math.sin(time * f.speed * 2.3) * 0.08;
        f.mesh.scale.set(0.8 + level * 0.5 + flare * 0.3, f.base * size * lick, 0.8 + level * 0.5 + flare * 0.3);
        f.mesh.rotation.y = time * (0.6 + i * 0.2);
        f.material.opacity = 0.35 + level * 0.45;
      });
      // The world animates the flicker; scale it by how well the fire burns, and flare when fed.
      world.hearth.light.intensity *= 0.35 + level * 0.9 + flare * 1.6;
      world.hearth.light.distance = 7 + level * 5 + flare * 4;
    },
  };
}
