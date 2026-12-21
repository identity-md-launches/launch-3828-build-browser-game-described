// Every texture in Capybara Springs is painted here, in code, when the game
// starts. Nothing is downloaded.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** Small repeatable random number generator, so the valley is the same every day. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function paint(kit: Kit, w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): THREE.CanvasTexture {
  const canvas = kit.canvas2d(w, h);
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx, w, h);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function speckle(ctx: CanvasRenderingContext2D, w: number, h: number, count: number, colors: string[], min: number, max: number, seed: number): void {
  const rand = makeRng(seed);
  for (let i = 0; i < count; i += 1) {
    ctx.fillStyle = colors[Math.floor(rand() * colors.length)];
    ctx.globalAlpha = 0.25 + rand() * 0.5;
    const r = min + rand() * (max - min);
    const x = rand() * w;
    const y = rand() * h;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.5 + rand() * 0.6), rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
    // Wrap so the tile repeats without seams.
    if (x < r) { ctx.beginPath(); ctx.ellipse(x + w, y, r, r * 0.7, 0, 0, Math.PI * 2); ctx.fill(); }
    if (y < r) { ctx.beginPath(); ctx.ellipse(x, y + h, r, r * 0.7, 0, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
}

/** Moss and grass for the valley floor, tinted further by vertex colours. */
export function groundTexture(kit: Kit): THREE.CanvasTexture {
  const t = paint(kit, 512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#c9cfa4';
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 1400, ['#a9b77e', '#dfe2bb', '#b9c48c', '#9aa874', '#e6dcb0'], 2, 9, 11);
    const rand = makeRng(12);
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 2600; i += 1) {
      const x = rand() * w;
      const y = rand() * h;
      ctx.strokeStyle = rand() < 0.5 ? 'rgba(90,110,60,0.35)' : 'rgba(240,240,200,0.3)';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() - 0.5) * 3, y - 3 - rand() * 5);
      ctx.stroke();
    }
  });
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(26, 26);
  return t;
}

/** Weathered grey-brown stone. */
export function rockTexture(kit: Kit): THREE.CanvasTexture {
  const t = paint(kit, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#8d8579';
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 700, ['#6f685f', '#a59d90', '#7c7a70', '#b4ab9b', '#5f5a53'], 1.5, 7, 21);
    const rand = makeRng(22);
    ctx.strokeStyle = 'rgba(50,45,40,0.35)';
    for (let i = 0; i < 30; i += 1) {
      ctx.lineWidth = 0.6 + rand() * 1.4;
      ctx.beginPath();
      let x = rand() * w;
      let y = rand() * h;
      ctx.moveTo(x, y);
      for (let k = 0; k < 5; k += 1) { x += (rand() - 0.5) * 30; y += (rand() - 0.5) * 30; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    speckle(ctx, w, h, 120, ['#8fa36a', '#a2b37a'], 2, 8, 23);
  });
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Planks and bark. */
export function woodTexture(kit: Kit): THREE.CanvasTexture {
  const t = paint(kit, 128, 256, (ctx, w, h) => {
    ctx.fillStyle = '#8a5f3c';
    ctx.fillRect(0, 0, w, h);
    const rand = makeRng(31);
    for (let i = 0; i < 90; i += 1) {
      ctx.strokeStyle = rand() < 0.5 ? 'rgba(60,38,22,0.45)' : 'rgba(180,130,90,0.35)';
      ctx.lineWidth = 0.5 + rand() * 2;
      const x = rand() * w;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x + (rand() - 0.5) * 10, h * 0.3, x + (rand() - 0.5) * 10, h * 0.7, x + (rand() - 0.5) * 6, h);
      ctx.stroke();
    }
  });
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** A maple leaf shape on a clear background, white so instance colours tint it. */
export function leafTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 64, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    const points = 5;
    for (let i = 0; i <= points * 2; i += 1) {
      const a = -Math.PI / 2 + (i / (points * 2)) * Math.PI * 2;
      const r = i % 2 === 0 ? 28 : 12;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r * 0.95;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,60,30,0.55)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < points; i += 1) {
      const a = -Math.PI / 2 + (i / points) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(Math.cos(a) * 24, Math.sin(a) * 24);
      ctx.stroke();
    }
    ctx.fillRect(-1, 4, 2, 26);
  });
}

/** A soft round puff for steam, sparkles and hearts' glow. */
export function puffTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.4, 'rgba(255,255,255,0.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

/** A heart for happy capybaras. */
export function heartTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 64, 64, (ctx) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(32, 54);
    ctx.bezierCurveTo(4, 34, 8, 8, 32, 20);
    ctx.bezierCurveTo(56, 8, 60, 34, 32, 54);
    ctx.fill();
  });
}

/** Coarse fur for the capybaras: brown with darker strands. */
export function furTexture(kit: Kit): THREE.CanvasTexture {
  const t = paint(kit, 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    const rand = makeRng(41);
    for (let i = 0; i < 1600; i += 1) {
      const x = rand() * w;
      const y = rand() * h;
      const s = 0.72 + rand() * 0.28;
      ctx.strokeStyle = `rgba(${Math.floor(200 * s)},${Math.floor(185 * s)},${Math.floor(170 * s)},0.6)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() - 0.5) * 2, y + 3 + rand() * 4);
      ctx.stroke();
    }
  });
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Ripples for the pool surface, used as a bump map that slowly drifts. */
export function rippleTexture(kit: Kit): THREE.CanvasTexture {
  const t = paint(kit, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, w, h);
    const rand = makeRng(51);
    for (let i = 0; i < 70; i += 1) {
      const x = rand() * w;
      const y = rand() * h;
      const r = 6 + rand() * 30;
      ctx.strokeStyle = rand() < 0.5 ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 2 + rand() * 3;
      for (let dx = -w; dx <= w; dx += w) {
        for (let dy = -h; dy <= h; dy += h) {
          ctx.beginPath();
          ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }
  });
  t.colorSpace = THREE.NoColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Yuzu peel: dimpled yellow. */
export function peelTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 64, 64, (ctx, w, h) => {
    ctx.fillStyle = '#ffd23f';
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 260, ['#f0b72a', '#ffe580', '#e8a91f'], 0.8, 2.2, 61);
  });
}
