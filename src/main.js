// Game director: owns the state machine and connects simulation, view, audio and UI.
import { remixMode, REMIX_OPEN, MODES, DAILY_MODS, dailyKey, weekKey, WEEKLY_MEDALS, MEDAL_NAMES, MEDAL_FLUX, EQUAL_MODES, LEVELS, DIFFS, levelMode, levelSeed, applyUpgrades, applyCraft, withDiff, bestKey, HAS_DIFF, fluxFor, UPGRADES, UP_COST, OD_TIERS } from './core/config.js';
import { hashString } from './core/rng.js';
import { Save } from './core/save.js';
import { Input } from './core/input.js';
import { Sim } from './game/sim.js';
import { Bot } from './game/bot.js';
import { WORLDS, WORLD_IDS } from './game/worlds.js';
import { FULL_PASS } from './audio/music.js';
import { JUMP, SLIDE, POWERS } from './game/generator.js';
import { Progression, ITEMS } from './game/progression.js';
import { View } from './render/view.js';
import { Audio } from './audio/audio.js';
import { Hud, fmt } from './ui/hud.js';
import { UI } from './ui/ui.js';
import { download, stamp } from './core/files.js';
import { Clips } from './core/clips.js';
import { Recorder, saveGhost, loadGhost, shareCode, readCode } from './game/ghost.js';
import { encodeCourse, decodeCourse, isCourseCode, customMode, verify, checkRows, CELLS, MAX_ROWS, MIN_ROWS } from './game/courses.js';
export const FILTERS = ['NONE', 'NOIR', 'SEPIA', 'ARCTIC', 'VAPOR', 'PUNCH', '8-BIT'];

const $ = (id) => document.getElementById(id);
const ATTRACT = { ...MODES.zen, id: 'attract', v0: 70, vMax: 70, gapScale: 1.2 };
// Controller feel per hazard: a light version as a moving hazard is telegraphed, a heavy one if it hits you.
const HAPTICS = {
  roller: [[0.3, 50, 30], [0.4, 50, 25], [0.55, 50, 20], [0.7, 70]], // rolling in, gathering speed
  pendulum: [[0.5, 160, 260], [0.5, 160]], // two slow swings
  drop: [[0.9, 90]], // one hard thud
  crusher: [[0.35, 380]], // a long grind
  laser: [[0.4, 35, 35], [0.4, 35, 35], [0.4, 35]], // a fast buzz
  strike: [[0.8, 260, 60], [0.4, 120]], // a beam slamming down
  popup: [[0.5, 60, 70], [0.5, 60]], mover: [[0.4, 90, 90], [0.4, 90]], // a double tap
};
const MENUS = ['menu', 'garage', 'stats', 'settings', 'bye', 'levels', 'upgrades', 'jukebox', 'ghosts', 'editor'];

const EVENT_NAMES = { rush: ['ORB RUSH', 'Grab every orb'], surge: ['SURGE', 'Double score. Stay clean'], boost: ['BOOST LANE', 'Hit every pad'], corkscrew: ['CORKSCREW', 'The road twists. Ride the spiral'], hyper: ['HYPERSPEED', '30% faster. Double score'], stampede: ['STAMPEDE', 'Heavy hazards. Double score'], blackout: ['BLACKOUT', 'The lights go out. Only hazards glow'], mirror: ['MIRROR WORLD', 'Left is right. Right is left'], flip: ['GRAVITY FLIP', 'The world turns over. Hold your line'], bridge: ['NARROW BRIDGE', 'Three lanes. Nowhere to hide'] };
class Game {
  constructor() {
    this.save = new Save(); this.prog = new Progression(this.save); this.audio = new Audio(); this.input = new Input();
    this.view = new View($('view')); this.hud = new Hud($('hud')); this.clips = new Clips(this.view.r.domElement, this.audio);
    this.ui = new UI($('ui'), {
      save: this.save, prog: this.prog, audio: this.audio, dailyInfo: () => this.daily(),
      remix: () => this.remix(), remixOpen: () => this.prog.levelOpen(REMIX_OPEN + 1),
      play: () => this.play(), restart: () => this.restart(), weeklyInfo: () => this.weekly(), rematch: () => this.rematch(), shareGhost: () => this.shareGhost(), ghosts: () => this.go('ghosts'), raceCode: () => this.raceCode(this.ui.root.querySelector('.gcode')?.value), hasGhost: () => !!this.lastGhost, raceSaved: (k) => this.raceGhost(this.save.data.ghosts[k]), playLevel: (i) => this.playLevel(+i), nextLevel: () => this.playLevel(this.result.level.next, this.level.diff),
      levelsOpen: () => { if (this.state === 'over') this.attract(); this.go('levels'); }, upgrades: () => this.go('upgrades'), buy: (id) => this.buy(id), resume: () => this.resume(), menu: () => this.menu(), finish: () => { this.ui.show(null); this.sim.alive = false; this.finish('RUN COMPLETE'); },
      garage: () => { this.attract(); this.showroom(); this.go('garage'); }, stats: () => this.go('stats'), settingsOpen: () => { this.back = this.state; this.state = 'settings'; this.ui.show('settings'); },
      jukebox: () => this.jukebox(), jukePlay: (id) => this.jukePlay(id), jukeNext: () => this.jukeNext(), jukeBoss: () => { this.juke.boss = !this.juke.boss; this.audio.music.boss = this.juke.boss; this.ui.refresh(); }, jukeAll: () => { this.juke.all = !this.juke.all; this.ui.refresh(); }, juke: () => this.juke, songOpen: (id) => this.songOpen(id),
      saveClip: () => this.saveClip(), clipsOn: () => this.clips.on, shareCourse: () => this.shareCourse(), courseable: () => { const f = this.info; return !!f && ['remix', 'endless', 'custom'].includes(f.kind); },
      editor: () => this.go('editor'), ed: () => this.ed, edCell: (v) => this.edCell(v), edRows: (v) => this.edRows(+v), edWorld: () => this.edWorld(), edDiff: () => this.edDiff(), edClear: () => this.edClear(), edTest: () => this.edTest(), edShare: () => this.edShare(),
      photo: () => this.photo(), photoSave: () => this.photoSave(), photoFilter: () => this.photoFilter(1), photoExit: () => this.photoExit(), photoInfo: () => this.view.photo,
      goBack: () => this.goBack(), back: () => this.goBack(), quit: () => this.quit(), settings: (k) => this.applySettings(k), equip: (c) => { this.equip(); this.preview(c); }, preview: (c) => this.preview(c),
    });
    this.state = 'menu'; this.slowmo = 1; this.slowT = 0; this.frames = []; this.scaleUps = 0; this.good = 0;
    this.input.onKey = (c, e) => this.key(c, e); this.input.onOverdrive = () => this.trigger();
    this.input.onMouseToggle = () => { const s = this.save.data.settings; s.mouse = !s.mouse; this.applySettings('mouse'); this.hud.banner(s.mouse ? 'MOUSE STEERING' : 'KEYBOARD STEERING', s.mouse ? 'Click jumps, right-click slides' : ''); };
    addEventListener('resize', () => this.view.resize());
    addEventListener('pointerdown', () => this.gesture(), true); addEventListener('keydown', () => this.gesture(), true);
    addEventListener('blur', () => this.pause()); document.addEventListener('visibilitychange', () => { if (document.hidden) this.pause(); this.audio.suspend(document.hidden); });
    document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; if (on) navigator.keyboard?.lock?.(['Escape']).catch(() => {}); else if (this.wantFS) { this.wantFS = false; this.save.data.settings.fullscreen = false; this.save.write(); if (this.state === 'settings') this.ui.refresh(); } });
    addEventListener('pointermove', (e) => { const ph = this.view.photo; if (this.state === 'photo' && ph && e.buttons & 1 && !e.target.closest?.('.pbar')) { ph.yaw -= e.movementX * 0.006; ph.pitch = Math.max(-0.12, Math.min(1.45, ph.pitch + e.movementY * 0.006)); } });
    addEventListener('wheel', (e) => { const ph = this.view.photo; if (this.state === 'photo' && ph) ph.dist = Math.max(1.6, Math.min(40, ph.dist * Math.exp(e.deltaY * 0.0012))); }, { passive: true });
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
    if (!k || ['quality', 'blur', 'bloom', 'shake', 'flash', 'fov', 'cb', 'calm'].includes(k)) { if (k === 'quality') { this.view.scale = 1; this.scaleUps = 0; } this.view.configure(s); }
    if (!k || ['master', 'music', 'sfx'].includes(k)) this.audio.setVolumes({ master: s.master, music: s.music, sfx: s.sfx });
    if (k === 'fullscreen') this.setFullscreen(s.fullscreen);
    if (k === 'dynamic' && !s.dynamic) this.view.setScale(1);
    this.view.post.u.uCRT.value = s.crt === false ? 0 : 1; this.audio.retro = s.retro !== false; this.input.mouseOn = s.mouse; this.input.sens = s.sens; this.input.rumbleOn = s.rumble !== false; $('fps').style.display = s.fps ? 'block' : 'none'; document.body.classList.toggle('calm', !!s.calm);
    if (k) { clearTimeout(this.saveT); this.saveT = setTimeout(() => this.save.write(), 200); }
  }
  equip() { const e = this.save.data.equipped; for (const c in e) if (!ITEMS[c].items[e[c]] || !this.prog.has(c, e[c])) e[c] = Object.keys(ITEMS[c].items)[0]; this.view.equip(e); if (this.audio.ready && this.audio.music.song && MENUS.includes(this.state)) this.startMenuMusic(false); }
  startMenuMusic(restart = true) { if (!this.audio.ready) return; const m = this.audio.music; m.setSong(this.save.data.equipped.env); m.muffle(false); m.start('menu', { restart }); }
  weekly() { const key = weekKey(), seed = hashString(`OVERDRIVE-WEEK-${key}`), mod = DAILY_MODS[(seed >>> 5) % DAILY_MODS.length]; return { key, seed, mod, world: WORLD_IDS[seed % WORLD_IDS.length], name: `${mod.name} WEEK`, desc: mod.desc }; }
  daily() { const key = dailyKey(), seed = hashString(`OVERDRIVE-${key}`), mod = DAILY_MODS[seed % DAILY_MODS.length]; return { key, seed, ...mod, mod }; }

  // ---- state ------------------------------------------------------------------
  attract() { this.view.victory = 0; this.clips?.end(); this.view.ghostState = null; this.hud.ghost(null); this.sim = new Sim({ ...ATTRACT }, (Math.random() * 1e9) | 0); this.sim.dist = 30; this.sim.boost = 0; this.bot = new Bot(); this.view.reset(); this.view.env.set(this.save.data.equipped.env); this.input.attach(null); this.hudOn(false); this.slowT = 0; }
  go(state) { this.state = state; this.ui.show(state); document.body.classList.remove('racing'); }
  menu() { const was = this.state; this.attract(); this.go('menu'); if (!['garage', 'stats', 'settings', 'bye'].includes(was) || !this.audio.music?.on) this.startMenuMusic(); }
  goBack() { if (this.state === 'jukebox') { this.audio.music && (this.audio.music.boss = false); this.attract(); this.go('menu'); this.startMenuMusic(); return; }
    if (this.state === 'garage') this.attract(); if (this.state === 'settings' && this.back === 'pause') { this.state = 'pause'; this.ui.show('pause', { zen: this.sim.mode.zen }); return; } this.go('menu'); if (this.audio.ready && !this.audio.music.on) this.startMenuMusic(); }
  hudOn(on) { $('hud').classList.toggle('show', on); }
  play() {
    const d = this.save.data, id = d.mode;
    if (id === 'levels') { this.playLevel(this.prog.nextLevel(d.levelDiff || 'medium')); return; } // picks itself; ALL LEVELS lists them
    if (id === 'daily') { const t = this.daily(); this.endless('daily', null, t.seed, d.equipped.env, d.ghosts[`D${t.key}`]); return; }
    if (id === 'weekly') { const t = this.weekly(); this.endless('weekly', null, t.seed, t.world, d.ghosts[`W${t.key}`]); return; }
    this.endless(id, HAS_DIFF.includes(id) ? d.levelDiff : null, (Math.random() * 2 ** 31) | 0, d.equipped.env, null);
  }
  endless(id, diff, seed, world, ghost) { // every mode but Levels; the Daily and Weekly stay equal for everyone
    const d = this.save.data, mode = { ...MODES[id] }; this.level = null;
    if (id === 'daily') this.daily().mod.apply(mode); else if (id === 'weekly') this.weekly().mod.apply(mode);
    else applyCraft(applyUpgrades(withDiff(mode, diff || 'medium'), d.up), d.equipped.craft);
    this.run(mode, seed, world, { kind: id === 'daily' || id === 'weekly' ? id : 'endless', id, diff: mode.diff || null, seed, world, key: id === 'daily' ? dailyKey() : id === 'weekly' ? weekKey() : null }, ghost);
  }
  playLevel(i, diff = this.save.data.levelDiff, ghost, from = null) {
    this.level = from === null ? { i, diff } : null; this.ui.lastLevel = i;
    this.run(applyCraft(applyUpgrades(levelMode(i, diff), this.save.data.up), this.save.data.equipped.craft), levelSeed(i), LEVELS[i].world, { kind: 'level', id: 'level', i, diff, practice: from }, from === null ? ghost ?? this.save.data.ghosts[`L${i}.${diff}`] : null);
    if (from !== null) { // practice: the autopilot flies you to the checkpoint, then hands over. No score, no stars
      const s = this.sim, b = new Bot(), to = s.mode.length * from; s.grace = 1e9; s.practice = true;
      while (s.dist < to && s.alive && !s.over) { b.update(s); s.update(1 / 60); s.events.length = 0; }
      s.grace = 1.5; s.p.mouse = null; this.view.env.set(s.world); this.env = s.world; if (this.audio.ready) this.audio.music.travel?.(s.world);
      this.hud.banner('PRACTICE', from ? `From ${Math.round(from * 100)}%. No score; a crash puts you back here` : 'No score; a crash puts you back at the start', 'event', '#5dff8a');
    }
  }
  practice(v) { const [i, f] = v.split(':').map(Number); this.playLevel(i, this.save.data.levelDiff || 'medium', null, f); }
  remix(rank = this.save.data.remix.rank || 0, seed = (Math.random() * 2 ** 31) >>> 0, fixed = null, diff = this.save.data.levelDiff) { // a new course from the levels' own parts
    const d = this.save.data, own = d.envs.filter((w) => WORLDS[w]), worlds = fixed || (own.length >= 3 ? own : WORLD_IDS), mode = applyCraft(applyUpgrades(remixMode(rank, seed, diff, worlds), d.up), d.equipped.craft);
    this.level = null; this.run(mode, seed, mode.course.world, { kind: 'remix', id: 'remix', rank, seed, diff, worlds, shared: !!fixed });
  }
  restart() { const f = this.info; if (f?.kind === 'custom') { this.playCustom(f.rows, f.world, f.diff); return; } if (f?.kind === 'remix') { if (f.shared) this.remix(f.rank, f.seed, f.worlds, f.diff); else this.remix(); return; } if (this.level) this.playLevel(this.level.i, this.level.diff, f?.raced); else if (f?.raced && f.kind === 'endless') this.endless(f.id, f.diff, f.seed, f.world, f.raced); else this.play(); }
  rematch() { const f = this.info, g = this.lastGhost; if (!f || !g) return; if (f.kind === 'level') this.playLevel(f.i, f.diff, g); else if (f.kind === 'endless') this.endless(f.id, f.diff, f.seed, f.world, g); else this.play(); }
  run(mode, seed, world, info = {}, ghost = null) {
    this.info = { ...info, raced: ghost || null }; this.rec = new Recorder(); this.ghost = ghost && this.save.data.settings.ghosts !== false ? loadGhost(ghost) : null; this.gs = {};
    if (this.ghost) this.view.ghost.setCraft(ghost.craft || 'vector'); this.view.ghostState = null; this.hud.ghost(null);
    this.medalN = 0; if (this.save.data.settings.clips !== false) this.clips.begin(); else this.clips.end();
    const d = this.save.data, id = mode.id, lv = this.level;
    this.sim = new Sim(mode, seed, world); this.view.victory = 0; if (this.audio.music) this.audio.music.boss = false; this.bot = null; this.state = 'play'; this.ui.show(null); document.body.classList.add('racing');
    const best = lv ? this.prog.levelBest(lv.i, lv.diff) : this.prog.bestFor(bestKey(id, mode.diff)); this.best = best.score; this.beaten = false; this.earned = []; this.checkT = 0; this.tickN = 11; this.slowT = 0; this.lastHint = null;
    this.env = world; if (!d.envs.includes(world)) d.envs.push(world);
    this.gateNear = 0; this.view.reset(); this.view.env.set(this.env); this.view.env.floor.u.uPB.value = best.dist > 60 ? best.dist : -1;
    this.hud.reset(this.sim, best.score); this.hud.update(this.sim, 1); this.hudOn(true); this.input.attach(this.sim);
    if (d.settings.mouse) try { document.documentElement.requestPointerLock?.()?.catch?.(() => {}); } catch { /* optional */ }
    this.view.fx.punch = 1.6; this.view.flash(this.view.env.target.a, 0.25); this.view.shake(0.35);
    if (this.audio.ready) { const m = this.audio.music; m.setSong(this.env); m.muffle(false); m.start(mode.zen ? 'zen' : 'game'); this.audio.launch(); }
    const vs = this.ghost ? `Race your ghost: ${fmt(ghost.score)}` : '';
    if (id === 'remix') { const c = mode.course; this.hud.banner(`REMIX  RANK ${mode.rank + 1}`, `${c.route.map((w) => WORLDS[w].name).join('  >  ')}${c.boss != null ? '  /  BOSS' : ''}`); return; }
    if (lv) this.hud.banner(LEVELS[lv.i].name, `LEVEL ${lv.i + 1}  ${DIFFS[lv.diff].name}  ${vs || LEVELS[lv.i].intro}`);
    else if (id === 'daily') this.hud.banner(this.daily().name, vs || this.daily().desc); else if (id === 'weekly') this.hud.banner('WEEKLY GAUNTLET', vs || `${this.weekly().mod.name}: ${this.weekly().desc}`); else this.hud.banner(mode.name, `${mode.diff ? `${DIFFS[mode.diff].name}  ` : ''}${vs || (best.score ? `Beat ${fmt(best.score)}` : '')}`);
  }
  pause() { if (this.state !== 'play') return; this.state = 'pause'; this.clips.hold(true); this.input.clear(); this.input.sim = null; this.ui.show('pause', { zen: this.sim.mode.zen }); document.body.classList.remove('racing'); document.exitPointerLock?.(); if (this.audio.ready) this.audio.music.muffle(true); }
  resume() { // ease back in at part speed, so there is no countdown to sit through
    if (this.state !== 'pause') return; this.state = 'play'; this.clips.hold(false); this.ui.show(null); this.input.attach(this.sim); document.body.classList.add('racing'); this.slow(0.6, 0.35);
    if (this.save.data.settings.mouse) try { document.documentElement.requestPointerLock?.()?.catch?.(() => {}); } catch { /* optional */ }
    if (this.audio.ready) this.audio.music.muffle(false);
  }
  // ---- photo mode: from the pause menu, or P while racing -----------------------------------------
  async saveClip() {
    if (!this.clips.on) { this.hud.toast('CLIPS ARE OFF', this.clips.supported ? 'Turn them on in Settings, under Replays' : 'This browser cannot record video'); return; }
    const secs = await this.clips.save(); if (secs) { this.hud.toast('CLIP SAVED', `The last ${secs} seconds, in your downloads folder`); if (this.audio.ready) this.audio.unlock(); }
  }
  photo() {
    if (this.state === 'play') this.pause(); if (this.state !== 'pause') return;
    this.state = 'photo'; this.hudOn(false); this.view.photo = { yaw: 0.35, pitch: 0.22, dist: 6.5, fov: 50, roll: 0, filter: this.view.post.u.uFilter.value };
    this.ui.show('photo');
  }
  photoExit() { this.ui.root.classList.remove('hidden'); this.view.photo = null; this.view.post.u.uFilter.value = 0; this.hudOn(true); this.state = 'pause'; this.ui.show('pause', { zen: this.sim.mode.zen }); }
  photoFilter(d) { const ph = this.view.photo; ph.filter = (ph.filter + d + FILTERS.length) % FILTERS.length; this.view.post.u.uFilter.value = ph.filter; this.ui.refresh(); }
  async photoSave() { const b = await this.view.snap(); if (b) { download(b, `overdrive-photo-${stamp()}.png`); this.ui.photoSaved(); if (this.audio.ready) this.audio.unlock(); } }
  photoKey(c, e) { // arrows and WASD orbit while held (see photoTick); a pad's d-pad arrives as single presses
    const ph = this.view.photo, pad = !e?.type;
    if (c === 'Enter' || c === 'Space' || c === 'NumpadEnter') { this.photoSave(); return true; }
    if (c === 'KeyF') { this.photoFilter(1); return true; } if (c === 'KeyH') { this.ui.root.classList.toggle('hidden'); return true; }
    if (pad) { const k = { ArrowLeft: [0.12, 0], ArrowRight: [-0.12, 0], ArrowUp: [0, 0.08], ArrowDown: [0, -0.08] }[c]; if (k) { ph.yaw += k[0]; ph.pitch = Math.max(-0.12, Math.min(1.45, ph.pitch + k[1])); } }
    return true;
  }
  photoTick(dt) {
    const ph = this.view.photo, h = this.input.held, k = (a) => a.some((c) => h.has(c)) ? dt : 0;
    ph.yaw += (k(['KeyA', 'ArrowLeft']) - k(['KeyD', 'ArrowRight'])) * 1.6;
    ph.pitch = Math.max(-0.12, Math.min(1.45, ph.pitch + (k(['KeyW', 'ArrowUp']) - k(['KeyS', 'ArrowDown'])) * 1.1));
    ph.dist = Math.max(1.6, Math.min(40, ph.dist * Math.exp((k(['KeyE']) - k(['KeyQ'])) * 1.4)));
    ph.roll += (k(['KeyX']) - k(['KeyZ'])) * 0.8; ph.fov = Math.max(20, Math.min(100, ph.fov + (k(['KeyV']) - k(['KeyC'])) * 30));
  }
  // ---- ghosts -------------------------------------------------------------------------------------
  ghostResult() { // how this run went against the ghost it raced
    const g = this.ghost, s = this.sim; if (!g) return null; const m = g.meta;
    if (s.mode.length) { const won = s.finished && (!m.finished || s.time < m.time); return { won, text: s.finished && m.finished ? `${won ? 'You beat' : 'Lost to'} your ghost by ${Math.abs(s.time - m.time).toFixed(2)} s` : won ? 'Your ghost never made the finish' : 'Your ghost made it further' }; }
    if (s.mode.limit) { const won = s.score > m.score; return { won, text: `${won ? 'You beat' : 'Lost to'} your ghost by ${fmt(Math.abs(s.score - m.score))} points` }; }
    const won = s.dist > g.finalDist; return { won, text: `${won ? 'You outlasted' : 'Your ghost outlasted'} ${won ? 'your ghost' : 'you'} by ${fmt(Math.abs(s.dist - g.finalDist))} m` };
  }
  keepGhost(run, cause) { // this run becomes a ghost: always for a rematch, and saved when it is your best on that course
    const f = this.info, s = this.sim, d = this.save.data; if (!f?.kind || f.kind === 'remix' || s.mode.zen) { this.lastGhost = null; return; }
    const meta = { v: 1, kind: f.kind, id: f.id, diff: f.diff, seed: f.seed, world: f.world, i: f.i, key: f.key, craft: d.equipped.craft, score: run.score, dist: Math.floor(s.dist), time: +s.time.toFixed(2), finished: s.finished || cause === 'TIME UP' };
    const g = this.lastGhost = saveGhost(meta, this.rec);
    const key = f.kind === 'custom' || f.kind === 'remix' ? null : f.kind === 'level' ? (s.finished ? `L${f.i}.${f.diff}` : null) : f.kind === 'daily' ? `D${f.key}` : f.kind === 'weekly' ? `W${f.key}` : `E${f.id}.${f.diff || 'medium'}`;
    if (key && (!d.ghosts[key] || run.score > d.ghosts[key].score)) d.ghosts[key] = g;
    for (const k of Object.keys(d.ghosts)) if ((k[0] === 'D' && k !== `D${dailyKey()}`) || (k[0] === 'W' && k !== `W${weekKey()}`)) delete d.ghosts[k]; // old Dailies and Weeklies expire
  }
  async shareGhost() {
    const g = this.lastGhost; if (!g) return; let code = '', copied = false;
    try { code = await shareCode(g); await navigator.clipboard.writeText(code); copied = true; } catch { /* clipboard refused: the code is shown to copy by hand */ }
    this.ui.showCode(code, copied);
  }
  async raceCode(text) {
    if (isCourseCode(text)) { try { this.playCourse(decodeCourse(text)); } catch (e) { this.ui.codeError(e.message); } return; }
    try { this.raceGhost(await readCode(text)); } catch (e) { this.ui.codeError(e.message); }
  }
  playCourse(c) { // a course code: the same course on any copy of the game
    if (c.kind === 'remix') this.remix(c.rank, c.seed, c.worlds, c.diff);
    else if (c.kind === 'endless') this.endless(c.id, c.diff, c.seed, c.world);
    else this.playCustom(c.rows, c.world, c.diff);
  }
  // ---- the course editor: rows of hazards on a five-lane grid, checked for a way through before it can be shared
  get ed() { const d = this.save.data; if (!d.editor || !Array.isArray(d.editor.rows)) d.editor = { rows: Array(16).fill('.....'), world: 'meridian', diff: 'medium' }; return d.editor; }
  edDone(msg = '') { this.ed.msg = msg; this.save.write(); this.ui.refresh(); }
  edCell(v) { const [r, l] = v.split(':').map(Number), e = this.ed, row = [...e.rows[r]]; row[l] = CELLS[(CELLS.indexOf(row[l]) + 1) % CELLS.length]; e.rows[r] = row.join(''); e.code = null; this.edDone(); }
  edRows(n) { const e = this.ed; if (n > 0) for (let i = 0; i < n && e.rows.length < MAX_ROWS; i++) e.rows.push('.....'); else e.rows.splice(Math.max(MIN_ROWS, e.rows.length + n)); e.code = null; this.edDone(); }
  edWorld() { const e = this.ed, own = this.save.data.envs.filter((w) => WORLDS[w]), list = own.length ? own : ['meridian'], i = list.indexOf(e.world); e.world = list[(i + 1) % list.length]; e.code = null; this.edDone(); }
  edDiff() { const e = this.ed, o = ['easy', 'medium', 'hard']; e.diff = o[(o.indexOf(e.diff) + 1) % 3]; e.code = null; this.edDone(); }
  edClear() { const e = this.ed; e.rows = e.rows.map(() => '.....'); e.code = null; this.edDone(); }
  edTest() { const e = this.ed, c = checkRows(e.rows); if (!c.ok) { this.edDone(c.filled < 3 ? 'Place hazards in at least three rows first.' : `Row ${c.bad[0] + 1} has no way through. Open a lane.`); return; } this.playCustom(e.rows, e.world, e.diff); }
  async edShare() {
    const e = this.ed, c = checkRows(e.rows); if (!c.ok) { this.edDone(c.filled < 3 ? 'Place hazards in at least three rows first.' : `Row ${c.bad[0] + 1} has no way through. Open a lane.`); return; }
    const v = verify(e.rows, e.world, e.diff); if (!v.ok) { this.edDone('The autopilot could not find a clean way through. Give it more room.'); return; }
    e.code = encodeCourse({ kind: 'custom', world: e.world, diff: e.diff, rows: e.rows }); let copied = false; try { await navigator.clipboard.writeText(e.code); copied = true; } catch { /* shown below to copy by hand */ }
    this.edDone(`Checked: the autopilot drove it clean. ${copied ? 'Code copied.' : 'Copy the code below.'} A friend pastes it in GHOSTS.`);
  }
  playCustom(rows, world, diff = 'medium') {
    const mode = applyCraft(applyUpgrades(customMode(rows, world, diff), this.save.data.up), this.save.data.equipped.craft);
    this.level = null; this.run(mode, 7, world, { kind: 'custom', id: 'custom', rows, world, diff });
  }
  courseCode() { const f = this.info; if (!f) return null; return encodeCourse(f.kind === 'remix' ? { kind: 'remix', rank: f.rank, seed: f.seed, diff: f.diff, worlds: f.worlds } : f); }
  async shareCourse() {
    const code = this.courseCode(); if (!code) return; let copied = false;
    try { await navigator.clipboard.writeText(code); copied = true; } catch { /* the code is shown to copy by hand */ }
    this.ui.showCode(code, copied, true);
  }
  raceGhost(g) { // start the course a ghost was recorded on, with the ghost alongside
    if (!g) return; const d = this.save.data;
    if (g.kind === 'level') { if (!LEVELS[g.i] || !DIFFS[g.diff]) { this.ui.codeError('That level is not in this version of the game'); return; } this.playLevel(g.i, g.diff, g); return; }
    if (g.kind === 'daily') { if (g.key !== dailyKey()) { this.ui.codeError(`That ghost raced the Daily of ${g.key}. Daily courses change every day`); return; } d.mode = 'daily'; this.endless('daily', null, this.daily().seed, d.equipped.env, g); return; }
    if (g.kind === 'weekly') { if (g.key !== weekKey()) { this.ui.codeError(`That ghost raced the Weekly Gauntlet of ${g.key}. It changes every week`); return; } this.endless('weekly', null, this.weekly().seed, this.weekly().world, g); return; }
    if (!MODES[g.id] || !WORLDS[g.world]) { this.ui.codeError('That code is from a mode this version does not have'); return; }
    this.endless(g.id, g.diff, g.seed >>> 0, g.world, g);
  }
  slow(to, secs) { this.slowmo = to; this.slowT = this.slowDur = secs; }
  trigger() { if (this.state === 'play' && !this.sim.overdrive() && this.sim.od <= 0) { this.hud.bump('odl'); } }
  finish(cause) { // the run is settled immediately; the screen follows after the explosion
    if (this.info?.practice != null) { this.input.attach(null); this.state = 'dying'; this.dyingT = cause === 'LEVEL COMPLETE' ? 2.8 : 0.9; this.practiceEnd = cause; return; } // practice keeps no records
    const sim = this.sim, run = this.prog.snapshot(sim, this.env, true), vs = this.ghostResult(); run.ghostBeat = !!vs?.won;
    let remix = null; if (sim.mode.id === 'remix' && !this.info.shared) { const d = this.save.data, rank = sim.mode.rank, ok = sim.finished; remix = { rank, ok, len: sim.mode.length, bonus: ok ? 100 * (rank + 1) : 0 }; d.remix = { rank: ok ? rank + 1 : 0, best: Math.max(d.remix.best || 0, ok ? rank + 1 : 0) }; run.remixStreak = ok ? rank + 1 : 0; run.diff = sim.mode.diff; }
    const before = this.prog.check(run); this.earned.push(...before);
    const level = this.level ? this.prog.commitLevel(run, this.level, sim) : null, res = level ? { isBest: level.isBest, previous: level.previous } : this.prog.commit(run);
    if (level) this.earned.push(...this.prog.check({ ...run, orbs: 0 })); // level records can complete achievements (the run's orbs are in the totals now)
    const flux = fluxFor(run) + (level ? level.bonus : 0) + (res.medalFlux || 0) + (remix?.bonus || 0); this.save.data.flux += flux;
    { const d = this.save.data; if (sim.mode.id !== 'attract') { d.history.push([new Date().toISOString().slice(0, 10), sim.mode.id, run.score, Math.floor(sim.dist)]); if (d.history.length > 200) d.history.splice(0, d.history.length - 200);
      for (const [w, m] of Object.entries(sim.stats.wd || {})) d.worldDist[w] = (d.worldDist[w] || 0) + Math.round(m); } }
    this.keepGhost(run, cause); this.save.write();
    this.result = { run, res, unlocked: this.earned, next: this.prog.next(run), cause, flux, level, vs, remix, info: this.info };
    this.input.attach(null); this.state = 'dying'; this.dyingT = this.sim.over || cause === 'RUN COMPLETE' ? 0.3 : 0.5; document.exitPointerLock?.();
  }
  showOver() {
    if (this.practiceEnd) { const f = this.info, again = this.practiceEnd === 'CRASHED'; this.practiceEnd = null; if (again) { this.playLevel(f.i, f.diff, null, f.practice); return; } this.hudOn(false); this.attract(); this.go('levels'); this.startMenuMusic(); return; }
    this.state = 'over'; this.hudOn(false); document.body.classList.remove('racing'); this.ui.show('over', this.result); this.ui.animateOver();
    if (this.audio.ready) { const m = this.audio.music; m.start('menu'); m.muffle(false); if (this.result.res.isBest) this.audio.best(); else if (this.result.unlocked.length) this.audio.unlock(); }
  }
  buy(id) {
    const d = this.save.data, l = d.up[id] | 0, cost = UP_COST[l];
    if (l >= 5 || d.flux < cost) { this.audio.back(); return false; }
    d.flux -= cost; d.up[id] = l + 1; this.save.write(); this.audio.unlock(); this.ui.refresh(); return true;
  }
  // ---- jukebox: every world's song, unlocked by visiting the world ---------------------------------
  songOpen(id) { return id === 'meridian' || this.save.data.envs.includes(id); }
  jukebox() { const e = this.save.data.equipped.env; this.juke = { id: null, boss: false, all: true }; this.attract(); this.go('jukebox'); this.jukePlay(this.songOpen(e) ? e : 'meridian'); }
  jukePlay(id) {
    if (!this.songOpen(id)) return; this.juke.id = id; this.view.env.set(id);
    if (this.audio.ready) { const m = this.audio.music; m.setSong(id); m.boss = this.juke.boss; m.muffle(false); m.start('game'); }
    this.ui.refresh();
  }
  jukeNext() { const open = WORLD_IDS.filter((w) => this.songOpen(w)), i = open.indexOf(this.juke.id); this.jukePlay(open[(i + 1) % open.length]); }
  jukeTick() {
    const m = this.audio.ready && this.audio.music; if (!m || !this.juke?.id) return;
    if (m.song !== null && m.step >= FULL_PASS) { if (this.juke.all) { this.jukeNext(); return; } m.step = 0; }
    this.ui.jukeTick(m.step / FULL_PASS, (m.step * 15) / m.tempo, (FULL_PASS * 15) / m.tempo, m.pulse());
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
  key(c, e) {
    const s = this.state;
    if (c === 'F11') return true;
    if (s === 'photo') { if (c === 'Escape') { this.ui.root.classList.remove('hidden'); this.photoExit(); return true; } return this.photoKey(c, e); }
    if (c === 'KeyP' && s === 'play') { this.photo(); return true; }
    if (c === 'Escape') { if (s === 'play') this.pause(); else if (s === 'pause') this.resume(); else if (s === 'over') { if (this.level) this.ui.act('levelsOpen'); else this.menu(); } else if (['garage', 'stats', 'settings', 'bye', 'levels', 'upgrades', 'jukebox', 'ghosts'].includes(s)) { this.audio.back(); this.goBack(); } return true; }
    if (c === 'KeyR' && ['over', 'dying', 'pause'].includes(s)) { this.restart(); return true; }
    if (c === 'KeyG' && s === 'over' && this.lastGhost) { this.rematch(); return true; }
    if (c === 'KeyC' && ['play', 'pause', 'dying', 'over'].includes(s)) { this.saveClip(); return s !== 'play'; }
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
        case 'hit': a.collide(); break; case 'ghost': a.ghost(); break; case 'death': a.death(); break; case 'shield': a.shield(); break; case 'perfect': a.perfect(); break; case 'event': a.sector(); break; case 'stretch': a.sector(); a.perfect(); break; case 'eventEnd': if (e.ok) a.unlock(); break; case 'pad': a.pad(); break; case 'power': a.power(e.kind); break; case 'bubble': a.bubble(); break; case 'powerEnd': a.powerEnd(); break; case 'bossIn': a.bossIn(); a.music.boss = true; a.music.rage = false; break; case 'bossRage': a.bossIn(); a.music.rage = true; break; case 'clutch': a.perfect(); a.unlock(); break; case 'repair': a.shield(); break; case 'comboClear': a.unlock(); break; case 'finish': a.music.boss = false; break; case 'strike': a.strike(); break; case 'bossDown': a.bossDown(); a.music.boss = false; a.music.rage = false; break; case 'bossEscape': a.odend(); a.music.boss = false; a.music.rage = false; break; case 'portal': a.portal(); a.music.travel(e.world); break;
      }
      switch (e.type) {
        case 'orb': if (e.prism) h.pop('PRISM', `+${fmt(e.pts)}`, sx, sy, 'prism'); break;
        case 'near': h.pop(e.streak > 1 ? `NEAR MISS x${e.streak}` : 'NEAR MISS', `+${fmt(e.pts)}`, sx + e.side * innerWidth * 0.06, sy, 'near'); break;
        case 'mult': if (e.up) h.bump('mult'); break;
        case 'ready': if (!sim.mode.zen) h.pop('OVERDRIVE READY', this.input.pad ? 'PRESS X' : 'PRESS E', innerWidth / 2, innerHeight * 0.62, 'odready'); this.input.rumble(0.4, 140); break;
        case 'perfect': h.pop('PERFECT', `+${fmt(e.pts)}`, innerWidth / 2, innerHeight * (h.bannerOn() ? 0.44 : 0.3), 'perfect'); break;
        case 'risk': h.banner('RISK LANE', 'Gold lane: triple orbs. Jump and duck all the way', 'event', '#ffc93a'); break;
        case 'comboClear': h.banner(`${e.name} CLEARED`, `+${fmt(e.pts)}`, 'event', '#ffd45c'); break;
        case 'clutch': h.banner('CLUTCH!', `Full combo perfect  +${fmt(e.pts)}`, 'od', '#ffd45c'); this.slow(0.25, 1.1); break;
        case 'repair': h.pop('SHIELD REPAIRED', '', innerWidth / 2, innerHeight * 0.62, 'odready'); break;
        case 'bossIn': h.banner('WARNING', `${e.boss.name} APPROACHING`, 'boss', '#ff3b5c'); break;
        case 'bossRage': h.banner(`${e.boss.name} ENRAGED`, 'PHASE TWO: TWIN BEAMS', 'boss', '#ff3018'); break;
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
        case 'hit': this.tally(e); h.pop(e.penalty ? `-${e.penalty} SECONDS` : 'SHIELD DOWN', e.lost > 5 ? `${e.lost} combo lost` : '', innerWidth / 2, innerHeight * 0.36, 'bad'); break;
        case 'portal': this.enterWorld(e); break;
        case 'shield': h.pop('SHIELD RESTORED', '', innerWidth / 2, innerHeight * 0.4, 'small'); break;
        case 'death': this.tally(e); this.slow(0.4, 0.3); this.finish('CRASHED'); break;
        case 'timeup': a.ready && (a.music.stop(0.6), a.sector()); this.finish('TIME UP'); this.coast(); break;
        case 'finish': if (a.ready) { a.perfect(); a.portal(); } h.banner('FINISH', '', 'world', WORLDS[sim.world].tint); this.finish('LEVEL COMPLETE'); this.coast(); this.view.victory = 0.001; this.dyingT = 2.8; break; // a victory lap round the craft before the results
      }
      switch (e.type) { // controller vibration
        case 'hit': this.input.pattern(HAPTICS[e.o?.type] ? HAPTICS[e.o.type].map(([s, ms, g]) => [Math.min(1, s * 1.6), ms * 1.3, g]) : [[0.7, 220]]); break;
        case 'warn': if (HAPTICS[e.o.type]) this.input.pattern(HAPTICS[e.o.type].map(([s, ms, g]) => [s * 0.45, ms, g])); break; case 'death': this.input.rumble(1, 450); break; case 'overdrive': this.input.rumble(0.45, 350); break;
        case 'near': this.input.rumble(0.18, 70); break; case 'pad': this.input.rumble(0.3, 90); break; case 'power': this.input.rumble(0.35, 120); break; case 'bubble': this.input.rumble(0.6, 200); break; case 'strike': this.input.rumble(0.5, 120); break; case 'clutch': this.input.rumble(0.7, 300); break; case 'repair': this.input.rumble(0.4, 160); break; case 'bossRage': this.input.rumble(0.9, 450); break; case 'bossDown': this.input.rumble(1, 600); break; case 'portal': case 'finish': this.input.rumble(0.4, 220); break; case 'scrape': this.input.rumble(0.14, 60); break;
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
    if (s.portal.finish || s.portal.leg) { this.hud.gate(null); return; }
    this.hud.gate(near ? s.portal.worlds.map((w) => WORLDS[w]) : null, s.portalSide);
    if (ds < s.speed * 1.1 && this.gateNear !== s.sector) { this.gateNear = s.sector; if (this.audio.ready) this.audio.approach(); }
  }
  tally(e) { const k = this.save.data.killers, t = e.o?.type || 'block'; k[t] = (k[t] || 0) + 1; } // which hazards hit you, for the stats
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
    const gs = s === 'play' || s === 'dying' ? Math.min(1, Math.max(0.7, this.save.data.settings.speed ?? 1)) : 1; // accessibility: the whole game runs slower
    const dt = s === 'pause' || s === 'photo' || (s === 'settings' && this.back === 'pause') ? 0 : raw * k * gs;
    if (s === 'photo') this.photoTick(raw);
    if (dt > 0) {
      if (this.bot) this.bot.update(sim); else if (s === 'play') this.input.update(raw);
      if (sim.alive) sim.update(dt);
      else { sim.speed *= Math.exp(-dt * 1.6); sim.dist += sim.speed * dt; sim.gen.ensure(sim.dist + 340); sim.gen.prune(sim.dist - 16); } // wreckage coasts to a halt
      if (MENUS.includes(s) && sim.od <= 0 && sim.dist > 60000) { this.attract(); if (s === 'garage') this.showroom(); }
    }
    this.events();
    if (this.state === 'play') this.live(raw);
    if (s === 'garage') this.showcase(raw); else this.demoT = 0;
    if (s === 'jukebox') this.jukeTick();
    if (this.state === 'dying' && (this.dyingT -= raw) <= 0) this.showOver();
    if (this.view.bolt) { if (this.audio.ready) this.audio.thunder(this.view.bolt); this.view.bolt = 0; }

    const run = this.state === 'play', spd = Math.min(1, Math.max(0, (sim.speed - 40) / 75));
    const heat = sim.mode.heat || 0, intensity = !run ? 0.1 : sim.stretch ? 1 : Math.min(1, sim.dist / 5200 + (sim.mult - 1) * 0.055 + 0.04 + heat * 0.35 + (sim.hyper || sim.surge ? 0.25 : 0));
    const juke = this.state === 'jukebox';
    this.audio.update({ running: run || this.state === 'dying', speed: run ? spd : juke ? 0.55 : 0.1, od: juke ? 0 : sim.odBlend, intensity: juke ? 0.88 : intensity });
    const beat = this.audio.ready && this.audio.music.on ? this.audio.music.pulse() : 0;
    const mode = ['play', 'pause', 'photo', 'dying', 'over'].includes(this.state) || (this.state === 'settings' && this.back === 'pause') ? 'game' : this.state === 'garage' ? 'garage' : 'menu';
    this.view.update(dt, raw, sim, { mode, beat, intensity }); this.view.render(); this.clips?.frame(raw);
  }
  live(dt) {
    const sim = this.sim; this.hud.update(sim, dt); this.hints(); this.gate(); this.rec?.tick(sim);
    if (this.ghost) { const g = this.ghost.at(sim.time, this.gs); g.final = this.ghost.finalDist; g.finished = this.ghost.meta.finished; this.view.ghostState = g; this.hud.ghost(g, sim); }
    if (sim.mode.id === 'weekly' && this.medalN < 3 && sim.dist >= WEEKLY_MEDALS[this.medalN]) { const k = this.medalN++; this.hud.banner(MEDAL_NAMES[k], `${fmt(WEEKLY_MEDALS[k])} m  +${fmt(MEDAL_FLUX[k])} FLUX once this week`, 'event', ['#e09a5a', '#d8e2f0', '#ffd45c'][k]); if (this.audio.ready) this.audio.unlock(); }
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
