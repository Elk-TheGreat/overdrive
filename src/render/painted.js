// The sixteen painted worlds. Colours are linear RGB and deliberately sit below the hazards in brightness;
// the track itself stays dark and neutral everywhere, so magenta, cyan and violet always read the same.
import { RNG } from '../core/rng.js';
import { Props } from './props.js';

const rgb = (r, g, b) => [r, g, b];
const vary = (r, c, k = 0.2) => { const m = r.range(1 - k, 1 + k); return [c[0] * m, c[1] * m, c[2] * m]; };
// fog: haze at the horizon. sun: direction, light colour, ambient. air: drifting particles.
export const PAINTED = {
  coast: { sky: 4, a: '#4fe3ff', b: '#ff8a3c', c: '#ffc46b', fog: [0.42, 0.13, 0.085], sun: [[0.15, 0.45, -0.9], [0.95, 0.5, 0.28], [0.24, 0.17, 0.26]], air: { color: [1, 0.7, 0.4], size: 0.07, fall: -0.2, drift: 0.8, alpha: 0.35 } },
  reef: { sky: 5, a: '#4ff0ff', b: '#3ad6b8', c: '#ffd27a', fog: [0.012, 0.135, 0.185], sun: [[0.2, 1, 0.1], [0.42, 0.75, 0.72], [0.10, 0.23, 0.28]], air: { color: [0.6, 0.95, 1], size: 0.16, fall: -2.4, drift: 0.7, alpha: 0.35, ring: 1 } },
  dune: { sky: 6, a: '#6fe9ff', b: '#ffb35c', c: '#ff8f4a', fog: [0.40, 0.205, 0.09], sun: [[-0.45, 0.6, -0.5], [0.95, 0.62, 0.34], [0.24, 0.17, 0.15]], air: { color: [0.9, 0.62, 0.35], size: 0.07, fall: 0.2, drift: 7, alpha: 0.4 } },
  frost: { sky: 7, a: '#7fe8ff', b: '#8fb8ff', c: '#d8ecff', fog: [0.27, 0.36, 0.49], sun: [[0.4, 0.6, -0.5], [0.52, 0.52, 0.58], [0.22, 0.28, 0.40]], air: { color: [0.92, 0.96, 1], size: 0.13, fall: 3.2, drift: 1.8, alpha: 0.75 } },
  candy: { sky: 8, a: '#5ff5ff', b: '#8dffb0', c: '#ffe27a', fog: [0.17, 0.35, 0.36], sun: [[-0.3, 0.8, 0.5], [0.62, 0.60, 0.55], [0.26, 0.26, 0.34]], air: { color: [1, 0.95, 0.7], size: 0.12, fall: 0.8, drift: 1.2, alpha: 0.5 } },
  haunt: { sky: 9, a: '#8dffcf', b: '#8ae05a', c: '#ffae4a', fog: [0.034, 0.072, 0.052], sun: [[0.35, 0.7, -0.6], [0.26, 0.36, 0.26], [0.05, 0.075, 0.10]], air: { color: [0.75, 1, 0.45], size: 0.1, fall: -0.3, drift: 1, alpha: 0.7 } },
  caldera: { sky: 10, a: '#ffc48a', b: '#ff7a2a', c: '#ffb04a', fog: [0.155, 0.036, 0.014], sun: [[0, 0.25, -1], [0.75, 0.25, 0.10], [0.11, 0.07, 0.08]], air: { color: [1, 0.45, 0.1], size: 0.1, fall: -3.2, drift: 1.6, alpha: 0.9 } },
  cloud: { sky: 12, a: '#5fe8ff', b: '#7fb8ff', c: '#ffd88a', fog: [0.085, 0.15, 0.30], sun: [[0.35, 0.75, -0.5], [0.80, 0.74, 0.62], [0.22, 0.27, 0.40]], air: { color: [1, 1, 1], size: 0.22, fall: 0.3, drift: 3.2, alpha: 0.22 } },
  lunar: { sky: 13, a: '#8fe9ff', b: '#a6b4ff', c: '#ffd27a', fog: [0.016, 0.018, 0.03], sun: [[-0.6, 0.45, -0.4], [0.95, 0.95, 0.9], [0.07, 0.08, 0.12]], air: { color: [0.8, 0.85, 1], size: 0.06, fall: -0.15, drift: 0.4, alpha: 0.3 } },
  sakura: { sky: 14, a: '#7ff0ff', b: '#ff8fc0', c: '#ffc27a', fog: [0.36, 0.17, 0.20], sun: [[0.1, 0.3, -0.95], [0.95, 0.62, 0.55], [0.22, 0.16, 0.24]], air: { color: [1, 0.62, 0.78], size: 0.14, fall: 1.1, drift: 2.4, alpha: 0.8 } },
  rust: { sky: 15, a: '#6fe6ff', b: '#ff9a3c', c: '#ffcf6a', fog: [0.17, 0.085, 0.04], sun: [[0.3, 0.5, -0.8], [0.80, 0.46, 0.22], [0.12, 0.09, 0.08]], air: { color: [1, 0.55, 0.2], size: 0.08, fall: -1.2, drift: 1.4, alpha: 0.75 } },
  storm: { sky: 16, a: '#7fe8ff', b: '#ffe14a', c: '#d8e2ff', fog: [0.06, 0.07, 0.10], sun: [[-0.2, 0.7, -0.6], [0.42, 0.46, 0.58], [0.10, 0.11, 0.15]], air: { color: [0.75, 0.82, 1], size: 0.06, fall: 9, drift: 3, alpha: 0.55 } },
  savanna: { sky: 17, a: '#6fe9ff', b: '#ff8a3a', c: '#ffd06a', fog: [0.38, 0.14, 0.05], sun: [[0, 0.22, -1], [1, 0.52, 0.22], [0.22, 0.13, 0.11]], air: { color: [1, 0.7, 0.35], size: 0.06, fall: -0.1, drift: 2.2, alpha: 0.3 } },
  vapor: { sky: 18, a: '#5ff0ff', b: '#ff8ee0', c: '#b89cff', fog: [0.34, 0.20, 0.42], sun: [[0.3, 0.6, -0.7], [0.80, 0.62, 0.78], [0.30, 0.24, 0.38]], air: { color: [1, 0.8, 1], size: 0.1, fall: -0.15, drift: 0.6, alpha: 0.35 } },
  swamp: { sky: 19, a: '#7fffc8', b: '#9dff3a', c: '#ffcf5a', fog: [0.035, 0.075, 0.035], sun: [[0.3, 0.5, -0.7], [0.30, 0.42, 0.22], [0.06, 0.10, 0.06]], air: { color: [0.7, 1, 0.3], size: 0.09, fall: -0.6, drift: 0.7, alpha: 0.8 } },
  canopy: { sky: 11, a: '#7dffd8', b: '#b6e04a', c: '#ffe08a', fog: [0.13, 0.19, 0.065], sun: [[0.3, 0.8, -0.45], [0.60, 0.56, 0.28], [0.10, 0.16, 0.10]], air: { color: [0.9, 1, 0.5], size: 0.09, fall: -0.2, drift: 0.8, alpha: 0.65 } },
};

// ---- assembled objects --------------------------------------------------------
function palm(P, r, x, z, h) {
  const lean = r.range(-0.22, 0.22), top = [x - Math.sin(lean) * h, Math.cos(lean) * h];
  P.add('cyl', x, 0, z, [0.55, h, 0.55], vary(r, rgb(0.17, 0.085, 0.05)), { tilt: lean });
  for (let i = 0, o = r.next() * 6; i < 8; i++) { const l = r.range(3.4, 4.6); P.add('frond', top[0], top[1] - 0.1, z, [l, l * 0.8, l], vary(r, rgb(0.045, 0.16, 0.085), 0.35), { yaw: o + i * 0.785, sway: 0.25 }); }
}
function pine(P, r, x, z, h) {
  const g = vary(r, rgb(0.035, 0.115, 0.095), 0.3);
  P.add('cyl', x, 0, z, [h * 0.08, h * 0.3, h * 0.08], rgb(0.07, 0.04, 0.03));
  for (let i = 0; i < 3; i++) {
    const w = h * (0.48 - i * 0.12), y = h * (0.14 + i * 0.24);
    P.add('cone', x, y, z, [w, h * 0.42, w], g, { yaw: i }); P.add('cone', x, y + h * 0.2, z, [w * 0.56, h * 0.235, w * 0.56], rgb(0.55, 0.63, 0.72), { yaw: i });
  }
}
function deadTree(P, r, x, z, h) {
  const c = rgb(0.030, 0.034, 0.036), l = r.range(-0.12, 0.12);
  P.add('cyl', x, 0, z, [0.8, h * 0.62, 0.8], c, { tilt: l });
  for (let i = 0; i < 6; i++) { const y = h * r.range(0.28, 0.6), k = h * r.range(0.25, 0.5); P.add('cyl', x - Math.sin(l) * y, y, z, [0.3, k, 0.3], c, { tilt: r.range(0.5, 1.15) * (i % 2 ? 1 : -1), yaw: r.range(-1, 1) }); }
}
function jungleTree(P, r, x, z, h) {
  P.add('cyl', x, 0, z, [h * 0.11, h, h * 0.11], vary(r, rgb(0.085, 0.062, 0.036)));
  for (let i = 0; i < 4; i++) P.add('ball', x + r.range(-0.2, 0.2) * h, h * r.range(0.78, 1.08), z + r.range(-0.2, 0.2) * h, [h * r.range(0.45, 0.7), h * r.range(0.22, 0.34), h * r.range(0.45, 0.7)], vary(r, rgb(0.045, 0.13, 0.035), 0.4));
  for (let i = 0; i < 2; i++) P.add('rod', x + r.range(-0.25, 0.25) * h, h * 0.35, z, [0.12, h * 0.5, 0.12], rgb(0.05, 0.12, 0.03), { sway: 0.5 });
}
function dino(P, x, z, s, side) { // a long-necked giant grazing beside the road, facing the traffic
  const c = rgb(0.085, 0.125, 0.075), belly = rgb(0.13, 0.16, 0.09), o = { ph: x + z, sway: 0 }, Q = Math.PI / 2;
  P.add('ball', x, 7 * s, z, [5.2 * s, 5.6 * s, 11 * s], c, o);
  P.add('ball', x, 6.2 * s, z + 0.5 * s, [4.6 * s, 4.4 * s, 9.4 * s], belly, o);
  for (const [a, b] of [[-1.6, -3.2], [1.6, -3.2], [-1.6, 3.4], [1.6, 3.4]]) P.add('cyl', x + a * s, 0, z + b * s, [1.9 * s, 6.4 * s, 1.9 * s], c, o);
  P.add('cyl', x, 8 * s, z + 3.6 * s, [1.7 * s, 11.5 * s, 1.7 * s], c, { ...o, tilt: -0.55, yaw: Q, sway: 0.06 }); // neck, reaching forward and up
  P.add('ball', x, 17.4 * s, z + 10.4 * s, [1.9 * s, 1.7 * s, 3.6 * s], c, { ...o, sway: 0.06 });
  P.add('ball', x + 0.55 * s, 17.9 * s, z + 11.6 * s, [0.35 * s, 0.35 * s, 0.35 * s], rgb(0.9, 0.8, 0.3), { ...o, glow: 0.4, sway: 0.06 });
  P.add('ball', x - 0.55 * s, 17.9 * s, z + 11.6 * s, [0.35 * s, 0.35 * s, 0.35 * s], rgb(0.9, 0.8, 0.3), { ...o, glow: 0.4, sway: 0.06 });
  P.add('cone', x, 6.6 * s, z - 4.6 * s, [2.8 * s, 14 * s, 2.8 * s], c, { ...o, tilt: 1.42, yaw: Q }); // tail
  for (let i = 0; i < 5; i++) P.add('pyr', x, 9.1 * s - Math.abs(i - 2) * 0.4 * s, z + (i - 2) * 2.2 * s, [0.9 * s, 1.3 * s, 0.9 * s], rgb(0.35, 0.16, 0.06), o); // back plates
}
function whale(P, x, y, z, s) {
  const c = rgb(0.035, 0.085, 0.13), o = { bob: 1.2, ph: x + z };
  P.add('ball', x, y, z, [7 * s, 6 * s, 22 * s], c, o); P.add('ball', x, y - 0.9 * s, z + 2 * s, [6 * s, 5 * s, 17 * s], rgb(0.16, 0.24, 0.27), o); P.add('ball', x, y + 0.4 * s, z - 11 * s, [2.4 * s, 2.2 * s, 9 * s], c, o);
  for (const k of [-1, 1]) { P.add('ball', x + k * 2.4 * s, y + 0.5 * s, z - 15 * s, [5 * s, 0.6 * s, 2.4 * s], c, o); P.add('ball', x + k * 4.4 * s, y - 1.6 * s, z + 4 * s, [5 * s, 0.6 * s, 2.2 * s], c, o); }
}
const sides = (n, f) => { for (let i = 0; i < n; i++) f(i % 2 ? 1 : -1, i / n, i); };

export const BUILD_PAINTED = {
  coast(g) {
    const r = new RNG(101), L = 640, P = new Props();
    sides(46, (s, u) => palm(P, r, s * r.range(9.5, 13), u * L + r.range(-3, 3), r.range(8, 13)));
    sides(30, (s, u) => {
      if (s > 0) palm(P, r, r.range(18, 60), u * L, r.range(8, 15));
      else { const w = r.range(6, 22); P.add('dome', -r.range(55, 150), -0.5, u * L, [w * 1.5, w * r.range(0.3, 0.9), w], vary(r, rgb(0.13, 0.07, 0.10))); }
    });
    for (let i = 0; i < 7; i++) { const w = r.range(30, 60); P.add('dome', r.range(95, 150), -1, i * 92, [w, w * r.range(0.35, 0.6), w * 1.4], vary(r, rgb(0.12, 0.085, 0.075))); }
    for (let i = 0; i < 6; i++) { // beachfront hotels
      const x = r.range(34, 52), z = i * 106 + 40, w = r.range(9, 14), h = r.range(12, 26); P.add('box', x, 0, z, [w, h, w], rgb(0.36, 0.22, 0.20));
      for (let y = 2.4; y < h; y += 3) P.add('box', x, y, z, [w * 1.06, 0.8, w * 1.06], rgb(0.9, 0.46, 0.16), { glow: 0.25 });
    }
    for (let i = 0; i < 6; i++) { // sail boats
      const x = -r.range(26, 70), z = i * 107 + 20, o = { bob: 0.25 };
      P.add('ball', x, 0.3, z, [2.4, 1.6, 7], rgb(0.5, 0.45, 0.42), o); P.add('rod', x, 0.5, z, [0.15, 8, 0.15], rgb(0.4, 0.3, 0.2), o); P.add('pyr', x, 1.8, z + 1.2, [0.2, 6, 4.4], rgb(0.85, 0.65, 0.5), o);
    }
    sides(32, (s, u, i) => { if (i % 4 < 2) { P.add('rod', s * 8, 0, u * L, [0.12, 2.2, 0.12], rgb(0.4, 0.3, 0.25)); P.add('cone', s * 8, 1.9, u * L, [2.6, 0.9, 2.6], i % 8 < 4 ? rgb(0.75, 0.32, 0.08) : rgb(0.06, 0.42, 0.5)); } });
    P.build(g, L);
  },
  reef(g) {
    const r = new RNG(103), L = 600, P = new Props(), C = [rgb(0.62, 0.20, 0.10), rgb(0.55, 0.38, 0.08), rgb(0.10, 0.42, 0.34), rgb(0.20, 0.22, 0.52)];
    sides(150, (s, u) => {
      const x = s * r.range(8.6, 34), z = u * L + r.range(-4, 4), c = r.pick(C), h = r.range(1, 4.6), k = r.int(0, 3);
      if (k === 0) for (let i = 0; i < 5; i++) P.add('cone', x, 0, z, [h * 0.22, h * r.range(0.7, 1.2), h * 0.22], vary(r, c), { tilt: r.range(-0.7, 0.7), yaw: r.next() * 6 });
      else if (k === 1) P.add('dome', x, 0, z, [h, h * 0.55, h], vary(r, c));
      else if (k === 2) { P.add('cyl', x, 0, z, [h * 0.2, h * 0.6, h * 0.2], vary(r, c)); P.add('ball', x, h * 0.65, z, [h * 1.2, h * 0.25, h * 1.2], vary(r, c)); }
      else for (let i = 0; i < 3; i++) P.add('cyl', x + i * 0.5, 0, z + (i % 2) * 0.6, [0.5, h * r.range(0.5, 1), 0.5], vary(r, c));
    });
    sides(70, (s, u) => { const x = s * r.range(9.5, 46), h = r.range(6, 19); for (let i = 0; i < 2; i++) P.add('cone', x + i * 0.8, 0, u * L + i, [0.6, h * (1 - i * 0.2), 0.25], vary(r, rgb(0.05, 0.22, 0.10)), { sway: 2.2 }); });
    sides(44, (s, u) => { const w = r.range(6, 20); P.add('dome', s * r.range(34, 110), -1, u * L, [w, w * r.range(0.6, 1.8), w], vary(r, rgb(0.06, 0.12, 0.15))); });
    sides(26, (s, u) => { // jellyfish
      const x = s * r.range(8, 34), y = r.range(7, 20), z = u * L, w = r.range(1.4, 3.6), c = r.chance(0.5) ? rgb(0.30, 0.75, 0.85) : rgb(0.75, 0.55, 0.85), ph = x + z;
      P.add('dome', x, y, z, [w, w * 0.7, w], c, { glow: 0.35, bob: 1.4, ph });
      for (let i = 0; i < 5; i++) P.add('cone', x + Math.cos(i * 1.26) * w * 0.28, y + 0.05, z + Math.sin(i * 1.26) * w * 0.28, [0.16, w * 1.4, 0.16], c, { tilt: Math.PI, glow: 0.2, bob: 1.4, ph });
    });
    for (let i = 0; i < 8; i++) { // shoals
      const x = (i % 2 ? 1 : -1) * r.range(10, 24), y = r.range(5, 13), z = i * 75, c = r.pick([rgb(0.9, 0.55, 0.1), rgb(0.75, 0.8, 0.85)]);
      for (let k = 0; k < 12; k++) P.add('gem', x + r.range(-4, 4), y + r.range(-1.6, 1.6), z + r.range(-5, 5), [0.22, 0.5, 1.1], c, { bob: 0.8 });
    }
    for (let i = 0; i < 2; i++) P.add('arch', 0, -1, i * 300 + 90, [38, 36, 30], rgb(0.085, 0.15, 0.16));
    whale(P, -34, 24, 220, 1.5); whale(P, 46, 30, 500, 1.9); P.build(g, L);
  },
  dune(g) {
    const r = new RNG(107), L = 640, P = new Props(), S = rgb(0.42, 0.24, 0.11);
    for (const [x, z, w] of [[-78, 60, 70], [92, 190, 92], [-110, 330, 110], [70, 470, 60], [-64, 560, 44]]) {
      P.add('pyr', x, -1, z, [w, w * 0.64, w], rgb(0.40, 0.22, 0.10)); P.add('pyr', x, w * 0.5 - 1, z, [w * 0.222, w * 0.145, w * 0.222], rgb(0.85, 0.6, 0.2), { glow: 0.2 });
    }
    sides(56, (s, u, i) => { // colonnade, part ruined
      const x = s * r.range(10.5, 15), z = u * L, h = r.chance(0.35) ? r.range(2, 5) : 9; P.add('box', x, 0, z, [2.2, 0.8, 2.2], vary(r, S)); P.add('rod', x, 0.8, z, [1.5, h, 1.5], vary(r, S, 0.1));
      if (h === 9) { P.add('box', x, 9.8, z, [2.3, 0.9, 2.3], vary(r, S)); if (i % 4 < 2) P.add('box', x, 10.7, z + L / 56, [2, 1.1, L / 28 + 2], vary(r, S)); }
    });
    sides(14, (s, u) => { const x = s * r.range(18, 26), z = u * L + 12; P.add('box', x, 0, z, [2, 15, 2], rgb(0.34, 0.19, 0.09)); P.add('pyr', x, 15, z, [2, 2.2, 2], rgb(0.9, 0.62, 0.2), { glow: 0.3 }); });
    sides(40, (s, u) => { const w = r.range(18, 50); P.add('dome', s * r.range(40, 120), -2, u * L, [w, r.range(4, 12), w * 0.8], vary(r, rgb(0.36, 0.19, 0.085), 0.1), { yaw: r.next() * 3 }); });
    sides(34, (s, u) => { // cacti
      const x = s * r.range(8.4, 30), z = u * L + 5, h = r.range(2, 4), c = vary(r, rgb(0.09, 0.16, 0.07)); P.add('cyl', x, 0, z, [0.7, h, 0.7], c);
      for (const k of [-1, 1]) { P.add('cyl', x, h * 0.45, z, [0.4, 1, 0.4], c, { tilt: k * 1.5 }); P.add('cyl', x + k * 0.95, h * 0.45, z, [0.4, h * 0.4, 0.4], c); }
    });
    for (const z of [0, 320]) { // temple gates over the road
      for (const s of [-1, 1]) { P.add('box', s * 14, 0, z, [6, 19, 7], rgb(0.38, 0.21, 0.10)); P.add('box', s * 14, 19, z, [7, 1.6, 8], S); P.add('box', s * 14, 4, z + 3.6, [2.4, 9, 0.5], rgb(0.95, 0.55, 0.15), { glow: 0.25 }); }
      P.add('box', 0, 17, z, [24, 4, 5], rgb(0.38, 0.21, 0.10)); P.add('ball', 0, 23, z, [4, 4, 1], rgb(1, 0.65, 0.2), { glow: 0.5 });
    }
    P.build(g, L);
  },
  frost(g) {
    const r = new RNG(109), L = 640, P = new Props(), W = rgb(0.46, 0.55, 0.66), lit = rgb(1, 0.62, 0.22);
    sides(110, (s, u) => pine(P, r, s * (r.chance(0.5) ? r.range(10.5, 22) : r.range(24, 75)), u * L + r.range(-3, 3), r.range(7, 19)));
    sides(60, (s, u) => { const w = r.range(3, 20); P.add('dome', s * (6.6 + w / 2 + r.range(0, 60)), -0.4, u * L, [w, w * r.range(0.12, 0.3), w * 1.2], vary(r, W, 0.1)); });
    sides(34, (s, u) => { const x = s * r.range(8.5, 14), h = r.range(2, 6); for (let i = 0; i < 3; i++) P.add('cone', x + i * 0.6, 0, u * L + 4, [h * 0.22, h * (1 - i * 0.28), h * 0.22], rgb(0.22, 0.48, 0.66), { tilt: (i - 1) * 0.3, glow: 0.15 }); });
    for (let i = 0; i < 10; i++) { // cabins
      const s = i % 2 ? 1 : -1, x = s * r.range(19, 30), z = i * 64 + 20; P.add('box', x, 0, z, [7, 4, 8], rgb(0.16, 0.085, 0.05)); P.add('pyr', x, 4, z, [9.6, 4.4, 10.6], rgb(0.6, 0.68, 0.78)); P.add('box', x + 2, 6, z, [1, 3, 1], rgb(0.2, 0.14, 0.12));
      for (const k of [-2, 2]) { P.add('box', x - s * 3.55, 1.3, z + k, [0.2, 1.4, 1.4], lit, { glow: 0.8 }); P.add('box', x + k, 1.3, z + 4.05, [1.3, 1.4, 0.2], lit, { glow: 0.8 }); }
    }
    sides(40, (s, u) => { P.add('rod', s * 7.6, 0, u * L, [0.16, 2.4, 0.16], rgb(0.12, 0.08, 0.06)); P.add('ball', s * 7.6, 2.5, u * L, [0.5, 0.5, 0.5], rgb(1, 0.7, 0.3), { glow: 0.9 }); });
    for (let i = 0; i < 5; i++) P.add('cone', (i % 2 ? 1 : -1) * r.range(80, 130), -3, i * 128, [80, r.range(45, 75), 80], rgb(0.20, 0.26, 0.36));
    P.build(g, L);
  },
  candy(g) {
    const r = new RNG(113), L = 600, P = new Props(), C = [rgb(0.10, 0.50, 0.30), rgb(0.68, 0.46, 0.08), rgb(0.10, 0.34, 0.62), rgb(0.62, 0.22, 0.10), rgb(0.50, 0.50, 0.52)], cream = rgb(0.75, 0.75, 0.7);
    sides(60, (s, u) => { // lollipops
      const x = s * r.range(9, 26), z = u * L, h = r.range(4, 12), w = r.range(2.4, 5.4), y = h + w * 0.4; P.add('rod', x, 0, z, [0.3, h, 0.3], cream); P.add('ball', x, y, z, [w, w, w * 0.34], r.pick(C));
      P.add('ring', x, y, z, [w * 0.72, w * 0.72, w * 0.95], cream); P.add('ball', x, y, z, [w * 0.24, w * 0.24, w * 0.42], cream);
    });
    sides(40, (s, u, i) => { const x = s * 8.6, z = u * L + 6, h = 4.4, c = i % 4 < 2 ? C[3] : C[0]; P.add('rod', x, 0, z, [0.5, h, 0.5], c, { stripe: 5 }); P.add('arch', x + s * 0.85, h, z, [2.02, 2.3, 1.6], c, { stripe: 3 }); });
    sides(70, (s, u) => { const w = r.range(2, 7); P.add('dome', s * r.range(13, 60), 0, u * L + 3, [w, w * 0.85, w], vary(r, r.pick(C), 0.15)); });
    sides(22, (s, u) => { const x = s * r.range(24, 46), z = u * L, w = r.range(7, 13); P.add('ring', x, w * 0.46, z, [w, w, w * 1.1], rgb(0.48, 0.27, 0.11)); P.add('ring', x, w * 0.46, z + 0.3, [w * 1.01, w * 1.01, w * 0.95], r.pick(C)); });
    sides(16, (s, u) => { // ice-cream cones
      const x = s * r.range(42, 85), z = u * L, w = r.range(12, 22); P.add('cone', x, w * 1.5, z, [w, w * 1.5, w], rgb(0.46, 0.27, 0.11), { tilt: Math.PI }); P.add('ball', x, w * 1.6, z, [w * 1.1, w, w * 1.1], rgb(0.62, 0.60, 0.50));
      P.add('ball', x, w * 2.15, z, [w * 0.85, w * 0.8, w * 0.85], r.pick(C)); P.add('ball', x, w * 2.65, z, [w * 0.2, w * 0.2, w * 0.2], rgb(0.7, 0.12, 0.08));
    });
    for (const z of [80, 380]) P.add('arch', 0, 0, z, [30, 34, 20], C[3], { stripe: 4 });
    P.build(g, L);
  },
  haunt(g) {
    const r = new RNG(127), L = 640, P = new Props(), N = rgb(0.030, 0.034, 0.045), roof = rgb(0.022, 0.024, 0.036), lit = rgb(1, 0.62, 0.12);
    sides(64, (s, u) => deadTree(P, r, s * r.range(10, 34), u * L + r.range(-3, 3), r.range(8, 17)));
    sides(90, (s, u) => { // graves
      const x = s * r.range(7.6, 20), z = u * L + 2, h = r.range(1, 2.2), c = vary(r, rgb(0.11, 0.13, 0.13)), tilt = r.range(-0.18, 0.18);
      if (r.chance(0.6)) P.add('box', x, 0, z, [1.2, h, 0.35], c, { tilt }); else { P.add('box', x, 0, z, [0.35, h * 1.4, 0.3], c, { tilt }); P.add('box', x - Math.sin(tilt) * h, h * 0.85, z, [1.3, 0.35, 0.3], c, { tilt }); }
    });
    sides(40, (s, u) => { // pumpkins
      const x = s * r.range(7.8, 16), z = u * L + 7, w = r.range(0.9, 1.9); P.add('ball', x, w * 0.4, z, [w, w * 0.8, w], rgb(0.70, 0.24, 0.03), { glow: 0.2 }); P.add('cyl', x, w * 0.72, z, [w * 0.16, w * 0.3, w * 0.16], rgb(0.06, 0.12, 0.04));
      for (const k of [-0.2, 0.2]) P.add('gem', x + k * w, w * 0.48, z + w * 0.45, [w * 0.2, w * 0.2, w * 0.16], lit, { glow: 1 }); P.add('box', x, w * 0.18, z + w * 0.43, [w * 0.5, w * 0.1, w * 0.12], lit, { glow: 1 });
    });
    for (const [x, z, s] of [[-46, 110, 1], [50, 300, 1.25], [-58, 470, 1.4], [42, 600, 0.9]]) { // manors
      P.add('box', x, 0, z, [22 * s, 15 * s, 14 * s], N); P.add('pyr', x, 15 * s, z, [25 * s, 9 * s, 17 * s], roof);
      for (const k of [-1, 1]) { const tx = x + k * 12 * s; P.add('box', tx, 0, z, [6 * s, 23 * s, 6 * s], N); P.add('pyr', tx, 23 * s, z, [7.4 * s, 12 * s, 7.4 * s], roof); for (let i = 0; i < 3; i++) P.add('box', tx, (4 + i * 6.5) * s, z + 3.05 * s, [1.5 * s, 2.8 * s, 0.2], lit, { glow: 0.55 }); }
      for (let i = 0; i < 8; i++) if (r.chance(0.7)) P.add('box', x + (i % 4 - 1.5) * 4.4 * s, (3 + (i >> 2) * 6) * s, z + 7.05 * s, [1.8 * s, 3 * s, 0.2], lit, { glow: 0.5 });
    }
    sides(20, (s, u) => { // ghosts: a round head, a hanging sheet with a wavy hem, two dark eyes
      const x = s * r.range(9, 24), y = r.range(3.5, 8.5), z = u * L + 12, w = r.range(1.6, 2.8), c = rgb(0.50, 0.70, 0.62), o = { bob: 1.1, glow: 0.2, ph: x + z };
      P.add('ball', x, y, z, [w, w, w], c, o);
      P.add('rod', x, y - w * 0.85, z, [w * 0.98, w * 0.85, w * 0.98], c, o);
      for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4; P.add('cone', x + Math.cos(a) * w * 0.3, y - w * 0.85, z + Math.sin(a) * w * 0.3, [w * 0.42, w * 0.38, w * 0.42], c, { ...o, tilt: Math.PI }); }
      for (const k of [-0.2, 0.2]) P.add('ball', x + k * w, y + w * 0.08, z + w * 0.44, [w * 0.17, w * 0.26, w * 0.12], rgb(0.01, 0.01, 0.02), { bob: 1.1, ph: x + z });
      P.add('ball', x, y - w * 0.22, z + w * 0.45, [w * 0.14, w * 0.18, w * 0.1], rgb(0.01, 0.01, 0.02), { bob: 1.1, ph: x + z });
    });
    for (const s of [-1, 1]) { for (let z = 0; z < L; z += 5) { P.add('rod', s * 6.9, 0, z, [0.1, 1.5, 0.1], N); P.add('cone', s * 6.9, 1.5, z, [0.24, 0.4, 0.24], N); } for (let z = 0; z < L; z += 40) P.add('box', s * 6.9, 1.1, z, [0.08, 0.08, 40], N); }
    P.build(g, L);
  },
  caldera(g) {
    const r = new RNG(131), L = 600, P = new Props(), B = rgb(0.075, 0.055, 0.058), hot = rgb(1, 0.30, 0.03), crag = rgb(0.05, 0.034, 0.036);
    sides(120, (s, u) => { const x = s * r.range(9, 20), z = u * L + r.range(-2, 2), h = r.range(2, 11); for (let i = 0; i < 3; i++) P.add('hex', x + s * i * 1.6, 0, z + (i % 2) * 1.5, [1.9, h * r.range(0.6, 1.3), 1.9], vary(r, B, 0.35)); });
    sides(46, (s, u) => { const h = r.range(14, 44), w = r.range(8, 18); P.add('cone', s * r.range(26, 62), -1, u * L, [w, h, w], vary(r, rgb(0.06, 0.042, 0.045), 0.3), { tilt: r.range(-0.15, 0.15), yaw: r.next() * 6 }); });
    for (const [x, z, w] of [[-105, 80, 90], [120, 250, 110], [-120, 430, 105]]) { P.add('cone', x, -2, z, [w, w * 0.6, w], crag); P.add('cone', x, w * 0.4, z, [w * 0.33, w * 0.205, w * 0.33], hot, { glow: 0.4 }); }
    sides(26, (s, u) => { const x = s * r.range(12, 30), z = u * L, h = r.range(8, 20); P.add('box', x, 0, z, [5, h, 3], vary(r, B)); P.add('box', x, 0, z + 1.4, [1.4, h * 0.98, 0.5], hot, { glow: 0.75 }); P.add('dome', x, -0.1, z + 2.5, [5, 0.5, 5], hot, { glow: 0.6 }); }); // lava falls
    sides(50, (s, u) => { const w = r.range(0.8, 3.2); P.add('gem', s * r.range(8, 30), w * 0.2, u * L + 5, [w, w * 1.2, w], vary(r, B, 0.3), { yaw: r.next() * 6, tilt: r.next() }); });
    for (const z of [50, 250, 450]) for (const s of [-1, 1]) { P.add('cone', s * 13, -1, z, [7, 26, 7], B, { tilt: s * 0.32 }); P.add('cone', s * 15, -1, z + 8, [5, 17, 5], B, { tilt: s * 0.3 }); } // fangs arching over the road
    P.build(g, L);
  },
  canopy(g) {
    const r = new RNG(137), L = 640, P = new Props(), T = rgb(0.20, 0.19, 0.13);
    sides(60, (s, u) => jungleTree(P, r, s * r.range(15, 46), u * L + r.range(-3, 3), r.range(14, 30)));
    sides(110, (s, u) => { const x = s * r.range(8.4, 15), z = u * L, l = r.range(1.4, 2.6), o = r.next() * 6; for (let i = 0; i < 5; i++) P.add('frond', x, 0.2, z, [l, l * 1.1, l], vary(r, rgb(0.055, 0.19, 0.045), 0.35), { yaw: o + i * 1.26, sway: 0.2 }); });
    sides(44, (s, u) => { const x = s * r.range(9.5, 26), z = u * L + 6, h = r.range(1.4, 6.5); P.add('cyl', x, 0, z, [h * 0.2, h, h * 0.2], rgb(0.42, 0.40, 0.28)); P.add('dome', x, h * 0.9, z, [h * 1.05, h * 0.45, h * 1.05], r.pick([rgb(0.60, 0.32, 0.06), rgb(0.12, 0.50, 0.44), rgb(0.55, 0.16, 0.07)]), { glow: 0.12 }); });
    for (const [x, z, k] of [[-50, 130, 1], [58, 330, 1.3], [-62, 520, 1.5]]) { // step temples
      for (let i = 0; i < 6; i++) P.add('box', x, i * 4 * k, z, [(34 - i * 5) * k, 4 * k, (34 - i * 5) * k], vary(r, T, 0.12));
      P.add('box', x, 24 * k, z, [7 * k, 5 * k, 7 * k], T); P.add('box', x, 25 * k, z + 3.55 * k, [2 * k, 3.4 * k, 0.2], rgb(0.9, 0.75, 0.2), { glow: 0.6 });
      for (let i = 0; i < 12; i++) P.add('box', x, i * 2 * k, z + (18.4 - i * 1.28) * k, [5 * k, 2 * k, 1.3 * k], rgb(0.27, 0.25, 0.17));
    }
    for (const z of [20, 340]) { // overgrown gateways
      for (const s of [-1, 1]) { P.add('box', s * 10.5, 0, z, [3.4, 11, 3.4], T); P.add('box', s * 10.5, 5.5, z + 1.75, [1.4, 2.4, 0.2], rgb(0.15, 0.8, 0.6), { glow: 0.4 }); }
      P.add('box', 0, 11, z, [26, 2.6, 4], T); P.add('box', 0, 13.6, z, [12, 2, 3.4], T);
      for (let i = 0; i < 9; i++) { const l = 2 + (i % 3) * 0.6; P.add('rod', (i - 4) * 2.6, 11 - l, z + 1.6, [0.12, l, 0.12], rgb(0.05, 0.14, 0.035)); }
    }
    dino(P, -27, 240, 1.15, -1); dino(P, 31, 440, 1.35, 1); dino(P, 25, 70, 0.75, 1); P.build(g, L);
  },
  cloud(g) {
    const r = new RNG(139), L = 640, P = new Props(), white = rgb(0.13, 0.15, 0.21), grass = rgb(0.16, 0.42, 0.14), rock = rgb(0.30, 0.24, 0.22);
    sides(70, (s, u) => { const w = r.range(4, 12); P.add('ball', s * r.range(9, 40), r.range(-2.5, 0.5), u * L + r.range(-4, 4), [w * 1.6, w * 0.5, w], vary(r, white, 0.08)); }); // cloud tops by the road
    sides(18, (s, u, i) => { // floating islands
      const x = s * r.range(26, 70), y = r.range(10, 30), z = u * L, w = r.range(8, 18), o = { bob: 1.4, ph: x + z };
      P.add('cone', x, y - w * 1.3, z, [w, w * 1.3, w], vary(r, rock), { ...o, tilt: Math.PI }); P.add('dome', x, y - 0.2, z, [w * 1.04, w * 0.12, w * 1.04], grass, o);
      for (let k = 0; k < 3; k++) { const a = r.next() * 6, d = r.range(0, w * 0.3); P.add('cyl', x + Math.cos(a) * d, y, z + Math.sin(a) * d, [0.5, w * 0.35, 0.5], rgb(0.2, 0.12, 0.07), o); P.add('ball', x + Math.cos(a) * d, y + w * 0.4, z + Math.sin(a) * d, [w * 0.3, w * 0.24, w * 0.3], vary(r, rgb(0.12, 0.36, 0.10), 0.2), o); }
      if (i % 3 === 0) { P.add('box', x, y, z, [w * 0.3, w * 0.25, w * 0.3], rgb(0.75, 0.70, 0.62), o); P.add('pyr', x, y + w * 0.25, z, [w * 0.42, w * 0.2, w * 0.42], rgb(0.55, 0.16, 0.10), o); }
    });
    sides(14, (s, u) => { // hot-air balloons
      const x = s * r.range(16, 44), y = r.range(12, 26), z = u * L + 20, w = r.range(4, 6), c = r.pick([rgb(0.8, 0.2, 0.12), rgb(0.95, 0.6, 0.1), rgb(0.15, 0.45, 0.8), rgb(0.6, 0.2, 0.6)]), o = { bob: 1.6, ph: x * 3 + z };
      P.add('ball', x, y, z, [w, w * 1.15, w], c, { ...o, stripe: 6 }); P.add('cone', x, y - w * 0.95, z, [w * 0.5, w * 0.4, w * 0.5], c, { ...o, tilt: Math.PI });
      P.add('box', x, y - w * 1.45, z, [1, 0.9, 1], rgb(0.35, 0.22, 0.12), o);
    });
    for (let i = 0; i < 9; i++) { const w = r.range(40, 90); P.add('ball', (i % 2 ? 1 : -1) * r.range(90, 160), r.range(-8, 4), i * 72, [w * 1.4, w * 0.4, w], rgb(0.17, 0.20, 0.27)); } // far cloud banks
    for (const z of [60, 380]) { // sky gates: rings standing on the clouds
      P.add('ring', 0, 12, z, [34, 34, 18], rgb(0.85, 0.75, 0.45), { glow: 0.15 }); P.add('ring', 0, 12, z, [30, 30, 10], rgb(0.3, 0.7, 0.95), { glow: 0.35 });
    }
    sides(30, (s, u) => { P.add('rod', s * 7.8, -1, u * L, [0.18, 2.8, 0.18], rgb(0.85, 0.82, 0.75)); P.add('ball', s * 7.8, 1.9, u * L, [0.6, 0.6, 0.6], rgb(1, 0.85, 0.5), { glow: 0.8, bob: 0.2 }); });
    P.build(g, L);
  },
  lunar(g) {
    const r = new RNG(149), L = 640, P = new Props(), dust = rgb(0.18, 0.18, 0.20), dark = rgb(0.07, 0.07, 0.085), lit = rgb(0.5, 0.85, 1);
    sides(60, (s, u) => { const x = s * r.range(10, 60), z = u * L, w = r.range(4, 16); P.add('dome', x, -0.1, z, [w, w * 0.07, w], vary(r, dust, 0.1)); P.add('dome', x, -0.05, z, [w * 0.78, w * 0.072, w * 0.78], dark); }); // craters: a raised rim round a dark floor
    sides(60, (s, u) => { const w = r.range(0.8, 3); P.add('gem', s * r.range(8, 30), w * 0.25, u * L + 3, [w, w * 0.8, w], vary(r, dust, 0.25), { yaw: r.next() * 6, tilt: r.next() }); });
    for (let i = 0; i < 6; i++) { // base modules: glass domes joined by tubes, windows lit
      const s = i % 2 ? 1 : -1, x = s * r.range(20, 34), z = i * 106 + 30, w = r.range(8, 13);
      P.add('dome', x, 0, z, [w, w * 0.45, w], rgb(0.55, 0.58, 0.62)); P.add('dome', x, 0, z, [w * 0.7, w * 0.62, w * 0.7], rgb(0.25, 0.45, 0.6), { glow: 0.35 });
      P.add('rod', x - s * w * 0.5, 1, z, [1.4, 1.4, 14], rgb(0.6, 0.6, 0.64), { tilt: Math.PI / 2 });
      for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.28; P.add('box', x + Math.cos(a) * w * 0.5, 1, z + Math.sin(a) * w * 0.5, [1.2, 0.6, 1.2], lit, { glow: 0.9 }); }
      P.add('rod', x + s * 6, 0, z + 8, [0.25, 9, 0.25], rgb(0.6, 0.6, 0.62)); P.add('dome', x + s * 6, 9, z + 8, [3.5, 0.8, 3.5], rgb(0.8, 0.8, 0.82), { tilt: 0.6, spin: 0.4 });
    }
    for (const [x, z] of [[-48, 200], [54, 520]]) { // rockets on their pads
      P.add('box', x, 0, z, [14, 1, 14], rgb(0.22, 0.22, 0.24)); P.add('rod', x, 1, z, [3.4, 26, 3.4], rgb(0.82, 0.82, 0.85)); P.add('cone', x, 27, z, [3.4, 7, 3.4], rgb(0.8, 0.22, 0.12));
      for (let k = 0; k < 4; k++) P.add('pyr', x + Math.cos(k * 1.57) * 2.2, 1, z + Math.sin(k * 1.57) * 2.2, [1.4, 6, 0.3], rgb(0.8, 0.22, 0.12), { yaw: k * 1.57 });
      for (let k = 0; k < 5; k++) P.add('box', x + 4, k * 5.5 + 1, z, [0.4, 0.5, 0.4], rgb(1, 0.2, 0.15), { glow: 1 });
      P.add('box', x + 4, 0, z, [1.2, 28, 1.2], rgb(0.35, 0.35, 0.38));
    }
    sides(40, (s, u, i) => { P.add('rod', s * 7.6, 0, u * L, [0.14, 1.6, 0.14], rgb(0.5, 0.5, 0.55)); P.add('box', s * 7.6, 1.6, u * L, [0.4, 0.4, 0.4], i % 4 ? lit : rgb(1, 0.3, 0.2), { glow: 1 }); });
    for (let i = 0; i < 6; i++) { const w = r.range(60, 120); P.add('dome', (i % 2 ? 1 : -1) * r.range(110, 170), -2, i * 110, [w, w * r.range(0.25, 0.45), w * 1.3], rgb(0.17, 0.17, 0.19)); }
    sides(6, (s, u) => { // rovers ambling about
      const x = s * r.range(14, 30), z = u * L + 50; P.add('box', x, 0.8, z, [2.6, 1, 3.6], rgb(0.75, 0.74, 0.7)); P.add('dome', x, 1.8, z + 0.6, [1.6, 0.6, 1.4], rgb(0.3, 0.55, 0.7), { glow: 0.3 });
      for (const a of [-1, 1]) for (const b of [-1, 1]) P.add('ring', x + a * 1.5, 0.55, z + b * 1.3, [1.1, 1.1, 0.8], rgb(0.15, 0.15, 0.16), { yaw: Math.PI / 2 });
    });
    P.build(g, L);
  },
  sakura(g) {
    const r = new RNG(151), L = 640, P = new Props(), red = rgb(0.62, 0.08, 0.05), bark = rgb(0.16, 0.08, 0.07), pinks = [rgb(0.95, 0.52, 0.66), rgb(0.85, 0.40, 0.58), rgb(0.98, 0.70, 0.78)];
    const tree = (x, z, h) => { const lean = r.range(-0.2, 0.2); P.add('cyl', x, 0, z, [h * 0.09, h * 0.75, h * 0.09], bark, { tilt: lean });
      for (let i = 0; i < 6; i++) P.add('ball', x - Math.sin(lean) * h * 0.7 + r.range(-0.35, 0.35) * h, h * r.range(0.65, 0.95), z + r.range(-0.3, 0.3) * h, [h * r.range(0.3, 0.5), h * r.range(0.22, 0.32), h * r.range(0.3, 0.5)], vary(r, r.pick(pinks), 0.1), { sway: 0.15 }); };
    sides(64, (s, u) => tree(s * r.range(10, 40), u * L + r.range(-3, 3), r.range(6, 11)));
    sides(70, (s, u) => { const x = s * r.range(8.6, 30), z = u * L; for (let i = 0; i < 4; i++) P.add('rod', x + i * 0.45, 0, z + (i % 2) * 0.4, [0.22, r.range(5, 11), 0.22], vary(r, rgb(0.16, 0.36, 0.10)), { sway: 0.4 }); });
    for (const z of [20, 180, 340, 500]) { // torii gates over the road
      for (const s of [-1, 1]) { P.add('cyl', s * 9.5, 0, z, [1.1, 11, 1.1], red); P.add('box', s * 9.5, 0, z, [1.6, 0.8, 1.6], rgb(0.1, 0.08, 0.08)); }
      P.add('box', 0, 8, z, [21, 0.8, 0.8], red); P.add('box', 0, 10.6, z, [25, 1, 1.4], rgb(0.08, 0.06, 0.06)); P.add('box', 0, 10, z, [23, 0.7, 1.1], red);
      P.add('box', 0, 8.8, z + 0.5, [2.4, 1.6, 0.2], rgb(0.9, 0.75, 0.3), { glow: 0.3 });
    }
    for (const [x, z, k] of [[-46, 110, 1], [52, 300, 1.2], [-58, 470, 1.4], [44, 610, 1]]) { // pagodas
      for (let i = 0; i < 5; i++) { const w = (12 - i * 1.6) * k, y = i * 5.6 * k; P.add('box', x, y, z, [w * 0.7, 4 * k, w * 0.7], rgb(0.55, 0.42, 0.32)); P.add('pyr', x, y + 3.6 * k, z, [w * 1.25, 2.2 * k, w * 1.25], rgb(0.12, 0.10, 0.12));
        P.add('box', x, y + 1.2 * k, z + w * 0.36, [w * 0.4, 1.4 * k, 0.2], rgb(1, 0.7, 0.35), { glow: 0.55 }); }
      P.add('rod', x, 28 * k, z, [0.3, 6 * k, 0.3], rgb(0.7, 0.55, 0.2));
    }
    sides(36, (s, u) => { const x = s * 8, z = u * L + 9; P.add('box', x, 0, z, [0.9, 0.6, 0.9], rgb(0.4, 0.4, 0.42)); P.add('rod', x, 0.6, z, [0.4, 1, 0.4], rgb(0.4, 0.4, 0.42)); P.add('box', x, 1.6, z, [0.8, 0.7, 0.8], rgb(1, 0.66, 0.3), { glow: 0.9 }); P.add('pyr', x, 2.3, z, [1.3, 0.6, 1.3], rgb(0.35, 0.35, 0.38)); });
    sides(16, (s, u) => { const x = s * r.range(14, 30), y = r.range(5, 9), z = u * L + 30; P.add('rod', x, y, z, [0.02, 3, 0.02], rgb(0.1, 0.1, 0.1)); P.add('ball', x, y - 0.6, z, [1.1, 1.5, 1.1], rgb(1, 0.42, 0.2), { glow: 0.8, bob: 0.3 }); }); // paper lanterns
    for (let i = 0; i < 5; i++) { const w = r.range(70, 110); P.add('cone', (i % 2 ? 1 : -1) * r.range(100, 160), -2, i * 128, [w, w * 0.45, w], rgb(0.30, 0.16, 0.24)); }
    P.build(g, L);
  },
  rust(g) {
    const r = new RNG(157), L = 640, P = new Props(), iron = rgb(0.16, 0.10, 0.08), steel = rgb(0.22, 0.20, 0.21), hot = rgb(1, 0.42, 0.08), warn = rgb(0.85, 0.6, 0.05);
    for (let i = 0; i < 10; i++) { // smokestacks
      const s = i % 2 ? 1 : -1, x = s * r.range(30, 70), z = i * 64 + 10, h = r.range(30, 55);
      P.add('cyl', x, 0, z, [5, h, 5], vary(r, iron)); P.add('cyl', x, h, z, [4.4, 0.8, 4.4], hot, { glow: 0.8 });
      for (let k = 1; k < 4; k++) P.add('rod', x, h * k / 4, z, [5.4, 0.6, 5.4], warn); P.add('box', x, h + 0.5, z, [0.5, 0.5, 0.5], rgb(1, 0.15, 0.1), { glow: 1 });
    }
    sides(36, (s, u) => { // container stacks
      const x = s * r.range(12, 30), z = u * L, n = r.int(1, 3); for (let k = 0; k < n; k++) P.add('box', x + r.range(-0.4, 0.4), k * 2.6, z, [2.4, 2.6, 6], r.pick([rgb(0.45, 0.10, 0.06), rgb(0.08, 0.20, 0.35), rgb(0.50, 0.32, 0.06), rgb(0.12, 0.28, 0.14)]), { stripe: 3 });
    });
    sides(60, (s, u) => { const w = r.range(1, 3.5); P.add(r.pick(['gem', 'box', 'cyl']), s * r.range(8.5, 22), 0, u * L + 4, [w, w * 0.8, w * 1.3], vary(r, r.pick([iron, steel]), 0.3), { yaw: r.next() * 6, tilt: r.range(-0.5, 0.5) }); }); // scrap
    for (const [x, z] of [[-26, 90], [30, 300], [-30, 500]]) { // cranes reaching over the road
      const s = Math.sign(x); P.add('box', x, 0, z, [3, 34, 3], warn, { stripe: 2 }); P.add('box', x - s * 12, 34, z, [36, 2.4, 2.4], warn); P.add('box', x + s * 6, 32, z, [6, 4, 4], steel);
      P.add('rod', x - s * 22, 18, z, [0.15, 16, 0.15], rgb(0.1, 0.1, 0.1)); P.add('box', x - s * 22, 15, z, [3.5, 3, 3.5], rgb(0.3, 0.3, 0.32), { bob: 0.6 });
    }
    for (const z of [40, 250, 460]) { // pipe gantries over the road
      for (const s of [-1, 1]) P.add('box', s * 10, 0, z, [1.4, 9, 1.4], steel);
      P.add('rod', 0, 9.6, z, [1.6, 22, 1.6], iron, { tilt: Math.PI / 2 }); P.add('rod', 0, 8.4, z + 2, [1, 22, 1], rgb(0.3, 0.32, 0.2), { tilt: Math.PI / 2 });
      for (const k of [-6, 0, 6]) P.add('box', k, 8.8, z - 1, [0.5, 0.5, 0.5], hot, { glow: 1 });
    }
    sides(10, (s, u) => { const x = s * r.range(24, 40), z = u * L + 32; P.add('box', x, 0, z, [12, 7, 10], iron); P.add('box', x - s * 6.05, 0.5, z, [0.2, 5, 6], hot, { glow: 0.9 }); }); // furnaces, doors glowing
    sides(40, (s, u, i) => { P.add('rod', s * 7.4, 0, u * L, [0.3, 1.4, 0.3], i % 2 ? warn : rgb(0.1, 0.1, 0.1)); });
    P.build(g, L);
  },
  storm(g) {
    const r = new RNG(163), L = 640, P = new Props(), grass = rgb(0.035, 0.06, 0.04), steel = rgb(0.30, 0.32, 0.36), volt = rgb(1, 0.85, 0.2);
    sides(26, (s, u) => { // vertical-axis wind turbines, spinning in the gale
      const x = s * r.range(16, 46), z = u * L + r.range(-6, 6), h = r.range(14, 24), o = { spin: r.range(2.5, 4) * (r.chance(0.5) ? 1 : -1) };
      P.add('rod', x, 0, z, [0.5, h, 0.5], steel); P.add('ring', x, h * 0.72, z, [5, h * 0.45, 5], rgb(0.75, 0.78, 0.82), o); P.add('ring', x, h * 0.72, z, [5, h * 0.45, 5], rgb(0.62, 0.66, 0.72), { ...o, yaw: 1.57 });
      P.add('ball', x, h, z, [0.6, 0.6, 0.6], rgb(1, 0.12, 0.08), { glow: 1 });
    });
    for (let i = 0; i < 6; i++) { // pylons carrying a line beside the road
      const s = i % 2 ? 1 : -1, x = s * 24, z = i * 107 + 30;
      for (const k of [-1.6, 1.6]) P.add('box', x + k, 0, z, [0.35, 22, 0.35], steel, { tilt: -k * 0.05 });
      for (const y of [13, 18]) P.add('box', x, y, z, [9, 0.4, 0.4], steel); for (const k of [-4, 4]) P.add('gem', x + k, 12.4, z, [0.5, 1.2, 0.5], volt, { glow: 0.8 });
    }
    sides(48, (s, u) => { const w = r.range(8, 30); P.add('dome', s * r.range(14, 120), -0.6, u * L, [w, w * r.range(0.08, 0.22), w * 1.3], vary(r, grass, 0.3)); });
    sides(60, (s, u) => { const x = s * r.range(8, 16), h = r.range(0.5, 1.4); for (let i = 0; i < 3; i++) P.add('cone', x + i * 0.3, 0, u * L, [0.18, h, 0.18], rgb(0.10, 0.13, 0.06), { sway: 1.6, tilt: (i - 1) * 0.25 }); }); // grass bent by the wind
    for (const [x, z] of [[-60, 150], [70, 420]]) { // tesla towers crackling
      P.add('cyl', x, 0, z, [6, 30, 6], rgb(0.18, 0.18, 0.22)); P.add('ball', x, 31, z, [8, 5, 8], steel); P.add('ring', x, 31, z, [12, 12, 2], volt, { glow: 0.9, spin: 1.2 });
    }
    sides(24, (s, u, i) => { P.add('rod', s * 7.6, 0, u * L, [0.2, 3.4, 0.2], steel); P.add('box', s * 7.6, 3.4, u * L, [0.3, 0.3, 0.3], i % 3 ? volt : rgb(1, 0.15, 0.1), { glow: 1 }); });
    P.build(g, L);
  },
  savanna(g) {
    const r = new RNG(167), L = 640, P = new Props(), bark = rgb(0.10, 0.06, 0.035), leaf = rgb(0.10, 0.14, 0.035), hide = rgb(0.42, 0.24, 0.08), grey = rgb(0.20, 0.17, 0.16);
    sides(40, (s, u) => { // acacias: a crooked trunk and a flat crown
      const x = s * (r.chance(0.6) ? r.range(10, 24) : r.range(30, 90)), z = u * L + r.range(-4, 4), h = r.range(5, 10), l = r.range(-0.25, 0.25);
      P.add('cyl', x, 0, z, [0.6, h, 0.6], bark, { tilt: l }); const tx = x - Math.sin(l) * h;
      P.add('ball', tx, h, z, [h * 1.3, h * 0.22, h * 1.1], vary(r, leaf, 0.3)); P.add('ball', tx + h * 0.3, h * 1.06, z + 1, [h * 0.8, h * 0.16, h * 0.7], vary(r, leaf, 0.3));
    });
    const giraffe = (x, z, k) => { const o = { ph: x + z }, c = rgb(0.55, 0.32, 0.08);
      for (const [a, b] of [[-0.5, -1], [0.5, -1], [-0.5, 1], [0.5, 1]]) P.add('rod', x + a * k, 0, z + b * k, [0.35 * k, 3.6 * k, 0.35 * k], c, o);
      P.add('ball', x, 4.1 * k, z, [1.6 * k, 1.5 * k, 3 * k], c, { ...o, stripe: 0 }); P.add('rod', x, 4.2 * k, z + 1.2 * k, [0.45 * k, 4.6 * k, 0.45 * k], c, { ...o, tilt: 0, yaw: 0 });
      P.add('ball', x, 8.9 * k, z + 1.6 * k, [0.7 * k, 0.7 * k, 1.5 * k], c, o); for (let i = 0; i < 5; i++) P.add('ball', x + (i % 2 - 0.5) * 0.7 * k, (3.6 + i * 0.25) * k, z + (i - 2) * 0.55 * k, [0.45 * k, 0.4 * k, 0.45 * k], rgb(0.2, 0.1, 0.03), o); };
    const elephant = (x, z, k) => { const o = { ph: x + z, bob: 0.08 };
      P.add('ball', x, 3.4 * k, z, [3.4 * k, 3 * k, 4.6 * k], grey, o); for (const [a, b] of [[-0.9, -1.3], [0.9, -1.3], [-0.9, 1.3], [0.9, 1.3]]) P.add('cyl', x + a * k, 0, z + b * k, [1 * k, 2.6 * k, 1 * k], grey, o);
      P.add('ball', x, 4.2 * k, z + 2.6 * k, [1.8 * k, 1.8 * k, 1.6 * k], grey, o); for (const a of [-1, 1]) P.add('ball', x + a * 1.2 * k, 4.2 * k, z + 2.3 * k, [1.6 * k, 2 * k, 0.3 * k], grey, o);
      P.add('cone', x, 1.2 * k, z + 3.2 * k, [0.6 * k, 2.8 * k, 0.6 * k], grey, { ...o, sway: 0.15 }); for (const a of [-0.5, 0.5]) P.add('cone', x + a * k, 3.4 * k, z + 3.3 * k, [0.2 * k, 1.2 * k, 0.2 * k], rgb(0.8, 0.75, 0.6), { ...o, tilt: Math.PI * 0.7 }); };
    giraffe(-18, 60, 1.2); giraffe(-21, 66, 1); giraffe(24, 300, 1.3); giraffe(-30, 470, 1.1); elephant(28, 150, 1.4); elephant(-34, 380, 1.6); elephant(36, 560, 1.2);
    sides(36, (s, u) => { const x = s * r.range(9, 40), h = r.range(2, 6); P.add('cone', x, 0, u * L + 9, [h * 0.6, h, h * 0.6], vary(r, rgb(0.36, 0.17, 0.07), 0.15)); }); // termite mounds
    sides(120, (s, u) => { const x = s * r.range(7.6, 30), h = r.range(0.5, 1.3); P.add('cone', x, 0, u * L, [0.6, h, 0.6], vary(r, rgb(0.42, 0.30, 0.08), 0.25), { sway: 0.4 }); }); // dry grass
    for (let i = 0; i < 6; i++) { // a village of round huts
      const s = i % 2 ? 1 : -1, x = s * r.range(20, 34), z = i * 106 + 50; P.add('cyl', x, 0, z, [5, 2.6, 5], hide); P.add('cone', x, 2.6, z, [6.4, 3.4, 6.4], rgb(0.48, 0.34, 0.12)); P.add('box', x - s * 2.4, 0, z, [0.3, 1.6, 1.1], rgb(1, 0.5, 0.15), { glow: 0.6 });
    }
    sides(10, (s, u) => { const w = r.range(20, 40); P.add('dome', s * r.range(70, 130), -1, u * L, [w, w * 0.5, w], rgb(0.30, 0.13, 0.06)); }); // kopjes
    P.build(g, L);
  },
  vapor(g) {
    const r = new RNG(173), L = 600, P = new Props(), marble = rgb(0.72, 0.66, 0.74), pink = rgb(0.85, 0.42, 0.68), teal = rgb(0.25, 0.62, 0.66), lav = rgb(0.52, 0.42, 0.85);
    sides(40, (s, u, i) => { // colonnade in pastel marble
      const x = s * 10.5, z = u * L; P.add('box', x, 0, z, [1.8, 0.6, 1.8], marble); P.add('rod', x, 0.6, z, [1.2, 8, 1.2], marble, { stripe: 0 }); P.add('box', x, 8.6, z, [1.9, 0.6, 1.9], marble);
      if (i % 2) P.add('box', x, 9.2, z + L / 40, [1.4, 0.8, L / 20 + 1.4], i % 4 < 2 ? pink : teal);
    });
    for (const [x, z, k] of [[-30, 80, 1], [34, 260, 1.3], [-38, 430, 1.5], [30, 560, 0.9]]) { // giant classical heads
      P.add('box', x, 0, z, [9 * k, 6 * k, 9 * k], marble); P.add('cyl', x, 6 * k, z, [3.2 * k, 4 * k, 3.2 * k], marble);
      P.add('ball', x, 13 * k, z, [7.5 * k, 9 * k, 8 * k], marble); P.add('ball', x, 16.5 * k, z - 0.6 * k, [8 * k, 5 * k, 8.5 * k], rgb(0.64, 0.58, 0.68)); P.add('cone', x, 11.6 * k, z + 4.1 * k, [1.2 * k, 2.6 * k, 1.4 * k], marble, { tilt: 0.2 });
      for (const a of [-1.4, 1.4]) P.add('box', x + a * k, 13.6 * k, z + 3.6 * k, [2 * k, 0.5 * k, 0.4], rgb(0.02, 0.02, 0.04)); // sunglasses
      P.add('box', x, 13.6 * k, z + 3.7 * k, [5.2 * k, 0.25 * k, 0.4], rgb(0.02, 0.02, 0.04));
    }
    sides(30, (s, u) => { // pastel palms
      const x = s * r.range(13, 30), z = u * L + 7, h = r.range(7, 11); P.add('cyl', x, 0, z, [0.5, h, 0.5], rgb(0.62, 0.45, 0.6));
      for (let i = 0; i < 7; i++) P.add('frond', x, h - 0.1, z, [3.6, 3, 3.6], i % 2 ? teal : rgb(0.35, 0.7, 0.62), { yaw: i * 0.9, sway: 0.2 });
    });
    sides(36, (s, u) => { const w = r.range(1.4, 3.6); P.add(r.pick(['gem', 'ring', 'box', 'pyr']), s * r.range(12, 40), r.range(6, 22), u * L, [w, w, w], r.pick([pink, teal, lav]), { glow: 0.35, spin: r.range(-1, 1), bob: 1.2 }); }); // floating solids
    sides(20, (s, u) => { const x = s * r.range(40, 90), h = r.range(10, 40); P.add('box', x, 0, u * L, [12, h, 12], r.pick([pink, lav, teal, marble]), { stripe: 0 }); for (let y = 3; y < h; y += 4) P.add('box', x, y, u * L, [12.2, 0.4, 12.2], rgb(1, 0.8, 1), { glow: 0.5 }); }); // pastel mall towers
    sides(40, (s, u, i) => P.add('ball', s * 7.6, 0.3, u * L, [0.6, 0.6, 0.6], i % 2 ? pink : teal, { glow: 0.8 }));
    P.build(g, L);
  },
  swamp(g) {
    const r = new RNG(179), L = 640, P = new Props(), wood = rgb(0.06, 0.045, 0.03), moss = rgb(0.12, 0.16, 0.08), toxic = rgb(0.55, 1, 0.15), rust = rgb(0.30, 0.16, 0.06);
    sides(60, (s, u) => { // cypress with hanging moss
      const x = s * r.range(10, 40), z = u * L + r.range(-4, 4), h = r.range(8, 16);
      P.add('cone', x, 0, z, [h * 0.28, h * 0.3, h * 0.28], wood); P.add('cyl', x, 0, z, [h * 0.12, h, h * 0.12], wood);
      P.add('ball', x, h, z, [h * 0.8, h * 0.3, h * 0.8], vary(r, rgb(0.05, 0.10, 0.04), 0.3));
      for (let i = 0; i < 4; i++) P.add('cone', x + r.range(-0.3, 0.3) * h, h * 0.92, z + r.range(-0.3, 0.3) * h, [0.6, h * 0.4, 0.6], moss, { tilt: Math.PI, sway: 0.6 });
    });
    sides(50, (s, u, i) => { // leaking barrels
      const x = s * r.range(8, 20), z = u * L + 3, t = r.range(-0.4, 0.4); P.add('cyl', x, 0, z, [1.1, 1.5, 1.1], i % 3 ? rust : rgb(0.6, 0.45, 0.05), { tilt: t });
      P.add('dome', x + 0.8, 0, z + 0.8, [2.4, 0.2, 2.4], toxic, { glow: 0.9 });
    });
    for (let i = 0; i < 8; i++) { // shacks on stilts
      const s = i % 2 ? 1 : -1, x = s * r.range(20, 36), z = i * 80 + 20;
      for (const [a, b] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) P.add('rod', x + a, 0, z + b, [0.3, 3, 0.3], wood);
      P.add('box', x, 3, z, [6, 4, 6], vary(r, rgb(0.11, 0.08, 0.05))); P.add('pyr', x, 7, z, [7.5, 2.4, 7.5], rgb(0.16, 0.10, 0.06)); P.add('box', x - s * 3.05, 4.4, z, [0.2, 1.2, 1.2], rgb(1, 0.7, 0.2), { glow: 0.8 });
    }
    sides(46, (s, u) => P.add('ball', s * r.range(8, 30), r.range(1, 5), u * L + r.range(0, 10), [0.22, 0.22, 0.22], toxic, { glow: 1, bob: 0.8 })); // fireflies
    sides(70, (s, u) => { const w = r.range(1, 3); P.add('dome', s * r.range(8, 26), -0.05, u * L, [w, 0.15, w], vary(r, rgb(0.08, 0.20, 0.05), 0.3)); }); // lily pads
    for (const z of [100, 420]) { // a broken pipeline arching over the road, dripping
      for (const sd of [-1, 1]) P.add('box', sd * 12, 0, z, [1.6, 10, 1.6], rust);
      P.add('rod', 0, 10.4, z, [2.2, 26, 2.2], rust, { tilt: Math.PI / 2 }); P.add('cone', 3, 7.2, z, [0.6, 3, 0.6], toxic, { glow: 1, tilt: Math.PI });
    }
    sides(40, (s, u) => { P.add('rod', s * 7.4, 0, u * L, [0.25, 1.6, 0.25], wood); });
    P.build(g, L);
  },
};
