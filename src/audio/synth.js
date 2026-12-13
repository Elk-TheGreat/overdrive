// One-shot samples synthesised at start-up, so the game ships with no audio files.
const TAU = Math.PI * 2;
const rnd = () => Math.random() * 2 - 1;

function make(ctx, secs, fn, ch = 1) {
  const sr = ctx.sampleRate, n = Math.floor(sr * secs), b = ctx.createBuffer(ch, n, sr);
  for (let c = 0; c < ch; c++) {
    const d = b.getChannelData(c), f = fn(sr, c);
    let peak = 0;
    for (let i = 0; i < n; i++) { d[i] = f(i / sr, i); peak = Math.max(peak, Math.abs(d[i])); }
    const fade = Math.min(n, 200); for (let i = 0; i < fade; i++) d[n - 1 - i] *= i / fade;
    if (peak > 0) for (let i = 0; i < n; i++) d[i] /= peak;
  }
  return b;
}
// Small state-variable filter for shaping noise.
function svf(sr) {
  let l = 0, b = 0;
  return (x, hz, q) => { const f = 2 * Math.sin(Math.PI * Math.min(hz, sr / 6.5) / sr); l += f * b; const h = x - l - q * b; b += f * h; return { l, b, h }; };
}

export function buildSamples(ctx) {
  const S = {};
  S.kick = make(ctx, 0.42, () => { let p = 0; return (t) => { const f = 46 + 190 * Math.exp(-t * 42) + 60 * Math.exp(-t * 12); p += (TAU * f) / ctx.sampleRate; return Math.tanh((Math.sin(p) * Math.exp(-t * 7.5) + rnd() * Math.exp(-t * 420) * 0.5) * 2.6); }; });
  S.softkick = make(ctx, 0.4, () => { let p = 0; return (t) => { p += (TAU * (44 + 80 * Math.exp(-t * 30))) / ctx.sampleRate; return Math.sin(p) * Math.exp(-t * 9); }; });
  S.clap = make(ctx, 0.36, (sr) => { const f = svf(sr); return (t) => { let e = 0; for (const o of [0, 0.011, 0.023]) if (t >= o) e = Math.max(e, Math.exp(-(t - o) * 130)); e = Math.max(e, t > 0.032 ? Math.exp(-(t - 0.032) * 17) * 0.75 : 0); const r = f(rnd(), 1500, 0.55); return Math.tanh((r.b + r.h * 0.25) * e * 2.4); }; }, 2);
  S.snare = make(ctx, 0.28, (sr) => { const f = svf(sr); let p = 0; return (t) => { p += (TAU * (185 + 120 * Math.exp(-t * 50))) / sr; return Math.tanh(Math.sin(p) * Math.exp(-t * 24) * 0.9 + f(rnd(), 3800, 0.8).h * Math.exp(-t * 19) * 0.8); }; });
  const metal = (sr, d) => { const f = svf(sr), fr = [3120, 4170, 5320, 6410, 7730, 8890]; return (t) => { let s = 0; for (const h of fr) s += Math.sign(Math.sin(TAU * h * t)); return f(s * 0.12 + rnd() * 0.75, 7200, 0.7).h * Math.exp(-t * d); }; };
  S.hat = make(ctx, 0.09, (sr) => metal(sr, 62));
  S.openhat = make(ctx, 0.3, (sr) => metal(sr, 13));
  S.crash = make(ctx, 1.9, (sr) => metal(sr, 2.3), 2);
  // 808-style cowbell: two detuned squares through a resonant band-pass, with a hard transient. Root = 554 Hz (C#5).
  S.bell = make(ctx, 0.42, (sr) => { const f = svf(sr), g = svf(sr); return (t) => { const a = Math.sign(Math.sin(TAU * 554.4 * t)) + Math.sign(Math.sin(TAU * 831.6 * 1.003 * t)) * 0.8; const r = f(a, 1650, 0.5), q = g(a, 900, 0.8); return Math.tanh((r.b * 0.9 + q.b * 0.55) * (Math.exp(-t * 40) * 1.1 + Math.exp(-t * 9) * 0.75) * 1.7); }; });
  S.impact = make(ctx, 1.7, (sr) => { const f = svf(sr); let p = 0; return (t) => { p += (TAU * (28 + 95 * Math.exp(-t * 7))) / sr; return Math.tanh(Math.sin(p) * Math.exp(-t * 2.4) * 2.2 + f(rnd(), 300 + 5200 * Math.exp(-t * 9), 0.9).l * Math.exp(-t * 5) * 1.6); }; }, 2);
  S.crunch = make(ctx, 0.5, (sr) => { const f = svf(sr); let hold = 0; return (t, i) => { if (i % Math.floor(3 + t * 70) === 0) hold = rnd(); return Math.tanh(f(hold, 900 + 4200 * Math.exp(-t * 14), 0.7).l * Math.exp(-t * 9) * 3.2); }; }, 2);
  S.glass = make(ctx, 0.55, (sr) => { const f = svf(sr), fr = Array.from({ length: 11 }, () => [1900 + Math.random() * 6200, Math.random() * 0.07, 14 + Math.random() * 26]); return (t) => { let s = 0; for (const [h, o, d] of fr) if (t > o) s += Math.sin(TAU * h * (t - o)) * Math.exp(-(t - o) * d) * 0.22; return s + f(rnd(), 4600, 0.9).h * Math.exp(-t * 34) * 0.55; }; }, 2);
  S.whoosh = make(ctx, 0.42, (sr) => { const f = svf(sr); return (t) => { const u = t / 0.42, e = Math.sin(Math.PI * Math.pow(u, 0.55)) ** 2; return f(rnd(), 380 + 3400 * Math.sin(Math.PI * Math.pow(u, 0.6)), 0.42).b * e; }; });
  S.riser = make(ctx, 1.1, (sr) => { const f = svf(sr); return (t) => f(rnd(), 300 + 7000 * (t / 1.1) ** 2, 0.35).b * (t / 1.1) ** 2; }, 2);
  // Percussion and plucked instruments for the genre songs.
  S.tom = make(ctx, 0.36, () => { let p = 0; return (t) => { p += (TAU * (118 + 95 * Math.exp(-t * 26))) / ctx.sampleRate; return Math.tanh(Math.sin(p) * Math.exp(-t * 12) * 1.5 + rnd() * Math.exp(-t * 260) * 0.5); }; });
  S.rim = make(ctx, 0.09, () => (t) => (Math.sin(TAU * 1720 * t) + Math.sin(TAU * 2310 * t) * 0.6) * Math.exp(-t * 85) + rnd() * Math.exp(-t * 500) * 0.4);
  const held = (rate) => () => { let h = 0; return (t, i) => { if (i % rate === 0) h = rnd() > 0 ? 1 : -1; return h; }; };
  S.chipnoise = make(ctx, 0.2, () => { const n = held(5)(); return (t, i) => n(t, i) * Math.exp(-t * 20); });
  S.chiphat = make(ctx, 0.05, () => { const n = held(2)(); return (t, i) => n(t, i) * Math.exp(-t * 75); });
  S.marimba = make(ctx, 0.8, () => (t) => Math.sin(TAU * 440 * t) * Math.exp(-t * 7) + Math.sin(TAU * 1760 * t) * Math.exp(-t * 26) * 0.4 + Math.sin(TAU * 4350 * t) * Math.exp(-t * 70) * 0.16);
  const string = (sr, hz, damp, bright) => { const n = Math.round(sr / hz), d = new Float32Array(n); let l = 0; for (let i = 0; i < n; i++) { l += (rnd() - l) * bright; d[i] = l; } let k = 0; return () => { const a = d[k], b = d[(k + 1) % n]; d[k] = (a + b) * 0.5 * damp; k = (k + 1) % n; return a; }; };
  S.oud = make(ctx, 1.1, (sr) => { const a = string(sr, 220, 0.994, 0.55), b = string(sr, 220.9, 0.994, 0.45); return (t) => Math.tanh((a() + b()) * 1.5) * Math.exp(-t * 1.6); });
  S.chug = make(ctx, 0.3, (sr) => { const a = string(sr, 82.41, 0.975, 0.8), b = string(sr, 123.6, 0.975, 0.8), c = string(sr, 164.8, 0.97, 0.7), f = svf(sr); return (t) => f(Math.tanh((a() + b() + c() * 0.7) * 9), 2700, 0.9).l * Math.exp(-t * 7); });
  S.noise = make(ctx, 2, () => () => rnd());
  return S;
}

export function reverbIR(ctx, secs = 1.9) {
  const n = Math.floor(ctx.sampleRate * secs), b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let lp = 0; for (let i = 0; i < n; i++) { const t = i / n; lp += (rnd() - lp) * (0.75 - 0.55 * t); d[i] = lp * (1 - t) ** 2.6 * (i < 600 ? i / 600 : 1); } }
  return b;
}
export function shaper(ctx, drive) {
  const w = ctx.createWaveShaper(), c = new Float32Array(1025);
  for (let i = 0; i < 1025; i++) { const x = i / 512 - 1; c[i] = Math.tanh(x * drive + 0.08 * x * x * drive); }
  w.curve = c; w.oversample = '2x'; return w;
}
export const mtof = (m) => 440 * 2 ** ((m - 69) / 12);
