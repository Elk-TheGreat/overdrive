// Flies the generator's guaranteed path. Proves courses are beatable, and drives the menu's attract mode.
import { PLAYER, laneX } from '../core/config.js';
import { JUMP, SLIDE } from './generator.js';

export class Bot {
  constructor({ useOD = false, err = 0, rand = Math.random, steerOnly = false } = {}) {
    Object.assign(this, { useOD, err, rand, steerOnly, done: null, seen: null, miss: false });
  }
  update(sim) {
    const d = sim.dist, v = sim.speed;
    if (this.useOD && sim.energy >= 100) sim.overdrive();
    const w = sim.gen.path.find((q) => q.end + PLAYER.halfLen + 0.1 > d);
    if (!w) return;
    if (this.seen !== w) { this.seen = w; this.miss = this.rand() < this.err; }
    if (this.miss) return;
    if (w.lane !== sim.p.lane) sim.move(Math.sign(w.lane - sim.p.lane));
    if (this.steerOnly) return; // one-button assist: the player does the jumping and sliding
    if (this.done === w) return;
    const ds = (w.s + w.end) / 2 - d, aligned = Math.abs(sim.p.x - laneX(w.lane)) < 1.6;
    if (w.action === JUMP && ds < v * PLAYER.jumpTime * 0.5 && aligned) { sim.jump(); this.done = w; }
    if (w.action === SLIDE && ds < v * 0.2 + 0.5) { sim.slide(); sim.slideEnd(); this.done = w; }
  }
}
