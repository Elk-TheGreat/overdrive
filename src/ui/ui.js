// Menu screens. Each screen is a template plus a few actions; main.js supplies the callbacks.
import { CIRCUITS, WEEKLY_MEDALS, MEDAL_NAMES, MEDAL_FLUX, MODES, MODE_ORDER, LEVELS, DIFFS, DIFF_ORDER, UPGRADES, UP_COST, OD_TIERS, HAS_DIFF, ENDLESS_DIFF, bestKey, withDiff } from '../core/config.js';
const MENU_MODES = [...MODE_ORDER, 'levels'];
const DCOL = { easy: '#46ff9c', medium: '#ffd45c', hard: '#ff3b5c' };
import { ACHIEVEMENTS, ITEMS, PAINTS, unlockedBy } from '../game/progression.js';
import { QUALITY } from '../render/view.js';
import { SONG_NAMES, SONGS } from '../audio/music.js';
import { WORLDS, WORLD_IDS } from '../game/worlds.js';
import { fmt } from './hud.js';
import { WORLD_RANKS, CRAFT_RANKS, VARIANTS, VARIANT_ORDER, LOOK_RANK, EXHAUSTS, DECALS, POSES, RANK_NAMES, rankOf, lookOf } from '../game/mastery.js';
import { checkSegs, isEventRow, ROW_EVENTS, CELL_NAMES, MAX_ROWS, MIN_ROWS, MAX_SEGS } from '../game/courses.js';

const GLYPH = {
  O: 'M19 7H53V60L41 73H7V20Z', V: 'M5 0L30 71L55 0', E: 'M56 7H7V73H56M9 40H46', R: 'M7 80V7H42L53 18V35L44 45H9M33 45L54 80',
  D: 'M7 7H39L53 21V59L39 73H7Z', I: 'M7 0V80',
};
export function logo() {
  let x = 0, out = '';
  [...'OVERDRIVE'].forEach((c, i) => { const w = c === 'I' ? 14 : 60; out += `<path d="${GLYPH[c]}" transform="translate(${x} 0)" stroke="url(#${i < 4 ? 'lg1' : 'lg2'})"/>`; x += w + 13; });
  return `<svg class="logo" viewBox="-70 -6 690 92" role="img" aria-label="OVERDRIVE"><defs>
    <linearGradient id="lg1" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#7defff"/></linearGradient>
    <linearGradient id="lg2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset="0" stop-color="#ff8fcf"/><stop offset=".5" stop-color="#ff2f9a"/><stop offset="1" stop-color="#8a3dff"/></linearGradient>
    <mask id="cut" maskUnits="userSpaceOnUse" x="-80" y="-10" width="760" height="110"><rect x="-80" y="-10" width="760" height="110" fill="#fff"/><g fill="#000"><rect class="slit" x="-80" y="52" width="760" height="3.4"/><rect x="-80" y="61" width="760" height="2.2"/></g></mask></defs>
    <g transform="skewX(-14)" mask="url(#cut)"><g fill="none" stroke-width="14" stroke-linejoin="miter">${out}</g></g>
    <g transform="skewX(-14)" class="dash"><rect x="-52" y="18" width="46" height="5" fill="#19e3ff"/><rect x="-30" y="32" width="26" height="5" fill="#fff"/><rect x="-62" y="67" width="54" height="5" fill="#ff2f9a"/></g></svg>`;
}

const tclock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const SETTINGS = [
  ['GRAPHICS', [
    ['quality', 'Quality', 'pick', Object.keys(QUALITY).map((k) => [k, QUALITY[k].name])],
    ['dynamic', 'Adaptive resolution', 'bool'], ['bloom', 'Bloom', 0, 1], ['blur', 'Motion blur', 0, 1], ['fov', 'Field of view', 55, 95], ['fullscreen', 'Fullscreen', 'bool'], ['fps', 'Show frame rate', 'bool'], ['cinema', 'Cinematic camera moves', 'bool'], ['seasonal', 'Seasonal touches (Halloween, December snow, New Year)', 'bool']]],
  ['ACCESSIBILITY', [['cb', 'Colour-blind hazard symbols', 'bool'], ['calm', 'Reduced flashing', 'bool'], ['shake', 'Camera shake', 0, 1], ['flash', 'Screen flashes', 0, 1], ['speed', 'Game speed', 0.7, 1], ['assist', 'One-button assist: steering is done for you, one button jumps or slides', 'bool'], ['cues', 'Audio cues: hazards sound from their direction', 'bool'], ['hc', 'High contrast: hazards bright, scenery faded', 'bool']]],
  ['RETRO', [['crt', 'CRT scanlines', 'bool'], ['retro', 'Chiptune sound effects', 'bool']]],
  ['AUDIO', [['master', 'Master', 0, 1], ['music', 'Music', 0, 1], ['sfx', 'Effects', 0, 1], ['announcer', 'Announcer voice', 'bool']]],
  ['REPLAYS', [['ghosts', 'Race against your ghosts', 'bool'], ['clips', 'Keep the last 15 seconds for clips (C)', 'bool']]],
  ['CONTROLS', [['mouse', 'Mouse steering', 'bool'], ['sens', 'Mouse sensitivity', 0.4, 2], ['rumble', 'Controller vibration', 'bool'], ['binds', 'Keys and controller buttons', 'link', 'bindsOpen']]],
];
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const big = (s) => (s >= 3600 ? `${(s / 3600).toFixed(1)} h` : `${Math.floor(s / 60)} min`);

export class UI {
  constructor(root, api) {
    this.root = root; this.api = api; this.screen = null; this.cat = 'paint'; this.stab = 'records';
    root.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b) this.act(b.dataset.act, b.dataset.v, b); });
    root.addEventListener('mouseover', (e) => { const b = e.target.closest('.nav'); if (b && b !== this.sel) this.select(b); });
    root.addEventListener('input', (e) => { if (e.target.dataset.set) this.slider(e.target); });
  }
  get d() { return this.api.save.data; }
  show(name, data) {
    this.screen = name; this.data = data; this.root.dataset.screen = name || '';
    this.root.innerHTML = name ? `<div class="screen s-${name}">${this[name](data)}</div>` : '';
    this.sel = null;
    const first = this.root.querySelector('.nav.first') || this.root.querySelector('.nav'); if (first) { this.select(first, true); first.scrollIntoView({ block: 'nearest' }); }
  }
  refresh(keep) { const s = this.sel?.dataset, at = this.root.querySelector('.scroll')?.scrollTop; this.show(this.screen, this.data); this.root.firstChild?.classList.add('still'); const sc = this.root.querySelector('.scroll'); if (sc && at) sc.scrollTop = at; if (s && keep !== false) { const m = [...this.root.querySelectorAll('.nav')].find((n) => n.dataset.act === s.act && n.dataset.v === s.v && n.dataset.set === s.set); if (m) this.select(m, true); } }
  select(n, quiet) { if (this.sel) this.sel.classList.remove('sel'); this.sel = n; n.classList.add('sel'); if (!quiet) { this.api.audio.hover(); } }

  // ---- keyboard navigation: nearest control in the pressed direction
  key(code) {
    if (!this.screen) return false;
    const dir = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] }[code];
    if (dir && this.sel) {
      if (dir[0] && this.sel.matches('input')) { const i = this.sel; i.value = +i.value + dir[0] * (i.max - i.min) * 0.05; this.slider(i); return true; }
      const r = this.sel.getBoundingClientRect(), cx = r.x + r.width / 2, cy = r.y + r.height / 2; let best = null, bd = 1e9;
      for (const n of this.root.querySelectorAll('.nav')) {
        if (n === this.sel) continue; const q = n.getBoundingClientRect(), dx = q.x + q.width / 2 - cx, dy = q.y + q.height / 2 - cy, along = dx * dir[0] + dy * dir[1], off = Math.abs(dx * dir[1]) + Math.abs(dy * dir[0]);
        if (along > 4 && along + off * (dir[0] ? 4 : 0.6) < bd && (!dir[0] || off < 40)) { bd = along + off * (dir[0] ? 4 : 0.6); best = n; }
      }
      if (best) { this.select(best); best.scrollIntoView({ block: 'nearest' }); } return true;
    }
    if ((code === 'Enter' || code === 'Space' || code === 'NumpadEnter') && this.sel) { if (this.screen === 'over' && performance.now() - this.shownAt < 200) return true; if (!this.sel.matches('input')) this.sel.click(); return true; }
    return false;
  }
  act(a, v, el) {
    const api = this.api, au = api.audio;
    if (a !== 'play' && a !== 'resume' && a !== 'restart') (a === 'back' || a === 'menu' ? au.back() : au.click());
    if (a === 'mode') { if (this.d.mode === v) { api.play(); return; } this.d.mode = v; api.save.write(); this.refresh(); }
    else if (a === 'cat') { this.cat = v; api.prog.markSeen(v); api.save.write(); this.refresh(); api.preview(v); }
    else if (a === 'equip') { if (api.prog.has(this.cat, v)) { this.d.equipped[this.cat] = v; api.save.write(); api.equip(this.cat); this.refresh(); } else { el.classList.remove('deny'); void el.offsetWidth; el.classList.add('deny'); } }
    else if (a === 'diff') { this.d.levelDiff = v; api.save.write(); this.refresh(); }
    else if (a === 'deny' || (a === 'buy' && !api.buy(v))) { el.classList.remove('deny'); void el.offsetWidth; el.classList.add('deny'); }
    else if (a === 'buy') { /* bought: buy() refreshed the screen */ }
    else if (a === 'bindAsk') { const [kind, act, i] = v.split(':'); this.capture = { kind, a: act, i: +i }; if (kind === 'pad') { this.capture = null; this.padWait = act; this.api.padCapture((b) => { const s = this.d.settings, p = { ...this.api.inputB().pads }; for (const k in p) p[k] = p[k].filter((x) => x !== b); p[act] = [b]; for (const k in p) if (!p[k].length) delete p[k]; s.pads = p; this.padWait = null; this.capture = null; this.api.save.write(); this.api.binds(); this.refresh(); }); this.capture = { kind, a: act, i: 0, pad: true }; } this.refresh(); }
    else if (a === 'bindReset') { delete this.d.settings.keys; delete this.d.settings.pads; this.capture = null; this.api.padCapture(null); this.api.save.write(); this.api.binds(); this.refresh(); }
    else if (a === 'stab') { this.stab = v; this.refresh(); }
    else if (a === 'practiceToggle') { this.practice = !this.practice; this.pick = null; this.refresh(); }
    else if (a === 'practicePick') { this.pick = +v; this.refresh(); }
    else if (a === 'toggle') { this.d.settings[v] = !this.d.settings[v]; api.settings(v); this.refresh(); }
    else if (a === 'pick') { const [k, o] = v.split(':'); this.d.settings[k] = o; api.settings(k); this.refresh(); }
    else if (a === 'wipe') { if (el.dataset.arm) { api.save.reset(); api.equip(); this.refresh(); } else { el.dataset.arm = 1; el.textContent = 'PRESS AGAIN TO ERASE EVERYTHING'; } }
    else api[a]?.(v);
  }
  slider(i) { const k = i.dataset.set; this.d.settings[k] = +i.value; i.style.setProperty('--p', (i.value - i.min) / (i.max - i.min)); i.nextElementSibling.textContent = this.val(k, +i.value); this.api.settings(k); }
  val(k, v) { return k === 'fov' ? `${Math.round(v)}°` : `${Math.round(v * 100)}%`; }

  // ---- screens -----------------------------------------------------------------
  menu() {
    const { prog } = this.api, m = this.d.mode, dk = this.d.levelDiff || 'medium', best = prog.bestFor(bestKey(m, dk)), day = this.api.dailyInfo(), wk = this.api.weeklyInfo(), n = prog.newCount;
    const next = prog.next({ ...this.d.totals, dist: 0, score: 0, time: 0, near: 0, perfect: 0, overdrives: 0, orbs: 0, cleanDist: 0, mode: '' });
    const lv = m === 'levels', tag = lv ? `${LEVELS.length} fixed courses, each wilder than the last. Three stars on every difficulty.` : m === 'daily' ? `Today: <em>${day.name}</em>. ${day.desc}.` : m === 'weekly' ? `This week: <em>${wk.name}</em> in ${WORLDS[wk.world].name}. ${wk.desc}. Medals at ${WEEKLY_MEDALS.map((x) => fmt(x)).join(' / ')} m pay ${MEDAL_FLUX.map((x) => fmt(x)).join(' / ')} FLUX once a week.` : HAS_DIFF.includes(m) ? withDiff({ ...MODES[m] }, dk).tag : MODES[m].tag;
    const hasD = lv || HAS_DIFF.includes(m), dnote = { easy: 'Slower, roomier, three shields that recharge', medium: 'As designed', hard: `Faster and denser, no shield. ${Math.round(ENDLESS_DIFF.hard.flux * 100 - 100)}% more FLUX` };
    const short = { classic: 'CLASSIC', time: 'TIME ATTACK', zen: 'ZEN', daily: 'DAILY', weekly: 'WEEKLY', levels: 'LEVELS' };
    return `<div class="col"><div class="brand">${logo()}</div>
      <button class="nav first play" data-act="play"><b>PLAY</b><span>${lv ? (() => { const k = prog.nextLevel(dk); return `LEVEL ${k + 1}  ${LEVELS[k].name}`; })() : MODES[m].name}</span></button>
      <div class="modes">${MENU_MODES.map((k) => `<button class="nav mode ${k === m ? 'on' : ''}" data-act="mode" data-v="${k}">${short[k]}</button>`).join('')}</div>
      <div class="diffs ${hasD ? '' : 'off'}">${hasD ? DIFF_ORDER.map((k) => `<button class="nav dif ${k === dk ? 'on' : ''}" data-act="diff" data-v="${k}" style="--c:${DCOL[k]}">${DIFFS[k].name}</button>`).join('') + `<span>${lv ? DIFFS[dk].tag : `${dnote[dk]}.`}</span>` : `<span>${m === 'daily' || m === 'weekly' ? `The ${m === 'daily' ? 'Daily' : 'Weekly'} is the same for everyone: no difficulty, upgrades or craft perks` : 'Zen has no difficulty: nothing can stop you'}</span>`}</div>
      <div class="mtag">${tag}<br><span>${lv ? `${prog.levelsDone()} of ${LEVELS.length} finished, ${prog.starCount()} of ${LEVELS.length * 9} stars <button class="nav alllv" data-act="levelsOpen">ALL LEVELS</button>` : best.score ? `${m === 'daily' ? 'Best today' : m === 'weekly' ? `${best.medals ? `${MEDAL_NAMES[best.medals - 1]} medal. ` : ''}Best this week` : 'Your best'} <b>${fmt(best.score)}</b> at ${fmt(best.dist)} m` : 'No score yet. Set the first one.'}</span></div>
      <nav class="links"><button class="nav" data-act="garage">GARAGE${n ? `<i>${n} NEW</i>` : ''}</button><button class="nav" data-act="upgrades">UPGRADES<i class="fx">${fmt(this.d.flux || 0)} FLUX</i></button><button class="nav" data-act="stats">STATISTICS</button><button class="nav" data-act="ghosts">GHOSTS</button><button class="nav" data-act="editor">EDITOR</button>${this.api.canInstall() ? '<button class="nav" data-act="install">INSTALL APP<i class="fx">PLAY OFFLINE</i></button>' : ''}<button class="nav" data-act="profiles">PROFILE<i class="fx">${this.api.prof().list.find((x) => x.id === this.api.prof().cur)?.name || ''}</i></button><button class="nav" data-act="jukebox">JUKEBOX</button><button class="nav" data-act="settingsOpen">SETTINGS</button><button class="nav" data-act="quit">QUIT</button></nav></div>
      <div class="keys"><span><kbd>A</kbd><kbd>D</kbd> move</span><span><kbd>SPACE</kbd> jump</span><span><kbd>SHIFT</kbd> or <kbd>S</kbd> slide</span><span><kbd>E</kbd> OVERDRIVE</span><span>Controllers work too</span></div>
      ${next ? `<div class="target"><div class="lab">NEXT TARGET</div><b>${next.a.name}</b><span>${next.a.desc}${this.reward(next.a)}</span></div>` : ''}`;
  }
  reward(a) { return a.reward ? `<em>Unlocks ${ITEMS[a.reward[0]].items[a.reward[1]][0]} ${ITEMS[a.reward[0]].name.toLowerCase()}</em>` : ''; }
  garage() {
    const { prog } = this.api, c = this.cat, eq = this.d.equipped[c];
    return `<div class="col wide"><h1>GARAGE</h1>
      <div class="tabs">${Object.entries(ITEMS).map(([k, v]) => { const n = Object.keys(v.items).some((i) => prog.isNew(k, i)); return `<button class="nav tab ${k === c ? 'on' : ''}" data-act="cat" data-v="${k}">${v.name}${n ? '<i></i>' : ''}</button>`; }).join('')}</div>
      <div class="items ${c === 'env' || c === 'paint' ? 'many' : ''} ${c === 'paint' ? 'paints' : ''}">${Object.entries(ITEMS[c].items).map(([k, [name, desc]]) => {
        const has = prog.has(c, k), a = unlockedBy(c, k);
        const sw = c === 'paint' ? `<i class="sw" style="--h:${PAINTS[k][2]};--s:${PAINTS[k][3]};--t:${PAINTS[k][4]}"></i>` : '';
        return `<button class="nav item ${k === eq ? 'on first' : ''} ${has ? '' : 'locked'}" data-act="equip" data-v="${k}">${sw}<b>${name}</b><span>${has ? desc : a ? `Locked: ${a.desc.toLowerCase()}` : 'Locked: reach it through a portal'}</span><u>${k === eq ? 'EQUIPPED' : has ? 'EQUIP' : 'LOCKED'}</u></button>`; }).join('')}</div>
      ${c === 'od' ? (() => { const l = this.d.up.core | 0; return `<p class="note">Your OVERDRIVE is <b>LV${l + 1} ${OD_TIERS[l].name}</b>. ${l < 5 ? `Next, LV${l + 2} ${OD_TIERS[l + 1].name}: ${OD_TIERS[l + 1].adds.toLowerCase()}. Level it up with OVERDRIVE CORE in Upgrades.` : 'Maximum level.'}</p>`; })() : ''}
      ${c === 'env' ? `<p class="note">Runs start here; portals take you onward. Now playing: ${SONG_NAMES[eq]} (${WORLDS[eq].genre.toLowerCase()})</p>${this.mastery('env', eq)}` : ''}${c === 'craft' ? this.mastery('craft', eq) : ''}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>
      <div class="livecam"><i></i>LIVE <b>SHOWROOM</b><span>${ITEMS.craft.items[this.d.equipped.craft]?.[0] || 'VECTOR'}  /  ${PAINTS[this.d.equipped.paint]?.[0] || 'STOCK'} PAINT  /  ${ITEMS.trail.items[this.d.equipped.trail][0]} TRAIL  /  OVERDRIVE LV${(this.d.up.core | 0) + 1}</span></div>`;
  }
  profiles() {
    const p = this.api.prof(), B = this.api.board(), solo = p.list.length < 2;
    const list = p.list.map((x) => `<div class="prow ${x.id === p.cur ? 'on' : ''}"><button class="nav" data-act="profSwitch" data-v="${x.id}" ${x.id === p.cur ? 'disabled' : ''}><b>${x.name}</b><span>${x.id === p.cur ? 'PLAYING NOW' : 'SWITCH TO THIS PLAYER'}</span></button><button class="nav" data-act="profRename" data-v="${x.id}">RENAME</button>${x.id !== p.cur ? `<button class="nav del" data-act="profDel" data-v="${x.id}" title="Delete this profile and its progress">&#10005;</button>` : ''}</div>`).join('');
    const boards = B.map((b) => `<div class="lb"><div class="lab">${b.name}</div>${b.rows.map((r, k) => `<div class="${r.id === p.cur ? 'me' : ''}"><i>${k + 1}</i><b>${r.name}</b><span>${fmt(r.v)}${b.unit === 'km' ? ' km' : ''}</span></div>`).join('')}</div>`).join('');
    return `<div class="col xwide"><h1>PROFILES</h1><p class="note">Everyone who plays on this computer can have their own profile: their own unlocks, records, ghosts and settings. The leaderboard below puts them side by side.</p>
      <div class="profs">${list}</div><div class="row"><input class="pname" maxlength="14" spellcheck="false" placeholder="Name"><button class="nav" data-act="profNew">NEW PROFILE</button><em class="perr"></em></div>
      <div class="lab">LOCAL LEADERBOARD</div>${solo ? '<p class="note">Make a second profile and the leaderboard ranks you against each other.</p>' : ''}<div class="scroll lbs">${boards}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`;
  }
  profMsg(m) { const e = this.root.querySelector('.perr'); if (e) e.textContent = m; }
  mastery(kind, id) { // distance in this world or craft, its rank, and what the ranks unlock
    const d = this.d, world = kind === 'env', m = (world ? d.worldDist : d.craftDist)[id] || 0, R = world ? WORLD_RANKS : CRAFT_RANKS, r = rankOf(m, R), next = R[r];
    const bar = `<div class="mbar"><i style="width:${Math.min(100, (100 * m) / R[2]).toFixed(1)}%"></i>${R.map((x) => `<s style="left:${(100 * x) / R[2]}%"></s>`).join('')}</div>`;
    const head = `<div class="mast"><div class="lab">${world ? 'WORLD' : 'CRAFT'} MASTERY: <b>${RANK_NAMES[r]}</b>  /  ${(m / 1000).toFixed(1)} km${next ? `  /  ${RANK_NAMES[r + 1]} at ${next / 1000} km` : ''}</div>${bar}`;
    const opt = (act, v, label, on, open, need) => `<button class="nav mo ${on ? 'on' : ''} ${open ? '' : 'locked'}" data-act="${act}" data-v="${v}" ${open ? '' : 'disabled'} title="${open ? '' : `Unlocks at ${need}`}">${label}</button>`;
    if (world) { const cur = d.variants[id] || ''; return `${head}<div class="mrow"><span>VERSION</span>${opt('setVariant', '', 'STANDARD', !cur, true)}${VARIANT_ORDER.map((v, k) => opt('setVariant', v, VARIANTS[v][0], cur === v, k < r, `${RANK_NAMES[k + 1]} (${R[k] / 1000} km)`)).join('')}</div></div>`; }
    const L = lookOf(d, id), row = (k, list, name) => `<div class="mrow"><span>${name}</span>${Object.entries(list).map(([v, n]) => opt('setLook', `${k}:${v}`, Array.isArray(n) ? n[0] : n, L[k] === v, r >= LOOK_RANK[k], `${RANK_NAMES[LOOK_RANK[k]]} (${R[LOOK_RANK[k] - 1] / 1000} km)`)).join('')}</div>`;
    return `${head}${row('decal', DECALS, 'DECAL')}${row('exhaust', EXHAUSTS, 'EXHAUST')}${row('pose', POSES, 'VICTORY POSE')}</div>`;
  }
  stats() {
    const t = this.d.totals, rec = this.stab === 'records', got = ACHIEVEMENTS.filter((a) => this.d.ach[a.id]).length;
    const row = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
    const body = rec ? `<table><thead><tr><th>MODE</th><th>SCORE</th><th>DISTANCE</th><th>COMBO</th><th>TOP SPEED</th></tr></thead><tbody>${MODE_ORDER.flatMap((m) => (HAS_DIFF.includes(m) ? DIFF_ORDER.map((k) => [m, k]) : [[m, null]])).map(([m, k]) => { const b = this.d.best[bestKey(m, k)]; return `<tr><th>${MODES[m].name}${k ? ` <small style="color:${DCOL[k]}">${DIFFS[k].name}</small>` : ''}</th>${b ? `<td>${fmt(b.score)}</td><td>${fmt(b.dist)} m</td><td>${fmt(b.combo)}</td><td>${fmt(b.speed)} km/h</td>` : '<td colspan="4" class="dim">Not raced yet</td>'}</tr>`; }).join('')}</tbody></table>
      <dl>${row('Runs', fmt(t.runs))}${row('Time raced', big(t.time))}${row('Distance', `${(t.dist / 1000).toFixed(1)} km`)}${row('Energy collected', fmt(t.orbs))}${row('Prisms', fmt(t.prisms))}${row('Near misses', fmt(t.near))}${row('Perfect sequences', fmt(t.perfect))}${row('OVERDRIVES', fmt(t.overdrives))}${row('Hazards smashed', fmt(t.smashes))}${row('Best smash chain', fmt(t.bestSmash))}${row('Highest combo', fmt(t.maxCombo))}${row('Daily courses', fmt(Object.keys(this.d.daily).length))}</dl>`
      : this.stab === 'graphs' ? this.graphs()
      : `<div class="ach">${ACHIEVEMENTS.map((a) => { const got = this.d.ach[a.id], hide = a.secret && !got; return `<div class="${got ? 'got' : ''} ${hide ? 'secret' : ''}"><b>${hide ? '? ? ?' : a.name}</b><span>${hide ? 'Secret achievement. Keep playing to find it' : a.desc + this.reward(a)}</span></div>`; }).join('')}</div>`;
    return `<div class="col xwide"><h1>STATISTICS</h1><div class="tabs"><button class="nav tab ${rec ? 'on first' : ''}" data-act="stab" data-v="records">RECORDS</button><button class="nav tab ${this.stab === 'ach' ? 'on first' : ''}" data-act="stab" data-v="ach">ACHIEVEMENTS ${got}/${ACHIEVEMENTS.length}</button><button class="nav tab ${this.stab === 'graphs' ? 'on first' : ''}" data-act="stab" data-v="graphs">GRAPHS</button></div>
      <div class="scroll">${body}</div><button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`;
  }
  editor() {
    const e = this.api.ed(), seg = e.segs[e.seg], c = checkSegs(e.segs), bad = new Set(c.seg === e.seg ? c.bad : []), TAG = { '.': '', B: 'BLOCK', L: 'JUMP', H: 'SLIDE', G: 'PIT', Z: 'LASER', N: 'ORBS', A: 'PAD', Q: 'POWER' };
    const rows = seg.rows.map((r, i) => {
      const ev = isEventRow(r) ? ROW_EVENTS[r[0]] : null;
      const cells = ev ? `<button class="nav ecell kev" data-act="edCell" data-v="${i}:2" title="Click to go back to cells">${ev[1]}</button>` : [...r].map((ch, l) => `<button class="nav ecell k${ch === '.' ? 'o' : ch}" data-act="edCell" data-v="${i}:${l}" title="${CELL_NAMES[ch]}">${TAG[ch]}</button>`).join('');
      return `<div class="erow ${bad.has(i) ? 'bad' : ''} ${ev ? 'ev' : ''}"><em>${i + 1}</em>${cells}<button class="nav eevt" data-act="edEvent" data-v="${i}" title="Make this row a road event">EV</button></div>`;
    }).reverse().join('');
    const segs = e.segs.map((s, i) => `<button class="nav eseg ${i === e.seg ? 'on' : ''}" data-act="edSeg" data-v="${i}" style="--c:${WORLDS[s.world]?.tint || '#fff'}">${i + 1}. ${WORLDS[s.world]?.name || s.world}</button>`).join('<span class="eport">&#9671;</span>');
    const pack = e.pack.map((p, i) => `<div class="epk ${e.packAt === i ? 'on' : ''}"><button class="nav" data-act="edPackLoad" data-v="${i}"><b>${p.name}</b><span>${p.segs.length} segment${p.segs.length > 1 ? 's' : ''} / ${DIFFS[p.diff]?.name || p.diff}</span></button><button class="nav del" data-act="edPackDel" data-v="${i}" title="Delete">&#10005;</button></div>`).join('');
    const why = c.ok ? `Every row has a way through (${c.filled} rows of hazards).` : c.empty >= 0 ? `Segment ${c.empty + 1} has no hazards yet.` : c.filled < 3 ? 'Place hazards in at least three rows.' : `Segment ${c.seg + 1}, row ${c.bad.map((b) => b + 1).join(', ')}: no way through.`;
    return `<div class="col xwide"><h1>COURSE EDITOR</h1><p class="note">Click a cell to cycle it: empty, block, barrier, gate, pit, laser, orbs, boost pad, power-up. EV makes a whole row a road event. Segments are linked by portals, each in its own world. The autopilot drives it before you can share it.</p>
      <div class="esegs">${segs}${e.segs.length < MAX_SEGS ? '<button class="nav eadd" data-act="edSegAdd">+ SEGMENT</button>' : ''}</div>
      <div class="edwrap"><div class="scroll egrid">${rows}<div class="estart">${e.seg ? `PORTAL FROM SEGMENT ${e.seg}` : 'START'}</div></div>
      <div class="eside"><div class="lab">SEGMENT ${e.seg + 1} WORLD</div><div class="row"><button class="nav first" data-act="edWorld">${WORLDS[seg.world]?.name || seg.world}<i>CHANGE</i></button>${e.segs.length > 1 ? '<button class="nav" data-act="edSegDel">REMOVE</button>' : ''}</div>
        <div class="lab">DIFFICULTY</div><button class="nav" data-act="edDiff">${DIFFS[e.diff]?.name || e.diff}<i>CHANGE</i></button>
        <div class="lab">LENGTH: ${seg.rows.length} ROWS</div><div class="row"><button class="nav" data-act="edRows" data-v="-4" ${seg.rows.length <= MIN_ROWS ? 'disabled' : ''}>FEWER</button><button class="nav" data-act="edRows" data-v="4" ${seg.rows.length >= MAX_ROWS ? 'disabled' : ''}>MORE</button></div>
        <div class="row"><button class="nav" data-act="edClear">CLEAR</button><button class="nav" data-act="edTest">TEST DRIVE</button></div>
        <button class="nav ${c.ok ? '' : 'off'}" data-act="edShare">CHECK AND SHARE</button>
        <p class="estat ${c.ok ? 'ok' : 'no'}">${why}</p>
        <div class="lab">COURSE PACK (${e.pack.length}/5)</div>${pack}
        <div class="row"><button class="nav" data-act="edPackSave">${e.packAt != null && e.pack[e.packAt] ? `SAVE ${e.pack[e.packAt].name}` : 'SAVE TO PACK'}</button><button class="nav" data-act="edPackNew">NEW COURSE</button></div>
        ${e.pack.length ? `<div class="row"><button class="nav" data-act="edPackPlay">PLAY PACK</button>${e.pack.length > 1 ? '<button class="nav" data-act="edPackShare">SHARE PACK</button>' : ''}</div>` : ''}
        ${e.msg ? `<p class="emsg">${e.msg}</p>` : ''}${e.code ? `<textarea class="gcode" readonly spellcheck="false">${e.code}</textarea>` : ''}
      </div></div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`;
  }
  replay() {
    const r = this.api.replay(); if (!r) return '';
    const cam = this.api.replayCam?.() || 'cinema', g = r.g, title = g.kind === 'level' ? `LEVEL ${g.i + 1}  ${LEVELS[g.i]?.name || ''}` : g.kind === 'daily' ? `DAILY ${g.key}` : g.kind === 'weekly' ? `WEEKLY ${g.key}` : (MODES[g.id]?.name || g.id);
    const b = (act, label, key, on = false) => `<button class="nav ${on ? 'on' : ''}" data-act="replayAct" data-v="${act}">${label}<kbd>${key}</kbd></button>`;
    return `<div class="rbar"><div class="rtop"><b>REPLAY</b><span>${title}  /  ${fmt(g.score)} points  /  ${fmt(g.dist)} m</span>${r.take ? '<em class="rrec">REC</em>' : ''}</div>
      <div class="rprog"><i style="width:${(100 * r.t / Math.max(0.01, r.end)).toFixed(1)}%"></i></div><div class="rtime">${tclock(r.t)} / ${tclock(r.end)}</div>
      <div class="row rbtns">${b('Space', r.done ? 'WATCH AGAIN' : r.paused ? 'PLAY' : 'PAUSE', 'SPACE')}${b('BracketLeft', 'SLOWER', '[')}<span class="rrate">${r.rate}x</span>${b('BracketRight', 'FASTER', ']')}${b('KeyV', `CAMERA: ${cam.toUpperCase()}`, 'V')}${b('KeyR', 'RESTART', 'R')}${this.api.clipsOk() ? b('KeyC', r.take ? 'STOP AND SAVE' : 'RECORD VIDEO', 'C', r.take) : ''}<button class="nav back" data-act="replayExit">EXIT<kbd>ESC</kbd></button></div>
      ${cam === 'free' ? '<p class="note">Free camera: arrows or WASD circle the craft, Q and E zoom. H hides these controls.</p>' : '<p class="note">H hides these controls.</p>'}</div>`;
  }
  replayTime(r) { const i = this.root.querySelector('.rprog i'), t = this.root.querySelector('.rtime'); if (i) i.style.width = `${(100 * r.t / Math.max(0.01, r.end)).toFixed(1)}%`; if (t) t.textContent = `${tclock(r.t)} / ${tclock(r.end)}`; }
  binds() {
    const { keys, pads } = this.api.inputB(), c = this.capture, KN = (k) => ({ Space: 'SPACE', Enter: 'ENTER', ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', ShiftLeft: 'L SHIFT', ShiftRight: 'R SHIFT', ControlLeft: 'L CTRL', ControlRight: 'R CTRL', AltLeft: 'L ALT', Tab: 'TAB', Backspace: 'BKSP' }[k] || k.replace(/^Key|^Digit|^Numpad/, '').toUpperCase());
    const PN = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'VIEW', 'MENU', 'L STICK', 'R STICK', 'D-UP', 'D-DOWN', 'D-LEFT', 'D-RIGHT'];
    const ACT = [['left', 'STEER LEFT'], ['right', 'STEER RIGHT'], ['jump', 'JUMP'], ['slide', 'SLIDE'], ['od', 'OVERDRIVE']];
    const slot = (a, i) => { const on = c && c.kind === 'key' && c.a === a && c.i === i; return `<button class="nav bind ${on ? 'wait' : ''}" data-act="bindAsk" data-v="key:${a}:${i}">${on ? 'PRESS A KEY' : keys[a][i] ? KN(keys[a][i]) : '—'}</button>`; };
    const pad = (a) => { if (!pads[a]) return '<span class="bind none">STICK / D-PAD</span>'; const on = c && c.kind === 'pad' && c.a === a; return `<button class="nav bind ${on ? 'wait' : ''}" data-act="bindAsk" data-v="pad:${a}:0">${on ? 'PRESS A BUTTON' : pads[a].map((i) => PN[i] || i).join(' / ')}</button>`; };
    return `<div class="col xwide"><h1>KEYS AND BUTTONS</h1><p class="note">Pick a slot, then press the key or controller button for it. Esc cancels. A key moves from any action that had it. Esc, P, C, R and G stay as they are.</p>
      <div class="binds"><div class="bh"><span></span><span>KEY</span><span>KEY</span><span>CONTROLLER</span></div>${ACT.map(([a, n], k) => `<div class="br"><span>${n}</span>${slot(a, 0)}${slot(a, 1)}${pad(a)}</div>`).join('')}</div>
      <div class="row"><button class="nav" data-act="bindReset">RESET TO DEFAULTS</button></div>
      <button class="nav back first" data-act="bindsBack">BACK<kbd>ESC</kbd></button></div>`;
  }
  bindKey(code) { // a key for the slot that is waiting
    const c = this.capture; this.capture = null; if (c?.pad) { this.api.padCapture(null); this.refresh(); return; } // waiting for a controller button: any key cancels
    if (!c || code === 'Escape' || ['KeyP', 'KeyC', 'KeyR', 'KeyG', 'F11', 'F12'].includes(code)) { this.refresh(); return; }
    const s = this.d.settings, cur = this.api.inputB().keys, keys = {}; for (const a in cur) keys[a] = cur[a].slice(0, 2);
    for (const a in keys) keys[a] = keys[a].map((k) => (k === code ? null : k));
    keys[c.a][c.i] = code; for (const a in keys) keys[a] = keys[a].filter(Boolean);
    s.keys = keys; this.api.save.write(); this.api.binds(); this.refresh();
  }
  // Three small charts from the run history: best score over time, the hazards that hit you most, where you race.
  graphs() {
    const d = this.d, H = d.history || [], esc = (t) => String(t).replace(/[<>&]/g, '');
    const C = '#19e3ff', W = 560, P = 74;
    let line = '<p class="gnone">Finish a few runs to see your scores here.</p>';
    if (H.length >= 2) {
      let best = 0; const pts = H.map((h, i) => { best = Math.max(best, h[2]); return { i, s: h[2], b: best, day: h[0], mode: h[1] }; }), max = Math.max(1, best), h = 180;
      const x = (i) => P + (i / (pts.length - 1)) * (W - P - 12), y = (v) => 12 + (1 - v / max) * (h - 30);
      const grid = [0, 0.5, 1].map((k) => `<line x1="${P}" x2="${W - 12}" y1="${y(max * k)}" y2="${y(max * k)}" class="gg"/><text x="${P - 6}" y="${y(max * k) + 4}" class="gt" text-anchor="end">${fmt(Math.round(max * k))}</text>`).join('');
      const dots = pts.map((p) => `<circle cx="${x(p.i)}" cy="${y(p.s)}" r="4" fill="${C}" opacity=".35"><title>Run ${p.i + 1} (${esc(p.day)}, ${esc(MODES[p.mode]?.name || p.mode)}): ${fmt(p.s)}</title></circle>`).join('');
      const path = pts.map((p, k) => `${k ? 'L' : 'M'}${x(p.i).toFixed(1)},${y(p.b).toFixed(1)}`).join('');
      line = `<svg viewBox="0 0 ${W} ${h}" class="gsvg" role="img" aria-label="Best score over your last ${pts.length} runs">${grid}<path d="${path}" fill="none" stroke="${C}" stroke-width="2"/>${dots}<text x="${x(pts.length - 1)}" y="${y(best) - 8}" class="gt gv" text-anchor="end">BEST ${fmt(best)}</text></svg><p class="gkey"><i class="gl"></i>best so far <i class="gd"></i>each run (hover for details)</p>`;
    }
    const bars = (rows, unit, empty) => {
      if (!rows.length) return `<p class="gnone">${empty}</p>`;
      const top = Math.max(...rows.map((r) => r[1])), bw = W - 170;
      return `<svg viewBox="0 0 ${W} ${rows.length * 30 + 4}" class="gsvg" role="img">${rows.map(([n, v], i) => `<g><title>${esc(n)}: ${fmt(v)} ${unit}</title><text x="150" y="${i * 30 + 19}" class="gt" text-anchor="end">${esc(n)}</text><rect x="158" y="${i * 30 + 6}" width="${Math.max(4, (v / top) * bw)}" height="18" rx="4" fill="${C}"/><text x="${162 + Math.max(4, (v / top) * bw)}" y="${i * 30 + 19}" class="gt">${fmt(v)}</text></g>`).join('')}</svg>`;
    };
    const HZ = { block: 'Blocks', low: 'Barriers', high: 'Gates', mover: 'Movers', popup: 'Pop-ups', wall: 'Walls', pit: 'Pits', crusher: 'Crushers', drop: 'Drops', roller: 'Rollers', pendulum: 'Wrecking balls', laser: 'Lasers', strike: 'Boss beams', crush: 'Crushers', riser: 'Rising walls', train: 'Trains' };
    const kill = Object.entries(d.killers || {}).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => [HZ[k] || k, v]);
    const wd = Object.entries(d.worldDist || {}).filter(([w]) => WORLDS[w]).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([w, m]) => [WORLDS[w].name, Math.round(m / 100) / 10]);
    return `<div class="graphs"><h3>BEST SCORE OVER TIME</h3>${line}
      <h3>HAZARDS THAT HIT YOU MOST</h3>${bars(kill, 'hits', 'Nothing has hit you yet.')}
      <h3>FAVOURITE WORLDS</h3>${bars(wd, 'km', 'Race a little to see where you spend your time.')}
      <table class="sr"><caption>Graph data</caption><tr><th>Runs recorded</th><td>${H.length}</td></tr>${kill.map(([n, v]) => `<tr><th>${esc(n)}</th><td>${v} hits</td></tr>`).join('')}${wd.map(([n, v]) => `<tr><th>${esc(n)}</th><td>${v} km</td></tr>`).join('')}</table></div>`;
  }
  settings() {
    const s = this.d.settings;
    return `<div class="col xwide"><h1>SETTINGS</h1><div class="scroll sets">${SETTINGS.map(([g, rows]) => `<section><h2>${g}</h2>${rows.map(([k, label, a, b]) => `<div class="set"><label>${label}</label>${
      a === 'bool' ? `<button class="nav tog ${s[k] ? 'on' : ''}" data-act="toggle" data-v="${k}" role="switch" aria-checked="${!!s[k]}">${s[k] ? 'ON' : 'OFF'}</button>`
      : a === 'link' ? `<button class="nav pick" data-act="${b}">CHANGE</button>`
      : a === 'pick' ? `<div class="picks">${b.map(([v, n]) => `<button class="nav pick ${s[k] === v ? 'on' : ''}" data-act="pick" data-v="${k}:${v}">${n}</button>`).join('')}</div>`
      : `<input class="nav" type="range" tabindex="-1" aria-label="${label}" data-set="${k}" min="${a}" max="${b}" step="0.01" value="${s[k]}" style="--p:${(s[k] - a) / (b - a)}"><output>${this.val(k, s[k])}</output>`}</div>`).join('')}</section>`).join('')}
      <section><h2>DATA</h2><div class="set"><label>Scores, unlocks and statistics</label><button class="nav pick" data-act="wipe">ERASE PROGRESS</button></div></section></div>
      <button class="nav back first" data-act="back">BACK<kbd>ESC</kbd></button></div>`;
  }
  pause() {
    return `<div class="center"><h1>PAUSED</h1><button class="nav first big" data-act="resume">RESUME</button><button class="nav big" data-act="restart">RESTART<kbd>R</kbd></button><button class="nav big" data-act="photo">PHOTO MODE<kbd>P</kbd></button>${this.api.clipsOn() ? '<button class="nav big" data-act="saveClip">SAVE CLIP<kbd>C</kbd></button>' : ''}<button class="nav big" data-act="settingsOpen">SETTINGS</button>${this.data?.zen ? '<button class="nav big" data-act="finish">FINISH RUN</button>' : ''}<button class="nav big" data-act="menu">MAIN MENU</button></div>`;
  }
  levels() {
    const { prog } = this.api, dk = this.d.levelDiff || 'medium', L = LEVELS.map((l, i) => ({ ...l, i, open: prog.levelOpen(i), r: this.d.levels[i]?.[dk] }));
    const focus = prog.nextLevel(dk);
    return `<div class="col xwide"><h1>LEVELS</h1>
      <div class="tabs">${DIFF_ORDER.map((k) => `<button class="nav tab ${k === dk ? 'on' : ''}" data-act="diff" data-v="${k}">${DIFFS[k].name}</button>`).join('')}<button class="nav tab ptab ${this.practice ? 'on' : ''}" data-act="practiceToggle">PRACTICE</button><span class="startot">${prog.starCount()} / ${LEVELS.length * 9} <s>&#9733;</s></span></div>
      <p class="note">${this.practice ? 'Practice: pick a level, then where to start. No score and no stars; a crash puts you back at your checkpoint.' : `${DIFFS[dk].tag} Stars: finish, collect 70% of the energy, take no hits.`}</p>
      ${this.practice && this.pick != null ? `<div class="row pick"><b>LEVEL ${this.pick + 1} ${LEVELS[this.pick].name}: START FROM</b>${[0, 0.25, 0.5, 0.75].map((f, k) => `<button class="nav ${k ? '' : 'first'}" data-act="practice" data-v="${this.pick}:${f}">${f ? `${f * 100}%` : 'START'}</button>`).join('')}</div>` : ''}
      <div class="scroll lvscroll">${CIRCUITS.map(([c0, c1], ci) => `<h2 class="circ">CIRCUIT ${['I', 'II', 'III', 'IV'][ci]}${ci === 3 ? '  <span>WORLD GATES: EACH LEVEL CROSSES SEVERAL WORLDS</span>' : ''}</h2><div class="levels">${L.slice(c0, c1).map((l) => { const w = WORLDS[l.world], st = l.r?.stars || [0, 0, 0];
        return `<button class="nav lvl ${l.open ? '' : 'locked'} ${l.i === focus ? 'first' : ''}" data-act="${l.open ? (this.practice ? 'practicePick' : 'playLevel') : 'deny'}" data-v="${l.i}" style="--c:${w.tint}"><em>${l.i + 1}</em><b>${l.name}</b><span>${l.open ? (l.route ? l.route.map((r) => WORLDS[r].name).join(' > ') : `${w.name}  /  ${w.genre}`) : 'Finish the previous level'}</span><i>${st.map((s) => `<s class="${s ? 'on' : ''}">&#9733;</s>`).join('')}</i><u>${l.r?.score ? fmt(l.r.score) : `${fmt(l.len)} m`}</u></button>`; }).join('')}</div>`).join('')}
        ${(() => { const p = this.api.prog, open = this.api.secretOpen(), circ4 = L.slice(CIRCUITS[3][0], CIRCUITS[3][1]).every((l) => l.r?.stars?.[0] || DIFF_ORDER.some((k) => this.d.levels[l.i]?.[k]?.stars?.[0]));
          if (!open && !circ4) return ''; const r = this.d.secret?.[dk];
          return `<h2 class="circ secret">${open ? 'SECRET' : '???'}  <span>${open ? 'THE MIND BEHIND EVERY BOSS' : 'EVERY STAR ON EVERY LEVEL, ON ANY DIFFICULTY'}</span></h2><div class="levels"><button class="nav lvl secretc ${open ? '' : 'locked'}" data-act="${open ? 'secret' : 'deny'}" style="--c:#b46bff"><em>${open ? 'X' : '?'}</em><b>${open ? 'OVERMIND' : 'SIGNAL LOST'}</b><span>${open ? `Four worlds, four waves${r?.won ? '. Defeated' : ''}` : `${p.starsHeld()} of ${LEVELS.length * 3} stars`}</span><i>${open && r?.won ? '<s class="on">&#9733;</s>' : ''}</i><u>${open ? (r?.score ? fmt(r.score) : '7,200 m') : ''}</u></button></div>`; })()}
        <h2 class="circ">REMIX  <span>A NEW COURSE EVERY PLAY. CLEAR IT TO RANK UP; ONE CRASH ENDS THE STREAK</span></h2>${(() => { const open = this.api.remixOpen(), r = this.d.remix || {};
          return `<div class="levels"><button class="nav lvl remixc ${open ? '' : 'locked'}" data-act="${open ? 'remix' : 'deny'}" style="--c:#ff5fd2"><em>?</em><b>${open ? `PLAY RANK ${(r.rank || 0) + 1}` : 'REMIX'}</b><span>${open ? `Three random worlds, random hazards${r.best ? `. Best streak ${r.best}` : ''}` : `Finish level ${LEVELS.length ? 12 : ''} to unlock`}</span><i></i><u>${open ? `${fmt(Math.min(5200, 3000 + (r.rank || 0) * 200))} m` : ''}</u></button></div>`; })()}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`;
  }
  upgrades() {
    const d = this.d, f = d.flux || 0;
    return `<div class="col wide"><h1>UPGRADES</h1><div class="flux">FLUX <b>${fmt(f)}</b></div>
      <div class="items ups">${UPGRADES.map((u, k) => { const l = d.up[u.id] | 0, max = l >= 5, cost = UP_COST[l];
        return `<button class="nav item ${k ? '' : 'first'} ${max ? 'on' : f < cost ? 'locked' : ''}" data-act="buy" data-v="${u.id}"><b>${u.name}</b><span>${max ? u.show(l) : `${u.show(l)}  >  ${u.show(l + 1)}`}${u.next && !max ? `<em>Next: ${u.next(l)}</em>` : ''}</span><i>${[0, 1, 2, 3, 4].map((n) => `<s class="${n < l ? 'on' : ''}"></s>`).join('')}</i><u>${max ? 'MAX' : `${fmt(cost)} FLUX`}</u></button>`; }).join('')}</div>
      <p class="note">Every run earns FLUX; new level stars earn a bonus. Upgrades apply everywhere except the Daily Challenge, which stays the same for everyone.</p>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`;
  }
  over({ run, res, unlocked, next, cause, flux = 0, level = null, vs = null, remix = null, tour = null, secret = null }) {
    const st = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`, gap = res.previous - run.score, done = level?.got[0];
    const line = remix ? (remix.ok ? `<div class="pb">REMIX CLEARED  /  STREAK ${remix.rank + 1}  /  +${fmt(remix.bonus)} FLUX</div>` : `<div class="miss">${fmt(run.dist)} of ${fmt(remix.len)} m. ${remix.rank ? `Streak over at ${remix.rank}` : 'Streak over'}</div>`) : level && !done ? `<div class="miss">${fmt(run.dist)} of ${fmt(LEVELS[level.i].len)} m</div>` : res.isBest ? `<div class="pb">NEW PERSONAL BEST</div>` : `<div class="miss">${gap > 0 ? `${fmt(gap)} short of your best` : 'Matched your best'}</div>`;
    const sline = secret?.reveal ? '<div class="pb secret">SIGNAL DETECTED: A SECRET COURSE HAS OPENED AFTER CIRCUIT IV</div>' : secret?.final ? (secret.won ? '<div class="pb secret">THE OVERMIND IS DEFEATED</div>' : `<div class="miss">${secret.finished ? 'You reached the end, but the OVERMIND got away' : 'The OVERMIND still waits'}</div>`) : '';
    const title = remix ? `REMIX  RANK ${remix.rank + 1}  /  ${DIFFS[run.diff]?.name || ''}` : level ? `LEVEL ${level.i + 1} ${LEVELS[level.i].name}  /  ${DIFFS[level.diff].name}` : `${MODES[run.mode]?.name || run.mode.toUpperCase()}${run.diff ? `  /  ${DIFFS[run.diff].name}` : ''}`;
    const stars = level ? `<div class="stars">${['FINISH', '70% ENERGY', 'NO HITS'].map((t, k) => `<div class="${level.got[k] ? 'on' : ''}" style="--i:${k}"><s>&#9733;</s><span>${t}</span></div>`).join('')}</div>` : '';
    let buttons = remix ? `<button class="nav first play" data-act="remix"><b>${remix.ok ? 'NEXT REMIX' : 'NEW REMIX'}</b><span>RANK ${this.d.remix.rank + 1}</span></button><div class="row"><button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="menu">MAIN MENU</button></div>`
      : level
      ? `${level.next !== null ? `<button class="nav first play" data-act="nextLevel"><b>NEXT LEVEL</b><span>${LEVELS[level.next].name}</span></button><div class="row"><button class="nav" data-act="restart">RETRY</button>` : `<button class="nav first play" data-act="restart"><b>RETRY</b><span>R</span></button><div class="row">`}<button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="menu">MAIN MENU</button></div>`
      : `<button class="nav first play" data-act="restart"><b>RACE AGAIN</b><span>SPACE</span></button><div class="row"><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="upgrades">UPGRADES</button><button class="nav" data-act="menu">MAIN MENU</button></div>`;
    const tp = tour ? `<div class="tourres ${tour.done && tour.isBest ? 'best' : ''}"><div class="lab">TOURNAMENT  /  COURSE ${tour.i} OF ${tour.n}</div><div class="tsc">${Array.from({ length: tour.n }, (_, k) => `<span class="${k < tour.i ? 'on' : ''}">${k < tour.i ? fmt(tour.scores[k]) : '&mdash;'}</span>`).join('')}</div><b>TOTAL ${fmt(tour.total)}</b>${tour.done ? `<em>${tour.isBest ? 'BEST TOTAL ON THIS CODE' : `Best on this code: ${fmt(tour.best)}`}</em>` : ''}</div>` : '';
    if (tour && !tour.done) buttons = `<button class="nav first play" data-act="tourGo"><b>NEXT COURSE</b><span>${tour.i + 1} OF ${tour.n}</span></button><div class="row"><button class="nav" data-act="tourQuit">QUIT TOURNAMENT</button></div>`;
    return `<div class="center over ${res.isBest ? 'isbest' : ''}"><div class="lab">${cause} / ${title}</div><div class="final" data-n="${run.score}">0</div>${sline}${line}${tp}
      <dl>${st('Distance', `${fmt(run.dist)} m`)}${st('Max speed', `${fmt(run.maxSpeed)} km/h`)}${st('Highest combo', fmt(run.maxCombo))}${st('Near misses', run.near)}${st('Perfects', run.perfect)}${st('Time', clock(run.time))}</dl>
      ${stars}${run.medals ? `<div class="medals">${MEDAL_NAMES.map((n, k) => `<span class="${k < run.medals ? 'on' : ''}" style="--i:${k}">${n}</span>`).join('')}</div>` : run.mode === 'weekly' ? `<div class="miss">Bronze at ${fmt(WEEKLY_MEDALS[0])} m</div>` : ''}
      ${vs ? `<div class="vs ${vs.won ? 'won' : ''}">${vs.text}</div>` : ''}<div class="fluxwin">+${fmt(flux)} FLUX</div>
      ${level || remix ? '' : `<div class="route">${run.route.slice(-6).map((w) => `<span style="--c:${WORLDS[w].tint}">${WORLDS[w].name}</span>`).join('')}</div>`}
      ${unlocked.length ? `<div class="earned"><div class="lab">REWARDS EARNED</div>${unlocked.map((a, i) => `<div style="--i:${i}"><b>${a.name}</b><span>${a.desc}${this.reward(a)}</span></div>`).join('')}</div>` : ''}
      ${next && !level ? `<div class="nexts"><span>Next: <b>${next.a.name}</b> ${next.a.desc}</span><i><u style="width:${Math.round(next.pct * 100)}%"></u></i></div>` : ''}
      ${buttons}${(() => { const g = this.api.hasGhost(), c = this.api.courseable(), k = this.api.clipsOn(); if (!g && !c && !k) return '';
        return `<div class="row ghostrow">${g ? '<button class="nav" data-act="rematch">RACE THIS RUN<kbd>G</kbd></button><button class="nav" data-act="watchLast">WATCH REPLAY</button><button class="nav" data-act="shareGhost">SHARE GHOST CODE</button>' : ''}${c ? '<button class="nav" data-act="shareCourse">SHARE COURSE CODE</button>' : ''}${k ? '<button class="nav" data-act="saveClip">SAVE CLIP<kbd>C</kbd></button>' : ''}</div><div class="codeout"></div>`; })()}</div>`;
  }
  showCode(code, copied, course) {
    const o = this.root.querySelector('.codeout'); if (!o) return;
    o.innerHTML = code ? `<p>${copied ? `Copied. Paste it to a friend: in GHOSTS on the main menu they ${course ? 'play this exact course' : 'race your exact run'}.` : 'Select the code and copy it. A friend pastes it in GHOSTS on the main menu.'} ${fmt(code.length)} characters.</p><textarea class="gcode" readonly spellcheck="false">${code}</textarea>` : '<p>This browser could not make a code.</p>';
    const t = o.querySelector('textarea'); if (t && !copied) { t.focus(); t.select(); }
  }
  ghosts() {
    const g = Object.entries(this.d.ghosts || {}), name = (x) => x.kind === 'level' ? `LEVEL ${x.i + 1}  ${LEVELS[x.i]?.name || ''}  /  ${DIFFS[x.diff]?.name || ''}` : x.kind === 'daily' ? `DAILY  ${x.key}` : x.kind === 'weekly' ? `WEEKLY GAUNTLET  ${x.key}` : `${MODES[x.id]?.name || x.id}${x.diff ? `  /  ${DIFFS[x.diff].name}` : ''}`;
    return `<div class="col xwide"><h1>GHOSTS</h1><p class="note">Your best run on each course is kept as a ghost, and races beside you next time. Paste a friend's code to race their exact run.</p>
      <div class="lab">RACE A FRIEND'S CODE</div><textarea class="gcode" spellcheck="false" placeholder="Paste a ghost, course or tournament code here"></textarea><div class="row"><button class="nav first" data-act="raceCode">RACE THIS CODE</button><em class="cerr"></em></div>
      <div class="lab">TOURNAMENTS</div><p class="note">Five courses, one run each, and the total score counts. Make one and send the code: everyone plays the same five. Course packs from the editor work the same way.</p>
      <div class="row"><button class="nav" data-act="tourNew" data-v="easy">NEW: EASY</button><button class="nav" data-act="tourNew" data-v="medium">NEW: MEDIUM</button><button class="nav" data-act="tourNew" data-v="hard">NEW: HARD</button></div><div class="tourout"></div>
      ${(() => { const t = Object.entries(this.d.tours || {}).sort((a, b) => b[1].at - a[1].at).slice(0, 5); return t.length ? `<div class="tours">${t.map(([k, x]) => `<button class="nav gh" data-act="tourPlay" data-v="${k}"><b>${x.n} COURSES  /  BEST ${fmt(x.best)}</b><span>Last total ${fmt(x.last)}  /  ${new Date(x.at).toISOString().slice(0, 10)}</span><i>PLAY AGAIN</i></button>`).join('')}</div>` : ''; })()}
      <div class="lab">YOUR GHOSTS</div><div class="scroll gscroll">${g.length ? g.sort((a, b) => a[0].localeCompare(b[0])).map(([k, x]) => `<div class="ghr"><button class="nav gh" data-act="raceSaved" data-v="${k}"><b>${name(x)}</b><span>${fmt(x.score)} points  /  ${fmt(x.dist)} m${x.finished && x.kind === 'level' ? `  /  ${x.time.toFixed(2)} s` : ''}  /  ${(x.craft || 'vector').toUpperCase()}</span><i>RACE</i></button><button class="nav gw" data-act="watchSaved" data-v="${k}">WATCH</button></div>`).join('') : '<p class="note">No ghosts yet. Finish a level, or race a Daily, Weekly or endless mode, and your best run is saved here.</p>'}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`;
  }
  showTour(code, copied) {
    const o = this.root.querySelector('.tourout'); if (!o) return;
    o.innerHTML = `<p class="note">${copied ? 'Tournament code copied. Send it to friends, then play it yourself:' : 'Copy this tournament code for friends, then play it yourself:'}</p><textarea class="gcode" readonly spellcheck="false">${code}</textarea>`;
    const g = this.root.querySelector('textarea.gcode:not([readonly])'); if (g) g.value = code; const t = o.querySelector('textarea'); if (t && !copied) { t.focus(); t.select(); }
  }
  codeError(msg) { const e = this.root.querySelector('.cerr'); if (e) { e.textContent = msg; e.classList.remove('flashin'); void e.offsetWidth; e.classList.add('flashin'); } else { this.api.ghosts(); requestAnimationFrame(() => this.codeError(msg)); } }
  animateOver() {
    this.shownAt = performance.now(); const n = this.root.querySelector('.final'), to = +n.dataset.n, t0 = performance.now();
    const f = () => { if (!n.isConnected) return; const u = Math.min(1, (performance.now() - t0) / 380), k = 1 - (1 - u) ** 4; n.textContent = fmt(to * k); if (u < 1) requestAnimationFrame(f); }; f(); setTimeout(() => { if (n.isConnected) n.textContent = fmt(to); }, 450);
  }
  jukebox() {
    const j = this.api.juke(), open = WORLD_IDS.filter((w) => this.api.songOpen(w)).length, now = j.id && WORLDS[j.id];
    return `<div class="col xwide"><h1>JUKEBOX</h1><p class="note">Every world has its own song. Reach a world to unlock its track: ${open} of ${WORLD_IDS.length} unlocked.</p>
      <div class="scroll lvscroll jscroll"><div class="levels">${WORLD_IDS.map((id, i) => { const w = WORLDS[id], has = this.api.songOpen(id);
        return `<button class="nav lvl trk ${has ? '' : 'locked'} ${id === j.id ? 'on first' : ''}" data-act="${has ? 'jukePlay' : 'deny'}" data-v="${id}" style="--c:${w.tint}"><em>${String(i + 1).padStart(2, '0')}</em><b>${has ? SONG_NAMES[id] : '? ? ?'}</b><span>${has ? `${w.name}  /  ${w.genre}` : `Reach ${w.name} to unlock`}</span><i>${id === j.id ? '&#9654;' : ''}</i><u>${has ? `${SONGS[id].bpm} BPM` : ''}</u></button>`; }).join('')}</div></div>
      ${now ? `<div class="nowp" style="--c:${now.tint}"><div class="viz">${'<s></s>'.repeat(18)}</div><div><div class="lab">NOW PLAYING</div><b>${SONG_NAMES[j.id]}</b><span>${now.name}  /  ${now.genre}</span><div class="jbar"><i></i></div><div class="jtime">0:00 / 0:00</div></div>
        <div class="jbtns"><button class="nav" data-act="jukeNext">NEXT TRACK</button><button class="nav ${j.boss ? 'on' : ''}" data-act="jukeBoss">BOSS MIX ${j.boss ? 'ON' : 'OFF'}</button><button class="nav" data-act="jukeAll">${j.all ? 'PLAY ALL' : 'REPEAT ONE'}</button></div></div>` : ''}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`;
  }
  jukeTick(f, t, len, beat) { // live parts of the jukebox, updated every frame
    const r = this.root; if (!this.jk || !this.jk.bar.isConnected) { const bar = r.querySelector('.jbar i'); if (!bar) return; this.jk = { bar, time: r.querySelector('.jtime'), viz: [...r.querySelectorAll('.viz s')], lv: new Float32Array(18) }; }
    const k = this.jk; k.bar.style.transform = `scaleX(${f.toFixed(4)})`; const tx = `${clock(t)} / ${clock(len)}`; if (k.tx !== tx) { k.tx = tx; k.time.textContent = tx; }
    k.viz.forEach((s, i) => { const want = 0.12 + beat * (0.55 + 0.45 * Math.sin(i * 1.7 + t * 3)) * (1 - Math.abs(i - 8.5) / 14) + 0.08 * Math.sin(t * (2 + i * 0.37)); k.lv[i] += (Math.max(0.06, want) - k.lv[i]) * 0.35; s.style.transform = `scaleY(${k.lv[i].toFixed(3)})`; });
  }
  photo() {
    const ph = this.api.photoInfo(), names = ['NONE', 'NOIR', 'SEPIA', 'ARCTIC', 'VAPOR', 'PUNCH', '8-BIT'];
    return `<div class="pbar"><div class="lab">PHOTO MODE</div><p>Drag or <kbd>A</kbd><kbd>D</kbd><kbd>W</kbd><kbd>S</kbd> orbit  /  wheel or <kbd>Q</kbd><kbd>E</kbd> zoom  /  <kbd>Z</kbd><kbd>X</kbd> tilt  /  <kbd>C</kbd><kbd>V</kbd> lens  /  <kbd>H</kbd> hide this</p>
      <div class="row"><button class="nav first" data-act="photoSave">SAVE PHOTO<kbd>ENTER</kbd></button><button class="nav" data-act="photoFilter">FILTER: ${names[ph?.filter || 0]}<kbd>F</kbd></button><button class="nav" data-act="photoExit">BACK<kbd>ESC</kbd></button></div><em class="saved"></em></div>`;
  }
  photoSaved() { const n = this.root.querySelector('.saved'); if (n) { n.textContent = 'SAVED TO YOUR DOWNLOADS FOLDER'; n.classList.remove('flashin'); void n.offsetWidth; n.classList.add('flashin'); } }
  bye() { return `<div class="center"><h1>SEE YOU OUT THERE</h1><p>Your progress is saved. You can close this window.</p><button class="nav first big" data-act="menu">BACK TO MENU</button></div>`; }
}
