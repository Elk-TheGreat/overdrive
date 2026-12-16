// Soundtrack. Phonk songs use the hand-built player below; every other genre is data (songs.js) for playGenre().
// Layers fade in with `intensity` (0..1); OVERDRIVE opens a second lead and doubles the drums.
import { mtof, shaper } from './synth.js';
import { GENRE_SONGS } from './songs.js';

const _ = null;
// Riffs are 32 sixteenths (two bars) in semitones from the key. Chords are semitone roots, one per bar.
export const SONGS = {
  meridian: {
    name: 'DEAD STAR DRIFT', key: 30, bpm: 144,
    riffs: {
      A: [0, _, _, 0, _, _, 3, _, 0, _, -2, _, 0, _, _, 7, 0, _, _, 0, _, _, 5, _, 3, _, 2, _, -2, _, _, _],
      B: [7, _, 7, _, _, 5, _, 3, _, _, 5, _, 3, _, 2, _, 0, _, 0, _, _, 3, _, 2, _, _, -2, _, 0, _, _, _],
      C: [12, _, _, 10, _, _, 7, _, 8, _, 7, _, 5, _, 3, _, 5, _, _, 3, _, _, 2, _, 3, _, 2, _, 0, _, -2, _],
    },
    chords: { A: [0, 0, -4, -2], B: [0, 3, -4, -2], C: [-4, -2, 0, 0] },
  },
  prism: {
    name: 'AURORA SLIP', key: 33, bpm: 140,
    riffs: {
      A: [7, _, _, 3, _, _, 5, _, _, 7, _, _, 10, _, 7, _, 5, _, _, 3, _, _, 0, _, _, 2, _, _, 3, _, _, _],
      B: [0, _, _, 7, _, _, 12, _, _, 10, _, _, 7, _, 5, _, 3, _, _, 7, _, _, 10, _, _, 7, _, _, 5, _, 2, _],
      C: [15, _, 14, _, 12, _, _, 7, _, _, 10, _, 12, _, _, _, 14, _, 12, _, 10, _, _, 5, _, _, 7, _, 3, _, _, _],
    },
    chords: { A: [0, -4, 3, -2], B: [-4, -2, 0, 3], C: [5, 0, -4, -2] },
  },
  blackline: {
    name: 'ZERO LIGHT', key: 29, bpm: 152,
    riffs: {
      A: [0, _, _, _, 0, _, 0, _, _, _, 6, _, 5, _, _, _, 0, _, _, _, 0, _, 0, _, _, _, 3, _, -1, _, _, _],
      B: [12, _, 0, _, 11, _, 0, _, 7, _, 0, _, 6, _, 5, _, 12, _, 0, _, 11, _, 0, _, 7, _, 0, _, 3, _, 2, _],
      C: [0, 3, _, 0, _, 5, _, 0, _, 6, _, 5, _, 3, _, _, 0, 3, _, 0, _, 7, _, 0, _, 6, _, 5, _, 3, 2, _],
    },
    chords: { A: [0, 0, 0, -1], B: [0, 0, -4, -5], C: [5, 5, 0, -1] },
  },
  ...GENRE_SONGS,
};
const MINOR = [0, 3, 5, 7, 10];
const CHORD = { m: [0, 3, 7, 12], M: [0, 4, 7, 12], 5: [0, 7, 12, 19], 7: [0, 4, 7, 10], m9: [0, 3, 10, 14], M9: [0, 4, 11, 14] };
export const SONG_NAMES = Object.fromEntries(Object.entries(SONGS).map(([k, v]) => [k, v.name]));
// Sections of SEC bars: A and B the main hooks, C a variation, D a breakdown, U a build back into the drop.
// Sixteen sections, so a song runs about two minutes before it comes round again.
const FORM = 'AABACCBADUCCBACA', GFORM = 'AABACCBADUBBCCAB';
const SEC = 4

const KICK = { A: 'x...x...x...x...', B: 'x...x..x..x.x...', C: 'x..x..x...x.x..x' };
// Moves each note of a melody one step up the song's scale: the C section's variation of its hook.
const lift = (a, sc) => a.map((n) => { if (n === null) return null; const o = Math.floor(n / 12), pc = ((n % 12) + 12) % 12; let i = sc.findIndex((d) => d >= pc); if (i < 0) i = sc.length; return i + 1 < sc.length ? o * 12 + sc[i + 1] : (o + 1) * 12 + sc[(i + 1) % sc.length]; });
const BASS = { A: [0, 3, 6, 10, 14], B: [0, 2, 6, 8, 11, 14], C: [0, 3, 6, 8, 10, 13] };

export const FULL_PASS = 16 * 4 * 16; // sixteenths in one pass through a song's form
export class Music {
  constructor(ctx, samples, out, send) {
    Object.assign(this, { ctx, S: samples, intensity: 0, od: 0, style: 'menu', on: false, beats: [], step: 0, nextT: 0, tempo: 144, speed: 0 });
    this.song = SONGS.meridian;
    const g = (v, to) => { const n = ctx.createGain(); n.gain.value = v; n.connect(to); return n; };
    this.filter = ctx.createBiquadFilter(); this.filter.type = 'lowpass'; this.filter.frequency.value = 900; this.filter.Q.value = 0.6;
    this.out = g(1, out); this.trim = g(1, this.out); this.filter.connect(this.trim);
    this.duck = g(1, this.filter); // everything melodic pumps against the kick
    this.L = { drums: g(0.9, this.filter), perc: g(0, this.filter), bass: g(0.6, this.duck), bell: g(0, this.duck), pad: g(0.2, this.duck), arp: g(0, this.duck), lead: g(0, this.duck) };
    this.rev = g(0.5, send); for (const k of ['bell', 'pad', 'lead', 'arp']) this.L[k].connect(this.rev);
    this.clap = g(0.22, send); this.L.perc.connect(this.clap);
    // Mono 808 voice: sine into drive, gliding between notes.
    this.sub = ctx.createOscillator(); this.sub.type = 'sine'; this.sub.frequency.value = 46;
    this.saw = ctx.createOscillator(); this.saw.type = 'sawtooth'; this.saw.frequency.value = 46;
    const sg = g(0.22, (this.bassEnv = g(0, (this.drive = shaper(ctx, 3.4))))); this.sub.connect(this.bassEnv); this.saw.connect(sg);
    this.bassLP = ctx.createBiquadFilter(); this.bassLP.type = 'lowpass'; this.bassLP.frequency.value = 420; this.drive.connect(this.bassLP); this.bassLP.connect(this.L.bass);
    this.sub.start(); this.saw.start();
    const dist = shaper(ctx, 7), cab = ctx.createBiquadFilter(); cab.type = 'lowpass'; cab.frequency.value = 3600; this.amp = ctx.createGain(); this.amp.connect(dist); dist.connect(cab); cab.connect(g(0.3, this.L.bell)); // guitar lead
    const im = new Float32Array(24), re = new Float32Array(24); for (let n = 1; n < 24; n++) im[n] = (2 / (n * Math.PI)) * Math.sin(n * Math.PI * 0.25); this.thin = ctx.createPeriodicWave(re, im); // 25% pulse
    const oi = new Float32Array(9); for (const [n, v] of [[1, 1], [2, 0.7], [3, 0.45], [4, 0.35], [6, 0.2], [8, 0.16]]) oi[n] = v; this.organ = ctx.createPeriodicWave(new Float32Array(9), oi);
  }
  setSong(id) { this.song = SONGS[id] || SONGS.meridian; }
  // During a boss fight the song loops its two hardest sections with the OVERDRIVE drums.
  secOf(bar, form) { return this.boss ? (Math.floor(bar / SEC) % 2 ? 'B' : 'C') : form[Math.floor(bar / SEC) % form.length]; }
  hookC(song) { return (song._c ||= [...lift(song.hooks.A.slice(0, 16), song.scale || MINOR), ...song.hooks.B.slice(16)]); }
  get key() { return this.song.key; }
  get scale() { return this.song.scale || MINOR; }
  travel(id) { // through a portal: the new song drops in on its first beat
    const t = this.ctx.currentTime; this.setSong(id); this.step = 0; this.nextT = t + 0.06; this.beats.length = 0; this.arrived = true;
    this.bassEnv.gain.cancelScheduledValues(t); this.bassEnv.gain.setTargetAtTime(0, t, 0.02);
  }

  start(style, { restart = true } = {}) {
    const t = this.ctx.currentTime;
    this.style = style;
    if (restart || !this.on) { this.step = 0; this.nextT = t + 0.04; this.beats.length = 0; this.arrived = false; }
    this.on = true;
    this.out.gain.cancelScheduledValues(t); this.out.gain.setTargetAtTime(1, t, 0.02);
    this.mix(0.05);
  }
  stop(fade = 0.5) { // "tape stop": the world falls away under a closing filter
    const t = this.ctx.currentTime; this.on = false;
    this.filter.frequency.cancelScheduledValues(t); this.filter.frequency.setTargetAtTime(90, t, fade * 0.35); this.out.gain.setTargetAtTime(0, t + fade * 0.5, fade * 0.3);
    this.bassEnv.gain.cancelScheduledValues(t); this.bassEnv.gain.setTargetAtTime(0, t, 0.08); this.sub.frequency.setTargetAtTime(20, t, 0.2);
  }
  muffle(on) { this.muffled = on; this.mix(0.08); }
  dip() { const t = this.ctx.currentTime, b = 60 / (this.tempo || 120); this.dipUntil = t + b; this.filter.frequency.cancelScheduledValues(t); this.filter.frequency.setTargetAtTime(240, t, 0.015); setTimeout(() => this.mix(0.15), b * 1000 + 20); }
  set(intensity, od, speed, layer = 8) { this.intensity = intensity; this.od = od; this.speed = speed; this.layer = layer; }
  mix(k = 0.25) {
    const t = this.ctx.currentTime, i = this.intensity, od = this.od, L = this.L, st = this.style;
    // Layers: in a race the band joins in as the combo multiplier climbs (bass at x2, the hook at x3, arps at x4,
    // pads at x5, the lead at x6) and drops back fast when a hit resets it. OVERDRIVE brings everyone in.
    const lay = st !== 'menu' && st !== 'zen' ? (od > 0.5 ? 8 : this.layer ?? 8) : 8, on = (n) => (lay >= n ? 1 : 0);
    const LK = new Map([[L.bass, 0.35 + 0.65 * on(2)], [L.bell, 0.3 + 0.7 * on(3)], [L.arp, 0.1 + 0.9 * on(4)], [L.pad, 0.5 + 0.5 * on(5)], [L.lead, on(6)]]);
    const fall = lay < (this.lastLayer ?? 8); this.lastLayer = lay;
    const to = (n, v) => { const f = LK.get(n) ?? 1; n.gain.setTargetAtTime(v * f, t, f < 1 && fall ? 0.05 : k); };
    const ramp = (a, b) => Math.min(1, Math.max(0, (i - a) / (b - a)));
    let cut = 18000;
    if (st === 'menu') { to(L.drums, 0.45); to(L.perc, 0.5); to(L.bass, 0.22); to(L.bell, 0.42); to(L.pad, 0.3); to(L.arp, 0.1); to(L.lead, 0); cut = 2100; }
    else if (st === 'zen') { to(L.drums, 0.4); to(L.perc, 0.26); to(L.bass, 0.2); to(L.bell, 0.16); to(L.pad, 0.75); to(L.arp, 0.62); to(L.lead, od * 0.22); cut = 3800 + od * 9000; }
    else if (this.song.drums) { // genre songs arrive nearly full and open up further with intensity
      to(L.drums, 0.62); to(L.perc, 0.72 + 0.2 * ramp(0, 0.5)); to(L.bass, 0.34 + od * 0.04); to(L.bell, 0.6 + 0.1 * ramp(0, 0.5)); to(L.pad, 0.34 + 0.12 * ramp(0.2, 0.8)); to(L.arp, 0.3 + 0.3 * ramp(0.1, 0.6)); to(L.lead, 0.25 * ramp(0.5, 1) + od * 0.4 + 0.14 * on(6));
      cut = 11000 + 7000 * Math.max(ramp(0, 0.4), od);
    }
    else {
      to(L.drums, 0.58 + 0.1 * ramp(0, 0.4)); to(L.perc, 0.55 + 0.55 * ramp(0.03, 0.4) + od * 0.1); to(L.bass, 0.25 + 0.08 * ramp(0.1, 0.8) + od * 0.04);
      to(L.bell, 0.46 + 0.3 * ramp(0, 0.35)); to(L.pad, 0.16 + 0.34 * ramp(0.25, 0.8) + od * 0.14); to(L.arp, 0.5 * ramp(0.25, 0.6) + od * 0.16); to(L.lead, 0.42 * ramp(0.65, 1) + od * 0.5 + 0.16 * on(6));
      cut = 5200 + 12000 * Math.max(ramp(0, 0.3), od);
    }
    if (st !== 'menu' && st !== 'zen') cut *= 0.42 + 0.58 * Math.min(1, Math.max(0, this.speed || 0)); // the song opens up as you go faster
    if (t < (this.dipUntil || 0)) cut = 240; // and drops away for a beat when you are hit
    this.trim.gain.setTargetAtTime(this.song.gain || 1, t, 0.03);
    if (this.muffled) cut = 420;
    to(this.rev, this.muffled ? 0.04 : 0.5); to(this.clap, this.muffled ? 0.02 : 0.22);
    this.filter.frequency.setTargetAtTime(cut, t, k);
    this.bassLP.frequency.setTargetAtTime(380 + 500 * i + 900 * od, t, k);
  }

  // Called often; schedules a short window ahead on the audio clock.
  tick(ahead = 0.14) {
    if (!this.on) return;
    const t = this.ctx.currentTime;
    if (this.nextT < t - 0.3) this.nextT = t + 0.02; // resumed after being suspended
    if (t - (this.lastMix || 0) > 0.1) { this.lastMix = t; this.mix(); }
    while (this.nextT < t + ahead) {
      this.tempo = this.style === 'zen' ? (this.song.drums ? this.song.bpm * 0.86 : 118) : this.song.bpm + (this.style === 'menu' ? -8 : (this.speed * 20 + this.od * 5) * (this.song.push ?? 1) + (this.boss ? 6 : 0) + (this.boss && this.rage ? 8 : 0));
      if (this.song.drums) this.playGenre(this.step, this.nextT); else this.play(this.step, this.nextT); this.step++; this.nextT += 15 / this.tempo;
    }
  }
  one(buf, t, gain, to, { rate = 1, pan = 0 } = {}) {
    const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = buf; s.playbackRate.value = rate; g.gain.value = gain; s.connect(g);
    if (pan) { const p = this.ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(to); } else g.connect(to);
    s.start(t);
  }
  tone(type, midi, t, dur, gain, to, { cut = 3000, q = 1, det = 0, att = 0.004, sweep = 1 } = {}) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
    if (typeof type === 'string') o.type = type; else o.setPeriodicWave(type); o.frequency.value = mtof(midi); o.detune.value = det; f.type = 'lowpass'; f.Q.value = q;
    f.frequency.setValueAtTime(cut * sweep, t); f.frequency.exponentialRampToValueAtTime(Math.max(80, cut), t + dur * 0.6);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + att); g.gain.setTargetAtTime(0, t + dur * 0.55, dur * 0.2);
    o.connect(f); f.connect(g); g.connect(to); o.start(t); o.stop(t + dur * 1.6);
  }

  play(step, t) {
    const { S, L, song } = this, i = this.intensity, od = this.od > 0.5 || this.boss, menu = this.style === 'menu', zen = this.style === 'zen';
    const s16 = step % 16, bar = Math.floor(step / 16), part = menu || zen ? 'A' : this.secOf(bar, FORM), inSec = bar % SEC, sixteenth = 15 / this.tempo;
    const brk = part === 'D', bld = part === 'U', sec = brk || bld ? 'A' : part;
    if (bld) { this.build(step, t, inSec, s16, sixteenth); return; }
    const riff = song.riffs[sec], root = song.chords[sec][bar % 4], key = song.key;
    const fill = inSec === SEC - 1 && s16 >= 8 && !menu && !zen && !od && !brk, turn = bar % 4 === 3;

    // --- drums
    const kickHit = brk ? s16 % 8 === 0 : zen ? s16 % 8 === 0 : od ? s16 % 4 === 0 || (s16 === 14 && bar % 2) : KICK[sec][s16] === 'x' && !fill;
    if (kickHit) {
      this.one(zen || menu || brk ? S.softkick : S.kick, t, zen ? 0.8 : 0.95, L.drums);
      const d = this.duck.gain; d.cancelScheduledValues(t); d.setValueAtTime(zen ? 0.75 : 0.34, t); d.linearRampToValueAtTime(1, t + sixteenth * 3.1);
      this.beats.push(t);
    }
    if (inSec === 0 && s16 === 0 && (bar > 0 || this.arrived) && !zen) this.one(S.crash, t, menu ? 0.15 : 0.34, L.drums);
    if ((s16 === 4 || s16 === 12) && !brk) this.one(S.clap, t, zen ? 0.3 : 0.85, L.perc);
    if (fill) this.one(S.snare, t, 0.3 + (s16 - 8) * 0.07, L.perc, { rate: 1 + (s16 - 8) * 0.035 });
    if (bar % 8 === 7 && s16 === 0 && !menu && !zen) this.one(S.riser, t, 0.2, L.drums, { rate: (1.1 * this.tempo) / (60 * 4) });
    const swing = s16 % 2 ? sixteenth * 0.08 : 0;
    if (brk ? s16 % 2 === 0 : s16 % 2 === 0 || (i > 0.25 && (s16 * 7 + bar) % 5 < 2) || od) this.one(S.hat, t + swing, (s16 % 4 === 2 ? 0.34 : 0.18) * (0.85 + Math.random() * 0.3), L.perc, { pan: s16 % 4 === 1 ? -0.3 : 0.18, rate: 0.96 + Math.random() * 0.08 });
    if (s16 % 4 === 2 && (i > 0.15 || menu)) this.one(S.openhat, t, zen ? 0.08 : 0.22, L.perc, { rate: 1.05 });
    if (i > 0.5 && turn && s16 >= 12) this.one(S.hat, t + sixteenth / 2, 0.2, L.perc, { rate: 1.1, pan: 0.35 }); // rolls

    // --- 808
    if (!fill && (zen || brk ? s16 === 0 || (s16 === 10 && !brk) : BASS[sec].includes(s16) || (od && s16 % 4 === 2))) {
      const hop = s16 === 14 && bar % 2 ? 12 : s16 === 10 && i > 0.3 && bar % 4 === 1 ? 7 : 0, m = key + root + hop, f = mtof(m), e = this.bassEnv.gain, len = sixteenth * (zen ? 7 : 2.6);
      for (const o of [this.sub, this.saw]) { o.frequency.cancelScheduledValues(t); o.frequency.setTargetAtTime(f, t, s16 === 0 ? 0.004 : 0.018); }
      e.cancelScheduledValues(t); e.setTargetAtTime(zen ? 0.5 : 0.92, t, 0.004); e.setTargetAtTime(0, t + len * 0.6, len * 0.3);
    }
    // --- cowbell hook, with an echo tap an eighth later
    const n = riff[step % 32];
    if (n !== _ && !(menu && bar % 4 === 3 && s16 > 8)) {
      const rate = 2 ** ((key + 24 + n + 12 - 73) / 12);
      if (L.bell.gain.value > 0.01) { this.one(S.bell, t, 0.62, L.bell, { rate, pan: -0.06 }); this.one(S.bell, t + sixteenth * 3, 0.13, L.bell, { rate, pan: 0.5 }); if (i > 0.45 && inSec >= SEC / 2) this.one(S.bell, t, 0.2, L.bell, { rate: rate * 2, pan: 0.2 }); }
      if (od || ((i > 0.7 || this.layer >= 6) && !zen)) for (const d of [-13, 0, 12]) this.tone('sawtooth', key + 36 + n, t, sixteenth * 2.4, 0.15, L.lead, { det: d, cut: 2600 + i * 2500, sweep: 2.2, q: 3 });
    }
    // --- pad: chord per bar, hollow and vowel-like
    if (s16 === 0) {
      const third = [0, 5, -5].includes(root) ? 3 : 4, dur = sixteenth * 15;
      for (const [k, iv] of [0, third, 7, 12].entries()) for (const d of [-9, 8]) this.tone('sawtooth', key + 24 + root + iv, t, dur, brk ? 0.19 : 0.085, L.pad, { det: d + k, cut: zen ? 1300 : 900 + i * 900, att: dur * 0.2, q: 1.5 });
    }
    // --- arpeggio
    if (i > 0.28 || zen || od || menu) {
      const third = [0, 5, -5].includes(root) ? 3 : 4, pat = [0, 7, 12, third + 12, 7, 12, third, 19][(step * 3 + (bar % 2) * 2) % 8];
      if (zen ? s16 % 2 === 0 : (s16 * 5 + bar) % 8 !== 3) this.tone(zen ? 'triangle' : 'square', key + 36 + root + pat + (zen ? 12 : 0), t + swing, sixteenth * (zen ? 3 : 1.2), zen ? 0.34 : 0.13, L.arp, { cut: 900 + 2600 * i + (zen ? 900 : 0), sweep: 2, q: 4 });
    }
  }
  // ---- pattern player for every genre that is not phonk
  // One note of a named instrument. `m` is a MIDI note, `n` its length in sixteenths.
  voice(v, m, t, n, gain, to) {
    const x = 15 / this.tempo, d = n * x, i = this.intensity, smp = (name, base, g) => this.one(this.S[name], t, gain * g, to, { rate: 2 ** ((m - base) / 12) });
    switch (v) {
      case 'supersaw': for (const k of [-16, -6, 7, 15]) this.tone('sawtooth', m, t, d * 1.1, gain * 0.2, to, { det: k, cut: 2600 + i * 3500, sweep: 1.5, q: 0.8, att: 0.01 }); break;
      case 'pluck': this.tone('sawtooth', m, t, x * 1.5, gain * 0.42, to, { cut: 700 + i * 900, sweep: 4.5, q: 3 }); break;
      case 'soft': this.tone('triangle', m, t, x * 3, gain * 0.5, to, { cut: 2600 }); break;
      case 'keys': this.tone('sine', m, t, x * 5, gain * 0.62, to, { cut: 6000 }); this.tone('triangle', m + 12, t, x * 2, gain * 0.2, to, { cut: 5000 }); this.tone('sine', m + 24, t, x, gain * 0.12, to, { cut: 9000 }); break;
      case 'chip': this.tone(this.thin, m, t, Math.min(d, x * 1.5), gain * 0.5, to, { cut: 9000, q: 0.3, att: 0.001 }); break;
      case 'brass': for (const k of [-8, 7]) this.tone('sawtooth', m, t, d * 0.9, gain * 0.36, to, { det: k, cut: 1900, sweep: 0.5, q: 1.4, att: 0.022 }); this.tone('square', m, t, d * 0.8, gain * 0.1, to, { cut: 1400, att: 0.02 }); break;
      case 'organ': this.tone(this.organ, m, t, Math.min(d, x * 2), gain * 0.34, to, { cut: 4200, q: 0.4 }); break;
      case 'stab': for (const k of [-10, 9]) this.tone('sawtooth', m, t, x * 1.4, gain * 0.24, to, { det: k, cut: 900, sweep: 3, q: 3 }); break;
      case 'acid': this.tone('sawtooth', m, t, x * 1.7, gain * 0.42, to, { cut: 260 + i * 700 + 420 * (1 + Math.sin(this.step * 0.11)), sweep: 4.2, q: 13 }); break;
      case 'guitar': for (const k of [-5, 4]) this.tone('sawtooth', m, t, d * 1.2, gain * 0.5, this.amp, { det: k, cut: 5200, q: 0.5 }); break;
      case 'chug': smp('chug', 40, 0.5); break;
      case 'oud': smp('oud', 57, 0.75); break;
      case 'marimba': smp('marimba', 69, 0.85); break;
    }
  }
  bassNote(v, m, t, n, gain) {
    const x = 15 / this.tempo, L = this.L.bass, d = n * x;
    if (v === '808') {
      const f = mtof(m), e = this.bassEnv.gain; for (const o of [this.sub, this.saw]) { o.frequency.cancelScheduledValues(t); o.frequency.setTargetAtTime(f, t, 0.012); }
      e.cancelScheduledValues(t); e.setTargetAtTime(gain, t, 0.004); e.setTargetAtTime(0, t + x * 2.4, x * 1.4); return;
    }
    if (v === 'saw') { this.tone('sawtooth', m, t, x * 1.1, gain * 0.95, L, { cut: 420 + this.intensity * 500, sweep: 3, q: 2 }); this.tone('sine', m, t, x * 1.2, gain * 0.8, L); }
    else if (v === 'reese') { for (const k of [-18, 17]) this.tone('sawtooth', m + 12, t, d, gain * 0.5, L, { det: k, cut: 360 + this.intensity * 300, q: 1 }); this.tone('sine', m, t, d, gain * 1.1, L); }
    else if (v === 'pulse') this.tone('triangle', m, t, x * 1.6, gain * 1.5, L, { cut: 5000 });
    else if (v === 'upright') { this.tone('triangle', m, t, x * 3.2, gain * 1.3, L, { cut: 700, sweep: 2.5 }); this.tone('sine', m, t, x * 3, gain * 0.8, L); }
    else if (v === 'pick') { this.tone('sawtooth', m, t, x * 1.1, gain * 0.9, L, { cut: 900, sweep: 2 }); this.tone('sine', m, t, x * 1.2, gain * 0.6, L); }
    else if (v === 'round') { this.tone('sine', m, t, x * 2.6, gain * 1.5, L, { cut: 900 }); this.tone('triangle', m + 12, t, x * 1.2, gain * 0.35, L, { cut: 800 }); }
    else if (v === 'rumble') { this.tone('sine', m, t, x, gain * 1.2, L, { cut: 300 }); this.tone('sawtooth', m, t, x * 0.9, gain * 0.4, L, { cut: 240, q: 2 }); }
  }
  playGenre(step, at) {
    const { S, L, song } = this, i = this.intensity, od = this.od > 0.5 || this.boss, menu = this.style === 'menu', zen = this.style === 'zen';
    const s16 = step % 16, bar = Math.floor(step / 16), x = 15 / this.tempo, t = at + (s16 % 2 ? x * (song.swing || 0) : 0), key = song.key;
    const part = menu || zen ? 'A' : this.secOf(bar, GFORM), brk = part === 'D';
    if (part === 'U') { this.build(step, at, bar % SEC, s16, x, song); return; }
    const D = od && song.drums.od ? { ...song.drums, ...song.drums.od } : song.drums, vel = (p) => (p && p[s16] !== '.' ? +p[s16] / 9 : 0), last = (a, k) => { let n = 1; while (n < 8 && a[(k + n) % 32] === null) n++; return n; };
    const fill = bar % 4 === 3 && s16 >= 12 && !menu && !zen;
    // drums
    const k = brk ? 0 : vel(D.k);
    if (k && !(zen && s16 % 8)) {
      this.one(zen || menu ? S.softkick : S.kick, t, 0.95 * k, L.drums); if (s16 % 4 === 0) this.beats.push(t);
      if (k > 0.8) { const d = this.duck.gain; d.cancelScheduledValues(t); d.setValueAtTime(zen ? 0.8 : 0.45, t); d.linearRampToValueAtTime(1, t + x * 2.8); }
    }
    if (s16 === 0 && bar % 8 === 0 && (bar || this.arrived) && !zen) this.one(S.crash, t, menu ? 0.12 : 0.32, L.drums);
    let v = brk ? 0 : vel(D.s); if (fill && !brk) v = Math.max(v, 0.4 + (s16 - 12) * 0.12); if (v) this.one(S[song.snare], t, v * (zen ? 0.35 : 0.85), L.perc);
    if ((v = vel(D.h) * (brk ? (s16 % 4 === 2 ? 0.7 : 0) : 1))) this.one(S[song.hat || 'hat'], t, v * 0.42 * (0.88 + Math.random() * 0.24), L.perc, { pan: s16 % 4 === 1 ? -0.3 : 0.2, rate: 0.96 + Math.random() * 0.08 });
    if ((v = vel(D.o)) && !brk) this.one(S.openhat, t, v * 0.3, L.perc, { rate: 1.05 });
    if ((v = vel(D.p)) && song.perc && !brk) this.one(S[song.perc], t, v * 0.62, L.perc, { rate: [1, 1.34, 0.89, 1.12][(s16 * 5 + bar) % 4], pan: Math.sin(s16 * 2.1) * 0.5 });
    if (song.perc2 && !brk && (v = vel(song.perc2[1]))) this.one(S[song.perc2[0]], t, v * 0.36, L.perc, { pan: 0.35 });
    // harmony
    const [root, q] = song.chords[part === 'C' ? (bar + 2) % 4 : bar % 4], tones = CHORD[q], at32 = step % 32;
    const hook = part === 'B' ? song.hooks.B : part === 'C' ? this.hookC(song) : song.hooks.A;
    const b = brk ? (s16 === 0 ? 0 : null) : song.bass[at32]; if (b !== null && !(zen && s16 % 4)) this.bassNote(song.bassVoice, key + root + b, t, song.bassLen || last(song.bass, at32), 0.6);
    if (s16 === 0 && (song.pad || zen || brk)) for (const [n, iv] of tones.entries()) for (const d of [-9, 8]) this.tone('sawtooth', key + 24 + root + iv, t, x * 15, 0.14 * (song.pad || 0.8) * (brk ? 1.6 : 1), L.pad, { det: d + n, cut: 1000 + i * 1200, att: x * 2.5, q: 0.9 });
    if (song.comp && !brk && (v = vel(song.comp)) && !(zen && s16 % 4)) { if (song.compVoice === 'chug') this.voice('chug', key + 12 + root, t, 1, v * (menu ? 0.5 : 1), L.pad); else for (const iv of tones.slice(0, 3)) this.voice(song.compVoice, key + 24 + root + iv, t, 1, v * 0.62, L.pad); }
    // melody, with an echo, doubled by a lead in OVERDRIVE
    const h = hook[at32];
    if (h !== null) {
      const m = key + 24 + h + (song.key < 33 ? 12 : 0) + (brk ? 12 : 0), n = last(hook, at32);
      if (brk) { this.voice('soft', m, t, n, 0.5 * song.lead, L.bell); this.voice('soft', m, t + x * 6, n, 0.16 * song.lead, L.bell); return; }
      this.voice(song.hookVoice, m, t, n, 0.62 * song.lead, L.bell); if (song.hookVoice !== 'guitar') this.voice(song.hookVoice, m, t + x * 3, Math.min(n, 2), 0.13 * song.lead, L.bell);
      if (od || i > 0.7 || (this.layer >= 6 && !zen && !menu)) for (const d of [-12, 11]) this.tone('sawtooth', m + 12, t, x * Math.min(n, 3), 0.11, L.lead, { det: d, cut: 2600 + i * 2500, sweep: 2, q: 2 });
    }
    if (song.arpVoice && (i > (song.arpMin ?? 0.08) || zen || menu) && !(zen && s16 % 2)) { const a = tones[song.arp[step % song.arp.length]]; this.voice(song.arpVoice, key + 36 + root + a, t, 1, (s16 % 4 === 0 ? 0.85 : 0.62), L.arp); }
  }
  // A build-up: the kick tightens from quarters to eighths, a snare roll speeds up, the bass pulses,
  // and the last sixteenth falls silent before the drop.
  build(step, t, inSec, s16, x, song = null) {
    const { S, L } = this, key = this.song.key, root = song ? song.chords[0][0] : this.song.chords.A[0];
    if (inSec === SEC - 1 && s16 >= 14) return;
    if (inSec === 0 && s16 === 0) this.one(S.riser, t, 0.3, L.drums, { rate: (0.95 * this.tempo) / (60 * 4) });
    if (s16 % (inSec < 2 ? 4 : 2) === 0) { this.one(S.kick, t, 0.8, L.drums); this.beats.push(t); }
    const div = [4, 2, 1, 1][inSec], n = inSec * 16 + s16;
    if (s16 % div === 0) this.one(S[song?.snare || 'snare'], t, 0.22 + (n / 64) * 0.6, L.perc, { rate: 1 + (n / 64) * 0.25 });
    if (s16 % 2 === 0) this.tone('sawtooth', key + 12 + root, t, x * 1.2, 0.2 + inSec * 0.05, L.bass, { cut: 300 + n * 30, q: 3 });
    if (s16 === 0) for (const iv of [0, 7, 12]) this.tone('sawtooth', key + 24 + root + iv, t, x * 15, 0.06, L.pad, { cut: 600 + inSec * 900, att: x * 6, q: 2 });
  }
  // Kick-synced pulse for the visuals.
  pulse() {
    const t = this.ctx.currentTime; while (this.beats.length > 1 && this.beats[1] <= t) this.beats.shift();
    const b = this.beats[0]; return b !== undefined && b <= t ? Math.exp(-(t - b) * 7.5) : 0;
  }
}
