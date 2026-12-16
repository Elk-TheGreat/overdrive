// The local leaderboard: every profile on this computer, side by side, from their own saves.
import { readProfile } from '../core/save.js';
import { dailyKey } from '../core/config.js';

const top = (best, pre) => Math.max(0, ...Object.entries(best || {}).filter(([k]) => !pre || k === pre || k.startsWith(pre + '.')).map(([, v]) => v?.score || 0));
const stars = (lv) => Object.values(lv || {}).reduce((a, l) => a + Object.values(l || {}).reduce((b, x) => b + (x?.stars || []).filter(Boolean).length, 0), 0);
export const BOARDS = [
  ['TOP SCORE', (d) => top(d.best), 'pts'],
  ['CLASSIC', (d) => top(d.best, 'classic'), 'pts'],
  ['TIME ATTACK', (d) => top(d.best, 'time'), 'pts'],
  ["TODAY'S DAILY", (d) => d.daily?.[dailyKey()]?.score || 0, 'pts'],
  ['LEVEL STARS', (d) => stars(d.levels), 'stars'],
  ['REMIX STREAK', (d) => d.remix?.best || 0, ''],
  ['DISTANCE', (d) => Math.round((d.totals?.dist || 0) / 100) / 10, 'km'],
  ['ACHIEVEMENTS', (d) => Object.keys(d.ach || {}).length, ''],
];
// list: the profiles; live: the current profile's data (fresher than what is stored)
export function board(list, cur, live) {
  const saves = list.map((p) => ({ p, d: p.id === cur ? live : readProfile(p.id) || {} }));
  return BOARDS.map(([name, f, unit]) => ({ name, unit, rows: saves.map(({ p, d }) => ({ id: p.id, name: p.name, v: f(d) })).sort((a, b) => b.v - a.v) }));
}
