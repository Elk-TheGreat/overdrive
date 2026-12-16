// Achievements and the cosmetics they unlock. Every unlock is a feat of skill, never a grind.
import { dailyKey, weekKey, medalsFor, MEDAL_FLUX, LEVELS, DIFF_ORDER, STAR_ORBS, bestKey, CRAFTS } from '../core/config.js';
import { WORLDS } from './worlds.js';

const A = (id, name, desc, goal, value, reward = null, secret = false) => ({ id, name, desc, goal, value, reward, secret }); // secret ones stay hidden until earned
// value(run, save) returns current progress. `run` is { ...stats, score, dist, time, mode, env, finished, prevDaily }.
export const ACHIEVEMENTS = [
  A('ignition', 'IGNITION', 'Activate OVERDRIVE', 1, (r) => r.overdrives, ['trail', 'helix']),
  A('warm', 'WARMED UP', 'Reach a x3 multiplier', 3, (r) => r.maxMult, ['orb', 'shard']),
  A('close', 'TOO CLOSE', '5 near misses in one run', 5, (r) => r.near, ['fx', 'shards']),
  A('escape', 'ESCAPE VELOCITY', 'Travel 1,500 m in one run', 1500, (r) => r.dist, ['env', 'hexcore']),
  A('clean', 'CLEAN LINE', '4 perfect sequences in one run', 4, (r) => r.perfect, ['orb', 'halo']),
  A('wreck', 'WRECKING LIGHT', 'Smash 12 hazards in one OVERDRIVE', 12, (r) => r.bestSmash, ['od', 'fracture']),
  A('overclock', 'OVERCLOCKED', 'Reach a x6 multiplier', 6, (r) => r.maxMult, ['trail', 'ribbon']),
  A('horizon', 'EVENT HORIZON', 'Travel 4,000 m in one run', 4000, (r) => r.dist, ['env', 'prism']),
  A('razor', 'RAZOR', '15 near misses in one run', 15, (r) => r.near, ['trail', 'pulse']),
  A('wish', 'DEATH WISH', '4 near misses back to back', 4, (r) => r.bestNearStreak, ['fx', 'rings']),
  A('chain', 'CHAIN REACTION', '4 OVERDRIVES in one run', 4, (r) => r.overdrives, ['od', 'singularity']),
  A('untouched', 'UNTOUCHED', '3,000 m without taking a hit', 3000, (r) => (r.mode === 'zen' ? 0 : r.cleanDist), ['trail', 'spectrum']),
  A('seven', 'SEVEN FIGURES', 'Score 1,000,000 in Classic', 1e6, (r) => (r.mode === 'classic' ? r.score : 0), ['env', 'blackline']),
  A('clock', 'AGAINST THE CLOCK', 'Score 750,000 in Time Attack', 750000, (r) => (r.mode === 'time' ? r.score : 0), ['fx', 'pixels']),
  A('flow', 'FLOW STATE', 'Collect 300 orbs in one Zen run', 300, (r) => (r.mode === 'zen' ? r.orbs : 0), ['orb', 'cube']),
  A('driver', 'DAILY DRIVER', 'Finish a Daily Challenge run', 1, (r) => (r.mode === 'daily' && r.finished ? 1 : 0), ['orb', 'delta']),
  A('again', 'ONE MORE TIME', 'Beat your own Daily best on the same day', 1, (r) => (r.mode === 'daily' && r.finished && r.prevDaily > 0 && r.score > r.prevDaily ? 1 : 0), ['trail', 'comet']),
  A('terminal', 'TERMINAL VELOCITY', 'Travel 8,000 m in one run', 8000, (r) => r.dist, ['od', 'whiteout']),
  A('barrier', 'SOUND BARRIER', 'Hit 1,235 km/h', 1235, (r) => r.maxSpeed, ['paint', 'chrome']),
  A('cold', 'COLD RUN', 'Travel 2,500 m without OVERDRIVE', 2500, (r) => (r.overdrives || r.mode === 'zen' ? 0 : r.dist), ['paint', 'frost']),
  A('redline', 'REDLINE', 'Reach the maximum x8 multiplier', 8, (r) => r.maxMult, ['paint', 'inferno']),
  A('jumper', 'WORLD HOPPER', 'Visit 4 worlds in one run', 4, (r) => r.worlds, ['trail', 'prismatic']),
  A('voyager', 'VOYAGER', 'Visit 8 worlds in one run', 8, (r) => r.worlds, ['orb', 'star']),
  A('campaign', 'CAMPAIGN', `Finish all ${LEVELS.length} levels`, LEVELS.length, (_, s) => LEVELS.filter((l, i) => DIFF_ORDER.some((k) => s.levels[i]?.[k]?.stars?.[0])).length, ['paint', 'gold']),
  A('ace', 'ACE', 'Earn all three stars on a Hard level', 1, (_, s) => (Object.values(s.levels).some((l) => l.hard?.stars?.every(Boolean)) ? 1 : 0), ['paint', 'carbon']),
  A('tourist', 'GRAND TOUR', `Race in all ${Object.keys(WORLDS).length} worlds`, Object.keys(WORLDS).length, (_, s) => s.envs.length, ['od', 'solar']),
  A('slayer', 'GIANT SLAYER', 'Bring down a boss', 1, (r) => r.bosses || 0, ['paint', 'tiger']),
  A('titan', 'TITAN FALL', 'Bring down two bosses in one run', 2, (r) => r.bosses || 0, ['paint', 'royal']),
  A('showtime', 'SHOWTIME', 'Clear 6 events in one run', 6, (r) => r.events || 0, ['paint', 'sunset']),
  A('powertrip', 'POWER TRIP', 'Collect 6 power-ups in one run', 6, (r) => r.powers || 0, ['paint', 'circuit']),
  A('hunter', 'MONSTER HUNTER', 'Bring down six different bosses', 6, (r, d) => new Set([...(d.bossKinds || []), ...(r.bossKinds || [])]).size, ['paint', 'holo']),
  A('pilot', 'TEST PILOT', 'Finish 5 levels', 5, (_, s) => LEVELS.filter((l, i) => DIFF_ORDER.some((k) => s.levels[i]?.[k]?.stars?.[0])).length, ['craft', 'dart']),
  A('collector', 'COLLECTOR', 'Collect 2,000 energy in total', 2000, (r, s) => s.totals.orbs + (r.orbs || 0), ['craft', 'manta']),
  A('ironclad', 'IRONCLAD', 'Finish a level on Hard', 1, (_, s) => (Object.values(s.levels).some((l) => l.hard?.stars?.[0]) ? 1 : 0), ['craft', 'bulwark']),
  A('rival', 'RIVAL', 'Beat a ghost to the finish line', 1, (r) => (r.ghostBeat ? 1 : 0), ['craft', 'phantom']),
  A('remixer', 'REMIXER', 'Clear 5 Remix levels in a row', 5, (r, s) => Math.max(s.remix?.best || 0, r.remixStreak || 0), ['craft', 'comet']),
  A('ironweek', 'IRON WEEK', 'Earn gold in a Weekly Gauntlet', 1, (r, s) => (s.weeklyGold || (r.mode === 'weekly' && r.medals >= 3) ? 1 : 0), ['paint', 'aurora']),
  A('combo', 'COMBO BREAKER', 'Clear a named hazard combo without a hit', 1, (r) => r.combos || 0, ['kit', 'fins']),
  A('clutch', 'CLUTCH PLAYER', 'Land a clutch moment: a perfect at full combo', 1, (r) => r.clutch || 0, ['kit', 'wing']),
  A('roller', 'HIGH ROLLER', 'Collect 25 triple orbs in one run', 25, (r) => r.triples || 0, ['kit', 'boosters']),
  A('tightrope', 'TIGHTROPE', 'Cross a narrow bridge without a hit', 1, (r) => r.cleared?.bridge || 0, ['kit', 'canards']),
  A('medic', 'FIELD REPAIR', 'Pick up a shield repair', 1, (r) => r.repairs || 0),
  A('lightsout', 'LIGHTS OUT', 'Clear a blackout without a hit', 1, (r) => r.cleared?.blackout || 0, null, true),
  A('ducking', 'NO DUCKING', 'Finish a level without sliding once', 1, (r) => (r.mode === 'level' && r.finished && !r.slides ? 1 : 0), ['kit', 'blades'], true),
  A('pacifist', 'PACIFIST', 'Finish a level without using OVERDRIVE', 1, (r) => (r.mode === 'level' && r.finished && !r.overdrives ? 1 : 0), null, true),
  A('owl', 'NIGHT OWL', 'Race through a whole night on an endless run (10,000 m)', 10000, (r) => (r.mode === 'level' || r.mode === 'remix' ? 0 : r.dist), null, true),
  A('upside', 'UPSIDE DOWN', 'Clear a gravity flip and a mirror world in one run', 2, (r) => Math.min(1, r.cleared?.flip || 0) + Math.min(1, r.cleared?.mirror || 0), null, true),
];

// Paint jobs: [name, description, hull, stripe, second colour, finish]. Finishes: 0 gloss, 1 two-tone, 2 fade, 3 holo, 4 chrome, 5 tiger, 6 circuit, 7 carbon
export const PAINTS = {
  stock: ['STOCK', 'Dark hull, lit in your world\'s colours', '#10131c', '#19e3ff', '#ff2f9a', -1],
  crimson: ['CRIMSON', 'Race red with white stripes', '#d1122f', '#ffffff', '#2a0309', 1],
  cobalt: ['COBALT', 'Deep blue, ice-blue stripes', '#1c4fe6', '#4ff3ff', '#070d26', 1],
  volt: ['VOLT', 'Hazard yellow, hot pink lines', '#ffd21a', '#ff2a7a', '#1a1404', 1],
  toxic: ['TOXIC', 'Acid green and violet', '#4dff3a', '#b000ff', '#06160a', 1],
  pearl: ['PEARL', 'Gloss white, magenta trim', '#eef1f8', '#ff3fa8', '#9aa3b8', 0],
  ember: ['EMBER', 'Burnt orange over gunmetal', '#ff6a14', '#ffe08a', '#22252c', 1],
  chrome: ['CHROME', 'Polished mirror finish', '#cfd8e6', '#19e3ff', '#2b3240', 4],
  frost: ['FROST', 'Glacier fade, nose to tail', '#e9fbff', '#7fe6ff', '#2a7dff', 2],
  inferno: ['INFERNO', 'Yellow-hot nose, red-hot tail', '#ffd23a', '#ffffff', '#ff1a1a', 2],
  gold: ['GOLD', 'Solid gold, no compromise', '#ffb81f', '#ffffff', '#5a3a00', 4],
  carbon: ['CARBON', 'Woven carbon, red pinstripe', '#16181d', '#ff2a2a', '#0a0b0e', 7],
  tiger: ['TIGER', 'Orange and black stripes', '#ff7a12', '#ffe36a', '#0d0806', 5],
  royal: ['ROYAL', 'Purple with gold trim', '#6a1cff', '#ffc93a', '#1a0640', 1],
  sunset: ['SUNSET', 'Pink to orange fade', '#ff3fa8', '#fff1a8', '#ff9a1a', 2],
  circuit: ['CIRCUIT', 'Black, with live circuitry', '#0b0d13', '#2bff9a', '#0b0d13', 6],
  holo: ['HOLO', 'Shifts through every colour', '#ffffff', '#ffffff', '#ffffff', 3],
  aurora: ['AURORA', 'Northern lights, green to violet', '#2bff9a', '#ffffff', '#7a35ff', 2],
};
export const ITEMS = {
  paint: { name: 'PAINT', items: Object.fromEntries(Object.entries(PAINTS).map(([k, v]) => [k, [v[0], v[1]]])) },
  craft: { name: 'CRAFT', items: Object.fromEntries(Object.entries(CRAFTS).map(([k, v]) => [k, [v.name, v.desc]])) },
  kit: { name: 'BODY KIT', items: { stock: ['STOCK', 'The craft as it was built'], fins: ['TALL FINS', 'Twin tail fins, raked back'], wing: ['SPOILER', 'A rear wing on twin struts'], boosters: ['BOOSTERS', 'Two outboard engines, burning'], canards: ['CANARDS', 'Glowing foreplanes at the nose'], blades: ['BLADES', 'Wingtip fins edged in light'] } },
  env: { name: 'WORLD', items: Object.fromEntries(Object.values(WORLDS).map((w) => [w.id, [w.name, w.desc]])) },
  trail: { name: 'TRAIL', items: { ion: ['ION', 'Twin engine wash'], helix: ['HELIX', 'Two strands, one path'], ribbon: ['RIBBON', 'A wide sheet of light'], pulse: ['PULSE', 'Chevrons off each wingtip'], spectrum: ['SPECTRUM', 'Four-line light staff'], comet: ['COMET', 'Burning triple plume'], prismatic: ['PRISMATIC', 'Every colour at once'] } },
  fx: { name: 'IMPACT FX', items: { sparks: ['SPARKS', 'Hot streaks'], shards: ['SHARDS', 'Broken glass'], rings: ['RINGS', 'Sonic ripples'], pixels: ['PIXELS', 'Voxel scatter'] } },
  orb: { name: 'ENERGY', items: { orb: ['ORB', 'Standard issue'], shard: ['SHARD', 'Cut crystal'], halo: ['HALO', 'Hex rings'], cube: ['CUBE', 'Perfect solids'], delta: ['DELTA', 'Tetrahedra'], star: ['STAR', 'Spiked sparks'] } },
  od: { name: 'OVERDRIVE', items: { hyperlight: ['HYPERLIGHT', 'Everything turns to light'], fracture: ['FRACTURE', 'Reality splinters at the edges'], singularity: ['SINGULARITY', 'Space bends around you'], whiteout: ['WHITEOUT', 'Colour itself burns away'], solar: ['SOLAR', 'Ride the flare'] } },
};
const REWARD_OF = {};
for (const a of ACHIEVEMENTS) if (a.reward) REWARD_OF[a.reward.join(':')] = a;
export const unlockedBy = (cat, id) => REWARD_OF[`${cat}:${id}`] || null;

export class Progression {
  constructor(save) { this.save = save; }
  get d() { return this.save.data; }
  // New worlds become starting points once you have reached them through a portal.
  viaPortal(cat, id) { return cat === 'env' && id !== 'meridian' && !unlockedBy(cat, id); }
  has(cat, id) { if (this.viaPortal(cat, id)) return this.d.envs.includes(id); const a = unlockedBy(cat, id); return !a || !!this.d.ach[a.id]; }
  isNew(cat, id) { return (!!unlockedBy(cat, id) || this.viaPortal(cat, id)) && this.has(cat, id) && !this.d.seen.includes(`${cat}:${id}`); }
  get newCount() { let n = 0; for (const c in ITEMS) for (const i in ITEMS[c].items) if (this.isNew(c, i)) n++; return n; }
  markSeen(cat) { for (const i in ITEMS[cat].items) if (this.isNew(cat, i)) this.d.seen.push(`${cat}:${i}`); }

  snapshot(sim, env, finished = false) {
    const s = sim.stats, day = this.d.daily[dailyKey()];
    return { ...s, medals: sim.mode.id === 'weekly' ? medalsFor(sim.dist) : 0, bestSmash: Math.max(s.bestSmash, sim.odSmash), score: Math.floor(sim.score), dist: sim.dist, time: sim.time, mode: sim.mode.id, diff: sim.mode.diff, env, route: sim.visited, finished, prevDaily: day ? day.score : 0 };
  }
  // Called during and after a run; returns achievements earned since the last call.
  check(run) {
    const out = [];
    for (const a of ACHIEVEMENTS) if (!this.d.ach[a.id] && a.value(run, this.d) >= a.goal) { this.d.ach[a.id] = new Date().toISOString(); out.push(a); }
    if (out.length) this.save.write();
    return out;
  }
  // The closest locked goal, shown as the "next target".
  next(run) {
    let best = null;
    for (const a of ACHIEVEMENTS) { if (this.d.ach[a.id]) continue; const v = Math.min(1, a.value(run, this.d) / a.goal); if (!best || v > best.pct) best = { a, pct: v, value: Math.min(a.goal, a.value(run, this.d)) }; }
    return best;
  }
  commit(run) { // end of run: bests, totals, daily record
    const d = this.d, t = d.totals, key = bestKey(run.mode, run.diff), prev = d.best[key] || { score: 0, dist: 0, time: 0, combo: 0, speed: 0 };
    t.runs++; t.time += run.time;
    for (const k of ['dist', 'orbs', 'prisms', 'near', 'perfect', 'smashes', 'overdrives', 'hits', 'score']) t[k] += run[k];
    for (const k of ['maxCombo', 'maxMult', 'maxSpeed', 'bestSmash', 'bestNearStreak']) t[k] = Math.max(t[k], run[k]);
    let isBest = run.score > prev.score, previous = prev.score;
    if (run.mode === 'daily') {
      const key = dailyKey(), day = d.daily[key] || { score: 0, dist: 0, runs: 0 };
      previous = day.score; isBest = run.score > day.score;
      d.daily[key] = { score: Math.max(day.score, run.score), dist: Math.max(day.dist, run.dist), runs: day.runs + 1 };
      const keys = Object.keys(d.daily).sort(); while (keys.length > 60) delete d.daily[keys.shift()];
    }
    let medals = 0, medalFlux = 0;
    if (run.mode === 'weekly') {
      const key = weekKey(), w = d.weekly[key] || { score: 0, dist: 0, runs: 0, medals: 0 }; medals = medalsFor(run.dist);
      previous = w.score; isBest = run.score > w.score; medalFlux = MEDAL_FLUX.slice(w.medals, medals).reduce((a, b) => a + b, 0);
      d.weekly[key] = { score: Math.max(w.score, run.score), dist: Math.max(w.dist, run.dist), runs: w.runs + 1, medals: Math.max(w.medals, medals) };
      if (medals >= 3) d.weeklyGold = true;
      const keys = Object.keys(d.weekly).sort(); while (keys.length > 26) delete d.weekly[keys.shift()];
    }
    if (run.mode === 'level' || run.mode === 'remix') { this.save.write(); return { isBest: false, previous: 0 }; }
    d.best[key] = { score: Math.max(prev.score, run.score), dist: Math.max(prev.dist, run.dist), time: Math.max(prev.time, run.time), combo: Math.max(prev.combo, run.maxCombo), speed: Math.max(prev.speed, run.maxSpeed) };
    this.save.write();
    return { isBest, previous, medals, medalFlux };
  }
  commitLevel(run, { i, diff }, sim) {
    this.commit(run);
    const L = (this.d.levels[i] ||= {}), prev = L[diff] || { stars: [false, false, false], score: 0 }, fin = sim.finished;
    const got = [fin, fin && sim.stats.orbs >= sim.gen.orbTotal * STAR_ORBS, fin && sim.stats.hits === 0];
    const stars = prev.stars.map((s, k) => s || got[k]), fresh = stars.filter(Boolean).length - prev.stars.filter(Boolean).length;
    L[diff] = { stars, score: fin ? Math.max(prev.score, run.score) : prev.score };
    this.save.write();
    return { i, diff, got, stars, isBest: fin && run.score > prev.score, previous: prev.score, bonus: fresh * 150 * (1 + DIFF_ORDER.indexOf(diff)), next: fin && i + 1 < LEVELS.length ? i + 1 : null };
  }
  levelBest(i, diff) { return { score: this.d.levels[i]?.[diff]?.score || 0, dist: 0 }; }
  levelOpen(i) { return i === 0 || DIFF_ORDER.some((k) => this.d.levels[i - 1]?.[k]?.stars?.[0]); }
  // The level PLAY starts: the first open one you have not finished on this difficulty, or the last one if all are done.
  nextLevel(diff) { const n = LEVELS.findIndex((_, i) => this.levelOpen(i) && !this.d.levels[i]?.[diff]?.stars?.[0]); return n >= 0 ? n : LEVELS.length - 1; }
  levelsDone() { return LEVELS.filter((_, i) => DIFF_ORDER.some((k) => this.d.levels[i]?.[k]?.stars?.[0])).length; }
  allStars() { return LEVELS.every((_, i) => [0, 1, 2].every((k) => DIFF_ORDER.some((d) => this.d.levels[i]?.[d]?.stars?.[k]))); } // the secret course
  starsHeld() { let n = 0; LEVELS.forEach((_, i) => { for (let k = 0; k < 3; k++) if (DIFF_ORDER.some((d) => this.d.levels[i]?.[d]?.stars?.[k])) n++; }); return n; }
  starCount() { let n = 0; for (const i in this.d.levels) for (const k in this.d.levels[i]) n += this.d.levels[i][k].stars.filter(Boolean).length; return n; }
  bestFor(mode) { return mode === 'daily' ? this.d.daily[dailyKey()] || { score: 0, dist: 0, runs: 0 } : mode === 'weekly' ? this.d.weekly[weekKey()] || { score: 0, dist: 0, runs: 0, medals: 0 } : this.d.best[mode] || { score: 0, dist: 0 }; }
}
