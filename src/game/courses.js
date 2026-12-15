// Course codes and custom courses. A course code is a short line of text that rebuilds the same course on any
// copy of the game: a Remix (its rank, seed, difficulty and worlds), an endless run (mode, difficulty, seed,
// world) or a course made in the editor (its rows of hazards).
import { levelMode, LANES, DIFFS, MODES } from '../core/config.js';
import { WORLD_IDS, WORLDS } from './worlds.js';
import { Generator } from './generator.js';
import { Sim } from './sim.js';
import { Bot } from './bot.js';

// Editor cells: empty, block (go around), barrier (jump), gate (slide), pit (jump), laser (jump).
export const CELLS = ['.', 'B', 'L', 'H', 'G', 'Z'];
export const CELL_NAMES = { '.': 'Empty', B: 'Block: go around', L: 'Barrier: jump', H: 'Gate: slide', G: 'Pit: jump', Z: 'Laser: jump' };
const PASS = '.LHGZ';
export const MAX_ROWS = 60, MIN_ROWS = 6;
const DK = { e: 'easy', m: 'medium', h: 'hard' };
const PREFIX = 'ODC1';

// The path check: every row needs a lane you can get through. The generator spaces each row far enough from
// the last that any lane can be reached, so a row with one open lane is always passable.
export function checkRows(rows) {
  const bad = [];
  rows.forEach((r, i) => { if (![...r].some((c) => PASS.includes(c))) bad.push(i); });
  const filled = rows.filter((r) => /[^.]/.test(r)).length;
  return { ok: !bad.length && filled >= 3, bad, filled };
}
// The lane the guaranteed path takes through a row: the open lane nearest to the last one, empty lanes first.
export function pathLane(row, from) {
  let best = -1, bk = 1e9;
  for (let l = 0; l < LANES; l++) { const c = row[l]; if (!PASS.includes(c)) continue; const k = Math.abs(l - from) * 2 + (c === '.' ? 0 : 1); if (k < bk) { bk = k; best = l; } }
  return best;
}
export function customMode(rows, world, diff = 'medium') {
  const base = levelMode(8, DIFFS[diff] ? diff : 'medium');
  const mode = { ...base, id: 'custom', name: 'CUSTOM COURSE', level: undefined, phrases: [], events: [], boss: null, legs: [], route: [world], custom: rows.slice(0, MAX_ROWS), length: 1e9 };
  const g = new Generator(mode, 7); g.nextPhrase(); mode.length = Math.ceil(g.prev.end + mode.v0 * 2);
  return mode;
}
// Drive the course with the autopilot before it can be shared: proof that a clean run exists.
export function verify(rows, world, diff = 'medium') {
  const s = new Sim(customMode(rows, world, diff), 7, world), b = new Bot(); let hits = 0;
  while (s.alive && !s.over && s.time < 300) { b.update(s); s.update(1 / 60); for (const e of s.events) if (e.type === 'hit' || e.type === 'death') hits++; s.events.length = 0; }
  return { ok: s.finished && hits === 0, hits, dist: s.dist };
}

export function encodeCourse(c) {
  const w = (id) => Math.max(0, WORLD_IDS.indexOf(id)).toString(36), d = (k) => (k || 'medium')[0];
  if (c.kind === 'remix') return [PREFIX, 'R', c.rank.toString(36), (c.seed >>> 0).toString(36), d(c.diff), c.worlds.map(w).join('')].join('-');
  if (c.kind === 'endless') return [PREFIX, 'E', c.id, d(c.diff), (c.seed >>> 0).toString(36), w(c.world)].join('-');
  if (c.kind === 'custom') return [PREFIX, 'X', w(c.world), d(c.diff), c.rows.map((r) => r.replace(/\./g, 'o')).join('')].join('-');
  return null;
}
export const isCourseCode = (t) => typeof t === 'string' && t.trim().toUpperCase().startsWith(PREFIX + '-');
export function decodeCourse(text) {
  const p = text.trim().split('-'), wo = (ch) => WORLD_IDS[parseInt(ch, 36)];
  const fail = (m) => { throw new Error(m); };
  if (p[0].toUpperCase() !== PREFIX || p.length < 5) fail('That course code is not complete. Copy all of it');
  const k = p[1].toUpperCase(), diff = DK[p[k === 'E' ? 3 : k === 'X' ? 3 : 4]] || 'medium';
  if (k === 'R') {
    const worlds = [...(p[5] || '')].map(wo); if (worlds.length < 3 || worlds.some((x) => !x)) fail('That Remix code names worlds this version does not have');
    return { kind: 'remix', rank: parseInt(p[2], 36) || 0, seed: parseInt(p[3], 36) >>> 0, diff, worlds };
  }
  if (k === 'E') { if (!MODES[p[2]] || ['daily', 'weekly'].includes(p[2])) fail('That code is from a mode this version does not have'); const world = wo(p[5]); if (!world) fail('That code names a world this version does not have'); return { kind: 'endless', id: p[2], diff, seed: parseInt(p[4], 36) >>> 0, world }; }
  if (k === 'X') {
    const world = wo(p[2]), cells = (p[4] || '').replace(/o/g, '.'); if (!world || !WORLDS[world]) fail('That code names a world this version does not have');
    if (!cells.length || cells.length % LANES || /[^.BLHGZ]/.test(cells)) fail('That course code is damaged. Copy all of it');
    const rows = cells.match(new RegExp(`.{${LANES}}`, 'g')).slice(0, MAX_ROWS); if (!checkRows(rows).ok) fail('That course has a row with no way through');
    return { kind: 'custom', world, diff, rows };
  }
  return fail('That is not a course code');
}
