// Course generator. Every row is built around a guaranteed "path" cell (lane + action), and
// the gap to the next row is never shorter than the time needed to get from one to the other.
// Output depends only on (mode, seed), never on the player, so daily courses match everywhere.
import { LANES, LANE_W, laneX, PLAYER, baseSpeed, difficulty } from '../core/config.js';
import { RNG } from '../core/rng.js';
import { clearOfPortals, eventAt, PORTAL } from './worlds.js';

export const NONE = 0, JUMP = 1, SLIDE = 2;
export const HYPER = 1.3;
const ACTION = { L: JUMP, J: JUMP, G: JUMP, Z: JUMP, H: SLIDE, K: SLIDE };
const smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

// Obstacle position and height when its front face is `ds` metres ahead of the player.
// Moving hazards always settle into their final lane well before they arrive.
export function obstacleX(o, ds) {
  if (o.slideIn) return ds <= o.settle0 ? o.x : o.x + o.slideIn * smooth((ds - o.settle0) / (o.settle1 - o.settle0));
  if (!o.amp || ds <= o.settle0) return o.x;
  return o.x + o.amp * Math.sin((ds - o.settle0) * o.freq) * smooth((ds - o.settle0) / (o.settle1 - o.settle0));
}
export function obstacleY(o, ds, out) {
  if (o.type === 'popup' || o.type === 'riser') {
    const k = 1 - smooth((ds - o.settle0) / (o.settle1 - o.settle0));
    out.y0 = o.y0; out.y1 = o.y1 * k - 0.05; out.k = k;
  } else if (o.shift) {
    const k = smooth((ds - o.settle0) / (o.settle1 - o.settle0));
    out.y0 = o.y0 + o.shift * k; out.y1 = o.y1 + o.shift * k; out.k = 1 - k;
  } else { out.y0 = o.y0; out.y1 = o.y1; out.k = 1; }
  return out;
}

// Cell codes: B block, L low barrier (jump), H high gate (slide), M mover, P pop-up,
// J gate that drops into a barrier, K barrier that lifts into a gate, G pit (jump), C crusher that
// slides in from the side, D block that drops from the sky, R roller that rushes in at double speed,
// W wrecking ball that swings across lanes before it hangs still, Z laser that sweeps in low (jump), '.' empty.
const SHAPES = {
  B: { type: 'block', y0: 0, y1: 3.4, len: 1.6 },
  L: { type: 'low', y0: 0, y1: 0.95, len: 0.6 },
  H: { type: 'high', y0: 0.75, y1: 3.6, len: 0.7 },
  M: { type: 'mover', y0: 0, y1: 2.6, len: 1.8 },
  P: { type: 'popup', y0: 0, y1: 3.4, len: 1.6 },
  J: { type: 'low', y0: 0, y1: 0.95, len: 0.6, shift: 2.6 },
  K: { type: 'high', y0: 0.75, y1: 3.6, len: 0.7, shift: -0.75 },
  G: { type: 'pit', y0: -3, y1: 0.2, len: 6 },
  C: { type: 'crusher', y0: 0, y1: 3.0, len: 1.5 },
  D: { type: 'drop', y0: 0, y1: 3.4, len: 1.6, shift: 12 },
  R: { type: 'roller', y0: 0, y1: 2.6, len: 2.4, roll: 1 },
  W: { type: 'pendulum', y0: 0.15, y1: 3.0, len: 2.2 },
  Z: { type: 'laser', y0: 0, y1: 0.9, len: 0.4 },
  S: { type: 'strike', y0: 0, y1: 3.4, len: 2.4, shift: 16 }, // a boss's beam: it locks onto your lane, flashes it red, then slams down
  U: { type: 'riser', y0: 0, y1: 3.0, len: 1.2 }, // a wall that rises out of the road across several lanes
};
const MERGE = 'LHJKGZU';
export const LONG = new Set(['wall', 'train']); // long hazards push you off when brushed from the side

// [name, first distance, weight early, weight late]
const PHRASES = [
  ['scatter', 0, 3, 1], ['hurdles', 0, 2, 1], ['ducks', 250, 2, 1], ['weave', 700, 2, 2.2],
  ['needle', 800, 1.5, 2], ['corridor', 1000, 1.4, 1.6], ['movers', 1200, 1.5, 2.4],
  ['mixed', 1300, 1.5, 3], ['slalom', 1700, 1, 2.4], ['popups', 1900, 1, 2.2],
  ['squeeze', 2200, 0.8, 1.5], ['shifters', 2400, 0.8, 2], ['gauntlet', 3000, 0.5, 4],
  ['pits', 900, 1.2, 1.8], ['crushers', 1500, 1, 2], ['drops', 1700, 1, 2],
  ['lasers', 1000, 1.2, 1.8], ['rollers', 1300, 1, 2], ['pendulums', 1600, 1, 2],
  ['walls', 1400, 1, 2], ['trains', 1800, 0.8, 1.8], ['teleports', 2000, 0.7, 1.4], ['grinds', 900, 1, 1.4],
];
const EARLY = ['movers', 'popups', 'shifters', 'crushers', 'drops', 'rollers', 'pendulums'];
export const BOSSES = [
  { name: 'THE WARDEN', attacks: ['drops', 'lasers', 'drops', 'needle'], rage: ['rollers', 'crushers', 'pendulums'] },
  { name: 'THE JUGGERNAUT', attacks: ['rollers', 'crushers', 'rollers', 'scatter'], rage: ['lasers', 'drops', 'pendulums'] },
  { name: 'THE HYDRA', attacks: ['pendulums', 'popups', 'movers', 'pendulums'], rage: ['crushers', 'rollers', 'drops'] },
  { name: 'THE MANTA', attacks: ['lasers', 'shifters', 'drops', 'lasers'], rage: ['pits', 'rollers', 'movers'] },
  { name: 'THE COLOSSUS', attacks: ['crushers', 'pendulums', 'popups', 'crushers'], rage: ['drops', 'rollers', 'lasers'] },
  { name: 'THE SERPENT', attacks: ['rollers', 'movers', 'lasers', 'weave'], rage: ['pendulums', 'pits', 'crushers'] },
  { name: 'THE TEMPEST', attacks: ['lasers', 'drops', 'needle', 'drops'], rage: ['shifters', 'rollers', 'movers'] },
  { name: 'THE BEHEMOTH', attacks: ['rollers', 'hurdles', 'pendulums', 'rollers'], rage: ['lasers', 'crushers', 'drops'] },
  { name: 'THE MAINFRAME', attacks: ['shifters', 'lasers', 'popups', 'shifters'], rage: ['drops', 'movers', 'pendulums'] },
  { name: 'THE BOG KING', attacks: ['pits', 'movers', 'crushers', 'weave'], rage: ['pendulums', 'rollers', 'lasers'] },
  // the secret final boss: four waves, every trick the others knew
  { name: 'THE OVERMIND', attacks: ['lasers', 'crushers', 'pendulums', 'rollers', 'drops', 'shifters'], rage: ['squeeze', 'needle', 'pits'], waves: 4 },
];
export const BOSS_COUNT = 10; // the ones an endless run and a remix can meet
const NOT_ZEN = ['gauntlet', 'squeeze', 'slalom', 'needle', 'popups', 'trains', 'teleports'];
// Named hazard combos: two or three phrases back to back under one name, with a banner if you clear it clean.
// Only ones whose parts the course has already taught.
export const COMBOS = [
  ['ZIPPER', ['weave', 'slalom']], ['GAUNTLET RUN', ['gauntlet', 'needle']], ['STAIRCASE', ['hurdles', 'ducks', 'hurdles']],
  ['CROSSFIRE', ['lasers', 'crushers']], ['MINEFIELD', ['pits', 'drops']], ['BOWLING ALLEY', ['rollers', 'pendulums']], ['SHELL GAME', ['shifters', 'popups']],
];
// Power-ups float at the end of a breather, on the racing line. They come from their own dice, so a
// level's course is the same with or without them.
export const POWERS = {
  magnet: { name: 'MAGNET', desc: 'Every orb flies to you', time: 9, tint: '#38d8ff' },
  double: { name: 'DOUBLE SCORE', desc: 'Everything pays twice', time: 9, tint: '#ffc93a' },
  warp: { name: 'TIME WARP', desc: 'The world slows down', time: 6, tint: '#b26bff' },
  barrier: { name: 'BARRIER', desc: 'Shrugs off the next hit', time: 0, tint: '#46ff9c' },
  charge: { name: 'OVERCHARGE', desc: 'OVERDRIVE ready now', time: 0, tint: '#ff5fd2' },
};
export const POWER_IDS = Object.keys(POWERS);
const EVENT_ROWS = { 1: 'blackout', 2: 'mirror', 3: 'flip', 4: 'bridge', 5: 'rush', 6: 'boost' }; // editor rows that are road events

export class Generator {
  constructor(mode, seed) {
    this.mode = mode;
    this.rng = new RNG(seed); this.prng = new RNG((seed ^ 0x51f15e) + 977); this.pows = []; this.powGap = 2;
    this.bossN = this.prng.int(0, BOSS_COUNT - 1); // endless runs open with a different boss each time
    this.obstacles = []; this.orbs = []; this.rows = []; this.path = []; this.phrases = []; this.pads = []; this.repairs = []; this.teles = []; this.rails = [];
    this.rrng = new RNG((seed ^ 0x2e9a1) + 31); this.repGap = 3; // shield repairs have their own dice, so the course is the same either way
    this.ev = 0; this.lastEvent = ''; this.bossDone = false; this.vMul = 1;
    this.nextId = 1;
    this.prev = { s: 0, end: 20, lane: 2, action: NONE };
    this.lastPhrase = '';
    this.phrase = null;
    this.opening();
  }

  get d() { return difficulty(this.mode, this.prev.end); }
  get v() { return baseSpeed(this.mode, this.prev.end) * this.vMul; }
  // Set pieces: between portals in the endless modes, every `eventGap` metres on a level course.
  eventAt(k) { const m = this.mode; return m.eventGap ? 320 + k * m.eventGap : eventAt(k); }

  ensure(upTo) { while (this.prev.end < upTo) this.nextPhrase(); }

  // ---- phrase scheduling -------------------------------------------------
  opening() { // Orbs, a jump and a dodge inside the first five seconds, every time.
    this.begin('opening');
    this.reward(0.9, 2);
    this.row('LLLLL', 2, { orbs: true });
    this.row('B.BBB', 1, { orbs: true });
    this.row('BBB.B', 3, { orbs: true });
    this.end();
  }
  begin(name, event = null) {
    this.phrase = { id: this.nextId++, name, event, s: this.prev.end, orbs: 0, got: 0, pads: 0, padGot: 0, hit: false, end: Infinity };
    this.phrases.push(this.phrase);
  }
  end() {
    this.phrase.end = this.prev.end + 6;
    this.phrase = null;
    this.reward(this.mode.zen ? 2.2 : 1.35 - 0.55 * this.d, this.clampLane(this.rng.int(0, LANES - 1), 2));
  }
  nextPhrase() {
    const m = this.mode;
    if (m.custom) { // a course from the editor: its rows in order, then open road to the line
      if (this.customDone) { this.reward(2, this.prev.lane); return; }
      this.customDone = true; this.begin('custom');
      let n = 0;
      m.custom.forEach((row, i) => {
        if (row === '|') { // a portal into the next segment's world: clear road either side of it
          this.end(); const p = Math.round(this.prev.end + PORTAL.before + 8);
          if (!m.legsFixed) m.legs.push(p); this.begin('custom'); this.hop(this.prev.lane, 0.6); n = 0; return;
        }
        const ev = /^([1-6])\1*$/.exec(row);
        if (ev) { const name = EVENT_ROWS[ev[1]]; this.end(); this.begin(name, name); this[name](); this.end(); this.begin('custom'); n = 0; return; }
        const hz = row.replace(/[NAQ]/g, '.');
        if (!/[^.]/.test(hz)) this.hop(this.prev.lane, 0.8);
        else {
          const PASS = '.LHGZNAQ'; let lane = -1, bk = 1e9;
          for (let l = 0; l < LANES; l++) { if (!PASS.includes(row[l])) continue; const k = Math.abs(l - this.prev.lane) * 2 + ('.NAQ'.includes(row[l]) ? 0 : 1); if (k < bk) { bk = k; lane = l; } }
          this.row([...hz], lane, { scale: 1.05 });
        }
        const s = this.prev.s; // pickups sit level with the row, in their own lanes
        for (let l = 0; l < LANES; l++) {
          const c = row[l], x = laneX(l);
          if (c === 'N') for (let k = 0; k < 4; k++) this.orb(s - 9 + k * 3, x, 0.7);
          else if (c === 'A') { this.pads.push({ id: this.nextId++, s: s - 4, x, got: false, phrase: this.phrase }); this.phrase.pads++; }
          else if (c === 'Q') this.pows.push({ id: this.nextId++, s: s - 4, x, y: 1.05, kind: POWER_IDS[(i + l) % POWER_IDS.length], got: false });
        }
        if (++n % 8 === 0 && i < m.custom.length - 1 && m.custom[i + 1] !== '|') { this.end(); this.begin('custom'); }
      });
      this.end(); return;
    }
    if (m.boss != null && !this.bossDone && this.prev.end >= m.length * (m.final ? 0.1 : 0.28)) { this.bossDone = true; this.fight(m.boss); return; }
    while (this.eventAt(this.ev) < this.prev.end - this.v * 3) this.ev++; // a long boss fight skips the slots it covered
    if (this.prev.end + this.v >= this.eventAt(this.ev) && !(m.length && this.prev.end > m.length - this.v * 7)) {
      const k = this.ev++;
      if (!m.zen && !m.length && k % 6 === 2) this.fight(this.bossN++ % BOSS_COUNT); else this.event();
      return;
    }
    const r = this.rng, d = this.d, at = this.prev.end + this.mode.diffOffset;
    const pool = PHRASES
      .filter(([n, min]) => n !== this.lastPhrase
        && (this.mode.phrases ? this.mode.phrases.includes(n) : at >= min || (this.mode.early && EARLY.includes(n)))
        && !(this.mode.zen && NOT_ZEN.includes(n)))
      .map(([n, , a, b]) => [n, a + (b - a) * d]);
    if (!m.zen && d > 0.25 && r.chance(0.15) && (!m.phrases || m.phrases.includes('hurdles') || m.phrases.includes('ducks'))) { this.begin('risk'); this.risk(); this.end(); return; }
    const combos = COMBOS.filter(([, parts]) => parts.every((p) => (m.phrases ? m.phrases.includes(p) : PHRASES.some(([n, min]) => n === p && at >= min))));
    if (!m.zen && d > 0.35 && combos.length && r.chance(0.18)) {
      const [title, parts] = r.pick(combos); this.begin('combo'); this.phrase.combo = title;
      for (const p of parts) this[p](3 + Math.round(d * 2));
      this.end(); return;
    }
    const name = r.weighted(pool);
    this.lastPhrase = name;
    this.begin(name);
    this[name](Math.round(4 + 4 * d * r.range(0.7, 1.1)));
    this.end();
  }

  // ---- path helpers ------------------------------------------------------
  clampLane(lane, max) {
    const p = this.prev.lane;
    return Math.max(0, Math.min(LANES - 1, Math.max(p - max, Math.min(p + max, lane))));
  }
  step(max = 2, min = 0) {
    const p = this.prev.lane, opts = [];
    for (let l = 0; l < LANES; l++) {
      const k = Math.abs(l - p);
      if (k <= max && k >= min) opts.push([l, k === 0 ? 0.6 : k === 1 ? 2 : 1.5]);
    }
    return this.rng.weighted(opts);
  }
  // Minimum comfortable seconds between leaving the previous row and meeting the next one.
  need(lane, action) {
    const dl = Math.abs(lane - this.prev.lane), a = this.prev.action;
    let t = 0.2 + 0.125 * dl;
    if (action !== NONE) t = Math.max(t, 0.42 + 0.05 * dl);
    if (a === JUMP && action !== NONE) t = Math.max(t, 0.74);
    if (a === SLIDE && action === JUMP) t = Math.max(t, 0.56);
    return t;
  }
  gap(lane, action, scale = 1, len = 2) {
    const base = (1.02 - 0.56 * this.d) * scale * (this.mode.gapScale || 1);
    const at = this.prev.end + Math.max(base, this.need(lane, action)) * this.v;
    let s = clearOfPortals(at, len, this.v);
    for (const p of this.mode.legs || []) { const after = Math.max(45, this.v * PORTAL.after); if (s + len > p - PORTAL.before && s < p + after) s = p + after; } // a level's own world gates
    return s - this.prev.end;
  }

  // ---- emitters ----------------------------------------------------------
  newRow(s) { return { id: this.nextId++, s, end: s, phrase: this.phrase, n: 0, passed: false, near: false, hit: false }; }

  row(cells, lane, opt = {}) {
    const r = this.rng, v = this.v, action = ACTION[cells[lane]] || NONE;
    const s = this.prev.end + this.gap(lane, action, opt.scale);
    const row = this.newRow(s);
    for (let i = 0; i < LANES; i++) {
      const c = cells[i];
      if (c === '.') continue;
      let j = i;
      if (MERGE.includes(c)) while (j + 1 < LANES && cells[j + 1] === c) j++;
      const o = this.add(SHAPES[c], s, (laneX(i) + laneX(j)) / 2, ((j - i + 1) * LANE_W) / 2 - 0.12, row);
      if (c === 'M') {
        o.amp = r.range(2.6, 4.6) * (r.chance(0.5) ? 1 : -1);
        o.freq = (Math.PI * 2) / (v * r.range(1.1, 1.5));
        o.settle0 = v * 0.42; o.settle1 = v * 1.0;
      } else if (c === 'P') { o.settle0 = v * 0.78; o.settle1 = v * 1.3; }
      else if (c === 'U') { o.settle0 = v * 0.62; o.settle1 = v * 1.2; } // walls rise a little earlier than pop-ups: they are wide
      else if (c === 'C') { o.slideIn = (Math.sign(o.x - laneX(lane)) || 1) * 9; o.settle0 = v * 0.55; o.settle1 = v * 1.25; } // never crosses the path lane
      else if (c === 'D') { o.settle0 = v * 0.62; o.settle1 = v * 1.3; }
      else if (c === 'R') { o.settle0 = 0; o.settle1 = v * 1.5; } // only for the warning; the roll is drawn, the box never moves
      else if (c === 'W') { o.amp = r.range(3, 5) * (r.chance(0.5) ? 1 : -1); o.freq = (Math.PI * 2) / (v * r.range(1.4, 1.8)); o.settle0 = v * 0.48; o.settle1 = v * 1.1; }
      else if (c === 'Z') { o.slideIn = (Math.sign(o.x) || (r.chance(0.5) ? 1 : -1)) * 11; o.settle0 = v * 0.6; o.settle1 = v * 1.2; }
      else if (c === 'S') { o.settle0 = v * (this.rage ? 0.62 : 0.8); o.settle1 = v * (this.rage ? 1.0 : 1.3); o.rage = this.rage; } // enraged beams fall faster
      else if (c === 'J' || c === 'K') { o.settle0 = v * 0.72; o.settle1 = v * 1.15; }
      i = j;
    }
    return this.commit(row, lane, action, opt);
  }
  add(shape, s, x, hw, row) {
    const o = { id: this.nextId++, ...shape, s, x, hw, row, danger: -9, dead: false, passed: false, warned: false };
    this.obstacles.push(o);
    row.n++;
    row.end = Math.max(row.end, s + o.len);
    return o;
  }
  commit(row, lane, action, opt = {}) {
    this.rows.push(row);
    const wp = { s: row.s, end: row.end, lane, action };
    const p = opt.orbs ? 1 : this.mode.zen ? 0.95 : 0.62;
    if (this.rng.chance(p)) this.trail(this.prev, wp);
    this.prev = wp;
    this.path.push(wp);
    return wp;
  }
  trail(a, b, dense = 1) { // Orbs sit on the curve a clean run would actually fly.
    const v = this.v, gap = b.s - a.end, step = Math.max(3.2, v * 0.072) / dense;
    const xa = laneX(a.lane), xb = laneX(b.lane), span = Math.min(gap * 0.6, v * 0.42), arc = v * PLAYER.jumpTime * 0.5;
    const hop = (w, s) => {
      const u = (s - (w.s + w.end) / 2) / arc;
      return w.action === JUMP ? Math.max(0, 1 - u * u) * PLAYER.jumpHeight : 0;
    };
    const last = b.s + (b.action === JUMP ? arc * 0.4 : -1);
    for (let s = a.end + 2; s < last; s += step) {
      const x = xa + (xb - xa) * smooth((s - a.end - 1) / span);
      const low = b.action === SLIDE && b.s - s < v * 0.14 ? 0.45 : 0.7;
      this.orb(s, x, low + Math.max(hop(a, s), hop(b, s)));
    }
  }
  orb(s, x, y, prism = false, strike = false) {
    if (!this.mode.length || s < this.mode.length) this.orbTotal = (this.orbTotal || 0) + 1;
    this.orbs.push({ id: this.nextId++, s, x, y, prism, strike, phrase: prism ? null : this.phrase, got: false, px: x, py: y, pull: 0 });
    if (this.phrase && !prism) this.phrase.orbs++;
  }
  // Breather between phrases: a flowing orb line, sometimes with a prism on a detour.
  reward(secs, lane) {
    const r = this.rng, v = this.v, a = this.prev, len = Math.max(secs, 0.5) * v;
    const start = a.end + 4, n = Math.floor(len / Math.max(3.2, v * 0.072));
    const xa = laneX(a.lane), xb = laneX(lane), wave = r.chance(0.35) && !a.action ? 1.1 : 0;
    for (let i = 0; i < n; i++) {
      const u = i / n, k = (start + u * len - (a.s + a.end) / 2) / (v * PLAYER.jumpTime * 0.5);
      const hop = a.action === JUMP ? Math.max(0, 1 - k * k) * PLAYER.jumpHeight : 0;
      this.orb(start + u * len, xa + (xb - xa) * smooth(u * 1.3) + Math.sin(u * 9) * wave * u * (1 - u) * 4, 0.7 + hop);
    }
    if (a.s > 0 && r.chance(0.5)) {
      const side = lane <= 2 ? lane + r.int(1, 2) : lane - r.int(1, 2);
      this.orb(start + len * 0.6, laneX(side), r.chance(0.5) ? 2.3 : 0.9, true);
    }
    if (a.s > 0 && this.mode.shield > 0 && --this.repGap <= 0) { this.repGap = 3 + this.rrng.int(0, 2); this.repairs.push({ id: this.nextId++, s: start + len * 0.45, x: laneX(lane), y: 1.0, got: false, live: null }); } // only appears if your shield is down when it comes into view
    if (a.s > 0 && !this.mode.noPowers && --this.powGap <= 0 && this.prng.chance(0.45)) { // a power-up where the line settles
      const pool = POWER_IDS.filter((k) => !(this.mode.zen && k === 'barrier') && k !== this.lastPow);
      const kind = this.lastPow = this.prng.pick(pool); this.powGap = 2 + this.prng.int(0, 2);
      this.pows.push({ id: this.nextId++, s: start + len * 0.82, x: laneX(lane), y: 1.05, kind, got: false });
    }
    const wp = { s: start + len, end: start + len, lane, action: NONE };
    this.prev = wp;
    this.path.push(wp);
  }

  // ---- events: announced set pieces between portals ----------------------
  event() {
    const late = this.prev.end > 2500 ? ['blackout', 'mirror', 'flip', 'bridge', 'magnet'] : []; // the endless modes add the road twists once you are well in
    const pool = (this.mode.events || (this.mode.zen ? ['rush', 'boost', 'flip'] : ['rush', 'surge', 'boost', ...late])).filter((e) => e !== this.lastEvent);
    const name = this.lastEvent = this.rng.pick(pool);
    this.begin(name, name);
    this[name]();
    this.end();
  }
  hop(lane, scale, dense = 1, pad = false) { // a waypoint with no hazard: the path weaves, orbs (and pads) follow it
    const s = this.prev.end + Math.max(this.need(lane, NONE) * this.v, (0.5 * scale) * this.v);
    const wp = { s, end: s, lane, action: NONE };
    this.trail(this.prev, wp, dense);
    if (pad) { this.pads.push({ id: this.nextId++, s, x: laneX(lane), got: false, phrase: this.phrase }); this.phrase.pads++; }
    this.prev = wp; this.path.push(wp);
  }
  // A boss flies ahead of the road for three waves of attacks. Between waves it drops gold cores on the
  // racing line: each one collected is a hit, and 70% of them bring it down. Collect all four cores of a wave
  // and its weak spot opens: the fifth core, just after, is a critical hit. Missed, it is an ordinary orb.
  fight(kind) {
    this.begin('boss', 'boss');
    const B = BOSSES[kind], ph = this.phrase, W = B.waves || 3; ph.boss = { kind, strikes: 0, weak: [] };
    this.reward(2.4, this.prev.lane);
    // Phase two: the last wave. The boss turns on (at half health, or here at the latest), fires two beams at once,
    // faster, and brings in a hazard it has not used yet (one the course has already taught).
    const taught = this.mode.phrases, rage = B.rage.find((p) => !taught || taught.includes(p)) || B.attacks[0];
    for (let wave = 0; wave < W; wave++) {
      const last = wave === W - 1;
      if (last) { ph.boss.rageAt = this.prev.end; this.rage = true; }
      this.strikes(last ? 2 : wave && !this.mode.length ? 2 : 1); // each wave opens with the boss firing at the lane you are in
      for (let i = 0; i < 1 + Math.min(2, wave) + (wave && !this.mode.length ? 1 : 0); i++) this[last && i === 0 ? rage : B.attacks[(i + wave) % B.attacks.length]](2); // shorter on a fixed course, so it always ends before the finish
      if (last) this.rage = false;
      for (let i = 0; i < 4; i++) { this.hop(this.step(1, i ? 1 : 0), 0.7); this.orb(this.prev.end, laneX(this.prev.lane), 0.95, false, true); this.orbs[this.orbs.length - 1].wave = wave; if (!this.mode.length || this.prev.end < this.mode.length - 20) ph.boss.strikes++; } // only cores before the finish count
      if (!this.mode.length || this.prev.end < this.mode.length - 40) { this.hop(this.step(1, 1), 0.7); this.orb(this.prev.end, laneX(this.prev.lane), 1.2, false, true); Object.assign(this.orbs[this.orbs.length - 1], { wave, weak: true }); ph.boss.weak[wave] = this.prev.end; } // the weak spot
    }
    ph.boss.hp = Math.max(1, Math.ceil(ph.boss.strikes * (B.waves ? 0.8 : 0.7)));
    this.end();
  }
  strikes(n) { // the beam lands in the lane you were in; the path moves one lane over
    for (let i = 0; i < n; i++) {
      const from = this.prev.lane, l = from === 0 ? 1 : from === LANES - 1 ? LANES - 2 : from + (this.rng.chance(0.5) ? 1 : -1), c = Array(LANES).fill('.');
      c[from] = 'S'; const k = from + (from - l), k2 = l + (l - from), two = this.rage || (this.d > 0.45 && this.rng.chance(0.45));
      if (two) { if (k >= 0 && k < LANES) c[k] = 'S'; else if (this.rage && k2 >= 0 && k2 < LANES) c[k2] = 'S'; } // enraged: always two beams
      this.row(c, l, { scale: 1.2 });
    }
  }
  rollers(n) {
    for (let i = 0; i < n; i++) { const l = this.step(2), c = this.cells(1 + Math.floor(this.d * 1.8), l, 'R'); if (this.d > 0.4) for (let k = 0; k < LANES; k++) if (k !== l && c[k] === '.' && this.rng.chance(0.3)) c[k] = 'B'; this.row(c, l, { scale: 1.05 }); }
  }
  pendulums(n) {
    for (let i = 0; i < n; i++) { const l = this.step(2), c = this.cells(1 + Math.floor(this.d * 1.4), l, 'W'); this.row(c, l, { scale: 1.15 }); }
  }
  lasers(n) {
    for (let i = 0; i < n; i++) {
      const l = this.step(1);
      if (i % 2 && this.d > 0.2) this.row(this.cells(this.density(), l), l);
      else this.row(this.fillWith(this.cells(Math.floor(this.d * 2.5), l), 'Z'), l, { scale: 1.05 });
    }
  }
  rush() { // a river of orbs that sweeps across the whole road, with prisms on the turns
    const n = 9 + Math.round(this.d * 4);
    let dir = this.prev.lane < 2 ? 1 : -1;
    for (let i = 0; i < n; i++) {
      if (this.prev.lane + dir < 0 || this.prev.lane + dir >= LANES) { dir = -dir; this.orb(this.prev.end + this.v * 0.2, laneX(this.prev.lane), 1.6, true); }
      this.hop(this.prev.lane + dir, 0.62, 2);
    }
  }
  boost() { // glowing pads on a weaving line: each one is a burst of speed
    const n = 7 + Math.round(this.d * 3);
    for (let i = 0; i < n; i++) this.hop(this.step(1, 1), 0.72, 1, true);
  }
  // The road ahead twists through a full turn and back to level before it reaches you. No hazards inside it,
  // and clear road after it, so anything that follows is upright again well before it arrives.
  corkscrew() {
    const ph = this.phrase, n = 8 + Math.round(this.d * 3);
    this.hop(this.prev.lane, 0.5);
    ph.twist = { a: this.prev.end, b: 0, turns: this.rng.chance(0.5) ? 1 : -1 };
    let dir = this.prev.lane < 2 ? 1 : -1;
    for (let i = 0; i < n; i++) {
      if (this.prev.lane + dir < 0 || this.prev.lane + dir >= LANES) { dir = -dir; this.orb(this.prev.end + this.v * 0.2, laneX(this.prev.lane), 1.6, true); }
      this.hop(this.prev.lane + dir, 0.55, 2);
    }
    ph.twist.b = this.prev.end;
    this.hop(this.prev.lane, 1.4);
  }
  // 30% faster. Every gap inside is built for the higher speed, and the road clears before it eases off.
  hyper() {
    const ph = this.phrase, pool = (this.mode.phrases || ['scatter', 'hurdles', 'needle']).filter((p) => !['corridor', 'squeeze', 'gauntlet', 'slalom'].includes(p));
    this.vMul = HYPER; this.hop(this.prev.lane, 0.6);
    for (let i = 0; i < 2; i++) this[this.rng.pick(pool)](3 + Math.round(this.d * 2));
    ph.fastEnd = this.prev.end; this.hop(this.prev.lane, 1.1); this.vMul = 1;
  }
  // A risk lane: one lane packed with barriers and gates, every orb in it worth triple. The rest of the road is clear.
  risk() {
    const ph = this.phrase, m = this.mode, jump = !m.phrases || m.phrases.includes('hurdles'), duck = !m.phrases || m.phrases.includes('ducks');
    const lane = this.prev.lane <= 2 ? 0 : LANES - 1;
    while (this.prev.lane !== lane) this.hop(this.prev.lane + Math.sign(lane - this.prev.lane) * Math.min(2, Math.abs(lane - this.prev.lane)), 0.8);
    const o0 = this.orbs.length; ph.risk = { lane, a: this.prev.end, b: 0 };
    const n = 5 + Math.round(this.d * 3);
    for (let i = 0; i < n; i++) { const c = Array(LANES).fill('.'); c[lane] = jump && duck ? (i % 2 ? 'H' : 'L') : jump ? 'L' : 'H'; this.row(c, lane, { scale: 1.1, orbs: true }); }
    ph.risk.b = this.prev.end + 3;
    for (let i = o0; i < this.orbs.length; i++) if (Math.abs(this.orbs[i].x - laneX(lane)) < 1.2) this.orbs[i].triple = true;
  }
  // ---- road twists: each marks a zone of road [a, b] the renderer (and for the bridge, the sim) reacts to.
  zoneOf(kind, fill) {
    const ph = this.phrase; this.hop(this.prev.lane, 0.9);
    ph.zone = { kind, a: this.prev.end, b: 0 }; fill(); ph.zone.b = this.prev.end + 4;
    this.hop(this.prev.lane, 1.3); // clear road while it comes back
  }
  soft() { // gentle phrases the course has already taught
    const ok = ['scatter', 'hurdles', 'ducks', 'weave', 'needle', 'mixed'], m = this.mode.phrases, pool = ok.filter((p) => !m || m.includes(p));
    return pool.length ? pool : ['scatter'];
  }
  blackout() { this.zoneOf('dark', () => { for (let i = 0; i < 2; i++) this[this.rng.pick(this.soft())](3 + Math.round(this.d * 2)); }); }
  mirror() { this.zoneOf('mirror', () => { for (let i = 0; i < 2; i++) this[this.rng.pick(this.soft())](3 + Math.round(this.d)); }); }
  flip() {
    this.zoneOf('flip', () => { for (let i = 0; i < 2; i++) this[this.rng.pick(this.mode.zen ? ['weave'] : this.soft())](3 + Math.round(this.d * 2)); });
    const z = this.phrase.zone, side = this.rng.chance(0.5) ? -1 : 1; // orbs up the wall of the flip tunnel: only a wall ride reaches them
    for (let s = z.a + 30; s < z.b - 20; s += 4.5) this.orbs.push({ id: this.nextId++, s, x: side * 7.3, y: 2.4, prism: false, strike: false, phrase: null, got: false, px: side * 7.3, py: 2.4, pull: 0, wall: true });
    this.orbs.sort((a, b) => a.s - b.s);
  }
  magnet() { // a magnet field tugs you a lane towards one side now and then; steer back against it
    const side = this.rng.chance(0.5) ? -1 : 1; this.zoneOf('magnet', () => { this.phrase.zone.side = side; for (let i = 0; i < 2; i++) this[this.rng.pick(this.soft())](3 + Math.round(this.d * 2)); });
  }
  bridge() { // only the middle three lanes: blocks, barriers and gates on a narrow span
    if (this.prev.lane < 1 || this.prev.lane > 3) this.hop(Math.min(3, Math.max(1, this.prev.lane)), 0.8);
    this.zoneOf('bridge', () => {
      const n = 6 + Math.round(this.d * 4), m = this.mode.phrases, jump = !m || m.includes('hurdles'), duck = !m || m.includes('ducks');
      for (let i = 0; i < n; i++) {
        const opts = [1, 2, 3].filter((l) => Math.abs(l - this.prev.lane) <= 2), l = this.rng.pick(opts), c = Array(LANES).fill('.');
        for (const k of [1, 2, 3]) if (k !== l && this.rng.chance(0.5 + this.d * 0.3)) c[k] = 'B';
        const r = this.rng.next(); if (jump && r < 0.25) c[l] = 'L'; else if (duck && r < 0.45) c[l] = 'H';
        this.row(c, l, { scale: 1.05 });
      }
    });
  }
  stampede() { // the heavy hazards all at once, only ones this course has already taught
    const heavy = ['rollers', 'pendulums', 'drops', 'crushers', 'movers', 'popups'], ph = this.mode.phrases, pool = heavy.filter((p) => !ph || ph.includes(p));
    for (let i = 0; i < 3; i++) this[this.rng.pick(pool.length ? pool : ['scatter', 'needle'])](2);
  }
  surge() { // hazards at their densest, worth double while it lasts
    const k = 2 + Math.round(this.d * 2), pool = (this.mode.phrases || ['needle', 'mixed', 'scatter']).filter((p) => !['corridor', 'squeeze', 'gauntlet', 'slalom'].includes(p));
    for (let i = 0; i < 3; i++) this[this.rng.pick(pool)](k);
  }

  // ---- phrase library ----------------------------------------------------
  cells(fill, lane, c = 'B') { // `fill` hazards anywhere except the path lane
    const out = Array(LANES).fill('.'), free = [0, 1, 2, 3, 4].filter((l) => l !== lane);
    for (let i = 0; i < fill && free.length; i++) out[free.splice(this.rng.int(0, free.length - 1), 1)[0]] = c;
    return out;
  }
  fillWith(cells, c) { return cells.map((x) => (x === '.' ? c : x)); }
  density() { return Math.min(4, 1 + Math.floor(this.d * 3.2 + this.rng.next() * 1.4)); }

  scatter(n) {
    for (let i = 0; i < n; i++) {
      const l = this.step(2), c = this.cells(this.density(), l);
      if (l !== this.prev.lane && this.rng.chance(0.7)) c[this.prev.lane] = 'B';
      this.row(c, l);
    }
  }
  bars(n, kind) {
    for (let i = 0; i < n; i++) {
      const l = this.step(1);
      if (i % 2 && this.d > 0.12) this.row(this.cells(this.density(), l), l);
      else this.row(this.fillWith(this.cells(Math.floor(this.d * 3), l), kind), l);
    }
  }
  hurdles(n) { this.bars(n, 'L'); }
  ducks(n) { this.bars(n, 'H'); }
  weave(n) {
    let k = this.rng.chance(0.5);
    for (let i = 0; i < n; i++, k = !k) {
      const l = this.step(this.d > 0.5 ? 1 : 0);
      this.row(this.fillWith(this.cells(this.d > 0.4 ? 2 : 0, l), k ? 'L' : 'H'), l);
    }
  }
  needle(n) {
    for (let i = 0; i < n; i++) { const l = this.step(2, 1); this.row(this.cells(4, l), l); }
  }
  slalom(n) {
    let dir = this.prev.lane < 2 ? 1 : this.prev.lane > 2 ? -1 : this.rng.pick([1, -1]);
    for (let i = 0; i < n + 2; i++) {
      if (this.prev.lane + dir < 0 || this.prev.lane + dir >= LANES) dir = -dir;
      const l = this.prev.lane + dir;
      this.row(this.cells(4, l), l, { scale: i ? 0.66 : 1, orbs: true });
    }
  }
  mixed(n) {
    for (let i = 0; i < n; i++) {
      const l = this.step(2), c = [];
      for (let k = 0; k < LANES; k++) {
        c.push(this.rng.weighted(k === l
          ? [['.', 1.2], ['L', 1.5], ['H', 1.5]]
          : [['B', 2.4 + this.d * 2], ['L', 1], ['H', 1], ['.', 1.2 - this.d]]));
      }
      if (c.every((x) => x === '.')) c[(l + 1) % LANES] = 'B';
      this.row(c, l);
    }
  }
  movers(n) {
    for (let i = 0; i < n; i++) {
      const l = this.step(2), c = this.cells(1 + Math.floor(this.d * 1.8), l, 'M');
      if (this.d > 0.45) for (let k = 0; k < LANES; k++) if (k !== l && c[k] === '.' && this.rng.chance(0.4)) c[k] = 'B';
      if (this.d > 0.5 && this.rng.chance(0.35)) c[l] = this.rng.pick(['L', 'H']);
      this.row(c, l, { scale: 1.1 });
    }
  }
  grinds(n) { // a grind rail runs down the path lane over a line of barriers: jump the first and land on it, or hop every one
    const l = this.step(1), first = this.rows.length;
    for (let i = 0; i < 3 + Math.round(this.d * 2); i++) { const c = this.cells(Math.floor(this.d * 2.2), l); c[l] = 'L'; this.row(c, l, { scale: 0.85 }); }
    const r0 = this.rows[first], s = r0 ? r0.s - this.v * 0.25 : this.prev.end, end = this.prev.end + 8;
    this.rails.push({ id: this.nextId++, s, end, x: laneX(l), y: 1.15 });
  }
  walls(n) { // rising walls: most of the road comes up out of the ground, leaving one or two gaps
    for (let i = 0; i < n; i++) {
      const l = this.step(2), c = Array(LANES).fill('U'); c[l] = '.';
      if (this.d < 0.55 || this.rng.chance(0.4)) { const k = l + (l === 0 ? 1 : l === LANES - 1 ? -1 : this.rng.chance(0.5) ? 1 : -1); c[k] = '.'; } // a second gap beside it
      this.row(c, l, { scale: 1.2, orbs: true });
    }
  }
  trains(n) { // trains thunder down the lanes beside the path; the path holds its lane until they have gone by
    for (let i = 0; i < Math.max(1, Math.ceil(n / 2)); i++) {
      const l = this.step(1), v = this.v, len = v * this.rng.range(0.7, 1.0);
      const s = this.prev.end + this.gap(l, NONE, 1.25, len), row = this.newRow(s);
      const side = [l - 1, l + 1].filter((k) => k >= 0 && k < LANES), lanes = side.length > 1 && this.d > 0.45 && this.rng.chance(0.5) ? side : [this.rng.pick(side)];
      for (const k of lanes) { const o = this.add({ type: 'train', y0: 0, y1: 2.9, len, roll: 1.4 }, s, laneX(k), 0.98, row); o.settle0 = 0; o.settle1 = v * 1.7; }
      row.end = s + 2; // counts as passed once the player is alongside
      this.commit(row, l, NONE, { orbs: true });
      this.prev = { ...this.prev, end: s + len }; this.path.push({ s: s + len, end: s + len, lane: l, action: NONE });
    }
  }
  teleports(n) { // a gate in your lane sends you to its twin across the road, and the way on is only open over there
    for (let i = 0; i < Math.max(1, Math.ceil(n / 2)); i++) {
      const a = this.prev.lane, far = [0, 1, 2, 3, 4].filter((k) => Math.abs(k - a) >= 2), b = this.rng.pick(far);
      this.hop(a, 0.8); const s = this.prev.end;
      this.teles.push({ id: this.nextId++, s, from: a, to: b, used: false });
      this.prev = { ...this.prev, lane: b }; // the path goes on from the exit
      const c = Array(LANES).fill('B'); c[b] = '.'; if (this.d < 0.5) { const k = b + (b === 0 ? 1 : b === LANES - 1 ? -1 : this.rng.chance(0.5) ? 1 : -1); if (Math.abs(k - a) >= 2) c[k] = '.'; }
      this.row(c, b, { scale: 0.9 });
    }
  }
  popups(n) {
    for (let i = 0; i < n; i++) {
      const l = this.step(2, 1), c = this.cells(2 + Math.floor(this.d * 2), l, 'P');
      c[this.prev.lane] = 'P';
      this.row(c, l);
    }
  }
  shifters(n) {
    for (let i = 0; i < n; i++) {
      const l = this.step(1);
      this.row(this.fillWith(this.cells(Math.floor(this.d * 2.4), l), this.rng.pick(['J', 'K'])), l, { scale: 1.1 });
    }
  }
  corridor(n) { // Long walls either side of the path with a hazard part-way down the channel.
    for (let i = 0; i < Math.ceil(n / 3); i++) {
      const l = this.step(2, 1), v = this.v, len = v * this.rng.range(0.9, 1.3);
      const s = this.prev.end + this.gap(l, NONE, 1.1, len), row = this.newRow(s);
      const wall = { type: 'wall', y0: 0, y1: 2.6, len };
      for (let k = 0; k < LANES; k++) if (k !== l) this.add(Math.abs(k - l) === 1 ? wall : SHAPES.B, s, laneX(k), 0.98, row);
      row.end = s + 2; // counts as passed once the player is inside
      this.commit(row, l, NONE, { orbs: true });
      const act = this.rng.pick(['L', 'H']), bar = this.newRow(s + len * 0.55);
      this.add(SHAPES[act], bar.s, laneX(l), 0.98, bar);
      this.commit(bar, l, ACTION[act], { orbs: true });
      this.prev = { ...this.prev, end: s + len };
      this.path.push({ s: s + len, end: s + len, lane: l, action: NONE });
    }
  }
  squeeze(n) { // The track closes in from both sides, then bursts open.
    for (let i = 0; i < Math.ceil(n / 3); i++) {
      const l = this.clampLane(this.rng.int(1, 3), 2), out = Array(LANES).fill('.');
      const order = [0, 4, 1, 3, 2].filter((k) => k !== l);
      for (let k = 0; k < 3; k++) {
        out[order[k]] = 'B';
        if (k === 2) out[order[3]] = 'B';
        this.row([...out], l, { scale: 0.62, orbs: true });
      }
      this.row(this.rng.pick(['LLLLL', 'HHHHH']), l);
    }
  }
  gauntlet(n) {
    for (let i = 0; i < n + 1; i++) this[this.rng.pick(['needle', 'mixed', 'movers', 'popups', 'shifters', 'weave', 'pits', 'crushers', 'drops', 'lasers', 'rollers', 'pendulums'])](1);
  }
  pits(n) { // gaps in the road: jump them. Wider trenches as it gets harder
    for (let i = 0; i < n; i++) {
      const l = this.step(1), c = this.cells(Math.max(0, this.density() - 1), l);
      if (this.d > 0.25 && this.rng.chance(0.3)) this.row('GGGGG', l);
      else { c[l] = 'G'; for (const k of [l - 1, l + 1]) if (c[k] === '.' && this.rng.chance(0.25 + this.d * 0.4)) c[k] = 'G'; this.row(c, l); }
    }
  }
  crushers(n) {
    for (let i = 0; i < n; i++) { const l = this.step(2), c = this.cells(2 + Math.floor(this.d * 1.6), l, 'C'); this.row(c, l, { scale: 1.12 }); }
  }
  drops(n) {
    for (let i = 0; i < n; i++) { const l = this.step(2, 1), c = this.cells(1 + Math.floor(this.d * 2.4), l, 'D'); c[this.prev.lane] = 'D'; this.row(c, l, { scale: 1.08 }); }
  }

  prune(s) {
    const shift = (a, done) => { let i = 0; while (i < a.length && done(a[i])) i++; if (i) a.splice(0, i); };
    if (this.obstacles.length && this.obstacles[0].s < s) this.obstacles = this.obstacles.filter((o) => o.s + o.len > s);
    if (this.orbs.length && (this.orbs[0].s < s || this.orbs[0].got)) this.orbs = this.orbs.filter((o) => o.s > s && !o.got);
    shift(this.pads, (p) => p.s < s); shift(this.teles, (t) => t.s < s); shift(this.rails, (r) => r.end < s); shift(this.pows, (p) => p.s < s); shift(this.repairs, (p) => p.s < s);
    shift(this.rows, (r) => r.passed);
    shift(this.path, (w) => w.end < s);
    shift(this.phrases, (p) => p.done);
  }
}
