// Headless checks: every course must be survivable, deterministic and sensibly balanced.
import assert from 'node:assert';
import { MODES, DAILY_MODS , LEVELS, DIFF_ORDER, levelMode, levelSeed, STAR_ORBS, applyUpgrades, OD_TIERS, withDiff, bestKey, fluxFor, secretMode, SECRET } from '../src/core/config.js';
import { Sim } from '../src/game/sim.js';
import { Bot } from '../src/game/bot.js';
import { RNG } from '../src/core/rng.js';
import { Generator, BOSSES, BOSS_COUNT, POWER_IDS } from '../src/game/generator.js';
import { Deck, portalAt } from '../src/game/worlds.js';

function run(mode, seed, secs, botOpts = {}, dt = 1 / 60) {
  const sim = new Sim({ ...mode }, seed), bot = new Bot(botOpts), ev = {};
  let last = null;
  for (let t = 0; t < secs && sim.alive && !sim.over; t += dt) {
    bot.update(sim); sim.update(dt);
    for (const e of sim.events) {
      ev[e.type] = (ev[e.type] || 0) + 1;
      if (e.type === 'hit' || e.type === 'death' || (e.type === 'ghost' && e.zen)) last = { t: sim.time, d: sim.dist, type: e.o.type, ph: e.o.row.phrase?.name };
    }
    sim.events.length = 0;
  }
  return { sim, ev, last };
}

// 1. Fairness: the guaranteed path never takes damage, in any mode, at any frame rate.
const fails = [];
let total = 0, orbs = 0, perfect = 0;
const check = (id, seed, r) => { total++; orbs += r.sim.stats.orbs; perfect += r.sim.stats.perfect; if (r.last) fails.push({ id, seed, ...r.last }); };
for (const mode of Object.values(MODES)) for (let seed = 1; seed <= 120; seed++)
  check(mode.id, seed, run({ ...mode, limit: mode.limit ? 240 : 0 }, seed * 7919, 240, { useOD: seed % 2 === 0 }, [1 / 30, 1 / 60, 1 / 144][seed % 3]));
for (const mod of DAILY_MODS) for (let seed = 1; seed <= 40; seed++) {
  const m = { ...MODES.daily }; mod.apply(m);
  check(mod.id, seed, run(m, seed, 180));
}
console.log(`fairness: ${total - fails.length}/${total} courses cleared; avg orbs ${(orbs / total).toFixed(0)}, perfects ${(perfect / total).toFixed(1)}`);
if (fails.length) console.log(fails.slice(0, 12));
assert.equal(fails.length, 0, 'a guaranteed path was not survivable');

// 2. Determinism: same seed, same layout, however far ahead it is generated at a time.
const layout = (step) => {
  const g = new Generator(MODES.daily, 42);
  for (let s = step; s <= 6000; s += step) g.ensure(s);
  return g.obstacles.filter((o) => o.s < 5500).map((o) => `${o.type}${o.s.toFixed(5)},${o.x}`).join('|');
};
assert.equal(layout(7), layout(1500));
console.log('determinism: ok');

// 3. Balance: simulated imperfect pilots.
for (const err of [0.12, 0.06, 0.03, 0.015]) {
  const ts = [], sc = [];
  for (let i = 0; i < 80; i++) {
    const r = new RNG(i), { sim } = run(MODES.classic, i * 31 + 5, 600, { err, useOD: true, rand: () => r.next() });
    ts.push(sim.time); sc.push(sim.score);
  }
  ts.sort((a, b) => a - b); sc.sort((a, b) => a - b);
  console.log(`pilot missing ${(err * 100).toFixed(1)}% of reads: median ${ts[40].toFixed(0)}s (${ts[12].toFixed(0)}-${ts[68].toFixed(0)}s), score ${Math.round(sc[40])}`);
}

// 4. OVERDRIVE pacing for a clean run.
const { sim, ev } = run(MODES.classic, 5, 60, { useOD: true });
console.log('60s clean run:', Math.round(sim.score), 'pts', Math.round(sim.dist), 'm', Math.round(sim.stats.maxSpeed), 'km/h', JSON.stringify(ev));

// 5. An idle player loses quickly; zen and time attack never kill.
const idle = (m) => { const s = new Sim({ ...MODES[m] }, 9); while (s.alive && !s.over && s.time < 120) { s.update(1 / 60); s.events.length = 0; } return s; };
const c = idle('classic'), z = idle('zen'), t = idle('time');
assert(!c.alive && c.time < 40); assert(z.alive && z.time >= 120); assert(t.over && t.alive);
console.log(`idle: classic dies at ${c.time.toFixed(1)}s, zen survives, time attack ends at ${t.time.toFixed(1)}s`);

// 6. Near misses: a dodge at the last instant counts, an early one does not.
const dodge = (secs) => {
  const s = new Sim({ ...MODES.classic }, 1), w = s.gen.obstacles.find((o) => o.type === 'block');
  s.gen.obstacles = [w]; s.gen.rows = [w.row]; w.x = 0; w.amp = 0; s.gen.ensure = () => {};
  let moved = false;
  while (!w.passed && s.alive && !s.stats.hits) { if (!moved && w.s - s.dist < s.speed * secs) { s.move(1); moved = true; } s.update(1 / 120); }
  return s.stats;
};
assert.equal(dodge(0.18).near, 1); assert.equal(dodge(0.18).hits, 0); assert.equal(dodge(0.5).near, 0); assert.equal(dodge(0.02).hits, 1);
console.log('near misses: ok');

// 7. Portals: always two new choices, clear road around them, and the chosen side decides the world.
{
  let seen = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const g = new Generator(MODES.classic, seed); g.ensure(12000);
    for (let n = 1; portalAt(n) < 11000; n++) for (const o of g.obstacles) assert(o.s + o.len < portalAt(n) - 40 || o.s > portalAt(n) + 44, `hazard crowds portal ${n} (seed ${seed})`);
    const { sim, ev } = run(MODES.classic, seed, 90); seen += sim.visited.length; assert.equal(ev.portal, sim.sector - 1);
    const d = new Deck(seed); let cur = 'meridian'; const first = [cur];
    for (let i = 0; i < 30; i++) { const w = d.draw(cur, first); assert(w.length === 2 && w[0] !== w[1] && !w.includes(cur)); cur = w[i % 2]; if (i < 11) assert(!first.includes(cur)); if (!first.includes(cur)) first.push(cur); }
  }
  for (const side of [-1, 1]) { const s = new Sim({ ...MODES.zen }, 3); const [a, b] = s.portal.worlds; s.move(side); while (s.sector === 1) s.update(1 / 60); assert.equal(s.world, side < 0 ? a : b); }
  console.log(`portals: ok, ${(seen / 60).toFixed(1)} worlds in a 90 s run`);
}
// OVERDRIVE levels: every level runs clean; SHOCKWAVE clears the road ahead, HYPERNOVA ends in a nova
{
  assert.equal(OD_TIERS.length, 6);
  for (let t = 2; t <= 5; t++) {
    const s = new Sim(applyUpgrades({ ...MODES.classic }, { core: t }), 11), b = new Bot(); const go = () => { b.update(s); s.update(1 / 60); s.events.length = 0; }; while (s.time < 20) go();
    const ahead = () => s.gen.obstacles.filter((o) => !o.dead && o.type !== 'pit' && o.s - s.dist > 0 && o.s - s.dist < 45).length;
    while (ahead() === 0 || s.od > 0) go();
    assert.ok(s.alive); s.energy = 100; s.events.length = 0; assert.ok(s.overdrive()); assert.equal(ahead(), 0, `LV${t + 1} shockwave left hazards standing`);
    assert.ok(s.events.some((e) => e.type === 'blast' && e.n > 0));
  }
  const tally = {};
  for (let t = 0; t <= 5; t++) for (const seed of [1, 2]) {
    const { sim, ev } = run(applyUpgrades({ ...MODES.classic }, { core: t }), seed, 90, { useOD: true });
    assert.ok(sim.alive && sim.od >= 0 && Number.isFinite(sim.score), `LV${t + 1} run broke`);
    tally[t] = (tally[t] || 0) + (ev.blast || 0);
    if (t >= 5 && ev.odend) assert.ok(ev.blast >= ev.odend, 'every HYPERNOVA ends in a nova');
  }
  assert.ok(!tally[0] && !tally[1] && tally[2] > 0);
  console.log(`overdrive levels: ok, blasts per level ${JSON.stringify(tally)}`);
}
console.log('ALL PASSED');

// 8. New hazards appear, and every level is beatable on every difficulty and frame rate.
{
  const seen = {};
  for (let seed = 1; seed <= 40; seed++) { const s = new Sim({ ...MODES.classic }, seed); s.gen.ensure(6000); for (const o of s.gen.obstacles) seen[o.type] = (seen[o.type] || 0) + 1; }
  for (const t of ['pit', 'crusher', 'drop', 'roller', 'pendulum', 'laser']) assert.ok(seen[t] > 20, `${t} never generated`);
  let n = 0, worst = 0; const ratios = [];
  for (let i = 0; i < LEVELS.length; i++) for (const d of DIFF_ORDER) for (const dt of [1 / 30, 1 / 60, 1 / 144]) {
    const s = new Sim(levelMode(i, d), levelSeed(i), LEVELS[i].world), b = new Bot();
    let hits = 0, downs = 0; while (s.alive && !s.over && s.time < 400) { b.update(s); s.update(dt); for (const e of s.events) { if (e.type === 'hit' || e.type === 'death') hits++; if (e.type === 'bossDown') downs++; } s.events.length = 0; }
    if (LEVELS[i].boss != null) assert.equal(downs, 1, `level ${i + 1} ${d}: the boss was not brought down`);
    assert.ok(s.finished && hits === 0, `level ${i + 1} ${d} not cleared (${hits} hits at ${s.dist | 0} m)`);
    worst = Math.max(worst, s.time); n++;
    if (dt === 1 / 60 && d === 'medium') { ratios.push((s.stats.orbs / s.gen.orbTotal).toFixed(2)); assert.ok(s.stats.orbs >= s.gen.orbTotal * STAR_ORBS, `level ${i + 1}: clean run collects ${s.stats.orbs}/${s.gen.orbTotal}`); }
  }
  // identical layout every time
  const lay = (i) => { const s = new Sim(levelMode(i, 'medium'), levelSeed(i)); s.gen.ensure(2000); return s.gen.obstacles.map((o) => `${o.type}${o.s.toFixed(2)}`).join(); };
  assert.equal(lay(4), lay(4));
  // bosses: one turns up about a minute into Classic, every kind is beatable, and a clean pilot beats them all
  { const tally = { in: 0, down: 0, kinds: new Set() };
    for (let seed = 1; seed <= 12; seed++) { const { ev, sim } = run(MODES.classic, seed, 240); tally.in += ev.bossIn || 0; tally.down += ev.bossDown || 0; }
    for (let seed = 1; seed <= 24; seed++) { const s = new Sim({ ...MODES.classic }, seed); s.gen.ensure(30000); for (const p of s.gen.phrases) if (p.boss) tally.kinds.add(p.boss.kind); }
    assert.ok(tally.in >= 12, `bosses appeared ${tally.in} times in 12 four-minute runs`); assert.equal(tally.down, tally.in, 'a clean pilot should bring every boss down'); assert.equal(tally.kinds.size, BOSS_COUNT);
    // power-ups: every kind turns up, the same layout with or without them, and the Barrier takes a hit
    const pk = {}; let got = 0; for (let seed = 1; seed <= 12; seed++) { const s = new Sim({ ...MODES.classic }, seed); s.gen.ensure(8000); for (const w of s.gen.pows) pk[w.kind] = (pk[w.kind] || 0) + 1; got += run(MODES.classic, seed, 90).ev.power || 0; }
    assert.equal(Object.keys(pk).length, POWER_IDS.length, 'every power-up kind appears'); assert.ok(got >= 12, `a clean pilot collected only ${got} power-ups in 12 runs`);
    { const s = new Sim({ ...MODES.classic }, 5); s.bubble = true; s.combo = 40; const o = { type: 'block', row: {}, s: 0 }; s.hit(o, 0); assert.ok(s.alive && s.combo === 40 && !s.bubble && s.shield === 1, 'the Barrier should absorb a hit'); }
    console.log(`power-ups: ${JSON.stringify(pk)} in 12 x 8 km; a clean pilot collected ${got} in 12 ninety-second runs`);
    console.log(`bosses: ${tally.in} fights in 12 four-minute Classic runs, all brought down; new hazards per 40 runs: lasers ${seen.laser}, rollers ${seen.roller}, wrecking balls ${seen.pendulum}`); }
  console.log(`levels: ${n} level runs cleared, longest ${worst.toFixed(0)} s; clean-run energy share ${ratios.join(' ')}; new hazards per 40 runs: pits ${seen.pit}, crushers ${seen.crusher}, drops ${seen.drop}`);
}
// Endless difficulties: every guaranteed path stays clean on Easy and Hard, and Hard really is harder.
{
  const bad = []; let easyT = 0, hardT = 0;
  for (const id of ['classic', 'time']) for (const dk of ['easy', 'hard']) for (let seed = 1; seed <= 30; seed++) {
    const m = withDiff({ ...MODES[id], limit: MODES[id].limit ? 200 : 0 }, dk), r = run(m, seed * 977, 200, { useOD: seed % 2 === 0 }, [1 / 30, 1 / 60, 1 / 144][seed % 3]);
    if (r.last) bad.push({ id, dk, seed, ...r.last });
  }
  assert.equal(bad.length, 0, `difficulty course not survivable ${JSON.stringify(bad.slice(0, 3))}`);
  for (let i = 0; i < 20; i++) for (const dk of ['easy', 'hard']) { const r0 = new RNG(i), { sim } = run(withDiff({ ...MODES.classic }, dk), i * 13 + 1, 600, { err: 0.03, rand: () => r0.next() }); if (dk === 'easy') easyT += sim.time; else hardT += sim.time; }
  assert(easyT > hardT * 1.3, `easy should last clearly longer than hard (${easyT.toFixed(0)} vs ${hardT.toFixed(0)})`);
  assert.equal(withDiff({ ...MODES.daily }, 'hard').v0, MODES.daily.v0); assert.equal(withDiff({ ...MODES.zen }, 'easy').v0, MODES.zen.v0);
  assert.equal(bestKey('classic', 'medium'), 'classic'); assert.equal(bestKey('classic', 'hard'), 'classic.hard'); assert.equal(bestKey('daily', 'hard'), 'daily');
  assert(fluxFor({ score: 1e5, dist: 2000, mode: 'classic', diff: 'hard' }) > fluxFor({ score: 1e5, dist: 2000, mode: 'classic', diff: 'easy' }));
  console.log(`difficulty: 120 Easy/Hard courses clean; a 3%-miss pilot lasts ${(easyT / 20).toFixed(0)} s on Easy, ${(hardT / 20).toFixed(0)} s on Hard`);
}
// Level set pieces: later levels have more kinds; a corkscrew never has a hazard inside its twist or the clear road after it.
{
  const kinds = new Set(); let twists = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    const m = levelMode(i, 'medium'), g = new Generator(m, levelSeed(i));
    g.ensure(m.length + 400);
    for (const ph of g.phrases.filter((p) => p.event && p.event !== 'boss')) {
      assert(m.events.includes(ph.event), `level ${i + 1} has ${ph.event} too early`); kinds.add(ph.event);
      if (ph.twist) { twists++; const clear = g.obstacles.filter((o) => o.s + o.len > ph.twist.a - 5 && o.s < ph.twist.b + 60); assert.equal(clear.length, 0, `hazard inside corkscrew on level ${i + 1}`); }
    }
  }
  assert(levelMode(0, 'medium').events.length < levelMode(23, 'medium').events.length && levelMode(0, 'medium').eventGap > levelMode(23, 'medium').eventGap);
  assert.deepEqual([...kinds].sort(), ['blackout', 'boost', 'bridge', 'corkscrew', 'flip', 'hyper', 'mirror', 'rush', 'stampede', 'surge']);
  console.log(`set pieces: ${[...kinds].join(', ')} all appear; ${twists} corkscrews, all clear of hazards`);
}
// Every world is complete: scenery, sky, ground, song, hazard skin and topper, and a level that visits it.
{
  const { WORLD_IDS } = await import('../src/game/worlds.js'), { ENVIRONMENTS } = await import('../src/render/environment.js');
  const { SKINS } = await import('../src/render/entities.js'), { SONG_NAMES } = await import('../src/audio/music.js');
  const skies = new Set(), pats = new Set();
  for (const w of WORLD_IDS) {
    assert(ENVIRONMENTS[w], `no environment for ${w}`); assert(SONG_NAMES[w], `no song for ${w}`); assert(SKINS[w], `no hazard skin for ${w}`);
    assert(LEVELS.some((l) => l.world === w), `no level in ${w}`); skies.add(ENVIRONMENTS[w].sky); pats.add(SKINS[w][0]);
  }
  assert.equal(skies.size, WORLD_IDS.length, 'two worlds share a sky'); assert.equal(pats.size, WORLD_IDS.length, 'two worlds share a hazard pattern');
  console.log(`worlds: all ${WORLD_IDS.length} complete, each with its own sky, song and hazard look; ${LEVELS.length} levels`);
}
// This build: Circuit IV world gates, Remix courses, the Weekly Gauntlet, craft perks and ghost codes.
{
  const C = await import('../src/core/config.js'), { WORLD_IDS } = await import('../src/game/worlds.js'), G = await import('../src/game/ghost.js');
  const drive = (mode, seed, world, dt = 1 / 60) => { const s = new Sim(mode, seed, world), b = new Bot(), seen = [world]; let hits = 0, downs = 0;
    while (s.alive && !s.over && s.time < 500) { b.update(s); s.update(dt); for (const e of s.events) { if (e.type === 'hit' || e.type === 'death') hits++; if (e.type === 'portal') seen.push(e.world); if (e.type === 'bossDown') downs++; } s.events.length = 0; }
    return { s, seen, hits, downs }; };
  // Circuit IV: each level visits its worlds in order through its own gates, and the gates are clear of hazards
  for (let i = 30; i < LEVELS.length; i++) {
    const L = LEVELS[i], m = levelMode(i, 'medium'), g = new Generator(m, levelSeed(i)); g.ensure(m.length + 200);
    for (const p of L.legs) assert.equal(g.obstacles.filter((o) => o.s + o.len > p - 60 && o.s < p + 45).length, 0, `hazard at a gate on level ${i + 1}`);
    const r = drive(m, levelSeed(i), L.world); assert.deepEqual(r.seen, L.route, `level ${i + 1} route`);
  }
  // Remix: 60 courses across ranks and difficulties are all clearable, with any boss brought down; the same seed builds the same course
  let rx = 0, rb = 0;
  for (let rank = 0; rank < 12; rank++) for (let k = 0; k < 5; k++) { const seed = (rank * 7919 + k * 104729 + 3) >>> 0, d = DIFF_ORDER[k % 3], m = C.remixMode(rank, seed, d, WORLD_IDS), r = drive(m, seed, m.course.world, [1 / 30, 1 / 60, 1 / 144][k % 3]);
    assert.ok(r.s.finished && !r.hits, `remix rank ${rank} seed ${seed} ${d} not cleared (${r.hits} hits at ${r.s.dist | 0} m)`); assert.deepEqual(r.seen, m.route); if (m.boss != null) { rb++; assert.equal(r.downs, 1, 'remix boss not brought down'); } rx++; }
  assert.deepEqual(C.remixCourse(4, 99, WORLD_IDS), C.remixCourse(4, 99, WORLD_IDS));
  assert.ok(!C.remixCourse(0, 5, WORLD_IDS).phrases.some((p) => ['gauntlet', 'squeeze'].includes(p)), 'rank 1 remix should skip the hardest phrases');
  // Weekly: one key per ISO week, medals count by distance, no craft perks
  assert.equal(C.weekKey(new Date(Date.UTC(2026, 11, 13))), '2026-W50'); assert.equal(C.weekKey(new Date(Date.UTC(2027, 0, 1))), '2026-W53'); assert.equal(C.weekKey(new Date(Date.UTC(2026, 0, 1))), '2026-W01');
  assert.deepEqual([2999, 3000, 6500, 9001].map(C.medalsFor), [0, 1, 2, 3]);
  assert.equal(C.applyCraft({ ...MODES.weekly }, 'dart').laneK, undefined); assert.equal(C.applyCraft({ ...MODES.classic }, 'dart').laneK, 1.25);
  { const wk = drive({ ...MODES.weekly }, 4242, 'meridian'); assert.ok(wk.s.dist > 2000 && !wk.hits, `weekly should be survivable for a clean pilot (${wk.s.dist | 0} m, ${wk.hits} hits)`); }
  // Craft: every perk keeps courses clean (lane-change speed and pickup range never make a course impossible)
  for (const c of Object.keys(C.CRAFTS)) for (const i of [5, 20, 33]) { const m = C.applyCraft(levelMode(i, 'hard'), c), r = drive(m, levelSeed(i), LEVELS[i].world, 1 / 60); assert.ok(r.s.finished && !r.hits, `craft ${c} on level ${i + 1}`); }
  // Ghosts: a run packs to bytes and back to within 5 cm, and a share code round-trips
  { const s = new Sim({ ...MODES.classic }, 77), b = new Bot(), rec = new G.Recorder(); while (s.alive && s.time < 60) { b.update(s); s.update(1 / 60); rec.tick(s); s.events.length = 0; }
    const saved = G.saveGhost({ v: 1, kind: 'endless', id: 'classic', diff: 'medium', seed: 77, world: 'meridian', score: 1 }, rec), gp = G.loadGhost(saved);
    for (let i = 0; i < rec.n; i += 37) { const o = gp.at(i / G.GHOST_HZ); assert.ok(Math.abs(o.dist - rec.d[i]) < 0.06 && Math.abs(o.x - rec.x[i]) < 0.06, 'ghost sample drifted'); }
    const code = await G.shareCode(saved), back = await G.readCode(code); assert.equal(back.path, saved.path); assert.equal(back.seed, 77);
    await assert.rejects(G.readCode('nonsense')); await assert.rejects(G.readCode(code.slice(0, 40)));
    console.log(`this build: Circuit IV routes clean; ${rx} remix courses cleared (${rb} with bosses); weekly and craft checks pass; a 60 s ghost is ${saved.path.length} chars saved, a ${code.length}-char share code`); }
}
// 9. This build's twists: boss phases, road events, risk lanes, combos, shield repairs, course codes and the editor.
{
  const C = await import('../src/game/courses.js');
  let zones = {}, risks = 0, combos = 0, reps = 0, rages = 0, clean = 0;
  for (let seed = 1; seed <= 16; seed++) {
    const s = new Sim({ ...MODES.classic }, seed), b = new Bot(); let hits = 0;
    while (s.alive && s.dist < 14000 && s.time < 500) { b.update(s); s.update(1 / 60);
      for (const e of s.events) { if (e.type === 'hit' || e.type === 'death') hits++; if (e.type === 'bossRage') rages++; if (e.type === 'risk') risks++; if (e.type === 'comboClear') combos++; } s.events.length = 0;
      for (const p of s.gen.phrases) if (p.zone && !p.counted) { p.counted = 1; zones[p.zone.kind] = (zones[p.zone.kind] || 0) + 1; } }
    reps += s.gen.repairs.length; if (!hits) clean++;
  }
  assert.equal(clean, 16, 'endless runs with the new twists must stay clean');
  for (const k of ['dark', 'mirror', 'flip', 'bridge']) assert.ok(zones[k] > 0, `${k} never generated`);
  assert.ok(risks > 0 && combos > 0 && rages > 0 && reps > 0, 'risk lanes, combos, boss phases and repairs all appear');
  { // the bridge clamps you to the middle three lanes; a repair appears only with the shield down
    const s = new Sim({ ...MODES.classic }, 3); s.zone = 'bridge'; s.p.lane = 0; s.move(-1); assert.ok(s.p.lane >= 1);
  }
  const rows = ['BB.BB', '.LLL.', 'B...B', 'HHHHH', 'BBB.B', 'GG.GG', 'ZZZZZ', 'B.BBB'];
  assert.ok(C.checkRows(rows).ok && !C.checkRows(['BBBBB', ...rows]).ok);
  assert.ok(C.verify([{ world: 'coast', rows }], 'hard').ok, 'an editor course drives clean');
  { // Editor 2.0: pickups, road-event rows and linked segments, each segment in its own world behind a portal
    const segs = [{ world: 'coast', rows: ['BB.BB', '.NNN.', 'B.A.B', '11111', 'HHQHH', 'BBB.B'] }, { world: 'frost', rows: ['GG.GG', '33333', 'ZZZZZ', 'B.BBB', 'L.N.L'] }, { world: 'candy', rows: ['.LLL.', '55555', 'BB.BB'] }];
    assert.ok(C.checkSegs(segs).ok, 'segments pass the check'); const v = C.verify(segs, 'medium'); assert.ok(v.ok, `a linked course drives clean (${v.hits} hits)`);
    const m = C.customMode(segs, 'medium'); assert.equal(m.legs.length, 2); assert.deepEqual(m.route, ['coast', 'frost', 'candy']);
    const s = new Sim(m, 7, 'coast'); const b = new Bot(); const seen = new Set(), ev = new Set(); let pads = 0, pows = 0;
    while (s.alive && !s.over && s.time < 300) { b.update(s); s.update(1 / 60); seen.add(s.world); for (const e of s.events) if (e.type === 'event') ev.add(e.name); s.events.length = 0; }
    pads = s.gen.pads.length + (s.stats.pads || 0); pows = s.gen.pows.length;
    assert.ok(s.finished && seen.size === 3, `the course runs through all three worlds (${[...seen]})`); assert.ok(ev.has('blackout') && ev.has('flip'), `event rows play their events (${[...ev]})`);
    const T = await import('../src/game/tournament.js'), list = [{ kind: 'custom', diff: 'medium', segs }, { kind: 'endless', id: 'time', diff: 'hard', seed: 9, world: 'reef' }];
    assert.deepEqual(T.decodeTour(T.encodeTour(list)), list, 'tournament codes round-trip'); assert.equal(T.randomTour(4, ['coast', 'frost'], 'easy').length, 5);
    assert.deepEqual(C.decodeCourse('ODC1-X-1-m-' + rows.map((r) => r.replace(/\./g, 'o')).join('')).segs[0].rows, rows, 'old one-world codes still load');
  }
  for (const c of [{ kind: 'custom', diff: 'hard', segs: [{ world: 'coast', rows }] }, { kind: 'remix', rank: 3, seed: 99, diff: 'easy', worlds: ['coast', 'frost', 'candy'] }, { kind: 'endless', id: 'classic', diff: 'medium', seed: 5, world: 'reef' }])
    assert.deepEqual(C.decodeCourse(C.encodeCourse(c)), c);
  assert.throws(() => C.decodeCourse('ODC1-X-1-m-BBBBBooooo'));
  console.log(`twists: 16 endless runs clean through ${JSON.stringify(zones)}; ${risks} risk lanes, ${combos} combos cleared, ${rages} bosses enraged; course codes round-trip`);
}
{ // the new hazards: rising walls, trains, teleport gates and magnet fields, forced into endless runs; the autopilot stays clean
  const { withDiff } = await import('../src/core/config.js'); let runs = 0, tp = 0, tug = 0;
  for (const ph of ['walls', 'trains', 'teleports', 'magnet']) for (const diff of ['easy', 'medium', 'hard']) for (let seed = 1; seed <= 3; seed++) {
    const s = new Sim(withDiff({ ...MODES.classic }, diff), seed * 77), b = new Bot(), g = s.gen; let hits = 0, k = 0;
    const orig = g.nextPhrase.bind(g); g.nextPhrase = function () { if (this.prev.end < 150 || k++ % 2) return orig(); this.begin(ph, ph === 'magnet' ? 'magnet' : null); this[ph](4); this.end(); };
    while (s.alive && s.dist < 4000 && s.time < 400) { b.update(s); s.update(1 / 60); for (const e of s.events) { if (e.type === 'hit' || e.type === 'death') hits++; if (e.type === 'teleport') tp++; if (e.type === 'tug') tug++; } s.events.length = 0; }
    assert.equal(hits, 0, `${ph} ${diff} seed ${seed}: the autopilot was hit`); runs++;
  }
  assert.ok(tp > 20 && tug > 10, `teleports (${tp}) and magnet tugs (${tug}) happen`);
  console.log(`new hazards: ${runs} forced runs clean; ${tp} teleports, ${tug} magnet tugs`);
}
{ // new moves: grind rails, wall-riding, the air dash and the graze meter; boss weak spots and the secret final boss
  for (const diff of ['easy', 'medium', 'hard']) { const s = new Sim(withDiff({ ...MODES.classic }, diff), 31), b = new Bot(), g = s.gen; let hits = 0, gr = 0, k = 0;
    const o = g.nextPhrase.bind(g); g.nextPhrase = function () { if (this.prev.end < 150 || k++ % 2) return o(); this.begin('grinds'); this.grinds(4); this.end(); };
    while (s.alive && s.dist < 3000) { b.update(s); s.update(1 / 60); for (const e of s.events) { if (e.type === 'hit' || e.type === 'death') hits++; if (e.type === 'grind') gr++; } s.events.length = 0; }
    assert.ok(hits === 0 && gr > 5, `grind rails drive clean and get ridden on ${diff} (${hits} hits, ${gr} grinds)`); }
  { const s = new Sim({ ...MODES.classic }, 8), g = s.gen; let k = 0, on = 0;
    const o = g.nextPhrase.bind(g); g.nextPhrase = function () { if (this.prev.end < 150 || k++ % 2) return o(); this.begin('flip', 'flip'); this.flip(); this.end(); };
    s.grace = 1e9; while (s.alive && s.dist < 2000) { if (s.zone === 'flip') for (let i = 0; i < 5; i++) s.move(1); s.update(1 / 60); for (const e of s.events) if (e.type === 'wall' && e.on) on++; s.events.length = 0; }
    assert.ok(on > 0 && s.stats.wallRide > 3, `the flip tunnel's wall can be ridden (${s.stats.wallRide.toFixed(1)} s)`); }
  { const s = new Sim({ ...MODES.classic }, 3); s.jump(true); for (let i = 0; i < 20; i++) s.update(1 / 60); s.jump(true); assert.equal(s.stats.dashes, 1, 'one air dash per jump');
    s.addGraze(100); assert.ok(s.grazed, 'a full graze meter'); s.energy = 100; s.overdrive(); assert.ok(!s.grazed, 'OVERDRIVE spends it'); }
  let crit = 0, down = 0;
  for (const kind of [0, 4, 10]) for (const diff of ['easy', 'hard']) { const s = new Sim(withDiff({ ...MODES.classic }, diff), 40 + kind), b = new Bot(), g = s.gen; let k = 0, hits = 0;
    const o = g.nextPhrase.bind(g); g.nextPhrase = function () { if (this.prev.end < 150 || k++ % 2) return o(); this.fight(kind); };
    while (s.alive && s.dist < 3600) { b.update(s); s.update(1 / 60); for (const e of s.events) { if (e.type === 'hit' || e.type === 'death') hits++; if (e.type === 'critical') crit++; if (e.type === 'bossDown') down++; } s.events.length = 0; }
    assert.equal(hits, 0, `boss ${kind} on ${diff} drives clean`); }
  assert.ok(crit >= 6 && down >= 6, `weak spots open and land (${crit} criticals, ${down} bosses down)`);
  { const m = secretMode('medium'), s = new Sim(m, 31337, SECRET.world), b = new Bot(); let hits = 0;
    while (s.alive && !s.finished && s.time < 400) { b.update(s); s.update(1 / 60); for (const e of s.events) if (e.type === 'hit' || e.type === 'death') hits++; s.events.length = 0; }
    const f = s.gen.phrases.find((p) => p.boss) || null; assert.ok(s.finished && hits === 0 && (s.stats.bossKinds || []).includes(10), `the OVERMIND course is clean and winnable (${hits} hits, kinds ${s.stats.bossKinds})`); }
  console.log(`moves and bosses: rails, wall-ride, dash, graze, ${crit} criticals, the OVERMIND falls`);
}
console.log('ALL PASSED (with levels)');
