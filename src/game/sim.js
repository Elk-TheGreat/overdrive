// Pure game simulation: no rendering, audio or DOM. It emits events the rest of the game reacts to.
import {
  PLAYER, LANES, LANE_W, laneX, VIEW_AHEAD, SCORE, ENERGY, COMBO_TIERS, COMBO_TIME, OD, baseSpeed, toKmh,
} from '../core/config.js';
import { BOSSES, POWERS, HYPER, Generator, obstacleX, obstacleY } from './generator.js';
import { Deck, portalAt } from './worlds.js';
import { LONG } from './generator.js';

const STEP = 1 / 120;
const tmpY = { y0: 0, y1: 0, k: 1 };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const laneAt = (x) => clamp(Math.round(x / LANE_W + (LANES - 1) / 2), 0, LANES - 1);

export class Sim {
  constructor(mode, seed, world = 'meridian') {
    this.mode = mode; this.world = world; this.visited = [world]; this.deck = new Deck(seed); this.lastDir = 1;
    this.gen = new Generator(mode, seed);
    this.events = []; this.boss = null;
    this.time = 0; this.dist = 0; this.boost = 0.35; this.speed = mode.v0 * 1.35;
    this.timeLeft = mode.limit || 0;
    this.p = { x: 0, y: 0, vx: 0, vy: 0, lane: 2, ground: true, slide: 0, slideHeld: false, jumpBuf: 0, mouse: null, h: PLAYER.height, rail: null, wall: 0, dashUsed: false, dashT: 0 };
    this.graze = 0; this.grazed = false; this.dashK = 0; // the graze meter fills with near misses (see addGraze)
    this.score = 0; this.combo = 0; this.mult = 1; this.comboT = 0;
    this.energy = mode.startEnergy; this.ready = false;
    this.od = 0; this.odUsed = 0; this.odSmash = 0; this.odBlend = 0; this.grace = 0;
    this.shield = mode.shield; this.shieldT = 0; this.invuln = 0; this.slow = 0;
    this.pw = { magnet: 0, double: 0, warp: 0 }; this.hyper = false; this.hyperK = 0; this.stretch = false; this.bubble = false; this.warpBlend = 0;
    this.orbStreak = 0; this.orbT = 0; this.alive = true; this.over = false; this.finished = false; this.sector = 1; this.lastHit = 0;
    this.odTime = mode.odTime || OD.time; this.odMax = mode.odMax || OD.maxTime; this.comboTime = mode.comboTime || COMBO_TIME; this.magnet = mode.magnet || 1; this.odTier = mode.odTier || 0;
    if (mode.length) { this.legs = [...(mode.legs || [])]; this.nextLeg(); } else this.nextPortal();
    this.stats = {
      orbs: 0, prisms: 0, bosses: 0, events: 0, powers: 0, near: 0, dodges: 0, perfect: 0, smashes: 0, bestSmash: 0, overdrives: 0, hits: 0, maxCombo: 0,
      maxMult: 1, worlds: 1, maxSpeed: 0, jumps: 0, slides: 0, nearStreak: 0, bestNearStreak: 0, cleanDist: 0, dashes: 0, grind: 0, wallRide: 0, grazeSaves: 0,
    };
    this.gen.ensure(VIEW_AHEAD);
  }
  emit(type, data = {}) { data.type = type; this.events.push(data); }
  get invincible() { return this.od > 0 || this.grace > 0; }
  get multTotal() { return this.mult * (this.od > 0 ? 2 : 1) * (this.surge || this.stretch ? 2 : 1) * (this.pw.double > 0 ? 2 : 1); }

  // ---- input -------------------------------------------------------------
  get lo() { return this.zone === 'bridge' ? 1 : 0; } // on the narrow bridge only the middle three lanes exist
  get hi() { return this.zone === 'bridge' ? LANES - 2 : LANES - 1; }
  move(dir) {
    const p = this.p, l = clamp(p.lane + dir, this.lo, this.hi);
    if (p.wall) { if (dir === -p.wall) { p.wall = 0; this.emit('wall', { on: false }); } return; } // steer back in to come off the wall
    if (this.zone === 'flip' && l === p.lane && p.ground && !p.rail && (dir > 0 ? p.lane === this.hi : p.lane === this.lo) && this.alive) { p.wall = dir; p.mouse = null; this.emit('wall', { on: true, dir }); return; } // the flip tunnel: past the edge and up the wall
    p.mouse = null; this.lastDir = dir;
    if (l === p.lane) return;
    p.lane = l; this.emit('lane', { dir });
  }
  setMouse(x) { this.p.mouse = clamp(x, -1, 1) * laneX(LANES - 1); }
  jump(player = false) { // a press high in the air (a player's, not the autopilot's) is an AIR DASH: a hover and a burst of speed
    const p = this.p; if (p.wall) return;
    if (player && !p.ground && !p.dashUsed && p.y > 1.0 && this.alive) { p.dashUsed = true; p.dashT = 0.34; p.vy = Math.max(p.vy, 1.5); this.dashK = 0.7; this.stats.dashes++; this.addCombo(1, false); this.emit('dash', { pts: this.addScore(SCORE.near * 0.3) }); return; }
    p.jumpBuf = PLAYER.jumpBuffer;
  }
  // The graze meter: near misses fill it. Full, it takes your next hit, or doubles your next OVERDRIVE, whichever comes first.
  addGraze(k) { if (this.grazed || this.mode.zen) return; this.graze = Math.min(100, this.graze + k); if (this.graze >= 100) { this.grazed = true; this.emit('grazeFull'); } }
  slide() {
    const p = this.p;
    p.slideHeld = true;
    if (!p.ground) p.vy = Math.min(p.vy, -26); // fast-fall straight into the slide
    if (p.slide <= 0) { this.stats.slides++; this.emit('slide'); }
    p.slide = PLAYER.slideTime; p.jumpBuf = 0;
  }
  slideEnd() { this.p.slideHeld = false; }
  overdrive() {
    if (!this.alive || this.over || this.energy < 100 || this.od > 0) return false;
    this.od = this.odTime; this.odUsed = this.odTime; this.odSmash = 0; this.energy = 0; this.ready = false; this.grace = 0;
    if (this.grazed) { this.grazed = false; this.graze = 0; this.od = this.odUsed = this.odTime * 2; this.emit('grazeOD'); } // a full graze meter doubles it
    this.stats.overdrives++; this.comboT = this.comboTime;
    this.emit('overdrive', { tier: this.odTier });
    if (this.odTier >= 2) this.blast(45); // LV3 SHOCKWAVE
    return true;
  }

  // ---- main update -------------------------------------------------------
  update(dt) {
    if (!this.alive || this.over) return;
    const n = Math.max(1, Math.ceil(dt / STEP));
    for (let i = 0; i < n && this.alive && !this.over; i++) this.step(dt / n);
    this.gen.ensure(this.dist + VIEW_AHEAD);
    this.gen.prune(this.dist - 16);
  }

  step(dt) {
    const m = this.mode, p = this.p, st = this.stats;
    this.time += dt;
    // speed
    this.odBlend += ((this.od > 0 ? 1 : 0) - this.odBlend) * (1 - Math.exp(-dt * (this.od > 0 ? 9 : 2.6)));
    this.boost *= Math.exp(-dt * 1.4); this.slow *= Math.exp(-dt * 2.4);
    this.warpBlend += ((this.pw.warp > 0 ? 1 : 0) - this.warpBlend) * (1 - Math.exp(-dt * 3));
    for (const k in this.pw) if (this.pw[k] > 0 && (this.pw[k] -= dt) <= 0) { this.pw[k] = 0; this.emit('powerEnd', { kind: k }); }
    this.hyperK += ((this.hyper ? 1 : 0) - this.hyperK) * (1 - Math.exp(-dt * 6));
    this.speed = baseSpeed(m, this.dist) * (1 + (HYPER - 1) * this.hyperK) * (1 + (OD.speed - 1) * this.odBlend + this.boost) * (1 - this.slow) * (1 - 0.3 * this.warpBlend);
    if (this.dashK > 0) { this.dashK = Math.max(0, this.dashK - dt * 1.4); this.speed *= 1 + 0.16 * this.dashK; } // an air dash's burst
    const ds = this.speed * dt;
    this.dist += ds; const wd = (this.stats.wd ||= {}); wd[this.world] = (wd[this.world] || 0) + ds; // metres raced in each world
    st.maxSpeed = Math.max(st.maxSpeed, toKmh(this.speed));
    st.cleanDist = Math.max(st.cleanDist, this.dist - this.lastHit);
    this.score += ds * SCORE.metre * this.multTotal;

    // timers
    if (m.limit && (this.timeLeft -= dt) <= 0) {
      this.timeLeft = 0; this.over = true; st.bestSmash = Math.max(st.bestSmash, this.odSmash); this.emit('timeup'); return;
    }
    if (this.od > 0 && (this.od -= dt) <= 0) {
      this.od = 0; this.grace = OD.grace; st.bestSmash = Math.max(st.bestSmash, this.odSmash);
      this.emit('odend', { smashed: this.odSmash, tier: this.odTier });
      if (this.odTier >= 5) { this.grace = Math.max(this.grace, 0.6); this.blast(80, true); } // LV6 HYPERNOVA: the nova
    }
    this.grace = Math.max(0, this.grace - dt); this.invuln = Math.max(0, this.invuln - dt);
    if (m.regen && this.shield < m.shield && (this.shieldT += dt) >= m.regen) {
      this.shield = m.shield; this.shieldT = 0; this.emit('shield');
    }
    if ((this.orbT -= dt) <= 0) this.orbStreak = 0;
    if (this.combo > 0 && this.od <= 0 && (this.comboT -= dt) <= 0) this.fadeCombo();

    // lateral motion
    if (p.lane < this.lo || p.lane > this.hi) p.lane = clamp(p.lane, this.lo, this.hi);
    if (p.wall && (this.zone !== 'flip' || !this.alive)) { p.wall = 0; this.emit('wall', { on: false }); } // the tunnel ends: back down to the edge lane
    if (p.wall) { this.stats.wallRide += dt; this.addScore(SCORE.near * 0.9 * dt); this.addEnergy(4 * dt); }
    const mouse = p.mouse !== null && !p.wall, tx = p.wall ? p.wall * 7.3 : mouse ? clamp(p.mouse, laneX(this.lo), laneX(this.hi)) : laneX(p.lane), ox = p.x;
    p.x += (tx - p.x) * (1 - Math.exp(-dt * (mouse ? PLAYER.mouseSharpness : PLAYER.laneSharpness) * (m.laneK || 1)));
    if (mouse) p.lane = laneAt(p.x);
    for (const t of this.gen.teles) { // teleport gates: drive through one and come out of its twin
      if (t.s > this.dist) break; if (t.used) continue; t.used = true;
      if (Math.abs(p.x - laneX(t.from)) < LANE_W * 0.62) { p.lane = t.to; p.x = laneX(t.to); if (mouse) p.mouse = p.x; this.stats.teleports = (this.stats.teleports || 0) + 1; this.emit('teleport', { from: t.from, to: t.to, x: p.x }); }
    }
    if (this.zone === 'magnet' && this.alive) { // a magnet field: a tug of one lane towards its side, never with a hazard too close to answer it
      if ((this.tugT = (this.tugT ?? 0.8) - dt) <= 0) {
        this.tugT = 1.05; const r = this.gen.rows.find((q) => !q.passed && q.s > this.dist), l = clamp(p.lane + this.zoneSide, this.lo, this.hi);
        if (l !== p.lane && p.mouse === null && (!r || (r.s - this.dist) / Math.max(1, this.speed) > 0.62)) { p.lane = l; this.emit('tug', { dir: this.zoneSide }); }
      }
    } else this.tugT = 0.8;
    if (this.dist >= this.portal.s) { if (!this.portal.finish) this.enterPortal(); else { this.over = this.finished = true; this.portal.s = 1e12; this.emit('finish'); return; } }
    // vertical motion
    if (p.slide > 0) { p.slide -= dt; if (p.slideHeld) p.slide = Math.max(p.slide, 0.05); }
    if (p.jumpBuf > 0) {
      p.jumpBuf -= dt;
      if (p.ground) {
        p.vy = PLAYER.jumpVel; p.ground = false; p.slide = 0; p.slideHeld = false; p.jumpBuf = 0;
        st.jumps++; this.emit('jump');
      }
    }
    if (p.rail) { // grinding: ride the rail until it ends or you steer off it
      const r = p.rail; if (this.dist > r.end || Math.abs(p.x - r.x) > 0.75 || !p.ground) { p.rail = null; if (p.ground) { p.ground = false; p.vy = 0; } this.emit('grindEnd', { secs: r.t }); }
      else { p.y = r.y; r.t = (r.t || 0) + dt; this.stats.grind += dt; this.addScore(SCORE.near * 0.8 * dt); this.addEnergy(6 * dt); if ((this.grindT = (this.grindT || 0) + dt) > 0.5) { this.grindT = 0; this.addCombo(1, false); } }
    }
    if (p.dashT > 0) { p.dashT -= dt; p.vy = Math.max(p.vy, 0); } // the dash hangs in the air for a moment
    if (!p.ground) {
      const y0 = p.y; p.vy -= PLAYER.gravity * dt; p.y += p.vy * dt;
      if (p.vy < 0) for (const r of this.gen.rails) { // coming down onto a grind rail
        if (r.s > this.dist + 1) break; if (r.end < this.dist || Math.abs(p.x - r.x) > 0.6) continue;
        if (y0 >= r.y - 0.05 && p.y <= r.y) { p.y = r.y; p.vy = 0; p.ground = true; p.rail = r; r.t = 0; p.dashUsed = false; this.emit('grind', { x: r.x }); break; }
      }
      if (!p.rail && p.y <= 0) { p.y = 0; p.ground = true; p.dashUsed = false; this.emit('land', { v: -p.vy }); p.vy = 0; }
    }
    p.h = p.slide > 0 ? PLAYER.slideHeight : PLAYER.height;

    this.collide(ox);
    if (!this.alive) return;
    p.vx = (p.x - ox) / dt;
    this.collect(dt);
    this.passRows();
  }

  // ---- portals -----------------------------------------------------------
  nextLeg() { // a fixed course: its own world gates (both sides the same world), then the finish
    const m = this.mode, n = (m.legs || []).length - this.legs.length;
    this.portal = this.legs.length ? { s: this.legs.shift(), worlds: [m.route[n + 1], m.route[n + 1]], leg: true, near: false } : { s: m.length, worlds: [this.world, this.world], finish: true };
  }
  nextPortal() { this.portal = { s: portalAt(this.sector), worlds: this.deck.draw(this.world, this.visited), near: false }; }
  get portalSide() { return this.p.x < -0.3 ? 0 : this.p.x > 0.3 ? 1 : this.lastDir < 0 ? 0 : 1; } // dead centre: your last move decides
  enterPortal() {
    const side = this.portalSide, fresh = !this.visited.includes(this.portal.worlds[side]);
    this.world = this.portal.worlds[side]; this.sector++;
    if (fresh) { this.visited.push(this.world); this.stats.worlds = this.visited.length; }
    this.emit('portal', { world: this.world, side, fresh, n: this.sector, pts: this.addScore(fresh ? SCORE.discover : SCORE.portal) });
    this.addCombo(3, true); if (this.mode.length) this.nextLeg(); else this.nextPortal();
  }

  collide(ox) {
    const p = this.p, v = this.speed;
    for (const o of this.gen.obstacles) {
      const ds = o.s - this.dist;
      if (ds > v * 2) break;
      if (!o.warned && o.settle1 && ds < o.settle1) { o.warned = true; this.emit('warn', { o, x: o.x }); }
      if (o.dead || o.passed) continue;
      if (ds + o.len <= -PLAYER.halfLen) { o.passed = true; this.passObstacle(o); continue; }
      if (ds > v * 0.45) continue;
      const x = obstacleX(o, Math.max(0, ds)), reach = o.hw + PLAYER.halfW;
      obstacleY(o, Math.max(0, ds), tmpY);
      const blocked = Math.abs(p.x - x) < reach && p.y < tmpY.y1 - 0.08 && p.y + p.h > tmpY.y0 + 0.04;
      if (!blocked) continue;
      if (ds >= PLAYER.halfLen) { o.danger = this.time; continue; } // on a collision course, not there yet
      if (o.type === 'pit' && this.invincible) continue; // OVERDRIVE flies straight over
      if (this.invincible) { this.smash(o, x); continue; }
      // Clipping an edge while changing lanes slides you off it: only a real hit counts.
      if (!LONG.has(o.type) && reach - Math.abs(p.x - x) < PLAYER.edgeGrace) {
        const side = Math.sign(ox - x) || Math.sign(p.x - x) || 1;
        p.x = x + side * (reach + 0.01);
        if (p.mouse === null && Math.abs(laneX(p.lane) - x) < reach) p.lane = laneAt(p.x + side * LANE_W * 0.45);
        if (!(this.time - o.scraped < 0.25)) { o.scraped = this.time; this.emit('scrape', { x: p.x - side * 0.5, side, edge: true }); }
        continue;
      }
      // Long walls push back when brushed from the side instead of killing.
      if (LONG.has(o.type) && Math.abs(ox - x) >= reach - 0.02 && ds < -PLAYER.halfLen) {
        const side = Math.sign(ox - x) || 1;
        p.x = x + side * reach;
        if (p.mouse === null) p.lane = laneAt(p.x);
        if (!(this.time - o.scraped < 0.25)) { o.scraped = this.time; this.emit('scrape', { x: p.x - side * 0.5, side }); }
        continue;
      }
      if (this.invuln > 0) { o.dead = true; o.row.hit = true; this.emit('ghost', { o, x }); continue; }
      this.hit(o, x);
      if (!this.alive) return;
    }
  }
  // A near miss is leaving a collision course at the last instant, or shaving past an edge.
  passObstacle(o) {
    if (o.row.near || o.row.hit || this.invincible) return;
    const p = this.p, dt = this.time - o.danger, gap = Math.abs(p.x - o.x) - o.hw - PLAYER.halfW, vertical = gap < 0;
    if (dt < (vertical ? 0.17 : 0.24) || (!vertical && gap < 0.28 && !LONG.has(o.type))) {
      const st = this.stats;
      o.row.near = true;
      st.near++; st.nearStreak++; st.bestNearStreak = Math.max(st.bestNearStreak, st.nearStreak); this.addGraze(20 + Math.min(st.nearStreak - 1, 4) * 5);
      const pts = this.addScore(SCORE.near * (this.mode.nearMul || 1) * (1 + Math.min(st.nearStreak - 1, 4) * 0.25));
      this.addEnergy(ENERGY.near * (this.mode.nearE || 1)); this.addCombo(3, true);
      this.emit('near', { pts, streak: st.nearStreak, side: vertical ? 0 : Math.sign(o.x - p.x) || 1, o });
    }
  }
  passRows() {
    for (const r of this.gen.rows) {
      if (r.end > this.dist - PLAYER.halfLen - 0.5) break;
      if (r.passed) continue;
      r.passed = true;
      if (r.hit) continue;
      this.stats.dodges++;
      if (!r.near) this.stats.nearStreak = 0;
      this.addCombo(1, false); this.addEnergy(ENERGY.dodge); this.emit('dodge');
    }
    this.surge = false; this.hyper = false; this.zone = null;
    const L = this.mode.length; if (L && !this.stretch && this.dist >= L * 0.86) { this.stretch = true; this.emit('stretch'); } // the last stretch of a level pays double
    for (const ph of this.gen.phrases) { // announce events ahead of time; a surge doubles the score inside it
      if (ph.s - this.speed * (ph.boss ? 2.6 : 1.9) > this.dist) break;
      if (ph.risk && !ph.told) { ph.told = true; this.emit('risk', { lane: ph.risk.lane }); }
      if (!ph.event) continue;
      if (!ph.told) { ph.told = true; if (ph.boss) { this.boss = { ...ph.boss, max: ph.boss.hp, name: BOSSES[ph.boss.kind].name, down: false, ph }; this.emit('bossIn', { boss: this.boss }); } else this.emit('event', { name: ph.event }); }
      if (ph.zone && this.dist >= ph.zone.a - 2 && this.dist < ph.zone.b) { this.zone = ph.zone.kind; this.zoneSide = ph.zone.side || 0; }
      if (this.dist >= ph.s && this.dist < ph.end) {
        if (ph.event === 'surge' || ph.event === 'hyper' || ph.event === 'stampede') this.surge = true;
        if (ph.event === 'hyper' && this.dist < ph.fastEnd) this.hyper = true;
      }
    }
    { const b = this.boss; if (b && b.exposed != null && this.dist > b.weak[b.exposed] + 3) b.exposed = null; } // the weak spot closes once its core is behind you
    { const b = this.boss; if (b && !b.down && !b.rage && (b.hp <= b.max / 2 || (b.rageAt && this.dist >= b.rageAt - this.speed * 2))) { b.rage = true; this.emit('bossRage', { boss: b }); } }
    for (const ph of this.gen.phrases) {
      if (ph.end > this.dist) break;
      if (ph.done) continue;
      ph.done = true;
      if (ph.boss) {
        if (this.boss && !this.boss.down) this.emit('bossEscape', { boss: this.boss });
        this.boss = null; continue;
      }
      if (ph.event) {
        const ok = ph.event === 'rush' || ph.event === 'corkscrew' ? ph.got >= ph.orbs * 0.85 : ph.event === 'boost' ? ph.padGot >= ph.pads - 1 : !ph.hit;
        if (ok) { this.stats.events = (this.stats.events || 0) + 1; (this.stats.cleared ||= {})[ph.event] = (this.stats.cleared[ph.event] || 0) + 1; }
        this.emit('eventEnd', { name: ph.event, ok, pts: ok ? this.addScore(SCORE.event) : 0, got: ph.event === 'boost' ? ph.padGot : ph.got, of: ph.event === 'boost' ? ph.pads : ph.orbs });
        if (ok) { this.addEnergy(ENERGY.perfect); this.addCombo(5, true); }
        continue;
      }
      if (ph.combo && !ph.hit) { this.stats.combos = (this.stats.combos || 0) + 1; this.emit('comboClear', { name: ph.combo, pts: this.addScore(SCORE.event) }); this.addCombo(5, true); }
      if (!ph.hit && ph.orbs >= 6 && ph.got >= ph.orbs * 0.85) {
        this.stats.perfect++;
        const pts = this.addScore(SCORE.perfect);
        this.addEnergy(ENERGY.perfect); this.addCombo(5, true); this.emit('perfect', { pts });
        if (this.mult >= COMBO_TIERS.length) { this.stats.clutch = (this.stats.clutch || 0) + 1; this.emit('clutch', { pts: this.addScore(SCORE.perfect * 3) }); } // at full combo a perfect is a clutch moment
      }
    }
  }
  collect(dt) {
    const p = this.p, hot = this.od > 0, cy = p.y + p.h * 0.6;
    for (const o of this.gen.orbs) {
      const ds = o.s - this.dist;
      if (ds > 46) break;
      if (o.got || ds < -2.5) continue;
      if (hot || o.pull > 0 || (this.pw.magnet > 0 && ds < 34)) { // OVERDRIVE and the magnet pull everything in
        o.pull = Math.min(1, o.pull + dt * 4);
        const k = 1 - Math.exp(-dt * 26 * o.pull * (1 - clamp(ds / 46, 0, 1)));
        o.px += (p.x - o.px) * k; o.py += (cy - o.py) * k;
      }
      const m = this.magnet;
      if (Math.abs(ds) < 1.3 * m && Math.abs(o.px - p.x) < (o.prism ? 1.3 : 1.15) * m && (Math.abs(o.py - cy) < 1.25 * m || (o.wall && p.wall))) this.take(o, hot); // wall orbs hang high on the tunnel wall
    }
    for (const w of this.gen.pows) {
      const ds = w.s - this.dist;
      if (ds > 3) break;
      if (w.got || ds < -2) continue;
      if (Math.abs(ds) < 1.5 && Math.abs(w.x - p.x) < 1.5 && Math.abs(w.y - cy) < 1.8) this.power(w);
    }
    for (const r of this.gen.repairs) { // shield repairs show themselves only if your shield is down as they come into view
      const ds = r.s - this.dist;
      if (ds > 110) break;
      if (r.live === null) r.live = this.mode.shield > 0 && this.shield < this.mode.shield;
      if (!r.live || r.got || ds < -2) continue;
      if (Math.abs(ds) < 1.5 && Math.abs(r.x - p.x) < 1.6 && Math.abs(r.y - cy) < 1.9) { r.got = true; this.shield = Math.min(this.mode.shield, this.shield + 1); this.shieldT = 0; this.stats.repairs = (this.stats.repairs || 0) + 1; this.emit('repair', { x: r.x }); }
    }
    for (const b of this.gen.pads) { // boost pads: drive over one for a kick of speed
      const ds = b.s - this.dist;
      if (ds > 3) break;
      if (b.got || ds < -2) continue;
      if (Math.abs(ds) < 1.6 && Math.abs(b.x - p.x) < 1.35 && p.y < 1.6) {
        b.got = true; if (b.phrase) b.phrase.padGot++;
        this.boost = Math.min(0.42, this.boost + 0.2); this.addEnergy(ENERGY.prism * 0.4); this.addCombo(2, true);
        this.emit('pad', { pts: this.addScore(SCORE.pad), x: b.x });
      }
    }
  }
  power(w) {
    w.got = true; this.stats.powers++;
    const k = w.kind, P = POWERS[k];
    if (P.time) this.pw[k] = P.time;
    if (k === 'barrier') this.bubble = true;
    if (k === 'charge') { if (this.od > 0) this.extend(2.5); else { this.energy = 99.9; this.addEnergy(1); } }
    this.addCombo(3, true);
    this.emit('power', { kind: k, x: w.x, pts: this.addScore(SCORE.pad * 2) });
  }
  take(o, hot) {
    o.got = true;
    if (o.phrase) o.phrase.got++;
    this.orbStreak++; this.orbT = 0.9; this.stats.orbs++;
    if (o.prism) this.stats.prisms++;
    if (o.strike) { if (o.weak) this.critical(o, hot); else this.strike(hot, o); }
    if (o.triple) this.stats.triples = (this.stats.triples || 0) + 1;
    const pts = this.addScore((o.prism ? SCORE.prism : SCORE.orb) * (o.triple ? 3 : 1) * (hot ? OD.orbValue * (this.odTier >= 3 ? 2 : 1) : 1));
    if (hot) this.extend(o.prism ? 0.8 : OD.orbExtend); else this.addEnergy((o.prism ? ENERGY.prism : ENERGY.orb) * (this.mode.orbE || 1));
    this.addCombo(o.prism ? 5 : 1, true);
    this.emit('orb', { o, pts, streak: this.orbStreak, prism: o.prism, hot });
  }

  strike(hot, o) { // a gold core flies into the boss
    const b = this.boss; if (!b || b.down) return;
    b.hp = Math.max(0, b.hp - (hot ? 2 : 1)); this.addScore(SCORE.strike);
    this.emit('strike', { boss: b });
    if (o?.wave != null) { const c = (b.chain ||= []); c[o.wave] = (c[o.wave] || 0) + 1; if (c[o.wave] === 4 && b.hp > 0 && b.weak?.[o.wave] != null) { b.exposed = o.wave; this.emit('exposed', { boss: b }); } } // every core of the wave: the weak spot opens
    this.felled(b);
  }
  critical(o, hot) { // the weak spot: only while it is open; otherwise the core is just an orb
    const b = this.boss; if (!b || b.down || b.exposed !== o.wave) return;
    b.exposed = null; b.hp = Math.max(0, b.hp - (hot ? 3 : 2)); this.stats.weak = (this.stats.weak || 0) + 1;
    this.emit('critical', { boss: b, pts: this.addScore(SCORE.strike * 4) }); this.felled(b);
  }
  felled(b) {
    if (b.hp <= 0 && !b.down) { b.down = true; this.stats.bosses = (this.stats.bosses || 0) + 1; (this.stats.bossKinds ||= []).push(b.kind); this.addEnergy(40); this.addCombo(10, true); this.emit('bossDown', { boss: b, pts: this.addScore(SCORE.boss) }); }
  }

  // ---- outcomes ----------------------------------------------------------
  extend(t) { // Good play stretches OVERDRIVE, up to a hard ceiling.
    const add = Math.min(t, this.odMax - this.odUsed, this.odTime - this.od);
    if (add > 0) { this.od += add; this.odUsed += add; }
  }
  blast(range, nova = false) { // smash every hazard just ahead
    let n = 0;
    for (const o of this.gen.obstacles) {
      const ds = o.s - this.dist; if (ds > range) break;
      if (o.dead || o.passed || o.type === 'pit' || ds + o.len < -1) continue;
      this.smash(o, obstacleX(o, Math.max(0, ds)), true); n++;
    }
    this.emit('blast', { range, n, nova });
  }
  smash(o, x, blast = false) {
    const hot = this.od > 0 || blast;
    o.dead = true; o.row.near = true;
    let pts = 0;
    if (hot) {
      this.stats.smashes++; this.odSmash++;
      pts = this.addScore(SCORE.smash * (this.odTier >= 4 ? 2 : 1)); if (this.od > 0) this.extend(OD.smashExtend); this.addCombo(this.odTier >= 1 ? 2 : 1, true);
    }
    this.emit('smash', { o, x, pts, n: this.odSmash, blast });
  }
  hit(o, x) {
    const m = this.mode;
    o.dead = true; o.row.hit = true;
    if (o.row.phrase) o.row.phrase.hit = true;
    this.stats.nearStreak = 0;
    if (m.zen) { this.invuln = 0.5; this.slow = 0.18; this.emit('ghost', { o, x, zen: true }); return; }
    if (this.bubble) { this.bubble = false; this.invuln = 1.2; this.emit('bubble', { o, x }); return; } // the barrier takes it, combo and all
    if (this.grazed) { this.grazed = false; this.graze = 0; this.invuln = 1.0; this.stats.grazeSaves++; this.emit('grazeSave', { o, x }); return; } // a full graze meter takes it
    this.stats.hits++; this.lastHit = this.dist;
    const lost = this.combo;
    this.setCombo(0);
    if (m.lethal && this.shield <= 0) {
      this.alive = false; this.stats.bestSmash = Math.max(this.stats.bestSmash, this.odSmash);
      this.emit('death', { o, x, lost }); return;
    }
    if (m.lethal) { this.shield--; this.shieldT = 0; }
    if (m.hitPenalty) this.timeLeft = Math.max(0.01, this.timeLeft - m.hitPenalty);
    this.invuln = 1.6; this.slow = 0.5;
    this.emit('hit', { o, x, lost, penalty: m.hitPenalty });
  }
  addScore(base) { const pts = Math.round(base * this.multTotal); this.score += pts; return pts; }
  addEnergy(e) {
    if (this.od > 0) return;
    this.energy = Math.min(100, this.energy + e * (this.mode.energyMul || 1));
    if (this.energy >= 100 && !this.ready) { this.ready = true; this.emit('ready'); }
  }
  addCombo(n, refresh) { if (refresh) this.comboT = this.comboTime; this.setCombo(this.combo + n); }
  setCombo(c) {
    const old = this.mult;
    let t = 0; while (t + 1 < COMBO_TIERS.length && c >= COMBO_TIERS[t + 1]) t++;
    this.combo = c; this.mult = t + 1;
    this.stats.maxCombo = Math.max(this.stats.maxCombo, c); this.stats.maxMult = Math.max(this.stats.maxMult, this.mult);
    if (this.mult !== old) this.emit('mult', { up: this.mult > old, mult: this.mult });
  }
  fadeCombo() { // Running dry costs one tier at a time, so there is always a chance to save it.
    this.comboT = 1.3;
    this.setCombo(this.mult > 1 ? COMBO_TIERS[this.mult - 1] - 1 : 0);
    this.emit('fade');
  }
}
