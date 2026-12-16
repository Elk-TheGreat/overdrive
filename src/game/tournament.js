// Tournament codes: two to five course codes in one line. Everyone who plays the code races the same courses in
// the same order, one run each, and the total score is the result. A course pack from the editor shares the same way.
import { encodeCourse, decodeCourse } from './courses.js';
import { RNG } from '../core/rng.js';

const PREFIX = 'ODT1', MAX = 5;
export const isTourCode = (t) => typeof t === 'string' && t.trim().toUpperCase().startsWith(PREFIX + '~');
export function encodeTour(list) { return [PREFIX, ...list.slice(0, MAX).map(encodeCourse)].join('~'); }
export function decodeTour(text) {
  const p = String(text).replace(/\s+/g, '').split('~');
  if (p[0].toUpperCase() !== PREFIX || p.length < 3) throw new Error('That tournament code is not complete. Copy all of it');
  return p.slice(1, MAX + 1).map((c, i) => { try { return decodeCourse(c); } catch (e) { throw new Error(`Course ${i + 1}: ${e.message}`); } });
}
// Five courses drawn at random from the worlds you have: Remix courses (a fixed length, three worlds) take turns
// with Time Attack runs (a fixed time), so every course ends and a tournament takes about ten minutes.
export function randomTour(seed, worlds, diff = 'medium') {
  const r = new RNG(seed >>> 0), w = () => worlds[Math.floor(r.next() * worlds.length)], out = [];
  for (let i = 0; i < MAX; i++) {
    const s = (r.next() * 2 ** 31) >>> 0;
    out.push(i % 2 === 0 ? { kind: 'remix', rank: r.int(0, 4), seed: s, diff, worlds: [w(), w(), w()] } : { kind: 'endless', id: 'time', diff, seed: s, world: w() });
  }
  return out;
}
// A short name for a code, so results can be kept without storing the whole code twice.
export function tourKey(code) { let h = 2166136261; for (const ch of code) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0).toString(36); }
