// Menu screens. Each screen is a template plus a few actions; main.js supplies the callbacks.
import { MODES, MODE_ORDER, LEVELS, DIFFS, DIFF_ORDER, UPGRADES, UP_COST, OD_TIERS, HAS_DIFF, ENDLESS_DIFF, bestKey, withDiff } from '../core/config.js';
const MENU_MODES = [...MODE_ORDER, 'levels'];
const DCOL = { easy: '#46ff9c', medium: '#ffd45c', hard: '#ff3b5c' };
import { ACHIEVEMENTS, ITEMS, PAINTS, unlockedBy } from '../game/progression.js';
import { QUALITY } from '../render/view.js';
import { SONG_NAMES } from '../audio/music.js';
import { WORLDS } from '../game/worlds.js';
import { fmt } from './hud.js';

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

const SETTINGS = [
  ['GRAPHICS', [
    ['quality', 'Quality', 'pick', Object.keys(QUALITY).map((k) => [k, QUALITY[k].name])],
    ['dynamic', 'Adaptive resolution', 'bool'], ['bloom', 'Bloom', 0, 1], ['blur', 'Motion blur', 0, 1], ['fov', 'Field of view', 55, 95], ['fullscreen', 'Fullscreen', 'bool'], ['fps', 'Show frame rate', 'bool']]],
  ['COMFORT', [['shake', 'Camera shake', 0, 1], ['flash', 'Screen flashes', 0, 1]]],
  ['RETRO', [['crt', 'CRT scanlines', 'bool'], ['retro', 'Chiptune sound effects', 'bool']]],
  ['AUDIO', [['master', 'Master', 0, 1], ['music', 'Music', 0, 1], ['sfx', 'Effects', 0, 1]]],
  ['CONTROLS', [['mouse', 'Mouse steering', 'bool'], ['sens', 'Mouse sensitivity', 0.4, 2], ['rumble', 'Controller vibration', 'bool']]],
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
    else if (a === 'stab') { this.stab = v; this.refresh(); }
    else if (a === 'toggle') { this.d.settings[v] = !this.d.settings[v]; api.settings(v); this.refresh(); }
    else if (a === 'pick') { const [k, o] = v.split(':'); this.d.settings[k] = o; api.settings(k); this.refresh(); }
    else if (a === 'wipe') { if (el.dataset.arm) { api.save.reset(); api.equip(); this.refresh(); } else { el.dataset.arm = 1; el.textContent = 'PRESS AGAIN TO ERASE EVERYTHING'; } }
    else api[a]?.(v);
  }
  slider(i) { const k = i.dataset.set; this.d.settings[k] = +i.value; i.style.setProperty('--p', (i.value - i.min) / (i.max - i.min)); i.nextElementSibling.textContent = this.val(k, +i.value); this.api.settings(k); }
  val(k, v) { return k === 'fov' ? `${Math.round(v)}°` : `${Math.round(v * 100)}%`; }

  // ---- screens -----------------------------------------------------------------
  menu() {
    const { prog } = this.api, m = this.d.mode, dk = this.d.levelDiff || 'medium', best = prog.bestFor(bestKey(m, dk)), day = this.api.dailyInfo(), n = prog.newCount;
    const next = prog.next({ ...this.d.totals, dist: 0, score: 0, time: 0, near: 0, perfect: 0, overdrives: 0, orbs: 0, cleanDist: 0, mode: '' });
    const lv = m === 'levels', tag = lv ? `${LEVELS.length} fixed courses, each wilder than the last. Three stars on every difficulty.` : m === 'daily' ? `Today: <em>${day.name}</em>. ${day.desc}.` : HAS_DIFF.includes(m) ? withDiff({ ...MODES[m] }, dk).tag : MODES[m].tag;
    const hasD = lv || HAS_DIFF.includes(m), dnote = { easy: 'Slower, roomier, three shields that recharge', medium: 'As designed', hard: `Faster and denser, no shield. ${Math.round(ENDLESS_DIFF.hard.flux * 100 - 100)}% more FLUX` };
    const short = { classic: 'CLASSIC', time: 'TIME ATTACK', zen: 'ZEN', daily: 'DAILY', levels: 'LEVELS' };
    return `<div class="col"><div class="brand">${logo()}</div>
      <button class="nav first play" data-act="play"><b>PLAY</b><span>${lv ? 'LEVELS' : MODES[m].name}</span></button>
      <div class="modes">${MENU_MODES.map((k) => `<button class="nav mode ${k === m ? 'on' : ''}" data-act="mode" data-v="${k}">${short[k]}</button>`).join('')}</div>
      <div class="diffs ${hasD ? '' : 'off'}">${hasD ? DIFF_ORDER.map((k) => `<button class="nav dif ${k === dk ? 'on' : ''}" data-act="diff" data-v="${k}" style="--c:${DCOL[k]}">${DIFFS[k].name}</button>`).join('') + `<span>${lv ? DIFFS[dk].tag : `${dnote[dk]}.`}</span>` : `<span>${m === 'daily' ? 'The Daily is the same for everyone: no difficulty to pick' : 'Zen has no difficulty: nothing can stop you'}</span>`}</div>
      <div class="mtag">${tag}<br><span>${lv ? `${prog.levelsDone()} of ${LEVELS.length} finished, ${prog.starCount()} of ${LEVELS.length * 9} stars` : best.score ? `${m === 'daily' ? 'Best today' : 'Your best'} <b>${fmt(best.score)}</b> at ${fmt(best.dist)} m` : 'No score yet. Set the first one.'}</span></div>
      <nav class="links"><button class="nav" data-act="garage">GARAGE${n ? `<i>${n} NEW</i>` : ''}</button><button class="nav" data-act="upgrades">UPGRADES<i class="fx">${fmt(this.d.flux || 0)} FLUX</i></button><button class="nav" data-act="stats">STATISTICS</button><button class="nav" data-act="settingsOpen">SETTINGS</button><button class="nav" data-act="quit">QUIT</button></nav></div>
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
      ${c === 'env' ? `<p class="note">Runs start here; portals take you onward. Now playing: ${SONG_NAMES[eq]} (${WORLDS[eq].genre.toLowerCase()})</p>` : ''}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>
      <div class="livecam"><i></i>LIVE <b>SHOWROOM</b><span>${PAINTS[this.d.equipped.paint]?.[0] || 'STOCK'} PAINT  /  ${ITEMS.trail.items[this.d.equipped.trail][0]} TRAIL  /  OVERDRIVE LV${(this.d.up.core | 0) + 1}</span></div>`;
  }
  stats() {
    const t = this.d.totals, rec = this.stab === 'records', got = ACHIEVEMENTS.filter((a) => this.d.ach[a.id]).length;
    const row = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
    const body = rec ? `<table><thead><tr><th>MODE</th><th>SCORE</th><th>DISTANCE</th><th>COMBO</th><th>TOP SPEED</th></tr></thead><tbody>${MODE_ORDER.flatMap((m) => (HAS_DIFF.includes(m) ? DIFF_ORDER.map((k) => [m, k]) : [[m, null]])).map(([m, k]) => { const b = this.d.best[bestKey(m, k)]; return `<tr><th>${MODES[m].name}${k ? ` <small style="color:${DCOL[k]}">${DIFFS[k].name}</small>` : ''}</th>${b ? `<td>${fmt(b.score)}</td><td>${fmt(b.dist)} m</td><td>${fmt(b.combo)}</td><td>${fmt(b.speed)} km/h</td>` : '<td colspan="4" class="dim">Not raced yet</td>'}</tr>`; }).join('')}</tbody></table>
      <dl>${row('Runs', fmt(t.runs))}${row('Time raced', big(t.time))}${row('Distance', `${(t.dist / 1000).toFixed(1)} km`)}${row('Energy collected', fmt(t.orbs))}${row('Prisms', fmt(t.prisms))}${row('Near misses', fmt(t.near))}${row('Perfect sequences', fmt(t.perfect))}${row('OVERDRIVES', fmt(t.overdrives))}${row('Hazards smashed', fmt(t.smashes))}${row('Best smash chain', fmt(t.bestSmash))}${row('Highest combo', fmt(t.maxCombo))}${row('Daily courses', fmt(Object.keys(this.d.daily).length))}</dl>`
      : `<div class="ach">${ACHIEVEMENTS.map((a) => `<div class="${this.d.ach[a.id] ? 'got' : ''}"><b>${a.name}</b><span>${a.desc}${this.reward(a)}</span></div>`).join('')}</div>`;
    return `<div class="col xwide"><h1>STATISTICS</h1><div class="tabs"><button class="nav tab ${rec ? 'on first' : ''}" data-act="stab" data-v="records">RECORDS</button><button class="nav tab ${rec ? '' : 'on first'}" data-act="stab" data-v="ach">ACHIEVEMENTS ${got}/${ACHIEVEMENTS.length}</button></div>
      <div class="scroll">${body}</div><button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`;
  }
  settings() {
    const s = this.d.settings;
    return `<div class="col xwide"><h1>SETTINGS</h1><div class="scroll sets">${SETTINGS.map(([g, rows]) => `<section><h2>${g}</h2>${rows.map(([k, label, a, b]) => `<div class="set"><label>${label}</label>${
      a === 'bool' ? `<button class="nav tog ${s[k] ? 'on' : ''}" data-act="toggle" data-v="${k}" role="switch" aria-checked="${!!s[k]}">${s[k] ? 'ON' : 'OFF'}</button>`
      : a === 'pick' ? `<div class="picks">${b.map(([v, n]) => `<button class="nav pick ${s[k] === v ? 'on' : ''}" data-act="pick" data-v="${k}:${v}">${n}</button>`).join('')}</div>`
      : `<input class="nav" type="range" tabindex="-1" aria-label="${label}" data-set="${k}" min="${a}" max="${b}" step="0.01" value="${s[k]}" style="--p:${(s[k] - a) / (b - a)}"><output>${this.val(k, s[k])}</output>`}</div>`).join('')}</section>`).join('')}
      <section><h2>DATA</h2><div class="set"><label>Scores, unlocks and statistics</label><button class="nav pick" data-act="wipe">ERASE PROGRESS</button></div></section></div>
      <button class="nav back first" data-act="back">BACK<kbd>ESC</kbd></button></div>`;
  }
  pause() {
    return `<div class="center"><h1>PAUSED</h1><button class="nav first big" data-act="resume">RESUME</button><button class="nav big" data-act="restart">RESTART<kbd>R</kbd></button><button class="nav big" data-act="settingsOpen">SETTINGS</button>${this.data?.zen ? '<button class="nav big" data-act="finish">FINISH RUN</button>' : ''}<button class="nav big" data-act="menu">MAIN MENU</button></div>`;
  }
  levels() {
    const { prog } = this.api, dk = this.d.levelDiff || 'medium', L = LEVELS.map((l, i) => ({ ...l, i, open: prog.levelOpen(i), r: this.d.levels[i]?.[dk] }));
    const focus = this.lastLevel ?? Math.max(0, ...L.filter((l) => l.open).map((l) => l.i));
    return `<div class="col xwide"><h1>LEVELS</h1>
      <div class="tabs">${DIFF_ORDER.map((k) => `<button class="nav tab ${k === dk ? 'on' : ''}" data-act="diff" data-v="${k}">${DIFFS[k].name}</button>`).join('')}<span class="startot">${prog.starCount()} / ${LEVELS.length * 9} <s>&#9733;</s></span></div>
      <p class="note">${DIFFS[dk].tag} Stars: finish, collect 70% of the energy, take no hits.</p>
      <div class="scroll lvscroll">${[0, 12, 24].filter((c0) => c0 < LEVELS.length).map((c0) => `<h2 class="circ">CIRCUIT ${['I', 'II', 'III'][c0 / 12]}</h2><div class="levels">${L.slice(c0, c0 + 12).map((l) => { const w = WORLDS[l.world], st = l.r?.stars || [0, 0, 0];
        return `<button class="nav lvl ${l.open ? '' : 'locked'} ${l.i === focus ? 'first' : ''}" data-act="${l.open ? 'playLevel' : 'deny'}" data-v="${l.i}" style="--c:${w.tint}"><em>${l.i + 1}</em><b>${l.name}</b><span>${l.open ? `${w.name}  /  ${w.genre}` : 'Finish the previous level'}</span><i>${st.map((s) => `<s class="${s ? 'on' : ''}">&#9733;</s>`).join('')}</i><u>${l.r?.score ? fmt(l.r.score) : `${fmt(l.len)} m`}</u></button>`; }).join('')}</div>`).join('')}</div>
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
  over({ run, res, unlocked, next, cause, flux = 0, level = null }) {
    const st = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`, gap = res.previous - run.score, done = level?.got[0];
    const line = level && !done ? `<div class="miss">${fmt(run.dist)} of ${fmt(LEVELS[level.i].len)} m</div>` : res.isBest ? `<div class="pb">NEW PERSONAL BEST</div>` : `<div class="miss">${gap > 0 ? `${fmt(gap)} short of your best` : 'Matched your best'}</div>`;
    const title = level ? `LEVEL ${level.i + 1} ${LEVELS[level.i].name}  /  ${DIFFS[level.diff].name}` : `${MODES[run.mode].name}${run.diff ? `  /  ${DIFFS[run.diff].name}` : ''}`;
    const stars = level ? `<div class="stars">${['FINISH', '70% ENERGY', 'NO HITS'].map((t, k) => `<div class="${level.got[k] ? 'on' : ''}" style="--i:${k}"><s>&#9733;</s><span>${t}</span></div>`).join('')}</div>` : '';
    const buttons = level
      ? `${level.next !== null ? `<button class="nav first play" data-act="nextLevel"><b>NEXT LEVEL</b><span>${LEVELS[level.next].name}</span></button><div class="row"><button class="nav" data-act="restart">RETRY</button>` : `<button class="nav first play" data-act="restart"><b>RETRY</b><span>R</span></button><div class="row">`}<button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="menu">MAIN MENU</button></div>`
      : `<button class="nav first play" data-act="restart"><b>RACE AGAIN</b><span>SPACE</span></button><div class="row"><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="upgrades">UPGRADES</button><button class="nav" data-act="menu">MAIN MENU</button></div>`;
    return `<div class="center over ${res.isBest ? 'isbest' : ''}"><div class="lab">${cause} / ${title}</div><div class="final" data-n="${run.score}">0</div>${line}
      <dl>${st('Distance', `${fmt(run.dist)} m`)}${st('Max speed', `${fmt(run.maxSpeed)} km/h`)}${st('Highest combo', fmt(run.maxCombo))}${st('Near misses', run.near)}${st('Perfects', run.perfect)}${st('Time', clock(run.time))}</dl>
      ${stars}<div class="fluxwin">+${fmt(flux)} FLUX</div>
      ${level ? '' : `<div class="route">${run.route.slice(-6).map((w) => `<span style="--c:${WORLDS[w].tint}">${WORLDS[w].name}</span>`).join('')}</div>`}
      ${unlocked.length ? `<div class="earned"><div class="lab">REWARDS EARNED</div>${unlocked.map((a, i) => `<div style="--i:${i}"><b>${a.name}</b><span>${a.desc}${this.reward(a)}</span></div>`).join('')}</div>` : ''}
      ${next && !level ? `<div class="nexts"><span>Next: <b>${next.a.name}</b> ${next.a.desc}</span><i><u style="width:${Math.round(next.pct * 100)}%"></u></i></div>` : ''}
      ${buttons}</div>`;
  }
  animateOver() {
    this.shownAt = performance.now(); const n = this.root.querySelector('.final'), to = +n.dataset.n, t0 = performance.now();
    const f = () => { if (!n.isConnected) return; const u = Math.min(1, (performance.now() - t0) / 380), k = 1 - (1 - u) ** 4; n.textContent = fmt(to * k); if (u < 1) requestAnimationFrame(f); }; f(); setTimeout(() => { if (n.isConnected) n.textContent = fmt(to); }, 450);
  }
  bye() { return `<div class="center"><h1>SEE YOU OUT THERE</h1><p>Your progress is saved. You can close this window.</p><button class="nav first big" data-act="menu">BACK TO MENU</button></div>`; }
}
