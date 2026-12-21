// Every sound is made here from oscillators and noise: the stream and the
// wind, birds, a slow plucked melody that grows fuller as more guests arrive,
// and an effect for each thing the keeper does. All of it goes to kit.audio.out.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'pick' | 'stone' | 'plop' | 'hiss' | 'rake' | 'squeak' | 'arrive' | 'nope' | 'shutter' | 'win' | 'lose' | 'step' | 'shoo' | 'chatter' | 'stoke' | 'chill' | 'warn' | 'lesson';

export interface Sound {
  /** cozy: 0 to 1, how full the spring is. dusk: 0 to 1. */
  update(dt: number, cozy: number, dusk: number, walking: number): void;
  play(name: SoundName): void;
  /** How hard the cold wind blows, 0 to 1. */
  gale(level: number): void;
  /** How loud the hearth fire is where the keeper stands, 0 to 1. */
  hearth(level: number): void;
}

// A pentatonic scale over D, for the plucked melody.
const BASE = 293.66;
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
const note = (n: number): number => BASE * Math.pow(2, n / 12);

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(out);

  // A generated room so the plucks ring.
  const seconds = 2.2;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let ch = 0; ch < 2; ch += 1) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.35;
  reverb.connect(wet).connect(master);

  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const nd = noiseBuffer.getChannelData(0);
  for (let i = 0; i < nd.length; i += 1) nd[i] = Math.random() * 2 - 1;
  const noise = (loop: boolean): AudioBufferSourceNode => {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = loop;
    return src;
  };

  // The stream: band-passed noise that wobbles.
  const stream = noise(true);
  const streamFilter = ctx.createBiquadFilter();
  streamFilter.type = 'bandpass';
  streamFilter.frequency.value = 900;
  streamFilter.Q.value = 0.7;
  const streamGain = ctx.createGain();
  streamGain.gain.value = 0.05;
  stream.connect(streamFilter).connect(streamGain).connect(master);
  stream.start();

  // Wind: low-passed noise that swells.
  const wind = noise(true);
  const windFilter = ctx.createBiquadFilter();
  windFilter.type = 'lowpass';
  windFilter.frequency.value = 400;
  const windGain = ctx.createGain();
  windGain.gain.value = 0.04;
  wind.connect(windFilter).connect(windGain).connect(master);
  wind.start(0, 0.7);

  // The bed: a soft, slowly breathing pad on D and A that never stops, warmer as the spring fills.
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 520;
  padFilter.Q.value = 0.4;
  const padGain = ctx.createGain();
  padGain.gain.value = 0.0001;
  padFilter.connect(padGain);
  padGain.connect(master);
  const padSend = ctx.createGain();
  padSend.gain.value = 0.5;
  padGain.connect(padSend).connect(reverb);
  const padOsc: OscillatorNode[] = [];
  [[146.83, -4], [146.83, 5], [220.0, -3], [293.66, 4], [73.42, 0]].forEach(([f, cents]) => {
    const o = ctx.createOscillator();
    o.type = f < 100 ? 'sine' : 'triangle';
    o.frequency.value = f;
    o.detune.value = cents;
    const g = ctx.createGain();
    g.gain.value = f < 100 ? 0.5 : 0.22;
    o.connect(g).connect(padFilter);
    o.start();
    padOsc.push(o);
  });

  const env = (g: GainNode, at: number, peak: number, attack: number, decay: number): void => {
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(peak, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  };

  const tone = (type: OscillatorType, freq: number, peak: number, attack: number, decay: number, toFreq: number, at: number, send: number): void => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    if (toFreq !== freq) o.frequency.exponentialRampToValueAtTime(toFreq, at + attack + decay);
    const g = ctx.createGain();
    env(g, at, peak, attack, decay);
    o.connect(g);
    g.connect(master);
    if (send > 0) {
      const s = ctx.createGain();
      s.gain.value = send;
      g.connect(s).connect(reverb);
    }
    o.start(at);
    o.stop(at + attack + decay + 0.05);
  };

  const burst = (type: BiquadFilterType, freq: number, q: number, peak: number, attack: number, decay: number, at: number): void => {
    const src = noise(false);
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    env(g, at, peak, attack, decay);
    src.connect(f).connect(g).connect(master);
    src.start(at, Math.random() * 1.5);
    src.stop(at + attack + decay + 0.05);
  };

  // A plucked string: a triangle with a quick bright start.
  const pluck = (freq: number, at: number, peak: number): void => {
    tone('triangle', freq, peak, 0.005, 1.6, freq, at, 0.6);
    tone('sine', freq * 2, peak * 0.35, 0.003, 0.4, freq * 2, at, 0.3);
  };

  const birds = (at: number): void => {
    const f = 2400 + Math.random() * 1400;
    const n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i += 1) tone('sine', f, 0.025, 0.01, 0.09, f * (1.2 + Math.random() * 0.3), at + i * 0.13, 0.2);
  };

  let melodyIn = 1;
  let birdIn = 3;
  let stepIn = 0;
  let windPhase = 0;
  let step = 0;
  let galeLevel = 0;
  let hearthLevel = 0;
  let crackleIn = 0.5;
  let cricketIn = 2;
  let padPhase = 0;

  return {
    update(dt, cozy, dusk, walking) {
      const now = ctx.currentTime;
      windPhase += dt;
      windGain.gain.setTargetAtTime(0.03 + 0.03 * (0.5 + 0.5 * Math.sin(windPhase * 0.23)) + galeLevel * 0.16, now, 0.5);
      windFilter.frequency.setTargetAtTime(400 + galeLevel * 900 + Math.sin(windPhase * 1.7) * galeLevel * 300, now, 0.3);
      streamFilter.frequency.setTargetAtTime(800 + Math.sin(windPhase * 0.7) * 200, now, 0.3);
      // The pad breathes, opens up as the spring fills and drops a tone at dusk.
      padPhase += dt;
      padGain.gain.setTargetAtTime(0.022 + cozy * 0.022 + Math.sin(padPhase * 0.31) * 0.006, now, 1.2);
      padFilter.frequency.setTargetAtTime(420 + cozy * 380 + Math.sin(padPhase * 0.17) * 80 - dusk * 120, now, 1.0);
      padOsc[2].frequency.setTargetAtTime(dusk > 0.5 ? 196.0 : 220.0, now, 2.0);
      // The hearth crackles when the keeper is near it, more when it burns high.
      crackleIn -= dt;
      if (hearthLevel > 0.03 && crackleIn <= 0) {
        crackleIn = 0.05 + Math.random() * (0.5 / (0.3 + hearthLevel));
        burst('highpass', 1800 + Math.random() * 2500, 0.8, 0.02 + hearthLevel * 0.07 * Math.random(), 0.001, 0.03 + Math.random() * 0.05, now + 0.01);
      }
      // Crickets as the light goes.
      cricketIn -= dt;
      if (dusk > 0.25 && cricketIn <= 0) {
        cricketIn = 0.9 + Math.random() * 1.6;
        const f = 4200 + Math.random() * 600;
        for (let i = 0; i < 3; i += 1) tone('sine', f, 0.012 * dusk, 0.004, 0.035, f, now + 0.02 + i * 0.06, 0.25);
      }
      melodyIn -= dt;
      if (melodyIn <= 0) {
        // Slow phrases: more notes and a lower answering note as the spring fills.
        melodyIn = 0.7 + Math.random() * 0.5 + (cozy < 0.2 ? 0.6 : 0);
        step = Math.max(0, Math.min(SCALE.length - 1, step + Math.floor(Math.random() * 5) - 2));
        if (Math.random() < 0.15 + cozy * 0.6) pluck(note(SCALE[step] - (dusk > 0.5 ? 2 : 0)), now + 0.02, 0.05);
        if (Math.random() < 0.08 + cozy * 0.25) pluck(note(SCALE[Math.floor(Math.random() * 4)] - 12), now + 0.05, 0.045);
      }
      birdIn -= dt;
      if (birdIn <= 0) { birdIn = 3 + Math.random() * 6 + dusk * 6; if (dusk < 0.9) birds(now + 0.02); }
      if (walking > 0.2) {
        stepIn -= dt * walking;
        if (stepIn <= 0) { stepIn = 0.33; burst('lowpass', 500, 0.5, 0.025, 0.005, 0.07, now); }
      }
    },
    gale(level) { galeLevel = level; },
    hearth(level) { hearthLevel = level; },
    play(name) {
      const t = ctx.currentTime + 0.01;
      switch (name) {
        case 'pick': tone('sine', 520, 0.12, 0.005, 0.12, 880, t, 0.2); break;
        case 'stone': tone('sine', 160, 0.2, 0.005, 0.2, 90, t, 0.2); burst('bandpass', 2500, 1, 0.04, 0.01, 0.3, t); break;
        case 'plop': tone('sine', 700, 0.18, 0.004, 0.16, 220, t, 0.4); burst('bandpass', 1500, 2, 0.05, 0.005, 0.12, t + 0.03); break;
        case 'hiss': burst('highpass', 3000, 0.5, 0.12, 0.02, 0.9, t); tone('sine', 120, 0.2, 0.01, 0.25, 70, t, 0.3); break;
        case 'rake': burst('bandpass', 1800 + Math.random() * 600, 1.5, 0.08, 0.04, 0.22, t); break;
        case 'squeak': tone('square', 900, 0.03, 0.01, 0.08, 1300, t, 0.3); tone('square', 1100, 0.025, 0.01, 0.08, 1500, t + 0.12, 0.3); break;
        case 'arrive':
          [0, 4, 7, 12].forEach((n, i) => pluck(note(n), t + i * 0.11, 0.08));
          break;
        case 'nope': tone('sine', 300, 0.06, 0.01, 0.12, 250, t, 0.1); break;
        case 'shutter': burst('highpass', 2500, 0.7, 0.25, 0.002, 0.05, t); burst('bandpass', 1200, 1, 0.18, 0.002, 0.08, t + 0.09); break;
        case 'win':
          [0, 4, 7, 9, 12, 16].forEach((n, i) => pluck(note(n), t + i * 0.16, 0.09));
          break;
        case 'lose':
          [7, 4, 2, 0].forEach((n, i) => pluck(note(n - 12), t + i * 0.28, 0.08));
          break;
        case 'step': burst('lowpass', 500, 0.5, 0.03, 0.005, 0.07, t); break;
        case 'shoo':
          // A swish and an indignant monkey shriek running off.
          burst('bandpass', 1200, 0.8, 0.12, 0.01, 0.25, t);
          tone('sawtooth', 1400, 0.05, 0.01, 0.18, 2200, t + 0.06, 0.3);
          tone('sawtooth', 1700, 0.04, 0.01, 0.16, 2600, t + 0.26, 0.3);
          break;
        case 'chatter':
          for (let i = 0; i < 4; i += 1) tone('square', 1100 + Math.random() * 500, 0.025, 0.005, 0.05, 1500, t + i * 0.07, 0.2);
          break;
        case 'stoke':
          burst('lowpass', 700, 0.6, 0.22, 0.05, 0.9, t);
          burst('bandpass', 3500, 1.2, 0.05, 0.01, 0.5, t + 0.05);
          tone('sine', 90, 0.15, 0.05, 0.6, 60, t, 0.2);
          break;
        case 'chill':
          burst('highpass', 1800, 0.7, 0.2, 0.3, 1.6, t);
          [12, 9, 7].forEach((n, i) => tone('sine', note(n), 0.05, 0.02, 0.9, note(n) * 0.98, t + i * 0.2, 0.7));
          break;
        case 'warn':
          [9, 7].forEach((n, i) => pluck(note(n), t + i * 0.22, 0.08));
          break;
        case 'lesson':
          [7, 12].forEach((n, i) => pluck(note(n), t + i * 0.09, 0.07));
          break;
        default: break;
      }
    },
  };
}
