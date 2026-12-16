// Course codes and custom courses. A course code is a short line of text that rebuilds the same course on any
// copy of the game: a Remix (its rank, seed, difficulty and worlds), an endless run (mode, difficulty, seed,
// world) or a course made in the editor (its rows of hazards).
import { levelMode, LANES, DIFFS, MODES } from '../core/config.js';
import { WORLD_IDS, WORLDS } from './worlds.js';
import { Generator } from './generator.js';
import { Sim } from './sim.js';
import { Bot } from './bot.js';

// Editor cells: empty, block (go around), barrier (jump), gate (slide), pit (jump), laser (jump), then the pickups:
// orbs, a boost pad, a power-up. A row of one digit is a road event instead (see ROW_EVENTS).
export const CELLS = ['.', 'B', 'L', 'H', 'G', 'Z', 'N', 'A', 'Q'];
export const CELL_NAMES = { '.': 'Empty', B: 'Block: go around', L: 'Barrier: jump', H: 'Gate: slide', G: 'Pit: jump', Z: 'Laser: jump', N: 'Orbs', A: 'Boost pad', Q: 'Power-up' };
export const ROW_EVENTS = { 1: ['blackout', 'BLACKOUT'], 2: ['mirror', 'MIRROR'], 3: ['flip', 'GRAVITY FLIP'], 4: ['bridge', 'NARROW BRIDGE'], 5: ['rush', 'ORB RUSH'], 6: ['boost', 'BOOST LANE'] };
export const isEventRow = (r) => /^([1-6])\1*$/.test(r);
const PASS = '.LHGZNAQ', PICK = 'NAQ';
export const MAX_ROWS = 60, MIN_ROWS = 6, MAX_SEGS = 4;
const DK = { e: 'easy', m: 'medium', h: 'hard' };
const PREFIX = 'ODC1';

// The path check: every row needs a lane you can get through. The generator spaces each row far enough from
// the last that any lane can be reached, so a row with one open lane is always passable.
export function checkRows(rows) {
  const bad = [];
  rows.forEach((r, i) => { if (!isEventRow(r) && ![...r].some((c) => PASS.includes(c))) bad.push(i); });
  const filled = rows.filter((r) => isEventRow(r) || /[BLHGZ]/.test(r)).length;
  return { ok: !bad.length && filled >= 3, bad, filled };
}
// A course is one or more segments, each a world and its rows; a portal links each to the next.
export function checkSegs(segs) {
  const all = segs.map((s) => checkRows(s.rows)), filled = all.reduce((a, c) => a + c.filled, 0);
  const seg = all.findIndex((c) => c.bad.length), empty = all.findIndex((c) => !c.filled);
  return { ok: seg < 0 && empty < 0 && filled >= 3, seg, bad: seg >= 0 ? all[seg].bad : [], empty, filled };
}
export const flatRows = (segs) => segs.flatMap((s, i) => (i ? ['|', ...s.rows] : s.rows));
// The lane the guaranteed path takes through a row: the open lane nearest to the last one, empty lanes first.
export function pathLane(row, from) {
  let best = -1, bk = 1e9;
  for (let l = 0; l < LANES; l++) { const c = row[l]; if (!PASS.includes(c)) continue; const k = Math.abs(l - from) * 2 + (c === '.' || PICK.includes(c) ? 0 : 1); if (k < bk) { bk = k; best = l; } }
  return best;
}
// segs: [{ world, rows }]. One pass of the generator lays the course out and places the portals between segments
// (mode.legs); after that the legs are fixed, and every run of the course is laid out the same way.
export function customMode(segs, diff = 'medium') {
  const base = levelMode(8, DIFFS[diff] ? diff : 'medium');
  const mode = { ...base, id: 'custom', name: 'CUSTOM COURSE', level: undefined, phrases: [], events: [], boss: null, legs: [], route: segs.map((s) => s.world), custom: flatRows(segs.map((s) => ({ ...s, rows: s.rows.slice(0, MAX_ROWS) }))), length: 1e9 };
  const g = new Generator(mode, 7); g.nextPhrase(); mode.length = Math.ceil(g.prev.end + mode.v0 * 2); mode.legsFixed = true;
  return mode;
}
// Drive the course with the autopilot before it can be shared: proof that a clean run exists.
export function verify(segs, diff = 'medium') {
  const world = segs[0].world, s = new Sim(customMode(segs, diff), 7, world), b = new Bot(); let hits = 0;
  while (s.alive && !s.over && s.time < 300) { b.update(s); s.update(1 / 60); for (const e of s.events) if (e.type === 'hit' || e.type === 'death') hits++; s.events.length = 0; }
  return { ok: s.finished && hits === 0, hits, dist: s.dist };
}

export function encodeCourse(c) {
  const w = (id) => Math.max(0, WORLD_IDS.indexOf(id)).toString(36), d = (k) => (k || 'medium')[0];
  if (c.kind === 'remix') return [PREFIX, 'R', c.rank.toString(36), (c.seed >>> 0).toString(36), d(c.diff), c.worlds.map(w).join('')].join('-');
  if (c.kind === 'endless') return [PREFIX, 'E', c.id, d(c.diff), (c.seed >>> 0).toString(36), w(c.world)].join('-');
  if (c.kind === 'custom') return [PREFIX, 'Y', d(c.diff), c.segs.map((s) => w(s.world) + s.rows.map((r) => r.replace(/\./g, 'o')).join('')).join('_')].join('-');
  return null;
}
export const isCourseCode = (t) => typeof t === 'string' && t.trim().toUpperCase().startsWith(PREFIX + '-');
export function decodeCourse(text) {
  const p = text.trim().split('-'), wo = (ch) => WORLD_IDS[parseInt(ch, 36)];
  const fail = (m) => { throw new Error(m); };
  if (p[0].toUpperCase() !== PREFIX || p.length < 4) fail('That course code is not complete. Copy all of it');
  const k = p[1].toUpperCase(), diff = DK[p[k === 'E' || k === 'X' ? 3 : k === 'Y' ? 2 : 4]] || 'medium';
  if (k === 'Y') { // a course from Editor 2.0: segments, each a world and its rows
    const parts = (p[3] || '').split('_').slice(0, MAX_SEGS); if (!parts[0]) fail('That course code is not complete. Copy all of it');
    const segs = parts.map((t) => {
      const world = wo(t[0]), cells = t.slice(1).replace(/o/g, '.'); if (!world || !WORLDS[world]) fail('That code names a world this version does not have');
      if (!cells.length || cells.length % LANES || /[^.BLHGZNAQ1-6]/.test(cells)) fail('That course code is damaged. Copy all of it');
      const rows = cells.match(new RegExp(`.{${LANES}}`, 'g')).slice(0, MAX_ROWS); if (rows.some((r) => /[1-6]/.test(r) && !isEventRow(r))) fail('That course code is damaged. Copy all of it');
      return { world, rows };
    });
    if (!checkSegs(segs).ok) fail('That course has a row with no way through'); return { kind: 'custom', diff, segs };
  }
  if (p.length < 5) fail('That course code is not complete. Copy all of it');
  if (k === 'R') {
    const worlds = [...(p[5] || '')].map(wo); if (worlds.length < 3 || worlds.some((x) => !x)) fail('That Remix code names worlds this version does not have');
    return { kind: 'remix', rank: parseInt(p[2], 36) || 0, seed: parseInt(p[3], 36) >>> 0, diff, worlds };
  }
  if (k === 'E') { if (!MODES[p[2]] || ['daily', 'weekly'].includes(p[2])) fail('That code is from a mode this version does not have'); const world = wo(p[5]); if (!world) fail('That code names a world this version does not have'); return { kind: 'endless', id: p[2], diff, seed: parseInt(p[4], 36) >>> 0, world }; }
  if (k === 'X') {
    const world = wo(p[2]), cells = (p[4] || '').replace(/o/g, '.'); if (!world || !WORLDS[world]) fail('That code names a world this version does not have');
    if (!cells.length || cells.length % LANES || /[^.BLHGZ]/.test(cells)) fail('That course code is damaged. Copy all of it');
    const rows = cells.match(new RegExp(`.{${LANES}}`, 'g')).slice(0, MAX_ROWS); if (!checkRows(rows).ok) fail('That course has a row with no way through');
    return { kind: 'custom', diff, segs: [{ world, rows }] };
  }
  return fail('That is not a course code');
}
