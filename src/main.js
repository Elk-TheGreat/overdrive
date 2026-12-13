// Game director: owns the state machine and connects simulation, view, audio and UI.
import { MODES, DAILY_MODS, dailyKey, LEVELS, DIFFS, levelMode, levelSeed, applyUpgrades, withDiff, bestKey, HAS_DIFF, fluxFor, UPGRADES, UP_COST, OD_TIERS } from './core/config.js';
import { hashString } from './core/rng.js';
import { Save } from './core/save.js';
import { Input } from './core/input.js';
import { Sim } from './game/sim.js';
import { Bot } from './game/bot.js';
import { WORLDS } from './game/worlds.js';
import { JUMP, SLIDE, POWERS } from './game/generator.js';
import { Progression, ITEMS } from './game/progression.js';
import { View } from './render/view.js';
import { Audio } from './audio/audio.js';
import { Hud, fmt } from './ui/hud.js';
import { UI } from './ui/ui.js';

const $ = (id) => document.getElementById(id);
const ATTRACT = { ...MODES.zen, id: 'attract', v0: 70, vMax: 70, gapScale: 1.2 };
const MENUS = ['menu', 'garage', 'stats', 'settings', 'bye', 'levels', 'upgrades'];

const EVENT_NAMES = { rush: ['ORB RUSH', 'Grab every orb'], surge: ['SURGE', 'Double score. Stay clean'], boost: ['BOOST LANE', 'Hit every pad'], corkscrew: ['CORKSCREW', 'The road twists. Ride the spiral'], hyper: ['HYPERSPEED', '30% faster. Double score'], stampede: ['STAMPEDE', 'Heavy hazards. Double score'] };
class Game {
  constructor() {
    this.save = new Save(); this.prog = new Progression(this.save); this.audio = new Audio(); this.input = new Input();
    this.view = new View($('view')); this.hud = new Hud($('hud'));
    this.ui = new UI($('ui'), {
      save: this.save, prog: this.prog, audio: this.audio, dailyInfo: () => this.daily(),
      play: () => this.play(), restart: () => this.restart(), playLevel: (i) => this.playLevel(+i), nextLevel: () => this.playLevel(this.result.level.next, this.level.diff),
      levelsOpen: () => { if (this.state === 'over') this.attract(); this.go('levels'); }, upgrades: () => this.go('upgrades'), buy: (id) => this.buy(id), resume: () => this.resume(), menu: () => this.menu(), finish: () => { this.ui.show(null); this.sim.alive = false; this.finish('RUN COMPLETE'); },
      garage: () => { this.attract(); this.showroom(); this.go('garage'); }, stats: () => this.go('stats'), settingsOpen: () => { this.back = this.state; this.state = 'settings'; this.ui.show('settings'); },
      goBack: () => this.goBack(), back: () => this.goBack(), quit: () => this.quit(), settings: (k) => this.applySettings(k), equip: (c) => { this.equip(); this.preview(c); }, preview: (c) => this.preview(c),
    });
    this.state = 'menu'; this.slowmo = 1; this.slowT = 0; this.frames = []; this.scaleUps = 0; this.good = 0;
    this.input.onKey = (c, e) => this.key(c, e); this.input.onOverdrive = () => this.trigger();
    this.input.onMouseToggle = () => { const s = this.save.data.settings; s.mouse = !s.mouse; this.applySettings('mouse'); this.hud.banner(s.mouse ? 'MOUSE STEERING' : 'KEYBOARD STEERING', s.mouse ? 'Click jumps, right-click slides' : ''); };
    addEventListener('resize', () => this.view.resize());
    addEventListener('pointerdown', () => this.gesture(), true); addEventListener('keydown', () => this.gesture(), true);
    addEventListener('blur', () => this.pause()); document.addEventListener('visibilitychange', () => { if (document.hidden) this.pause(); this.audio.suspend(document.hidden); });
    document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; if (on) navigator.keyboard?.lock?.(['Escape']).catch(() => {}); else if (this.wantFS) { this.wantFS = false; this.save.data.settings.fullscreen = false; this.save.write(); if (this.state === 'settings') this.ui.refresh(); } });
    document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && this.save.data.settings.mouse) this.pause(); });
    this.applySettings(); this.equip(); this.attract(); this.ui.show('menu');
    this.view.warm(); this.audio.init(); this.last = performance.now();
    requestAnimationFrame((t) => this.loop(t)); requestAnimationFrame(() => $('boot').classList.add('off'));
  }

  // ---- system ---------------------------------------------------------------
  gesture() { // first input unlocks audio and, if wanted, fullscreen
    const fresh = !this.audio.ready || this.audio.ctx.state !== 'running'; this.audio.init();
    if (fresh && this.audio.ready && !this.audio.music.on) this.startMenuMusic();
    if (!this.gestured) { this.gestured = true; this.setFullscreen(this.save.data.settings.fullscreen); }
  }
  setFullscreen(on) {
    if (on && !document.fullscreenElement) document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).then(() => { this.wantFS = true; }).catch(() => {});
    else if (!on && document.fullscreenElement) { this.wantFS = false; document.exitFullscreen(); }
  }
  applySettings(k) {
    const s = this.save.data.settings;
    if (!k || ['quality', 'blur', 'bloom', 'shake', 'flash', 'fov'].includes(k)) { if (k === 'quality') { this.view.scale = 1; this.scaleUps = 0; } this.view.configure(s); }
    if (!k || ['master', 'music', 'sfx'].includes(k)) this.audio.setVolumes({ master: s.master, music: s.music, sfx: s.sfx });
    if (k === 'fullscreen') this.setFullscreen(s.fullscreen);
    if (k === 'dynamic' && !s.dynamic) this.view.setScale(1);
    this.view.post.u.uCRT.value = s.crt === false ? 0 : 1; this.audio.retro = s.retro !== false; this.input.mouseOn = s.mouse; this.input.sens = s.sens; this.input.rumbleOn = s.rumble !== false; $('fps').style.display = s.fps ? 'block' : 'none';
    if (k) { clearTimeout(this.saveT); this.saveT = setTimeout(() => this.save.write(), 200); }
  }
  equip() { const e = this.save.data.equipped; for (const c in e) if (!ITEMS[c].items[e[c]] || !this.prog.has(c, e[c])) e[c] = Object.keys(ITEMS[c].items)[0]; this.view.equip(e); if (this.audio.ready && this.audio.music.song && MENUS.includes(this.state)) this.startMenuMusic(false); }
  startMenuMusic(restart = true) { if (!this.audio.ready) return; const m = this.audio.music; m.setSong(this.save.data.equipped.env); m.muffle(false); m.start('menu', { restart }); }
  daily() { const key = dailyKey(), seed = hashString(`OVERDRIVE-${key}`), mod = DAILY_MODS[seed % DAILY_MODS.length]; return { key, seed, ...mod, mod }; }

  // ---- state ------------------------------------------------------------------
  attract() { this.sim = new Sim({ ...ATTRACT }, (Math.random() * 1e9) | 0); this.sim.dist = 30; this.sim.boost = 0; this.bot = new Bot(); this.view.reset(); this.view.env.set(this.save.data.equipped.env); this.input.attach(null); this.hudOn(false); this.slowT = 0; }
  go(state) { this.state = state; this.ui.show(state); document.body.classList.remove('racing'); }
  menu() { const was = this.state; this.attract(); this.go('menu'); if (!['garage', 'stats', 'settings', 'bye'].includes(was) || !this.audio.music?.on) this.startMenuMusic(); }
  goBack() { if (this.state === 'garage') this.attract(); if (this.state === 'settings' && this.back === 'pause') { this.state = 'pause'; this.ui.show('pause', { zen: this.sim.mode.zen }); return; } this.go('menu'); if (this.audio.ready && !this.audio.music.on) this.startMenuMusic(); }
  hudOn(on) { $('hud').classList.toggle('show', on); }
  play() {
    const d = this.save.data, id = d.mode;
    if (id === 'levels') { this.level = null; this.go('levels'); return; }
    const mode = { ...MODES[id] }; let seed = (Math.random() * 2 ** 31) | 0; this.level = null;
    if (id === 'daily') { const t = this.daily(); t.mod.apply(mode); seed = t.seed; } else applyUpgrades(withDiff(mode, d.levelDiff), d.up); // the Daily stays equal for everyone
    this.run(mode, seed, d.equipped.env);
  }
  playLevel(i, diff = this.save.data.levelDiff) { this.level = { i, diff }; this.ui.lastLevel = i; this.run(applyUpgrades(levelMode(i, diff), this.save.data.up), levelSeed(i), LEVELS[i].world); }
  restart() { if (this.level) this.playLevel(this.level.i, this.level.diff); else this.play(); }
  run(mode, seed, world) {
    const d = this.save.data, id = mode.id, lv = this.level;
    this.sim = new Sim(mode, seed, world); if (this.audio.music) this.audio.music.boss = false; this.bot = null; this.state = 'play'; this.ui.show(null); document.body.classList.add('racing');
    const best = lv ? this.prog.levelBest(lv.i, lv.diff) : this.prog.bestFor(bestKey(id, mode.diff)); this.best = best.score; this.beaten = false; this.earned = []; this.checkT = 0; this.tickN = 11; this.slowT = 0; this.lastHint = null;
    this.env = world; if (!d.envs.includes(world)) d.envs.push(world);
    this.gateNear = 0; this.view.reset(); this.view.env.set(this.env); this.view.env.floor.u.uPB.value = best.dist > 60 ? best.dist : -1;
    this.hud.reset(this.sim, best.score); this.hud.update(this.sim, 1); this.hudOn(true); this.input.attach(this.sim);
    if (d.settings.mouse) try { document.documentElement.requestPointerLock?.()?.catch?.(() => {}); } catch { /* optional */ }
    this.view.fx.punch = 1.6; this.view.flash(this.view.env.target.a, 0.25); this.view.shake(0.35);
    if (this.audio.ready) { const m = this.audio.music; m.setSong(this.env); m.muffle(false); m.start(mode.zen ? 'zen' : 'game'); this.audio.launch(); }
    if (lv) this.hud.banner(LEVELS[lv.i].name, `LEVEL ${lv.i + 1}  ${DIFFS[lv.diff].name}  ${LEVELS[lv.i].intro}`);
    else if (id === 'daily') this.hud.banner(this.daily().name, this.daily().desc); else this.hud.banner(mode.name, `${mode.diff ? `${DIFFS[mode.diff].name}  ` : ''}${best.score ? `Beat ${fmt(best.score)}` : ''}`);
  }
  pause() { if (this.state !== 'play') return; this.state = 'pause'; this.input.clear(); this.input.sim = null; this.ui.show('pause', { zen: this.sim.mode.zen }); document.body.classList.remove('racing'); document.exitPointerLock?.(); if (this.audio.ready) this.audio.music.muffle(true); }
  resume() { // ease back in at part speed, so there is no countdown to sit through
    if (this.state !== 'pause') return; this.state = 'play'; this.ui.show(null); this.input.attach(this.sim); document.body.classList.add('racing'); this.slow(0.6, 0.35);
    if (this.save.data.settings.mouse) try { document.documentElement.requestPointerLock?.()?.catch?.(() => {}); } catch { /* optional */ }
    if (this.audio.ready) this.audio.music.muffle(false);
  }
  slow(to, secs) { this.slowmo = to; this.slowT = this.slowDur = secs; }
  trigger() { if (this.state === 'play' && !this.sim.overdrive() && this.sim.od <= 0) { this.hud.bump('odl'); } }
  finish(cause) { // the run is settled immediately; the screen follows after the explosion
    const run = this.prog.snapshot(this.sim, this.env, true), before = this.prog.check(run); this.earned.push(...before);
    const level = this.level ? this.prog.commitLevel(run, this.level, this.sim) : null, res = level ? { isBest: level.isBest, previous: level.previous } : this.prog.commit(run);
    if (level) this.earned.push(...this.prog.check(run)); // level records can complete achievements
    const flux = fluxFor(run) + (level ? level.bonus : 0); this.save.data.flux += flux; this.save.write();
    this.result = { run, res, unlocked: this.earned, next: this.prog.next(run), cause, flux, level };
    this.input.attach(null); this.state = 'dying'; this.dyingT = this.sim.over || cause === 'RUN COMPLETE' ? 0.3 : 0.5; document.exitPointerLock?.();
  }
  showOver() {
    this.state = 'over'; this.hudOn(false); document.body.classList.remove('racing'); this.ui.show('over', this.result); this.ui.animateOver();
    if (this.audio.ready) { const m = this.audio.music; m.start('menu'); m.muffle(false); if (this.result.res.isBest) this.audio.best(); else if (this.result.unlocked.length) this.audio.unlock(); }
  }
  buy(id) {
    const d = this.save.data, l = d.up[id] | 0, cost = UP_COST[l];
    if (l >= 5 || d.flux < cost) { this.audio.back(); return false; }
    d.flux -= cost; d.up[id] = l + 1; this.save.write(); this.audio.unlock(); this.ui.refresh(); return true;
  }
  quit() { this.save.write(); this.go('bye'); this.audio.music?.stop(0.4); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); setTimeout(() => window.close(), 250); }
  showroom() { // the garage: the craft cruises an empty road under studio light
    const s = this.sim; s.mode = { ...s.mode, zen: true }; s.grace = 1e9; s.odTier = this.save.data.up.core | 0; this.bot = { update() {} }; this.demoT = 0;
  }
  showcase(dt) { // it banks and hops; OVERDRIVE and impacts play while their tab is open
    const s = this.sim, n = (this.demoT || 0) + dt, tick = (every, off = 0) => Math.floor((n + off) / every) !== Math.floor((n + off - dt) / every); this.demoT = n;
    for (const o of s.gen.obstacles) o.dead = true; for (const o of s.gen.orbs) o.got = true; for (const w of s.gen.pows) w.got = true;
    s.setMouse(Math.sin(n * 0.5) * 0.32); s.grace = 1e9;
    if (tick(7.5, 3)) s.jump();
    const c = this.ui.cat;
    if (c === 'od' && tick(8, 6) && s.od <= 0) this.preview('od', true);
    if (c === 'fx' && tick(2.2)) this.preview('fx', true);
  }
  preview(c, auto) { // show the item off on the live craft
    if (this.state !== 'garage') return; const p = this.sim.p, v = this.view;
    if (c === 'od') { this.sim.energy = 100; this.sim.od = 0; this.sim.overdrive(); this.sim.od = 3.4; }
    if (c === 'fx') for (let i = 0; i < 3; i++) setTimeout(() => v.on({ type: 'orb', prism: true, o: { px: p.x + (i - 1) * 1.1, py: 1.2 } }, this.sim), i * 130);
  }
  key(c) {
    const s = this.state;
    if (c === 'F11') return true;
    if (c === 'Escape') { if (s === 'play') this.pause(); else if (s === 'pause') this.resume(); else if (s === 'over') { if (this.level) this.ui.act('levelsOpen'); else this.menu(); } else if (['garage', 'stats', 'settings', 'bye', 'levels', 'upgrades'].includes(s)) { this.audio.back(); this.goBack(); } return true; }
    if (c === 'KeyR' && ['over', 'dying', 'pause'].includes(s)) { this.restart(); return true; }
    if (s === 'play') return false;
    if (s === 'dying') return true;
    return this.ui.key(c);
  }

  // ---- events ---------------------------------------------------------------
  events() {
    const sim = this.sim, live = this.state === 'play', a = this.audio, h = this.hud, v = this.view;
    for (const e of sim.events) {
      if (!live && e.type === 'portal') continue; // only a live run changes worlds
      if (!live && this.bot) { if (['orb', 'smash', 'overdrive', 'odend', 'jump', 'land', 'blast'].includes(e.type)) { if (a.ready && e.type === 'overdrive') a.overdrive(e.tier); if (a.ready && e.type === 'blast') a.blast(e.nova); v.on(e, sim); } continue; }
      v.on(e, sim);
      const sx = innerWidth * Math.max(0.12, Math.min(0.88, v.scr(0))), sy = innerHeight * (1 - v.scr(1)) - innerHeight * 0.13, pan = Math.max(-0.8, Math.min(0.8, sim.p.x / 6));
      if (a.ready) switch (e.type) {
        case 'orb': a.orb(e.streak, e.prism, pan); break; case 'near': a.near(e.streak, e.side); break; case 'mult': a.mult(e.up, e.mult); break;
        case 'overdrive': a.overdrive(e.tier); break; case 'blast': a.blast(e.nova); break; case 'odend': a.odend(); break; case 'ready': a.ready_(); break; case 'smash': a.smash(e.n, pan); break;
        case 'warn': a.warn(e.o.type === 'mover' || e.o.type === 'crusher' ? 'mover' : e.o.type === 'popup' || e.o.type === 'drop' ? 'popup' : 'shift', Math.max(-0.9, Math.min(0.9, e.x / 5))); break;
        case 'jump': a.jump(); break; case 'land': a.land(); break; case 'slide': a.slide(); break; case 'lane': a.lane(e.dir); break; case 'scrape': a.scrape(e.side * -0.7); break;
        case 'hit': a.collide(); break; case 'ghost': a.ghost(); break; case 'death': a.death(); break; case 'shield': a.shield(); break; case 'perfect': a.perfect(); break; case 'event': a.sector(); break; case 'stretch': a.sector(); a.perfect(); break; case 'eventEnd': if (e.ok) a.unlock(); break; case 'pad': a.pad(); break; case 'power': a.power(e.kind); break; case 'bubble': a.bubble(); break; case 'powerEnd': a.powerEnd(); break; case 'bossIn': a.bossIn(); a.music.boss = true; break; case 'finish': a.music.boss = false; break; case 'strike': a.strike(); break; case 'bossDown': a.bossDown(); a.music.boss = false; break; case 'bossEscape': a.odend(); a.music.boss = false; break; case 'portal': a.portal(); a.music.travel(e.world); break;
      }
      switch (e.type) {
        case 'orb': if (e.prism) h.pop('PRISM', `+${fmt(e.pts)}`, sx, sy, 'prism'); break;
        case 'near': h.pop(e.streak > 1 ? `NEAR MISS x${e.streak}` : 'NEAR MISS', `+${fmt(e.pts)}`, sx + e.side * innerWidth * 0.06, sy, 'near'); break;
        case 'mult': if (e.up) h.bump('mult'); break;
        case 'perfect': h.pop('PERFECT', `+${fmt(e.pts)}`, innerWidth / 2, innerHeight * (h.bannerOn() ? 0.44 : 0.3), 'perfect'); break;
        case 'bossIn': h.banner('WARNING', `${e.boss.name} APPROACHING`, 'boss', '#ff3b5c'); break;
        case 'strike': h.struck(); break;
        case 'bossDown': { const d = this.save.data; d.bossKinds = [...new Set([...(d.bossKinds || []), e.boss.kind])]; } h.banner(`${e.boss.name} DOWN`, `+${fmt(e.pts)}`, 'event', '#ffd45c'); break;
        case 'bossEscape': h.banner('IT GOT AWAY', `${e.boss.max - e.boss.hp} of ${e.boss.max} hits`, ''); break;
        case 'event': h.banner(EVENT_NAMES[e.name][0], EVENT_NAMES[e.name][1], 'event', '#ffd45c'); break;
        case 'stretch': h.banner('FINAL STRETCH', 'Double score to the line', 'event', '#ffd45c'); break;
        case 'eventEnd': h.banner(e.ok ? `${EVENT_NAMES[e.name][0]} CLEAR` : `${EVENT_NAMES[e.name][0]} OVER`, e.ok ? `+${fmt(e.pts)}  ${e.got} of ${e.of}` : `${e.got} of ${e.of}`, e.ok ? 'event' : '', e.ok ? '#ffd45c' : ''); break;
        case 'pad': h.bump('mult'); break;
        case 'power': h.pop(POWERS[e.kind].name, POWERS[e.kind].desc, innerWidth / 2, innerHeight * (h.bannerOn() ? 0.5 : 0.36), 'power', POWERS[e.kind].tint); break;
        case 'bubble': h.pop('BARRIER BROKEN', 'Combo saved', innerWidth / 2, innerHeight * 0.36, 'power', POWERS.barrier.tint); break;
        case 'overdrive': h.banner('OVERDRIVE', `LV${e.tier + 1} ${OD_TIERS[e.tier].name}`, 'od'); this.slow(0.2, 0.4); break;
        case 'blast': if (e.nova) h.banner('HYPERNOVA', e.n ? `${e.n} SMASHED` : '', 'od'); else if (e.n) h.pop('SHOCKWAVE', `${e.n} cleared`, innerWidth / 2, innerHeight * 0.3, 'power', '#ff5fd2'); break; // a beat of hit-stop, then the launch
        case 'odend': if (e.smashed > 3) h.banner(`${e.smashed} SMASHED`, 'OVERDRIVE complete', 'good'); break;
        case 'smash': if (e.pts && !e.blast) { h.pop(`SMASH ${e.n}`, `+${fmt(e.pts)}`, sx + (Math.random() - 0.5) * 160, sy - 20, 'smash small'); } break;
        case 'hit': h.pop(e.penalty ? `-${e.penalty} SECONDS` : 'SHIELD DOWN', e.lost > 5 ? `${e.lost} combo lost` : '', innerWidth / 2, innerHeight * 0.36, 'bad'); break;
        case 'portal': this.enterWorld(e); break;
        case 'shield': h.pop('SHIELD RESTORED', '', innerWidth / 2, innerHeight * 0.4, 'small'); break;
        case 'death': this.slow(0.4, 0.3); this.finish('CRASHED'); break;
        case 'timeup': a.ready && (a.music.stop(0.6), a.sector()); this.finish('TIME UP'); this.coast(); break;
        case 'finish': if (a.ready) { a.perfect(); a.portal(); } h.banner('FINISH', '', 'world', WORLDS[sim.world].tint); this.finish('LEVEL COMPLETE'); this.coast(); break;
      }
      switch (e.type) { // controller vibration
        case 'hit': this.input.rumble(0.7, 220); break; case 'death': this.input.rumble(1, 450); break; case 'overdrive': this.input.rumble(0.45, 350); break;
        case 'near': this.input.rumble(0.18, 70); break; case 'pad': this.input.rumble(0.3, 90); break; case 'power': this.input.rumble(0.35, 120); break; case 'bubble': this.input.rumble(0.6, 200); break; case 'strike': this.input.rumble(0.5, 120); break; case 'bossDown': this.input.rumble(1, 600); break; case 'portal': case 'finish': this.input.rumble(0.4, 220); break; case 'scrape': this.input.rumble(0.14, 60); break;
      }
    }
    sim.events.length = 0;
  }
  enterWorld(e) {
    const w = WORLDS[e.world], d = this.save.data, first = !d.envs.includes(w.id); this.env = w.id;
    this.hud.banner(w.name, `${w.genre}  +${fmt(e.pts)}`, 'world', w.tint); this.hud.gate(null);
    if (first) { d.envs.push(w.id); this.save.write(); if (this.prog.viaPortal('env', w.id)) this.hud.toast('NEW WORLD', `${w.name} unlocked as a start`); }
  }
  gate() { // name both worlds while there is still time to choose
    const s = this.sim, ds = s.portal.s - s.dist, near = ds < s.speed * 3;
    if (s.portal.finish) { this.hud.gate(null); return; }
    this.hud.gate(near ? s.portal.worlds.map((w) => WORLDS[w]) : null, s.portalSide);
    if (ds < s.speed * 1.1 && this.gateNear !== s.sector) { this.gateNear = s.sector; if (this.audio.ready) this.audio.approach(); }
  }
  coast() { // after Time Attack the craft flies on behind the results
    const s = this.sim; s.over = false; s.mode = { ...s.mode, zen: true, limit: 0 }; s.grace = 1e9; s.od = 0; this.bot = new Bot();
  }
  hints() { // first runs only: the right key, at the moment it is needed
    if (this.save.data.totals.runs >= 3) return;
    const s = this.sim, w = s.gen.path.find((p) => p.end > s.dist), ds = w ? (w.s + w.end) / 2 - s.dist : 1e9; let h = null;
    if (s.energy >= 100 && s.od <= 0) h = { key: 'E', text: 'OVERDRIVE' };
    else if (w && s.od <= 0 && ds < s.speed * 0.95) {
      if (w.action === JUMP && s.p.ground && ds > s.speed * 0.12) h = { key: 'SPACE', text: 'JUMP' }; else if (w.action === SLIDE && s.p.slide <= 0) h = { key: 'SHIFT', text: 'SLIDE' };
      else if (!w.action && w.lane !== s.p.lane && s.gen.obstacles.some((o) => Math.abs(o.s - w.s) < 1 && Math.abs(o.x - s.p.x) < o.hw)) h = w.lane < s.p.lane ? { key: 'A', text: 'LEFT' } : { key: 'D', text: 'RIGHT' };
    }
    this.hud.hint(h);
  }

  // ---- frame ----------------------------------------------------------------
  loop(t) { requestAnimationFrame((n) => this.loop(n)); const raw = Math.min(0.05, Math.max(0.0005, (t - this.last) / 1000)); this.perf(t - this.last); this.last = t; this.frame(raw); }
  frame(raw) {
    this.input.poll(raw);
    const sim = this.sim, s = this.state; let k = 1;
    if (this.slowT > 0) { this.slowT -= raw; const u = Math.max(0, this.slowT / this.slowDur); k = this.slowmo + (1 - this.slowmo) * (1 - Math.min(1, u * 1.6)) ** 2; }
    const dt = s === 'pause' || (s === 'settings' && this.back === 'pause') ? 0 : raw * k;
    if (dt > 0) {
      if (this.bot) this.bot.update(sim); else if (s === 'play') this.input.update(raw);
      if (sim.alive) sim.update(dt);
      else { sim.speed *= Math.exp(-dt * 1.6); sim.dist += sim.speed * dt; sim.gen.ensure(sim.dist + 340); sim.gen.prune(sim.dist - 16); } // wreckage coasts to a halt
      if (MENUS.includes(s) && sim.od <= 0 && sim.dist > 60000) { this.attract(); if (s === 'garage') this.showroom(); }
    }
    this.events();
    if (this.state === 'play') this.live(raw);
    if (s === 'garage') this.showcase(raw); else this.demoT = 0;
    if (this.state === 'dying' && (this.dyingT -= raw) <= 0) this.showOver();

    const run = this.state === 'play', spd = Math.min(1, Math.max(0, (sim.speed - 40) / 75));
    const heat = sim.mode.heat || 0, intensity = !run ? 0.1 : sim.stretch ? 1 : Math.min(1, sim.dist / 5200 + (sim.mult - 1) * 0.055 + 0.04 + heat * 0.35 + (sim.hyper || sim.surge ? 0.25 : 0));
    this.audio.update({ running: run || this.state === 'dying', speed: run ? spd : 0.1, od: sim.odBlend, intensity });
    const beat = this.audio.ready && this.audio.music.on ? this.audio.music.pulse() : 0;
    const mode = ['play', 'pause', 'dying', 'over'].includes(this.state) || (this.state === 'settings' && this.back === 'pause') ? 'game' : this.state === 'garage' ? 'garage' : 'menu';
    this.view.update(dt, raw, sim, { mode, beat, intensity }); this.view.render();
  }
  live(dt) {
    const sim = this.sim; this.hud.update(sim, dt); this.hints(); this.gate();
    if (!this.beaten && this.best > 0 && sim.score > this.best) { this.beaten = true; this.hud.cls($('hud'), 'record', true); this.hud.txt('best', 'NEW RECORD'); this.hud.banner('NEW RECORD', `Old best ${fmt(this.best)}`, 'rec'); this.view.on({ type: 'best' }, sim); if (this.audio.ready) this.audio.best(); }
    if (sim.mode.limit) { const n = Math.ceil(sim.timeLeft); if (n <= 10 && n < this.tickN) { this.tickN = n; if (this.audio.ready && n) this.audio.tick(n > 3); } }
    if ((this.checkT += dt) > 0.4) { this.checkT = 0; for (const a of this.prog.check(this.prog.snapshot(sim, this.env))) { this.earned.push(a); this.hud.toast(a.name, a.reward ? `Unlocked ${ITEMS[a.reward[0]].items[a.reward[1]][0]}` : a.desc); if (this.audio.ready) this.audio.unlock(); } }
  }
  perf(ms) { // adaptive resolution: drop quickly under load, recover cautiously
    if (document.hidden || ms > 250) { this.frames.length = 0; return; }
    this.frames.push(ms); if (this.frames.length < 90) return;
    const avg = this.frames.reduce((a, b) => a + b) / this.frames.length; this.frames.length = 0; const s = this.save.data.settings, v = this.view;
    if (s.fps) $('fps').textContent = `${Math.round(1000 / avg)} FPS  ${Math.round(v.scale * 100)}%`;
    if (!s.dynamic) return;
    if (avg > 19.5 && v.scale > 0.5) { v.setScale(Math.max(0.5, v.scale * 0.85)); this.good = 0; } else if (avg < 17.2 && v.scale < 1 && ++this.good > 8 && this.scaleUps < 2) { this.scaleUps++; this.good = 0; v.setScale(Math.min(1, v.scale / 0.85)); }
  }
}

try { const g = new Game(); if (location.search.includes('debug')) { window.game = g; window.Bot = Bot; window.AudioRig = Audio; } } catch (e) { console.error(e); $('fail').style.display = 'grid'; $('boot').remove(); }
