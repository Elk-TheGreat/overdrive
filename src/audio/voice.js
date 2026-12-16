// The announcer: a small formant speech synthesiser. Each line is written as phonemes, rendered once at start-up
// into a sample, and played through the effects bus. No recorded voice ships with the game.
//
// A glottal pulse train (voicing) and noise (breath, hiss, bursts) excite a cascade of resonators set to the
// formants of each sound, and the formants glide from one sound to the next.

// [kind, F1, F2, F3, length ms, voicing, noise, noise centre Hz]
// kinds: v vowel, d diphthong (glides to the second set), l liquid/glide, n nasal, f fricative, s stop, a aspirate
const P = {
  AA: ['v', 730, 1090, 2440, 150], AE: ['v', 660, 1720, 2410, 150], AH: ['v', 620, 1220, 2550, 110], AO: ['v', 570, 840, 2410, 150],
  EH: ['v', 530, 1840, 2480, 120], ER: ['v', 490, 1350, 1690, 140], IH: ['v', 400, 1920, 2560, 95], IY: ['v', 280, 2250, 2900, 130],
  UH: ['v', 440, 1020, 2240, 100], UW: ['v', 310, 870, 2240, 140], AX: ['v', 550, 1300, 2500, 70],
  OW: ['d', 570, 900, 2400, 180, 330, 800, 2300], AY: ['d', 720, 1150, 2450, 200, 320, 2150, 2800], EY: ['d', 520, 1850, 2500, 170, 310, 2250, 2900],
  AW: ['d', 720, 1150, 2450, 200, 330, 850, 2300], OY: ['d', 560, 850, 2400, 200, 330, 2100, 2800],
  L: ['l', 360, 1000, 2650, 70], R: ['l', 420, 1250, 1600, 70], W: ['l', 300, 620, 2200, 60], Y: ['l', 260, 2100, 3000, 55],
  M: ['n', 480, 1050, 2200, 75], N: ['n', 480, 1450, 2550, 70], NG: ['n', 480, 1950, 2650, 80],
  S: ['f', 0, 0, 0, 105, 0, 0.9, 5800], Z: ['f', 0, 0, 0, 85, 0.5, 0.6, 5600], SH: ['f', 0, 0, 0, 115, 0, 0.9, 2900], ZH: ['f', 0, 0, 0, 80, 0.5, 0.6, 2800],
  F: ['f', 0, 0, 0, 95, 0, 0.35, 1600], V: ['f', 0, 0, 0, 70, 0.6, 0.25, 1500], TH: ['f', 0, 0, 0, 90, 0, 0.3, 3800], HH: ['a', 0, 0, 0, 60, 0, 0.5, 0],
  P: ['s', 0, 0, 0, 90, 0, 0.6, 900], B: ['s', 0, 0, 0, 70, 1, 0.45, 900], T: ['s', 0, 0, 0, 85, 0, 0.75, 4200], D: ['s', 0, 0, 0, 65, 1, 0.55, 3800],
  K: ['s', 0, 0, 0, 90, 0, 0.75, 2100], G: ['s', 0, 0, 0, 70, 1, 0.55, 2000], CH: ['s', 0, 0, 0, 130, 0, 0.85, 3000], JH: ['s', 0, 0, 0, 110, 1, 0.7, 2900],
};
// Stops and fricatives borrow formant targets from their neighbours, so the vowels around them bend towards them.
const LOCUS = { P: [400, 900, 2200], B: [400, 900, 2200], T: [400, 1750, 2700], D: [400, 1700, 2650], K: [400, 1900, 2400], G: [400, 1900, 2400],
  CH: [400, 1900, 2600], JH: [400, 1900, 2600], S: [400, 1700, 2600], Z: [400, 1700, 2600], SH: [400, 1850, 2500], ZH: [400, 1850, 2500], F: [400, 1100, 2300], V: [400, 1100, 2300], TH: [400, 1400, 2600] };

// The lines. Stress: 1 marks the loud, long, high syllable. Phonemes are ARPAbet.
export const LINES = {
  overdrive: 'OW1 V ER0 D R AY1 V', clutch: 'K L AH1 CH', enraged: 'EH0 N R EY1 JH D', warning: 'W AO1 R N IH0 NG',
  bossDown: 'B AO1 S D AW1 N', newRecord: 'N UW1 R EH1 K ER0 D', finish: 'F IH1 N IH0 SH', lightsOut: 'L AY1 T S AW1 T',
  mirror: 'M IH1 R ER0 M OW1 D', flip: 'G R AE1 V IH0 T IY0 F L IH1 P', bridge: 'N AE1 R OW0 B R IH1 JH', riskLane: 'R IH1 S K L EY1 N', nice: 'N AY1 S',
  newWorld: 'N UW1 Z OW1 N', shield: 'SH IY1 L D', gameOver: 'G EY1 M OW1 V ER0', maximum: 'M AE1 K S AH0 M AH0 M',
  excellent: 'EH1 K S AX0 L AX0 N T', core: 'K AO1 R', storm: 'TH AH1 N D ER0 S T AO1 R M',
  combo: 'K AA1 M B OW0', repair: 'R IY0 P EH1 R',
};

function resonator(sr) { // two-pole resonator (Klatt), retuned every sample
  let y1 = 0, y2 = 0;
  return (x, f, bw) => {
    const c = -Math.exp(-2 * Math.PI * bw / sr), b = 2 * Math.exp(-Math.PI * bw / sr) * Math.cos(2 * Math.PI * f / sr), a = 1 - b - c;
    const y = a * x + b * y1 + c * y2; y2 = y1; y1 = y; return y;
  };
}
function bp(sr) { // band-pass biquad (constant peak gain), retuned every sample
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return (x, f, q) => { const w = 2 * Math.PI * f / sr, al = Math.sin(w) / (2 * q), a0 = 1 + al; const y = (al * x - al * x2 - (-2 * Math.cos(w)) * y1 - (1 - al) * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; };
}
function band(sr) { let l = 0, b = 0; return (x, hz, q) => { const f = 2 * Math.sin(Math.PI * Math.min(hz, sr / 6.5) / sr); l += f * b; const h = x - l - q * b; b += f * h; return b; }; }

// Render one line to a Float32Array. pitch: base f0 in Hz; rate: speed (1 = normal).
export function speak(line, sr = 44100, { pitch = 104, rate = 1, seed = 1 } = {}) {
  const raw = line.split(' ').map((t) => { const m = t.match(/^([A-Z]+)(\d)?$/); return { p: m[1], st: m[2] === undefined ? -1 : +m[2] }; });
  const toks = []; raw.forEach((k, i) => { toks.push(k); const nx = raw[i + 1]; if (['P', 'T', 'K'].includes(k.p) && nx && 'vdl'.includes(P[nx.p][0])) toks.push({ p: 'HH', st: -1, asp: 1 }); }); // voiceless stops breathe before the vowel
  let rs = seed * 9301 + 49297; const rnd = () => ((rs = (rs * 9301 + 49297) % 233280) / 233280) * 2 - 1;
  // Segment timeline with formant targets.
  const seg = []; let t = 0;
  toks.forEach((k, i) => {
    const d = P[k.p]; if (!d) throw new Error('phoneme ' + k.p);
    const [kind, f1, f2, f3, ms, vo = 1, nz = 0, nf = 0] = d;
    let dur = (k.asp ? 50 : ms) / 1000 / rate; if (k.st === 1) dur *= 1.45; else if (k.st === 0) dur *= 0.8;
    if (i === toks.length - 1 && (kind === 'v' || kind === 'd' || kind === 'n' || kind === 'l')) dur *= 1.1; // the last sound is held a little
    const loc = LOCUS[k.p];
    seg.push({ ...k, kind, t0: t, t1: t + dur, F: kind === 'f' || kind === 's' || kind === 'a' ? (loc || null) : [f1, f2, f3], F2: kind === 'd' ? [d[5], d[6], d[7]] : null, vo: kind === 'f' || kind === 's' ? vo : kind === 'a' ? 0 : 1, nz, nf });
    t += dur;
  });
  // Aspirates take the formants of the sound that follows.
  seg.forEach((s, i) => { if (!s.F) s.F = (seg[i + 1]?.F || seg[i - 1]?.F || [500, 1500, 2500]); });
  const total = t + 0.12, n = Math.ceil(total * sr), out = new Float32Array(n);
  const r1 = resonator(sr), r2 = resonator(sr), r3 = resonator(sr), r4 = resonator(sr), rn = resonator(sr), nb = band(sr), asp = band(sr);
  const stressPeaks = seg.filter((s) => s.st === 1).map((s) => (s.t0 + s.t1) / 2);
  let ph = 0, si = 0, cur = [...(seg.find((x) => x.kind !== 's' && x.kind !== 'f')?.F || [500, 1500, 2500])], cbw = [70, 95, 140], env = 0, nenv = 0, prevG = 0, nfc = 3000;
  const z1 = bp(sr), z2 = bp(sr), a1 = bp(sr), a2 = bp(sr), br = bp(sr), mid = bp(sr); let nas = 0, yp = 0;
  const A = (ms) => 1 - Math.exp(-1000 / (ms * sr)); // smoothing per sample for a time constant in ms, at any sample rate
  const pre = Math.exp(-2 * Math.PI * 530 / sr), kF = A(14), kS = A(6), kUp = A(7), kDn = A(4), kOn = A(28), kB = A(10), kN = A(7), kZ = A(2.5), kC = A(1.5);
  for (let i = 0; i < n; i++) {
    const tt = i / sr; while (si < seg.length - 1 && tt >= seg[si].t1) si++;
    const s = seg[si], u = Math.min(1, (tt - s.t0) / (s.t1 - s.t0));
    // formant target: diphthongs glide, everything else eases towards its own target
    let tg = s.F; if (s.F2) tg = s.F.map((f, j) => f + (s.F2[j] - f) * Math.min(1, Math.max(0, (u - 0.25) / 0.65)));
    const k = s.kind === 's' ? kS : kF; for (let j = 0; j < 3; j++) cur[j] += (tg[j] - cur[j]) * k;
    // pitch: a fall across the line, lifted on stressed syllables, with a little wobble
    let f0 = pitch * (1.18 - 0.32 * (tt / total)); for (const p of stressPeaks) f0 *= 1 + 0.2 * Math.exp(-(((tt - p) / 0.09) ** 2));
    f0 *= 1 + 0.012 * Math.sin(tt * 31) + 0.006 * rnd();
    // voicing amplitude per kind
    const inS = s.kind === 's' && u < 0.62; // stop closure
    let va = s.kind === 'n' ? 0.55 : s.kind === 'l' ? 0.75 : s.kind === 'f' ? s.vo * 0.5 : s.kind === 's' ? (inS ? (si > 0 ? s.vo * 0.04 : 0) : s.vo * 0.8) : s.kind === 'a' ? 0 : 1;
    if (s.st === 0) va *= 0.85;
    env += (va - env) * (va < env ? kDn : tt < 0.06 ? kOn : kUp); // a soft onset, so the start does not pop like a 'b'
    // glottal pulse: a smoothed, skewed pulse at f0
    ph += f0 / sr; if (ph >= 1) ph -= 1;
    const g = ph < 0.42 ? 0.5 - 0.5 * Math.cos(Math.PI * ph / 0.42) : ph < 0.6 ? Math.cos((Math.PI / 2) * (ph - 0.42) / 0.18) : 0; // Rosenberg pulse: abrupt closure, bright
    const dg = g - prevG; prevG = g;
    let v = dg * 6 * (sr / 22050) * env + rnd() * 0.002 * env; // breathy
    // cascade of formants, bandwidths easing too so nothing clicks
    const bw = s.kind === 'n' ? [120, 180, 240] : [60, 90, 130]; for (let j = 0; j < 3; j++) cbw[j] += (bw[j] - cbw[j]) * kB;
    let y = r1(v, cur[0], cbw[0]); y = r2(y, cur[1], cbw[1]); y = r3(y, cur[2], cbw[2]); y = r4(y, 3600, 300); y += mid(y, 900, 0.9) * 0.5;
    nas += ((s.kind === 'n' ? 1 : 0) - nas) * kN; y = y * (1 - 0.75 * nas) + rn(v, 250, 70) * 1.6 * nas; // nasal murmur
    // noise sources: frication, stop bursts and aspiration
    let na = 0;
    if (s.kind === 'f') na = s.nz * Math.min(1, u * 6, (1 - u) * 6 + 0.3);
    if (s.kind === 's' && !inS) { const ms = (tt - s.t0 - (s.t1 - s.t0) * 0.62) * 1000; na = s.nz * (s.p === 'CH' || s.p === 'JH' ? (ms < 8 ? 1.4 : 0.9) : ms < 9 ? 1.5 : Math.exp(-(ms - 9) / 10) * 0.6); } // a sharp burst
    if (s.kind === 'a') na = s.nz;
    nenv += (na - nenv) * kZ;
    let z = 0;
    if (nenv > 0.001) {
      const w = rnd();
      if (s.kind === 'a') z += (a1(w, cur[1], 4) + a2(w, cur[2], 4)) * nenv * 1.2; // breath through the next vowel's shape
      if (s.kind !== 'a') { nfc += (s.nf - nfc) * kC; z += z2(z1(w, nfc, 1.6), nfc, 1.6) * nenv * (nfc > 4000 ? 1.6 : nfc < 2000 ? 0.9 : 1.4); }
    }
    const pe = y - pre * yp; yp = y; // pre-emphasis: lift the upper formants
    out[i] = pe * 2.2 + z * 0.14 + br(rnd(), 3200, 0.8) * env * 0.002 * (1 + Math.max(0, Math.sin(2 * Math.PI * ph)));
  }
  // gentle start and end, normalise
  let peak = 0; for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(out[i]));
  const fade = Math.floor(sr * 0.01); for (let i = 0; i < fade; i++) { out[i] *= i / fade; out[n - 1 - i] *= i / fade; }
  if (peak > 0) for (let i = 0; i < n; i++) out[i] = Math.tanh((out[i] / peak) * 1.4) * 0.92;
  return out;
}

// Build every line as an AudioBuffer.
export function buildVoice(ctx) {
  const V = {};
  for (const [k, line] of Object.entries(LINES)) { const d = speak(line, ctx.sampleRate); const b = ctx.createBuffer(1, d.length, ctx.sampleRate); b.getChannelData(0).set(d); V[k] = b; }
  return V;
}
