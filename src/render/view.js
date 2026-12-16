// Owns the renderer, camera and visual reactions to game events.
import * as THREE from 'three';
import { U, mirrors, damp, lit } from './shared.js';
import { Post } from './post.js';
import { Environment, look } from './environment.js';
import { Portals } from './portal.js';
import { Entities } from './entities.js';
import { Bosses } from './boss.js';
import { Warp } from './warp.js';
import { POWERS } from '../game/generator.js';
import { Ship, GhostShip } from './ship.js';
import { Particles, SHAPE } from './particles.js';
import { toKmh } from '../core/config.js';
import { WORLDS } from '../game/worlds.js';

export const QUALITY = {
  low: { name: 'LOW', pr: 0.75, samples: 1, msaa: 0, reflect: false, particles: 0.4 },
  medium: { name: 'MEDIUM', pr: 1, samples: 4, msaa: 2, reflect: true, particles: 0.75 },
  high: { name: 'HIGH', pr: 1.5, samples: 8, msaa: 4, reflect: true, particles: 1 },
  ultra: { name: 'ULTRA', pr: 2, samples: 12, msaa: 4, reflect: true, particles: 1.5 },
};
const C = (h) => new THREE.Color(h);
const pal = (a, b, c, fog) => ({ a: C(a), b: C(b), c: C(c), fog: C(fog) });
export const OD_STYLES = {
  hyperlight: { style: 0, pal: pal('#8df2ff', '#19c8ff', '#3b6bff', '#061233'), tint: C('#2fd0ff') },
  singularity: { style: 1, pal: pal('#b98cff', '#7a35ff', '#ff4fd0', '#10042c'), tint: C('#8a3dff') },
  fracture: { style: 2, pal: pal('#ff6cc0', '#ff2f9a', '#b34dff', '#1c0418'), tint: C('#ff2f8a') },
  whiteout: { style: 3, pal: pal('#ffffff', '#ffd2ec', '#b9c0e0', '#15161f'), tint: C('#cfd6ff') },
  solar: { style: 0, pal: pal('#ffd58a', '#ff9a2e', '#ff5a2a', '#2a0d02'), tint: C('#ff9a3a') },
};
export const FX_STYLES = { sparks: SHAPE.spark, shards: SHAPE.shard, rings: SHAPE.ring, pixels: SHAPE.pixel };
const CYAN = C('#2fe4ff'), MAG = C('#ff2f8e'), VIO = C('#9a5cff'), WHITE = C('#ffffff');
const GOLD = new THREE.Color(1, 0.72, 0.15);
const HAZ = { block: [MAG, MAG, WHITE], popup: [MAG, WHITE], wall: [MAG, VIO], mover: [MAG, WHITE, VIO], low: [CYAN, WHITE], high: [VIO, WHITE], pit: [CYAN, WHITE], crusher: [MAG, VIO, WHITE], drop: [MAG, WHITE], roller: [MAG, WHITE, VIO], pendulum: [MAG, WHITE], laser: [CYAN, WHITE], riser: [MAG, WHITE, VIO], train: [MAG, WHITE, WHITE] };

export class View {
  constructor(canvas) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false });
    this.r.outputColorSpace = THREE.LinearSRGBColorSpace; // the composite pass encodes sRGB itself
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(72, 16 / 9, 0.1, 1200);
    this.env = new Environment(this.scene); this.portals = new Portals(this.scene); lit(() => { this.ents = new Entities(this.scene); this.boss = new Bosses(this.scene); this.warp = new Warp(this.scene); this.ship = new Ship(this.scene); this.ghost = new GhostShip(this.scene); }); this.parts = new Particles(this.scene);
    this.post = new Post(this.r);
    this.fx = { trauma: 0, flash: 0, flashC: WHITE, shock: 0, shockR: 9, punch: 0, hurt: 0, kick: 0, chroma: 0 };
    this.opt = { blur: 0.25, shake: 0.5, flash: 0.6, bloom: 0.45, fov: 66 };
    this.camT = 0; this.garage = 0; this.offset = 0; this.orbit = 0; this.look = new THREE.Vector3(0, 1.2, -14);
    this.spin = 2.3; this.gP = new THREE.Vector3(5, 1.4, -1); this.gL = new THREE.Vector3(0, 0.8, -1.5);
    this.time = 0; this.scale = 1; this.dead = false; this.fxShape = 0; this.x = 0; this.y = 0;
    this.setOD('hyperlight');
  }
  setOD(id) { this.odStyle = OD_STYLES[id] || OD_STYLES.hyperlight; this.post.u.uStyle.value = this.odStyle.style; this.post.u.uTint.value.copy(this.odStyle.tint); }
  equip(e) { this.env.set(e.env); this.ship.setPaint(e.paint); this.ship.setKit(e.kit || 'stock'); this.ship.setCraft(e.craft); this.ship.setTrail(e.trail); this.ents.setOrb(e.orb, this.season); this.fxShape = FX_STYLES[e.fx] ?? 0; this.setOD(e.od); }
  configure(s) {
    const q = this.q = QUALITY[s.quality] || QUALITY.high;
    Object.assign(this.opt, { blur: s.blur, shake: s.shake, flash: s.calm ? Math.min(s.flash, 0.2) : s.flash, bloom: s.bloom, fov: s.fov });
    this.cinema = s.cinema !== false; U.uHC.value = s.hc ? 1 : 0; this.calm = !!s.calm; U.uCalm.value = this.calm ? 1 : 0; U.uCB.value = s.cb ? 1 : 0; this.post.u.uCalm.value = U.uCalm.value;
    this.post.configure({ samples: s.blur > 0.01 ? q.samples : 1, msaa: q.msaa, bloom: s.bloom > 0.01 });
    this.parts.density = q.particles; this.env.floor.u.uGloss.value = q.reflect ? 1 : 0;
    this.reflect = this.portals.reflect = q.reflect; for (const m of mirrors) m.visible = q.reflect;
    this.resize();
  }
  resize() {
    const w = window.innerWidth || 1280, h = window.innerHeight || 720;
    this.r.setPixelRatio(1);
    const dpr = window.devicePixelRatio || 1, q = this.q.pr;
    const pr = (q > 1.5 ? Math.min(2, dpr * 1.25) : q > 1 ? Math.min(dpr, q) : q) * this.scale;
    this.r.setSize(w * pr, h * pr, false); this.post.resize(w * pr, h * pr);
    this.cam.aspect = w / h; this.w = w; this.h = h;
  }
  setScale(s) { this.scale = s; this.resize(); }

  // ---- reactions -----------------------------------------------------------
  shake(a) { this.fx.trauma = Math.min(1, this.fx.trauma + a); }
  flash(c, a) { this.fx.flashC = c; this.fx.flash = Math.max(this.fx.flash, a); }
  shock(a = 1) { this.fx.shock = a; this.fx.shockR = 0; }
  reset() { this.fireworks = 0; this.cine = null; this.cineFov = 0; U.uSmash.value.set(-1e9, -1e9); this.smashing = false; this.dead = false; this.ship.reset(); this.boss.off(); this.parts.clear(); Object.assign(this.fx, { hurt: 0, trauma: 0, chroma: 0 }); this.env.floor.u.uPB.value = -1; }
  on(e, sim) {
    const p = sim.p, P = this.parts, y = p.y + 0.5, f = this.fx, fxs = this.fxShape;
    const CUT = { portal: ['intro', 2.0], bossIn: ['boss', 2.4], bossRage: ['rage', 1.3], bossDown: ['down', 1.9] }[e.type]; // camera moves for the big moments
    if (CUT && this.cinema && !this.cine?.hold) this.cine = { k: CUT[0], t: 0, d: CUT[1], side: (this.cineN = (this.cineN || 0) + 1) % 2 ? 1 : -1 };
    switch (e.type) {
      case 'orb': {
        const c = e.prism ? [MAG, WHITE, VIO] : [CYAN, WHITE];
        P.burst(e.prism ? 46 : 9, { x: e.o.px, y: e.o.py, z: -0.6, speed: e.prism ? 11 : 6, back: -6, life: e.prism ? 0.7 : 0.4, colors: c, size: (e.prism ? 0.45 : 0.3) * (fxs === SHAPE.ring ? 0.7 : 1), gain: 1.7, shape: fxs, scroll: 0.12 });
        P.emit(e.o.px, e.o.py, -0.7, 0, 0, 0, 0.26, c[0], 1.1, e.prism ? 1.1 : 0.5, SHAPE.ring, 0.05);
        if (e.prism) { this.flash(MAG, 0.10); f.punch += 0.35; this.shake(0.12); }
        break;
      }
      case 'near': {
        const sx = p.x + e.side * 0.95;
        P.burst(26, { x: sx, y: e.side ? 0.9 : y + (e.o.type === 'high' ? 0.5 : -0.3), z: 0.2, h: e.side ? 1.6 : 0.2, w: e.side ? 0.1 : 1.6, speed: 5, back: 16, up: 2, life: 0.5, colors: HAZ[e.o.type], size: 0.42, gain: 2.2, shape: SHAPE.spark, scroll: 0.35, gravity: -9 });
        f.kick = -e.side * 1.4; f.punch += 0.4; f.chroma = Math.max(f.chroma, 0.6); this.shake(0.2); this.flash(WHITE, 0.07); break;
      }
      case 'perfect': this.flash(CYAN, 0.14); f.punch += 0.5; P.burst(50, { x: p.x, y, speed: 12, life: 0.7, colors: [CYAN, WHITE, VIO], size: 0.4, shape: fxs, scroll: 0.05 }); P.emit(p.x, y, 0, 0, 0, -8, 0.6, WHITE, 1, 2.4, SHAPE.ring, 0); break;
      case 'mult': if (e.up) { f.punch += 0.3; P.emit(p.x, y, 0, 0, 0, -4, 0.45, VIO, 1.3, 1.6, SHAPE.ring, 0); } break;
      case 'ready': P.emit(p.x, y, 0, 0, 0, 0, 0.6, CYAN, 1.2, 2, SHAPE.ring, 0); this.flash(CYAN, 0.08); break;
      case 'overdrive':
        { const t = e.tier || 0; this.flash(WHITE, 0.75); this.shock(1.5 + t * 0.15); f.punch += 2.4 + t * 0.3; f.chroma = 2.2 + t * 0.4; this.shake(0.85);
        if (t >= 1) for (let i = 0; i < t + 1; i++) P.emit(p.x, y, 0, 0, 0, 0, 0.5 + i * 0.12, i % 2 ? this.odStyle.pal.b : WHITE, 1.4, 3.5 + i * 2.2, SHAPE.ring, 0);
        if (t >= 4) P.burst(120, { x: p.x, y, speed: 34, life: 1.1, colors: [C('#ff3fa8'), C('#ffd21a'), C('#4dff3a'), C('#19e3ff'), C('#9a5cff')], size: 0.55, gain: 2.6, shape: fxs, scroll: 0.05 }); }
        P.burst(170, { x: p.x, y, speed: 26, life: 0.9, colors: [WHITE, this.odStyle.pal.a, this.odStyle.pal.b], size: 0.6, gain: 2.4, shape: fxs, scroll: 0.1 });
        for (let i = 0; i < 4; i++) P.emit(p.x, y, -i * 4, 0, 0, -20 - i * 14, 0.8, i % 2 ? WHITE : this.odStyle.pal.a, 1.3, 3 + i, SHAPE.ring, 0);
        break;
      case 'odend': this.shock(0.6); f.punch -= 1.2; f.chroma = 0.8; break;
      case 'blast': { // LV3 SHOCKWAVE on launch, LV6 nova at the end
        this.warp.blast(e.range, e.nova); this.shock(e.nova ? 2 : 1.3); this.shake(e.nova ? 0.7 : 0.45); f.chroma = Math.max(f.chroma, e.nova ? 2.5 : 1.4);
        if (e.nova) { this.flash(WHITE, 0.55); f.punch += 1.5; }
        P.burst(e.nova ? 160 : 90, { x: p.x, y: 0.6, z: -2, w: 7, h: 0.4, speed: 9, back: -60, up: 3, life: 0.8, colors: e.nova ? [WHITE, C('#ff3fa8'), C('#ffd21a'), C('#19e3ff')] : [WHITE, this.odStyle.pal.a, this.odStyle.pal.b], size: 0.5, gain: 2.4, shape: fxs, scroll: 0.1 });
        break;
      }
      case 'smash': {
        const o = e.o, wide = Math.min(o.hw * 2, 6);
        P.burst(34, { x: e.x, y: (o.y0 + Math.min(o.y1, 3)) / 2, z: -1, w: wide, h: Math.min(3, o.y1 - o.y0), speed: 13, back: -18, up: 4, life: 0.85, colors: HAZ[o.type], size: 0.75, gain: 1.7, shape: SHAPE.shard, scroll: 0.45, gravity: -20 });
        P.burst(16, { x: p.x, y, z: -1.4, speed: 20, back: 6, life: 0.4, colors: [WHITE, this.odStyle.pal.a], size: 0.5, gain: 2.4, scroll: 0.3 });
        P.emit(p.x, y, -1.5, 0, 0, 0, 0.35, WHITE, 1.3, 1.9, SHAPE.ring, 0.1);
        this.shake(0.3); f.chroma = Math.max(f.chroma, 0.9); this.flash(WHITE, 0.09); f.punch += 0.25; break;
      }
      case 'hit': case 'ghost': {
        const zen = e.type === 'ghost', o = e.o;
        P.burst(zen ? 20 : 60, { x: e.x, y: 1.2, z: -0.8, w: Math.min(4, o.hw * 2), h: 1.8, speed: zen ? 5 : 15, back: zen ? 0 : -8, up: 2, life: 0.8, colors: HAZ[o.type], size: zen ? 0.4 : 0.6, gain: zen ? 1 : 2, shape: SHAPE.shard, scroll: 0.3, gravity: zen ? 0 : -16 });
        if (!zen) { this.shake(0.8); f.hurt = 1; f.chroma = 2.4; this.flash(MAG, 0.35); f.punch -= 1.4; this.shock(0.8); }
        break;
      }
      case 'scrape': P.burst(18, { x: e.x, y: 0.7, z: -0.4, h: 0.5, speed: 4, back: 18, up: 3, life: 0.4, colors: [MAG, WHITE], size: 0.35, gain: 2.2, scroll: 0.3, gravity: -14 }); this.shake(0.15); break;
      case 'death':
        this.dead = true; this.shake(1); f.hurt = 1; f.chroma = 3; this.flash(WHITE, 0.8); this.shock(1.8); f.punch -= 2;
        P.burst(150, { x: p.x, y, speed: 17, back: -4, up: 3, life: 1.6, colors: [WHITE, CYAN, MAG], size: 0.75, gain: 2, shape: SHAPE.shard, scroll: 0.2, gravity: -9 });
        P.burst(120, { x: p.x, y, speed: 28, life: 1.1, colors: [WHITE, CYAN, U.uA.value.clone()], size: 0.6, gain: 2.6, scroll: 0.1 });
        for (let i = 0; i < 3; i++) P.emit(p.x, y, 0, 0, 0, 0, 0.9 + i * 0.3, i ? MAG : WHITE, 1.4, 3 + i * 2, SHAPE.ring, 0);
        P.emit(p.x, y, 0, 0, 0, 0, 0.5, WHITE, 3, 9, SHAPE.glow, 0); break;
      case 'portal': { // the new world is swapped in behind a burst of its own colour
        const t = C(WORLDS[e.world].tint); this.env.set(e.world); this.flash(t.clone().multiplyScalar(0.7), 0.8); this.shock(1.4); f.punch += 2.2; f.chroma = 1.4; this.shake(0.4);
        for (let i = 0; i < 5; i++) P.emit(p.x, y + 0.6, -i * 5, 0, 0, -16 - i * 12, 0.8, i % 2 ? WHITE : t, 1.1, 3 + i, SHAPE.ring, 0);
        P.burst(120, { x: p.x, y, speed: 22, life: 0.9, colors: [WHITE, t], size: 0.5, gain: 1.8, shape: fxs, scroll: 0.1 }); break;
      }
      case 'best': this.flash(WHITE, 0.3); f.punch += 0.8; P.burst(110, { x: p.x, y: y + 1, z: -3, w: 8, speed: 15, up: 6, life: 1.3, colors: [WHITE, CYAN, MAG, VIO], size: 0.5, shape: SHAPE.shard, scroll: 0.05, gravity: -14 }); break;
      case 'shield': P.emit(p.x, y, 0, 0, 0, 0, 0.6, CYAN, 1.2, 1.8, SHAPE.ring, 0); break;
      case 'land': f.thump = Math.min(1, (e.v || 0) / 14); P.burst(8, { x: p.x, y: 0.1, z: 0.2, w: 1.4, speed: 4, back: 8, life: 0.3, colors: [U.uA.value.clone()], size: 0.3, scroll: 0.3 }); this.shake(0.05); break;
      case 'jump': P.emit(p.x, 0.15, 0.4, 0, 0, 0, 0.3, CYAN, 0.7, 1.1, SHAPE.ring, 0.3); break;
      case 'power': {
        const c = C(POWERS[e.kind].tint); this.flash(c, 0.07); f.punch += 0.6; f.chroma = Math.max(f.chroma, 0.8);
        P.burst(50, { x: p.x, y, z: -1, speed: 7, back: -14, up: 3, life: 0.55, colors: [c, WHITE], size: 0.36, gain: 1.6, shape: SHAPE.shard, scroll: 0.05 });
        for (let i = 0; i < 3; i++) P.emit(p.x, y, -i * 1.5, 0, 0, -3 - i * 4, 0.55, i % 2 ? WHITE : c, 1.3, 2 + i, SHAPE.ring, 0);
        break;
      }
      case 'bubble': this.warp.burst(); this.flash(C('#46ff9c'), 0.12); this.shake(0.4); f.chroma = 1.6; P.burst(60, { x: p.x, y, z: -1, speed: 9, back: -12, up: 3, life: 0.6, colors: [C('#46ff9c'), WHITE], size: 0.4, gain: 1.6, shape: SHAPE.shard, scroll: 0.2 }); break;
      case 'bossIn': this.shake(0.25); this.flash(MAG, 0.12); break;
      case 'clutch': this.flash(GOLD, 0.3); this.shock(1.3); f.punch += 1.4; P.burst(90, { x: p.x, y, speed: 16, life: 1, colors: [GOLD, WHITE], size: 0.5, shape: fxs, scroll: 0.05 }); break;
      case 'repair': this.flash(new THREE.Color('#5dff8a'), 0.15); P.burst(40, { x: e.x, y: 1, speed: 8, life: 0.6, colors: [new THREE.Color('#5dff8a'), WHITE], size: 0.4, scroll: 0.2 }); break;
      case 'comboClear': this.flash(GOLD, 0.12); f.punch += 0.6; break;
      case 'bossRage': { const b = this.boss.pos; P.burst(90, { x: b.x, y: b.y, z: b.z, w: 9, h: 6, d: 4, speed: 22, life: 1.1, colors: [new THREE.Color('#ff3018'), new THREE.Color('#ffb040'), WHITE], size: 1.4, gain: 2.2, scroll: 0 }); this.flash(new THREE.Color('#ff2010'), 0.35); this.shock(1.2); this.shake(0.6); f.punch -= 0.8; break; }
      case 'strike': { this.boss.struck(); const b = this.boss.pos; P.burst(30, { x: b.x, y: b.y, z: b.z, w: 3, h: 3, speed: 14, life: 0.6, colors: [GOLD, WHITE], size: 1.2, gain: 2, scroll: 0 }); this.shake(0.08); break; }
      case 'bossDown': { const b = this.boss.pos; for (let k = 0; k < 3; k++) P.burst(80, { x: b.x, y: b.y, z: b.z, w: 10, h: 6, d: 6, speed: 26, life: 1.4, colors: [GOLD, WHITE, MAG], size: 1.6, gain: 2.4, scroll: 0, gravity: 9 }); this.flash(WHITE, 0.5); this.shock(1); this.shake(0.6); break; }
    }
  }

  // ---- frame -----------------------------------------------------------------
  // mode: 'game' | 'menu' | 'garage'
  update(dt, raw, sim, { mode, beat, intensity }) {
    const f = this.fx, o = this.opt, p = sim.p, od = sim.odBlend, cam = this.cam;
    this.time += dt; U.uTime.value = this.time; U.uDist.value = sim.dist; U.uBeat.value = beat * (this.calm ? 0.2 : 1);
    const spd = Math.min(1, Math.max(0, (toKmh(sim.speed) - 330) / 820));
    U.uSpeed.value = damp(U.uSpeed.value, spd, 6, raw);
    const flicker = sim.od > 0 && sim.od < 1.2 && !this.calm ? 0.82 + 0.18 * Math.sin(this.time * 15) : 1;
    U.uOD.value = od * flicker;
    const sm = U.uSmash.value; if (sim.od > 0) { if (!this.smashing) { this.smashing = true; sm.x = sim.dist; } sm.y = sim.dist; } else this.smashing = false; // scenery in OVERDRIVE's path is smashed
    // Level heat: later levels bend harder, sway, and thump with the music. The road at the player stays level.
    const game0 = mode === 'game', heat = game0 ? sim.mode.heat || 0 : 0;
    this.hyper = damp(this.hyper || 0, game0 && sim.hyper ? 1 : 0, 4, raw); this.stretchK = damp(this.stretchK || 0, game0 && sim.stretch ? 1 : 0, 2, raw);
    this.env.update(raw, { od, odPal: this.odStyle.pal, speed: U.uSpeed.value, playerX: p.x, curve: mode === 'garage' ? 0.2 : 1, bend: 1 + heat * 0.9 + this.stretchK * 0.3 });
    let tw = null; if (game0) for (const ph of sim.gen.phrases) if (ph.twist && ph.twist.b > sim.dist - 5 && ph.twist.a - sim.dist < 700) { tw = ph.twist; break; }
    { // road twists: blackout, mirror world, gravity flip and the narrow bridge, each faded in over the road before it
      const z = { dark: 0, mirror: 0, flip: 0 }; let br = null, d = sim.dist;
      if (game0) for (const ph of sim.gen.phrases) { const q = ph.zone; if (!q) continue; if (q.a - d > 420) break; if (q.b < d - 60) continue;
        const ramp = { dark: [70, 50], mirror: [22, 22], flip: [55, 45] }[q.kind];
        if (ramp) z[q.kind] = Math.max(z[q.kind], Math.min(Math.max(0, (d - (q.a - ramp[0])) / ramp[0]), 1, Math.max(0, (q.b + ramp[1] - d) / ramp[1])));
        if (q.kind === 'bridge' && !br) br = q; }
      const sm = (k) => k * k * (3 - 2 * k);
      U.uDark.value = sm(z.dark); this.post.u.uMirX.value = sm(z.mirror); U.uFlip.value = sm(z.flip);
      U.uBridge.value.set(br ? br.a - d : -100, br ? br.b - d : -100);
    }
    { // storms build over some levels (and now and then on an endless run); lightning lights everything up for an instant
      let st = 0; const m = sim.mode, d = sim.dist;
      if (game0 && m.length && STORM_LEVELS.has(m.level)) { const u = d / m.length; st = sm1((u - 0.25) / 0.2) * (1 - sm1((u - 0.86) / 0.09)); }
      else if (game0 && !m.length && m.id !== 'attract') { const c = (d % 7000) / 7000; st = sm1((c - 0.55) / 0.1) * (1 - sm1((c - 0.85) / 0.1)); }
      if (this.env.variant === 'storm') st = Math.max(st, 0.8); // a world's STORM version
      this.storm = damp(this.storm || 0, st, 1, raw);
      this.boltT = (this.boltT ?? 4) - raw; this.flashL = Math.max(0, (this.flashL || 0) - raw * 5);
      if (this.storm > 0.5 && this.boltT <= 0) { this.boltT = 2.5 + Math.random() * 4.5; this.flashL = 1; this.bolt = 0.6 + Math.random() * 0.4; this.flash(new THREE.Color(0.85, 0.9, 1), 0.45 * o.flash + 0.1); }
      U.uGloom.value = this.storm * 0.85 * (1 - Math.min(1, this.flashL * 1.6));
      // day and night on an endless run: sunset, night, dawn and round again
      const tod = game0 && !m.length && m.id !== 'attract' ? ((d / 15000) % 1) * 3 : 0, i = Math.floor(tod), k = sm1(tod - i);
      const A = TOD[i % 3], B = TOD[(i + 1) % 3]; U.uGrade.value.set(A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k);
      if (!game0 || m.length || m.id === 'attract') U.uGrade.value.set(1, 1, 1);
      if (this.env.variant === 'night') U.uGrade.value.set(...TOD[1]); // a world's NIGHT version
    }
    U.uTwist.value.set(tw ? tw.a - sim.dist : 0, tw ? tw.b - sim.dist : 1, tw ? tw.turns * Math.PI * 2 : 0, heat * 0.0008 * Math.sin(this.time * 0.31) * Math.min(1, o.shake * 2 + 0.3));
    // terrain shifts: each world rolls in its own way; levels roll harder as they heat up, endless runs as they go on
    const hillK = game0 ? (sim.mode.length ? 0.45 + 0.55 * heat : Math.min(1, 0.3 + sim.dist / 4000)) * (sim.mode.zen ? 0.6 : 1) : 0.35;
    U.uHill.value = damp(U.uHill.value, (HILLS[this.env.id] ?? 3) * hillK, 1.2, raw);
    if (this.ents.skinId !== this.env.id) this.ents.setSkin(this.env.id);
    U.uLevel.value = heat;
    this.ents.update(sim, this.time, mode === 'garage' ? this.cam.position : null); this.portals.update(mode === 'game' ? sim.portal : null, sim.dist, look, sim.portalSide);
    this.ship.vt = this.victory > 0 ? this.victory : 0; this.ship.update(dt, sim, { time: this.time, visible: !this.dead, weather: WEATHER[this.env.id] || W0 }); this.ghost.update(game0 && this.ghostState ? this.ghostState : null, sim, this.time);
    this.bossPos = this.boss.update(dt, sim, p); this.warp.update(dt, sim, this.ship.group, this.odStyle.pal);

    // continuous emission: slide sparks, overdrive embers
    if (!this.dead && dt > 0) {
      if (p.slide > 0 && Math.random() < dt * 70) this.parts.burst(2, { x: p.x, y: 0.1, z: 0.9, w: 1.1, speed: 2.5, back: 12, up: 4, life: 0.35, colors: [WHITE, U.uA.value.clone()], size: 0.3, gain: 2, scroll: 0.3, gravity: -18 });
      const kk = KICK[this.env.id]; // the ground the craft is skimming
      if (kk && p.ground && game0 && Math.random() < dt * kk[1] * (0.4 + U.uSpeed.value)) this.parts.burst(1, { x: p.x, y: 0.06, z: 1.1, w: 1.3, speed: 2.5, back: 10, up: kk[2], life: kk[5], colors: kk[0], size: kk[4], gain: kk[6], scroll: 0.5, gravity: kk[3] });
      const dmg = this.ship.damage || 0; // smoke and sparks while damaged
      if (dmg > 0.2 && game0 && Math.random() < dt * 40 * dmg) this.parts.burst(1, { x: p.x + (Math.random() - 0.5) * 0.6, y: p.y + 0.45, z: 0.9, w: 0.3, speed: 1.2, back: 6, up: 2.5, life: 1, colors: SMOKE, size: 0.9, gain: 0.6, scroll: 0.6, gravity: 1.5 });
      if (dmg > 0.2 && game0 && Math.random() < dt * 14 * dmg) this.parts.burst(2, { x: p.x, y: p.y + 0.35, z: 0.6, w: 0.8, speed: 4, back: 6, up: 3, life: 0.35, colors: SPARK, size: 0.18, gain: 2.4, scroll: 0.3, gravity: -16 });
      if (game0 && this.ship.fxU.uReady.value > 0.5 && Math.random() < dt * 22) this.parts.burst(1, { x: p.x, y: p.y + 0.35, z: 0.2, w: 1.6, h: 0.5, d: 1.6, speed: 1.5, life: 0.4, colors: [this.odStyle.pal.a, WHITE], size: 0.22, gain: 2.4, scroll: 0.15 }); // charge crackle
      if (od > 0.4 && Math.random() < dt * 90) this.parts.burst(2, { x: p.x, y: p.y + 0.5, z: 1.2, w: 1.8, h: 0.5, speed: 3, back: 18, life: 0.5, colors: [this.odStyle.pal.a, WHITE], size: 0.4, gain: 2, shape: this.fxShape === SHAPE.ring ? 0 : this.fxShape, scroll: 0.2 });
    }
    this.parts.flush();

    // camera: chase rig blended with the menu orbit
    for (const [k, r] of [['trauma', 1.5], ['flash', 5.5], ['hurt', 1.8], ['chroma', 3.2]]) f[k] = k === 'trauma' ? Math.max(0, f[k] - r * raw) : f[k] * Math.exp(-r * raw);
    f.punch *= Math.exp(-4.5 * raw); f.kick *= Math.exp(-6 * raw); f.thump = (f.thump || 0) * Math.exp(-9 * raw); f.shockR += raw * 1.7; f.shock *= Math.exp(-2.6 * raw);
    const game = mode === 'game';
    this.camT = damp(this.camT, game ? 1 : 0, game ? 5.5 : 3, raw); this.garage = damp(this.garage, mode === 'garage' ? 1 : 0, 4, raw);
    this.x = damp(this.x, p.x, 11, raw); this.y = damp(this.y, p.y, 7, raw);
    this.orbit += raw * (mode === 'garage' ? 0.32 : 0.1);
    const e = this.camT, g = this.garage, pull = this.dead ? -1.4 : 0;
    const a = g > 0.01 ? -0.55 + Math.sin(this.orbit) * 1.1 * g - 0.1 : -0.62 + Math.sin(this.orbit) * 0.1, R = 5.6 - g * 1.7;
    pM.set(p.x * 0.6 + Math.sin(a) * R, 1.35 + g * 0.45 + Math.sin(this.orbit * 1.3) * 0.12, Math.cos(a) * R);
    lM.set(p.x * 0.6, 0.75 - g * 0.25, -1.5 + g * 1.4);
    if (g > 0.01) { // the showroom: a slow turntable around the craft, close enough to see every panel
      this.spin += raw * 0.28; const a2 = this.spin, sx = this.x, sy = this.y, R2 = 4.9 + Math.sin(a2 * 0.5) * 0.5;
      this.gP.set(sx + Math.sin(a2) * R2, 1.05 + Math.sin(a2 * 0.7 + 1) * 0.5 + sy * 0.6, Math.cos(a2) * R2 + 0.2);
      this.gL.set(sx, 0.48 + sy * 0.8, 0.2); this.gF = 33;
      pM.lerp(this.gP, g); lM.lerp(this.gL, g);
    }
    this.ship.paint.uShow.value = g;
    pG.set(this.x * 0.78, 5.3 + this.y * 0.25 - (p.slide > 0 ? 0.35 : 0) - od * 0.35, 7.6 + pull + od * 0.5); lG.set(this.x * 0.6, 0.55 + this.y * 0.15, -14);
    this.wallK = damp(this.wallK || 0, p.wall || 0, 5, raw); if (Math.abs(this.wallK) > 0.01) { const w = this.wallK, k = Math.abs(w); pG.x += (this.x - w * 2.4 - pG.x) * k; pG.y -= 1.6 * k; lG.x += (this.x - w * 1.6 - lG.x) * k; lG.y += 0.6 * k; } // a wall ride: the camera follows out to the wall and looks along it
    this.vic = damp(this.vic || 0, this.victory > 0 ? 1 : 0, 2.2, raw); if (this.victory > 0) this.victory += raw;
    if (this.vic > 0.01) { // the victory fly-by: the camera swings round from behind the craft to its nose
      const va = -0.5 + Math.min(this.victory || 3, 3) * 1.05, VR = 6.2 - Math.min(this.victory || 3, 3) * 0.5;
      this.gP.set(this.x + Math.sin(va) * VR, 1.1 + Math.sin(this.victory * 0.9) * 0.5, Math.cos(va) * VR); this.gL.set(this.x, 0.6, -0.4);
      pG.lerp(this.gP, this.vic); lG.lerp(this.gL, this.vic);
    }
    if (this.replayCam) { // the replay theatre's cameras
      const rc = this.replayCam, sx = this.x, sy = this.y;
      if (rc.mode === 'cinema') {
        this.cine = null; rc.t += dt;
        if (rc.t >= rc.cut) { rc.t = 0; rc.cut = 3 + Math.random() * 2.5; rc.shot = (rc.shot + 1 + Math.floor(Math.random() * 4)) % 6; rc.side = Math.random() < 0.5 ? -1 : 1; rc.tz = -48; }
        if (rc.shot === 1) { pG.set(sx + 4.2 * rc.side, 0.7, 2.2); lG.set(sx, 0.8, -8); } // low, tracking alongside
        else if (rc.shot === 2) { pG.set(sx + 0.9 * rc.side, 1.5, -8.5); lG.set(sx, 0.7, 0.5); } // ahead, looking back at the craft
        else if (rc.shot === 3) { pG.set(sx, 15, 7); lG.set(sx, 0, -12); } // overhead
        else if (rc.shot === 4) { rc.tz += sim.speed * dt; pG.set(8 * rc.side, 1.6, rc.tz); lG.set(sx, 0.6, 0); if (rc.tz > 7) rc.t = rc.cut; } // trackside: it waits by the road as the craft flies past
        else if (rc.shot === 5) { pG.set(sx + Math.sin(rc.t * 0.6) * 6, 2.4, Math.cos(rc.t * 0.6) * 6); lG.set(sx, 0.7, 0); } // a slow orbit
      } else if (rc.mode === 'free') {
        this.cine = null; const R = rc.dist;
        pG.set(sx + Math.sin(rc.yaw) * Math.cos(rc.pitch) * R, sy + 0.5 + Math.sin(rc.pitch) * R, Math.cos(rc.yaw) * Math.cos(rc.pitch) * R); lG.set(sx, sy + 0.5, 0);
      }
    }
    if (this.season === 'newyear' && mode === 'menu' && this.fireworks <= 0) this.fireworks = 3; // New Year: fireworks over the menus
    if (this.fireworks > 0) { // the circuit finale: fireworks over the road
      this.fireworks -= raw; this.fwT = (this.fwT || 0) - raw;
      if (this.fwT <= 0) { this.fwT = 0.22 + Math.random() * 0.25; const x = (Math.random() - 0.5) * 30, h = Math.random() * 6, cs = [[GOLD, WHITE], [MAG, VIO], [CYAN, WHITE], [new THREE.Color('#5dff8a'), GOLD]][Math.floor(Math.random() * 4)];
        this.parts.burst(120, { x, y: 10 + h, z: -32 - Math.random() * 22, w: 1, h: 1, d: 1, speed: 17, life: 1.7, colors: cs, size: 1.15, shape: SHAPE.shard, gravity: -6, scroll: 0 }); this.pop = Math.max(-0.8, Math.min(0.8, x / 15)) || 0.01; }
    }
    if (this.cine) { // a camera move: eases in, holds, eases out, and always keeps the craft and the road in shot
      const c = this.cine; c.t += raw; const u = c.t / c.d, ez = (x) => x * x * (3 - 2 * x), w = u < 0.3 ? ez(u / 0.3) : u > 0.7 ? ez(Math.max(0, (1 - u) / 0.3)) : 1, bp = this.boss.pos;
      if (c.k === 'intro') { pG.x += c.side * 3.4 * w; pG.y += 6.2 * w; pG.z += 3.5 * w; lG.y += 1.2 * w; lG.z -= 60 * w; this.cineFov = 10 * w; } // a crane over the new world
      else if (c.k === 'boss') { pG.y -= 1.4 * w; lG.lerp(bp, 0.42 * w); this.cineFov = 12 * w; } // look up at what is coming
      else if (c.k === 'rage') { lG.lerp(bp, 0.5 * w); this.cineFov = -9 * w; } // a push in on the enraged boss
      else if (c.k === 'down') { pG.y += 1.2 * w; lG.lerp(bp, 0.48 * w); this.cineFov = 6 * w; }
      else if (c.k === 'circuit') { pG.x += Math.sin(c.t * 0.8) * 6 * w; pG.y += 2.5 * w; pG.z += 1.5 * w; lG.set(this.x, 1.2 + 3.2 * w, -18); this.cineFov = 16 * w; }
      if (u >= 1) { this.cine = null; this.cineFov = 0; }
    }
    cam.position.lerpVectors(pM, pG, e); this.look.lerpVectors(lM, lG, e); cam.position.y -= (f.thump || 0) * 0.28 * o.shake * e; // a landing settles the camera
    const s = f.trauma * f.trauma * o.shake, t = this.time * 31, rum = (U.uSpeed.value * 0.012 + od * 0.03) * o.shake * e;
    cam.position.x += (Math.sin(t * 1.1) + Math.sin(t * 2.3)) * (0.22 * s + rum * 0.4); cam.position.y += (Math.sin(t * 1.7 + 2) + Math.sin(t * 2.9)) * (0.2 * s + rum * 0.4);
    cam.position.y = Math.max(0.4, cam.position.y);
    cam.lookAt(this.look);
    cam.rotateZ((-p.vx * 0.0024 + f.kick * 0.035 * o.shake) * e + Math.sin(t * 1.3) * 0.035 * s);
    const wide = Math.min(1, (this.w / this.h) / 1.6);
    cam.fov = (46 + (o.fov - 46) * e) - (46 - (this.gF || 46)) * g * (1 - e) + e * (U.uSpeed.value * 9 + od * 12 - f.punch * 4.5 * (f.punch > 0 ? 1 : 0.6)) + (1 - wide) * 14;
    cam.fov += e * (this.cineFov || 0);
    cam.fov += e * (U.uBeat.value * heat * 3.2 + this.hyper * 9 + this.stretchK * 2);
    cam.fov = Math.max(30, Math.min(128, cam.fov));
    this.offset = (1 - e) * (this.w > 900 ? 0.17 + g * 0.07 : 0.05);
    if (this.offset > 0.002) cam.setViewOffset(this.w, this.h, -this.w * this.offset, 0, this.w, this.h); else if (cam.view) cam.clearViewOffset();
    if (this.photo) { // photo mode: a free orbit around the frozen craft
      const ph = this.photo, sg = this.ship.group; pT.set(sg.x, sg.y + 0.45, 0);
      cam.position.set(pT.x + Math.sin(ph.yaw) * Math.cos(ph.pitch) * ph.dist, pT.y + Math.sin(ph.pitch) * ph.dist, pT.z + Math.cos(ph.yaw) * Math.cos(ph.pitch) * ph.dist);
      cam.position.y = Math.max(0.12, cam.position.y); cam.lookAt(pT); cam.rotateZ(ph.roll); cam.fov = ph.fov; if (cam.view) cam.clearViewOffset();
    }
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();

    // composite
    const u = this.post.u;
    vp.set(U.uCurve.value.x * 14400, 1.2 + U.uCurve.value.y * 14400, -120).project(cam);
    const cl = (v) => (Number.isFinite(v) ? Math.max(-1, Math.min(2, v)) : 0.5); u.uCenter.value.set(cl(vp.x * 0.5 + 0.5), cl(vp.y * 0.5 + 0.5));
    u.uTime.value = this.time; u.uOD.value = od; u.uBloom.value = o.bloom * (0.62 + od * 0.3 + U.uBeat.value * (0.05 + heat * 0.1) + this.stretchK * 0.08);
    u.uBlur.value = o.blur * e * (U.uSpeed.value * 0.16 + od * 0.2 + this.hyper * 0.15 + Math.max(0, f.punch) * 0.06);
    u.uChroma.value = (0.0004 + U.uSpeed.value * 0.0006 + od * 0.003 + f.chroma * 0.011) * (od > 0.2 && this.odStyle.style === 2 ? 1.8 : 1);
    u.uFlash.value.set(f.flashC.r, f.flashC.g, f.flashC.b, Math.min(0.85, f.flash * o.flash)); u.uHurt.value = f.hurt * (0.3 + 0.7 * o.flash);
    u.uDmg.value = (this.ship.damage || 0) * o.flash * e; u.uWet.value = damp(u.uWet.value, Math.max((WEATHER[this.env.id] || W0).x * (game0 ? 1 : 0.4), this.storm || 0) * e, 1.5, raw);
    u.uShock.value.set(this.scr(0), this.scr(1), f.shockR, f.shock);
    u.uRain.value = damp(u.uRain.value, sim.od > 0 && sim.odTier >= 4 ? 1 : Math.max(this.hyper * 0.8, this.stretchK * heat * 0.7), 4, raw); this.nova = damp(this.nova || 0, sim.od > 0 && sim.odTier >= 5 ? od : 0, 3, raw); u.uNova.value = this.nova * Math.min(1, o.flash * 2 + (this.calm ? 0 : 0.3));
    u.uSat.value = damp(u.uSat.value, this.dead ? 0.25 : (this.env.air.mesh.visible ? 1.25 : 1) * (1 - sim.warpBlend * 0.35), 3, raw); u.uWarp.value = sim.warpBlend;
  }
  scr(i) { if (!i) { vs.set(this.ship.group.x, this.ship.group.y + 0.3, 0).project(this.cam); return vs.x * 0.5 + 0.5; } return vs.y * 0.5 + 0.5; }
  render() { this.post.render(this.scene, this.cam); }
  snap() { this.render(); return new Promise((ok) => this.r.domElement.toBlob(ok, 'image/png')); } // read back in the same task as the draw
  // Draw every effect once behind the boot cover: drivers build pipelines on first use, not on compile.
  warm() {
    this.r.compile(this.scene, this.cam);
    const e = this.ents;
    for (const i of [e.solid, e.field, e.mover, e.mark, e.core, e.halo, e.ball, e.top, e.cage, ...e.pow]) if (!i.geo.instanceCount) i.geo.instanceCount = 1;
    for (const m of this.boss.models) m.g.visible = true;
    const id = this.env.id; this.portals.show(true); for (const w in WORLDS) { this.env.set(w); this.render(); }
    this.portals.show(false); this.env.set(id); this.boss.off();
  }
}
const STORM_LEVELS = new Set([6, 10, 13, 17, 22, 27, 31, 35]); // these levels build a storm as they go
const TOD = [[1.08, 0.88, 0.8], [0.5, 0.55, 0.85], [1.04, 0.92, 1.0]]; // sunset, night, dawn
const sm1 = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const v3 = (a, b, c) => new THREE.Vector3(a, b, c), W0 = v3(0, 0, 0);
// what each world does to the hull: [wet, frost, heat]
const WEATHER = { coast: v3(0.45, 0, 0), reef: v3(0.8, 0, 0), storm: v3(1, 0, 0), swamp: v3(0.7, 0, 0), cloud: v3(0.35, 0.15, 0), frost: v3(0.15, 1, 0), lunar: v3(0, 0.2, 0), caldera: v3(0, 0, 1), rust: v3(0, 0, 0.45), dune: v3(0, 0, 0.3), savanna: v3(0, 0, 0.25), haunt: v3(0.2, 0.1, 0) };
// what the craft throws up from each world's ground: [colours, rate a second, rise, gravity, size, life, brightness]
const KICK = {
  meridian: [['#19e3ff', '#ff2f9a'], 10, 2, -8, 0.18, 0.4, 1.6], coast: [['#bff6ff', '#ffffff'], 45, 5, -14, 0.26, 0.45, 1.1], reef: [['#7ffff0', '#e0ffff'], 30, 3, 6, 0.22, 0.8, 1.1],
  dune: [['#e8b25c', '#ffd9a0'], 50, 3, -4, 0.5, 0.8, 0.55], frost: [['#ffffff', '#cfe9ff'], 50, 4, -6, 0.35, 0.7, 0.9], candy: [['#ff7ad9', '#8dffb0', '#ffe14a', '#7fd8ff'], 28, 6, -18, 0.22, 0.5, 1.4],
  haunt: [['#9be36b', '#d0ffd0'], 14, 2, 3, 0.6, 1.1, 0.7], caldera: [['#ff7a2a', '#ffd24a'], 32, 6, 4, 0.22, 0.7, 2], canopy: [['#b6e04a', '#5fbf3a'], 12, 3, -3, 0.4, 1.2, 0.8],
  cloud: [['#ffffff', '#e6f6ff'], 30, 2, 0, 0.7, 0.7, 0.45], lunar: [['#c9d4ff', '#ffffff'], 26, 5, -2, 0.35, 1.3, 0.7], sakura: [['#ff9ec8', '#ffd6e8'], 14, 3, -2, 0.4, 1.4, 0.9],
  rust: [['#ff9a3c', '#ffe0a0'], 32, 5, -22, 0.18, 0.4, 2], hexcore: [['#7d6bff', '#c8c0ff'], 20, 4, 0, 0.2, 0.4, 2], prism: [['#b98cff', '#9ff0ff', '#ffffff'], 20, 4, -2, 0.25, 0.6, 1.8],
  blackline: [['#ffffff'], 18, 3, 0, 0.18, 0.35, 2], storm: [['#cfe6ff', '#ffffff'], 50, 5, -18, 0.2, 0.35, 1.1], savanna: [['#ff8a3a', '#e8b25c'], 38, 3, -4, 0.45, 0.8, 0.55],
  vapor: [['#ff9ee8', '#9ff0ff'], 20, 3, -1, 0.25, 0.8, 1.4], swamp: [['#9dff3a', '#d8ff9a'], 32, 4, -12, 0.3, 0.5, 1.1],
};
for (const k in KICK) KICK[k][0] = KICK[k][0].map((c) => new THREE.Color(c));
const SMOKE = [new THREE.Color('#5a5460'), new THREE.Color('#8a8490')], SPARK = [new THREE.Color('#ffd27a'), new THREE.Color('#ff7a2a')];
const HILLS = { meridian: 2, coast: 3.5, reef: 4, dune: 8, frost: 6, candy: 5, haunt: 4, caldera: 6, canopy: 5, cloud: 7, lunar: 4.5, sakura: 4, rust: 3, hexcore: 0.5, prism: 4, blackline: 2, storm: 5, savanna: 6.5, vapor: 3, swamp: 3 };
const pT = new THREE.Vector3(), pM = new THREE.Vector3(), pG = new THREE.Vector3(), lM = new THREE.Vector3(), lG = new THREE.Vector3(), vp = new THREE.Vector3(), vs = new THREE.Vector3();
