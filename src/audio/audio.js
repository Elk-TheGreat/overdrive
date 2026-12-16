// Audio front end: buses, sound effects and the engine hum. Effects are tuned to the current song's key.
import { buildSamples, reverbIR, mtof } from './synth.js';
import { Music } from './music.js';
import { LINES, speak } from './voice.js';

const jitter = (a) => 1 + (Math.random() * 2 - 1) * a;

// Chiptune swaps for noisy samples: [sample, rate, gain].
const CHIP = { whoosh: ['chipnoise', 1.6, 0.55], glass: ['chiphat', 0.8, 0.8], crunch: ['chipnoise', 0.7, 0.9], riser: ['chipnoise', 2.2, 0.35], crash: ['chipnoise', 0.5, 0.5], bell: ['chiphat', 1.4, 0.7] };

export class Audio {
  constructor(ctx = null) {
    this.vol = { master: 0.8, music: 0.75, sfx: 0.85 };
    if (ctx) this.build(ctx);
  }
  // Browsers only allow sound after a user gesture unless the launcher permits autoplay.
  init() {
    if (!this.ctx) { try { this.build(new AudioContext({ latencyHint: 'interactive' })); } catch { return; } }
    if (this.ctx.state === 'suspended' && !this.paused) this.ctx.resume();
  }
  get ready() { return !!this.ctx; }
  build(ctx) {
    this.ctx = ctx; this.S = buildSamples(ctx);
    const g = (v, to) => { const n = ctx.createGain(); n.gain.value = v; n.connect(to); return n; };
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 12; lim.knee.value = 6; lim.attack.value = 0.002; lim.release.value = 0.14; lim.connect(ctx.destination); this.lim = lim;
    this.master = g(this.vol.master, lim); this.musicBus = g(1, this.master); this.sfxBus = g(1, this.master);
    const rev = ctx.createConvolver(); rev.buffer = reverbIR(ctx); rev.connect(g(0.5, this.master)); this.send = rev;
    this.musicSend = g(1, rev); this.sfxSend = g(0.35, rev); this.sfxBus.connect(this.sfxSend);
    this.music = new Music(ctx, this.S, this.musicBus, this.musicSend);
    // Engine: two detuned saws plus wind, both following speed.
    this.eng = g(0, this.sfxBus); this.engF = ctx.createBiquadFilter(); this.engF.type = 'lowpass'; this.engF.frequency.value = 240; this.engF.connect(this.eng);
    this.engO = [0, 7].map((d) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.detune.value = d * 2; o.frequency.value = 48; o.connect(this.engF); o.start(); return o; });
    this.wind = g(0, this.sfxBus); this.windF = ctx.createBiquadFilter(); this.windF.type = 'bandpass'; this.windF.Q.value = 0.7; this.windF.frequency.value = 700; this.windF.connect(this.wind);
    const n = ctx.createBufferSource(); n.buffer = this.S.noise; n.loop = true; n.connect(this.windF); n.start();
    this.last = {};
    // Announcer: a cleaned-up voice with a short arcade slapback, rendered a line at a time after start-up.
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 140; this.voiceIn = hp;
    const pres = ctx.createBiquadFilter(); pres.type = 'peaking'; pres.frequency.value = 2600; pres.gain.value = 4; hp.connect(pres);
    this.voiceBus = g(0.95, this.master); pres.connect(this.voiceBus);
    const dl = ctx.createDelay(0.5); dl.delayTime.value = 0.105; const fb = g(0.22, dl); pres.connect(dl); dl.connect(fb); dl.connect(g(0.32, this.voiceBus)); pres.connect(g(0.25, rev));
    this.V = {}; const keys = Object.keys(LINES), next = () => { const k = keys.shift(); if (!k) return; const d = speak(LINES[k], ctx.sampleRate), b = ctx.createBuffer(1, d.length, ctx.sampleRate); b.getChannelData(0).set(d); this.V[k] = b; setTimeout(next, 30); }; setTimeout(next, 400);
    this.setVolumes(this.vol);
  }
  setVolumes(v) {
    Object.assign(this.vol, v); if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.vol.master ** 1.5, t, 0.03);
    for (const n of [this.musicBus, this.musicSend]) n.gain.setTargetAtTime(this.vol.music ** 1.5 * 0.8, t, 0.03);
    this.sfxBus.gain.setTargetAtTime(this.vol.sfx ** 1.5, t, 0.03);
  }
  suspend(on) { this.paused = on; if (this.ctx) on ? this.ctx.suspend() : this.ctx.resume(); }

  // ---- building blocks
  hit(name, gain, { rate = 1, pan = 0, when = 0, cut = 0 } = {}) {
    if (!this.ctx) return;
    const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner();
    if (this.retro && CHIP[name]) { const [n, r, k] = CHIP[name]; name = n; rate *= r; gain *= k; }
    s.buffer = this.S[name]; s.playbackRate.value = rate; g.gain.value = gain; p.pan.value = pan;
    if (cut) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; s.connect(f); f.connect(g); } else s.connect(g);
    g.connect(p); p.connect(this.sfxBus); s.start(c.currentTime + when);
  }
  note(midi, gain, dur, { type = 'sine', when = 0, pan = 0, to = null, det = 0 } = {}) {
    if (!this.ctx) return;
    gain *= 2; // sits tonal effects above the music bed
    if (this.retro) { type = type === 'sawtooth' ? 'square' : type === 'sine' ? 'triangle' : type; det = 0; if (type === 'square') gain *= 0.45; }
    const c = this.ctx, t = c.currentTime + when, o = c.createOscillator(), g = c.createGain(), p = c.createStereoPanner();
    o.type = type; o.detune.value = det; o.frequency.setValueAtTime(mtof(midi), t);
    if (to !== null && this.retro) { const n = Math.max(2, Math.round(dur * 30)); for (let i = 1; i <= n; i++) o.frequency.setValueAtTime(mtof(midi + ((to - midi) * i) / n), t + (dur * i) / n); } // stepped, like an old sound chip
    else if (to !== null) o.frequency.exponentialRampToValueAtTime(mtof(to), t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0006, t + dur);
    p.pan.value = pan; o.connect(g); g.connect(p); p.connect(this.sfxBus); o.start(t); o.stop(t + dur + 0.02);
  }
  limit(name, ms) { const n = performance.now(); if (n - (this.last[name] || 0) < ms) return true; this.last[name] = n; return false; }
  get penta() { return this.music?.scale || [0, 3, 5, 7, 10]; } // effects follow the scale of the song that is playing
  get root() { return (this.music?.key || 30) + 48; }
  duckMusic(to, hold, back = 0.25) { const g = this.music.out.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(to, t, 0.015); g.setTargetAtTime(1, t + hold, back); }

  // ---- game events
  say(line, { force = false } = {}) { // one line at a time; an important one cuts in
    if (!this.ctx || this.voiceOff || !this.V[line]) return;
    const t = this.ctx.currentTime; if (!force && t < (this.talkUntil || 0)) return;
    this.talking?.stop(); const s = this.ctx.createBufferSource(); s.buffer = this.V[line]; s.connect(this.voiceIn); s.start(t + 0.02); this.talking = s;
    this.talkUntil = t + s.buffer.duration + 0.25; this.duckMusic(0.55, s.buffer.duration * 0.8, 0.3);
  }
  orb(streak, prism, pan) {
    if (prism) { [0, 7, 12, 19, 24].forEach((n, i) => this.note(this.root + n, 0.15, 0.5, { type: 'triangle', when: i * 0.045, pan: pan * 0.5 })); this.hit('glass', 0.16, { rate: 1.3 }); return; }
    if (this.limit('orb', 34)) return;
    // Climbs a pentatonic ladder with the streak, then keeps dancing around the top.
    const k = streak - 1, idx = k < 15 ? k : 10 + [0, 2, 1, 3, 4, 2][k % 6], n = this.penta[idx % 5] + 12 * Math.floor(idx / 5);
    this.note(this.root + n, 0.2, 0.22, { pan }); this.note(this.root + n + 12, 0.07, 0.11, { type: 'triangle', pan }); this.note(this.root + n + 24, 0.02, 0.05, { type: 'square', pan });
  }
  near(streak, side) {
    this.hit('whoosh', 0.62, { rate: 1.15 * jitter(0.08) + streak * 0.05, pan: side * 0.75 });
    this.note(this.root + 12 + this.penta[Math.min(4, streak - 1)], 0.13, 0.28, { type: 'triangle', when: 0.03, pan: side * 0.3 }); this.note(this.root + (streak > 1 ? 24 : 19) + (streak > 1 ? this.penta[Math.min(4, streak - 1)] : 0), 0.09, 0.32, { type: 'triangle', when: 0.085, pan: side * 0.3 });
  }
  mult(up, m) {
    if (!up) { this.note(this.root - 5, 0.1, 0.3, { type: 'triangle', to: this.root - 12 }); return; }
    const p = this.penta, stack = [0, p[1], p[3], p[4], 12, 12 + p[1], 12 + p[3]].slice(0, 2 + Math.min(5, m - 1)); // bigger multiplier, taller chord
    stack.forEach((n, i) => { this.note(this.root + n, 0.1, 0.45, { type: 'sawtooth', when: i * 0.035, det: -6 }); this.note(this.root + n, 0.1, 0.45, { type: 'triangle', when: i * 0.035 }); });
    this.hit('clap', 0.25, { rate: 1.2 });
  }
  overdrive(tier = 0) {
    this.hit('impact', 1.15); this.hit('crash', 0.4, { rate: 0.8 }); this.note(62, 0.24, 1.0, { type: 'sine', to: 24 });
    for (const [i, n] of [0, 7, 12, 19, 24].entries()) for (const d of [-14, 12]) this.note(this.root - 12 + n, 0.075, 1.1, { type: 'sawtooth', det: d, when: i * 0.012, pan: d / 20 });
    this.hit('whoosh', 0.9, { rate: 0.5, when: 0.3 }); this.hit('impact', 0.9, { rate: 0.7, when: 0.38 }); this.note(this.root - 24, 0.2, 1.6, { type: 'sawtooth', when: 0.38, to: this.root - 12 });
    this.duckMusic(0.12, 0.42, 0.05);
    for (let k = 1; k <= tier; k++) this.note(this.root + 12 + [0, 7, 12, 19, 24][k - 1], 0.06, 1.2, { type: k > 3 ? 'square' : 'triangle', when: 0.38 + k * 0.06, pan: (k % 2 ? -1 : 1) * 0.4 }); // each level stacks a higher voice
    if (tier >= 5) this.hit('riser', 0.5, { rate: 1.4, when: 0.4 });
  }
  blast(nova) { this.hit('impact', nova ? 1.3 : 1, { rate: nova ? 0.55 : 0.8 }); this.hit('crash', nova ? 0.6 : 0.35, { rate: 0.7 }); this.hit('crunch', 0.7, { rate: 0.6, when: 0.05 }); this.note(this.root - 12, 0.18, 0.9, { type: 'sawtooth', to: this.root - 36 }); }
  power(kind) { const up = { magnet: [0, 4, 7, 12], double: [0, 12, 0, 12, 24], warp: [24, 19, 12, 7, 0], barrier: [0, 7, 12, 19], charge: [0, 5, 7, 12, 17, 19, 24] }[kind] || [0, 12];
    up.forEach((n, i) => this.note(this.root + 12 + n, 0.11, 0.35, { type: i % 2 ? 'square' : 'triangle', when: i * 0.045, pan: (i / up.length - 0.5) * 0.8 })); this.hit('riser', 0.25, { rate: 2.2 }); this.hit('bell', 0.3, { rate: 1.2 }); }
  bubble() { this.hit('glass', 0.9, { rate: 0.9 }); this.hit('impact', 0.5, { rate: 1.6 }); [12, 7, 0].forEach((n, i) => this.note(this.root + 12 + n, 0.1, 0.3, { type: 'triangle', when: i * 0.05 })); }
  powerEnd() { this.note(this.root + 12, 0.06, 0.25, { type: 'triangle', to: this.root }); }
  odend() { this.note(this.root + 12, 0.14, 0.6, { type: 'sawtooth', to: this.root - 24 }); this.hit('whoosh', 0.5, { rate: 0.55 }); }
  ready_() { [0, 7, 12].forEach((n, i) => this.note(this.root + 12 + n, 0.15, 0.4, { type: 'square', when: i * 0.07 })); this.hit('riser', 0.28, { rate: 2 }); }
  smash(n, pan) { if (this.limit('smash', 40)) return; this.hit('crunch', 0.75, { rate: jitter(0.12), pan }); this.hit('glass', 0.4, { rate: jitter(0.2), pan }); this.note(this.root - 24 + this.penta[n % 5], 0.22, 0.2, { type: 'triangle' }); }
  horn(pan) { // a train: a two-tone horn that bends down as it rushes past
    if (!this.ready) return; const r = this.root - 12;
    for (const [m, t] of [[r + 4, 0], [r + 7, 0], [r + 4, 0.34], [r + 7, 0.34]]) this.note(m, 0.07, 0.3, { type: 'sawtooth', when: t, pan, to: m - 2, det: 7 });
  }
  warn(type, pan) { // movers chirp, pop-ups knock, shifting gates slide
    if (this.limit('warn', 110)) return;
    if (type === 'mover') { this.note(this.root + 18, 0.12, 0.07, { type: 'square', pan }); this.note(this.root + 24, 0.12, 0.07, { type: 'square', pan, when: 0.09 }); }
    else if (type === 'popup') { for (const w of [0, 0.07, 0.14]) this.note(this.root - 11, 0.15, 0.05, { type: 'square', pan, when: w }); }
    else this.note(this.root, 0.1, 0.24, { type: 'sawtooth', to: this.root + 13, pan });
  }
  jump() { this.hit('whoosh', 0.24, { rate: 1.9 * jitter(0.06) }); this.note(this.root - 12, 0.09, 0.16, { type: 'triangle', to: this.root }); }
  pad() { this.hit('whoosh', 0.5, { rate: 1.6 }); [0, 7, 12].forEach((n, i) => this.note(this.root + 12 + n, 0.09, 0.14, { type: 'square', when: i * 0.035 })); }
  bossIn() { this.hit('impact', 1); for (let i = 0; i < 4; i++) this.note(this.root + (i % 2 ? 6 : 0), 0.12, 0.3, { type: 'square', when: i * 0.32, to: this.root + (i % 2 ? 0 : 6) }); this.note(this.root - 24, 0.2, 1.4, { type: 'sawtooth', to: this.root - 12 }); }
  strike() { this.hit('crunch', 0.8, { rate: 1.3 }); this.hit('impact', 0.6, { rate: 1.4 }); this.note(this.root + 24, 0.12, 0.25, { type: 'square', to: this.root + 12 }); }
  bossDown() { this.hit('impact', 1.3, { rate: 0.6 }); this.hit('crash', 0.7, { rate: 0.6 }); this.hit('crunch', 1, { rate: 0.5, when: 0.1 }); this.best(); }
  land() { this.hit('softkick', 0.35, { rate: 1.5 }); }
  slide() { this.hit('whoosh', 0.34, { rate: 0.95 * jitter(0.06), cut: 2600 }); }
  lane(dir) { if (!this.limit('lane', 60)) this.hit('whoosh', 0.13, { rate: 2.3 * jitter(0.08), pan: dir * 0.35 }); }
  scrape(pan) { this.hit('crunch', 0.3, { rate: 1.7 * jitter(0.1), pan }); }
  collide() { this.hit('impact', 0.85, { rate: 1.25 }); this.hit('crunch', 0.85, { rate: 0.75 }); this.hit('glass', 0.4, { rate: 0.7 }); this.duckMusic(0.2, 0.35, 0.3); this.music?.dip?.(); }
  thunder(k = 1) { this.hit('crash', 0.55 * k, { rate: 0.32 }); this.hit('impact', 0.5 * k, { rate: 0.4, when: 0.05 }); this.hit('crunch', 0.3 * k, { rate: 0.3, when: 0.2 }); }
  death() { this.hit('impact', 1.3, { rate: 0.8 }); this.hit('crunch', 1.0, { rate: 0.5 }); this.hit('glass', 0.6, { rate: 0.5, when: 0.05 }); this.note(50, 0.2, 1.4, { type: 'sawtooth', to: 22 }); this.music.stop(0.9); }
  ghost() { this.note(this.root - 12, 0.07, 0.4, { type: 'sine', to: this.root - 17 }); }
  shield() { [0, 5, 12].forEach((n, i) => this.note(this.root + n, 0.1, 0.4, { when: i * 0.06, type: 'triangle' })); }
  perfect() { const p = this.penta; [12, 12 + p[1], 12 + p[3], 24, 24 + p[1]].forEach((n, i) => this.note(this.root + n, 0.1, 0.5, { type: 'triangle', when: i * 0.05, pan: (i - 2) * 0.25 })); this.hit('crash', 0.14, { rate: 1.5 }); }
  approach() { this.hit('riser', 0.5, { rate: 1.15 }); this.note(this.root - 12, 0.05, 0.9, { type: 'sawtooth', to: this.root + 7 }); }
  portal() { // the old world is sucked away, the new song lands on the downbeat
    this.hit('impact', 0.9); this.hit('whoosh', 0.8, { rate: 0.6 }); this.hit('glass', 0.2, { rate: 1.5 }); this.note(80, 0.1, 0.5, { to: 36 });
  }
  sector() { this.hit('impact', 0.6, { rate: 1.1 }); this.hit('riser', 0.3, { rate: 1.6 }); [0, 12, 19].forEach((n) => this.note(this.root + n, 0.09, 0.9, { type: 'sawtooth' })); }
  best() { [0, 7, 12, 16, 19, 24, 28, 31].forEach((n, i) => this.note(this.root + n, 0.11, 0.8, { type: 'triangle', when: i * 0.06, pan: Math.sin(i) * 0.5 })); this.hit('crash', 0.35); }
  tick(n) { this.note(this.root + (n ? 12 : 24), 0.12, 0.12, { type: 'square' }); }
  unlock() { [0, 4, 7, 12, 16].forEach((n, i) => this.note(this.root + 12 + n, 0.09, 0.6, { type: 'triangle', when: i * 0.07 })); }
  hover() { if (!this.limit('hover', 35)) this.note(this.root + 12, 0.035, 0.05, { type: 'triangle' }); }
  click() { this.hit('bell', 0.16, { rate: 1.5 }); this.hit('softkick', 0.3, { rate: 1.8 }); }
  back() { this.hit('bell', 0.12, { rate: 1 }); }
  launch() { this.hit('impact', 0.8); this.hit('whoosh', 0.7, { rate: 0.7 }); this.hit('crash', 0.3); }

  // ---- continuous
  update({ running, speed, od, intensity, layer = 8 }) {
    if (!this.ctx) return;
    this.music.set(intensity, od, speed, layer); this.music.tick();
    const t = this.ctx.currentTime, on = running ? 1 : 0;
    this.eng.gain.setTargetAtTime(on * (0.05 + od * 0.03), t, 0.1); this.engF.frequency.setTargetAtTime(170 + speed * 340 + od * 600, t, 0.1);
    for (const o of this.engO) o.frequency.setTargetAtTime(40 + speed * 42 + od * 26, t, 0.1);
    this.wind.gain.setTargetAtTime(on * (0.012 + speed * 0.05 + od * 0.05), t, 0.12); this.windF.frequency.setTargetAtTime(500 + speed * 1500 + od * 1400, t, 0.12);
  }
}
