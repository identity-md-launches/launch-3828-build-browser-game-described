// What is drawn over the view on the kit's HUD canvas: a small tag over each
// pool with its warmth and floating fruit, and the camera flash and frame of
// the picture taken at dusk.
//
// Everything is placed inside kit.hud.layout().free, read every frame, so it
// keeps clear of the kit's own display in a wide view, on an upright phone and
// on a phone on its side.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';

export interface PoolTag { x: number; y: number; z: number; warmth: number; fruit: number; leaves: number; guests: number; near: boolean }

export interface OverlayState {
  camera: THREE.PerspectiveCamera;
  pools: PoolTag[];
  /** 0 to 1 while the photo is being taken, else -1. */
  photo: number;
  reducedMotion: boolean;
  /** Monkeys that are after the fruit. */
  monkeys: Array<{ x: number; y: number; z: number; stealing: boolean }>;
  /** 0 to 1: frost creeping in from the edges while a cold wind blows. */
  frost: number;
}

const v = new THREE.Vector3();
const FONT = '600 12px system-ui, -apple-system, Segoe UI, sans-serif';

export function clearOverlay(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, state: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const free = layout.free;
  const margin = layout.shape === 'upright' ? 8 : 12;
  const box = { l: free.left + margin, t: free.top + margin, r: free.right - margin, b: free.bottom - margin };
  if (box.r - box.l < 60 || box.b - box.t < 40) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(box.l, box.t, box.r - box.l, box.b - box.t);
  ctx.clip();

  if (state.photo < 0) {
    ctx.font = FONT;
    ctx.textBaseline = 'middle';
    const w = 120;
    const h = 30;
    for (const p of state.pools) {
      v.set(p.x, p.y, p.z).project(state.camera);
      if (v.z > 1 || v.z < -1) continue;
      let sx = (v.x * 0.5 + 0.5) * layout.width - w / 2;
      let sy = (-v.y * 0.5 + 0.5) * layout.height - h;
      sx = Math.max(box.l, Math.min(box.r - w, sx));
      sy = Math.max(box.t, Math.min(box.b - h, sy));
      const cold = p.warmth < 0.3;
      ctx.globalAlpha = p.near ? 1 : 0.82;
      ctx.fillStyle = 'rgba(30,36,44,0.72)';
      roundRect(ctx, sx, sy, w, h, 8);
      ctx.fill();
      // Warmth bar.
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      roundRect(ctx, sx + 8, sy + 7, w - 16, 5, 2.5);
      ctx.fill();
      ctx.fillStyle = cold ? '#8cc4ff' : '#ffab5c';
      roundRect(ctx, sx + 8, sy + 7, Math.max(5, (w - 16) * p.warmth), 5, 2.5);
      ctx.fill();
      // Fruit dots, then leaves.
      for (let i = 0; i < 6; i += 1) {
        ctx.fillStyle = i < p.fruit ? '#ffd23f' : 'rgba(255,255,255,0.2)';
        ctx.beginPath();
        ctx.arc(sx + 12 + i * 9, sy + 21, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      if (p.leaves > 0) {
        ctx.fillStyle = '#ff8a5c';
        ctx.textAlign = 'right';
        ctx.fillText(`${p.leaves} ${p.leaves === 1 ? 'leaf' : 'leaves'}`, sx + w - 8, sy + 21);
      }
      if (cold) {
        ctx.fillStyle = '#d8ecff';
        ctx.textAlign = 'center';
        // Above the tag, or below it when the tag sits against the top of the free area.
        ctx.fillText('Cold', sx + w / 2, sy - 18 < box.t ? sy + h + 9 : sy - 9);
      }
    }
    ctx.globalAlpha = 1;

    // A tag over every monkey after the fruit, kept on screen so the keeper can find it.
    for (const m of state.monkeys) {
      v.set(m.x, m.y, m.z).project(state.camera);
      const behind = v.z > 1;
      const text = m.stealing ? 'Monkey stealing yuzu' : 'Monkey';
      const mw = ctx.measureText(text).width + 20;
      let mx = (v.x * 0.5 + 0.5) * layout.width - mw / 2;
      let my = (-v.y * 0.5 + 0.5) * layout.height - 26;
      if (behind) { mx = layout.width - mx - mw; my = box.b - 26; }
      mx = Math.max(box.l, Math.min(box.r - mw, mx));
      my = Math.max(box.t, Math.min(box.b - 24, my));
      ctx.fillStyle = m.stealing ? 'rgba(150,40,36,0.9)' : 'rgba(30,36,44,0.8)';
      roundRect(ctx, mx, my, mw, 24, 12);
      ctx.fill();
      ctx.strokeStyle = '#ff9a8a';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#fff4ec';
      ctx.textAlign = 'center';
      ctx.fillText(text, mx + mw / 2, my + 12);
    }

    // Frost at the edges of the view while the cold wind blows.
    if (state.frost > 0.01) {
      const w = box.r - box.l;
      const h = box.b - box.t;
      const g = ctx.createRadialGradient(box.l + w / 2, box.t + h / 2, Math.min(w, h) * 0.35, box.l + w / 2, box.t + h / 2, Math.max(w, h) * 0.75);
      g.addColorStop(0, 'rgba(200,230,255,0)');
      g.addColorStop(1, `rgba(200,230,255,${0.4 * state.frost})`);
      ctx.fillStyle = g;
      ctx.fillRect(box.l, box.t, w, h);
    }
  } else {
    // The picture of the spring: a cream frame closes in, and a flash.
    const k = Math.min(1, state.photo * 2);
    const inset = 10 + 14 * k;
    ctx.strokeStyle = `rgba(250,244,228,${0.9 * k})`;
    ctx.lineWidth = inset;
    ctx.strokeRect(box.l + inset / 2, box.t + inset / 2, box.r - box.l - inset, box.b - box.t - inset);
    if (!state.reducedMotion && state.photo > 0.45 && state.photo < 0.8) {
      ctx.fillStyle = `rgba(255,255,255,${Math.max(0, 0.85 - (state.photo - 0.45) * 2.6)})`;
      ctx.fillRect(box.l, box.t, box.r - box.l, box.b - box.t);
    }
  }
  ctx.restore();
}
