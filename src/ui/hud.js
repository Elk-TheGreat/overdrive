// In-game HUD. DOM writes only happen when a displayed value changes.
import { toKmh, COMBO_TIERS, COMBO_TIME, OD } from '../core/config.js';
import { WORLDS } from '../game/worlds.js';
import { POWERS } from '../game/generator.js';

export const fmt = (n) => Math.floor(n).toLocaleString('en-US');
const SEGS = 20;
// The reactor's energy gauge: twenty arc segments over a half dial that rises from the bottom edge.
const arc = (i) => { const a0 = (180 + i * 9 + 0.9) * Math.PI / 180, a1 = a0 + 7.2 * Math.PI / 180, P = (a) => `${(60 + 50 * Math.cos(a)).toFixed(2)} ${(60 + 50 * Math.sin(a)).toFixed(2)}`; return `<path d="M${P(a0)}A50 50 0 0 1 ${P(a1)}"/>`; };
const SHORT = { magnet: 'MAGNET', double: 'x2 SCORE', warp: 'WARP', barrier: 'BARRIER', graze: 'GRAZE' };

export class Hud {
  constructor(root) {
    root.innerHTML = `
      <div class="h-tl"><div class="lab">SCORE</div><div class="h-score" data-h="score">0</div>
        <div class="h-best"><i data-h="bestbar"></i></div><div class="h-bestt" data-h="best"></div></div>
      <div class="h-tr"><div class="lab" data-h="sector">WORLD 1</div><div class="h-dist"><b data-h="dist">0</b><span>M</span></div></div>
      <div class="h-time" data-h="time"></div><div class="h-ghost" data-h="ghost"></div>
      <div class="h-bl"><div class="h-speed"><b data-h="speed">0</b><span>KM/H</span></div><div class="h-sbar"><i data-h="sbar"></i></div></div>
      <div class="h-br" data-h="cbox"><div class="h-mult" data-h="mult">x1</div><div class="h-combo"><b data-h="combo">0</b> COMBO</div>
        <div class="h-cbar"><i data-h="cbar"></i></div><div class="h-nbar"><i data-h="nbar"></i></div></div>
      <div class="h-od" data-h="od"><div class="h-pws" data-h="pws"></div>
        <div class="h-dial"><svg viewBox="0 0 120 62"><path class="h-spin" d="M21 60A39 39 0 0 1 99 60"/><path class="h-spin2" d="M27 60A33 33 0 0 1 93 60"/><g class="h-segs">${Array.from({ length: SEGS }, (_, i) => arc(i)).join('')}</g></svg>
          <b data-h="odv">0</b><span data-h="odl">OVERDRIVE</span></div>
        <div class="h-side"><span class="h-shield" data-h="shield"></span></div></div>
      <button class="tbtn tpause" data-t="pause" aria-label="Pause"><i></i><i></i></button><button class="tbtn tod" data-t="od" aria-label="OVERDRIVE">OD</button><div class="h-gate" data-h="gate"><div></div><div></div></div><div class="h-hint" data-h="hint"></div><div class="h-banner" data-h="banner"></div><div class="h-bossbar" data-h="bossbar"><b data-h="bossname"></b><i><s data-h="bosshp"></s></i></div><div class="h-pops" data-h="pops"></div><div class="h-toasts" data-h="toasts"></div><div class="h-frame"></div>`;
    this.root = root; this.e = {}; this.c = {};
    root.querySelectorAll('[data-h]').forEach((n) => { this.e[n.dataset.h] = n; });
    this.segs = [...root.querySelectorAll('.h-segs path')]; this.chips = {};
    this.shown = 0;
  }
  txt(k, v) { if (this.c[k] !== v) { this.c[k] = v; this.e[k].textContent = v; } }
  bar(k, v) { v = Math.round(Math.max(0, Math.min(1, v)) * 400) / 400; if (this.c['b' + k] !== v) { this.c['b' + k] = v; this.e[k].style.transform = `scaleX(${v})`; } }
  cls(el, name, on) { const k = name + (el.dataset.h || 'root'); if (this.c[k] !== on) { this.c[k] = on; el.classList.toggle(name, on); } }
  reset(sim, best) {
    this.best = best; this.shown = 0; this.e.pops.innerHTML = ''; this.e.banner.className = 'h-banner'; this.e.banner.innerHTML = ''; this.hint(null); this.gate(null);
    this.e.time.style.display = sim.mode.limit ? '' : 'none'; this.e.pws.innerHTML = ''; this.chips = {};
    this.txt('best', best ? `BEST ${fmt(best)}` : 'SET A RECORD');
    this.cls(this.root, 'zen', !!sim.mode.zen); this.cls(this.root, 'record', false);
  }
  update(sim, dt) {
    this.shown += (sim.score - this.shown) * (1 - Math.exp(-dt * 14)); if (sim.score - this.shown < 2) this.shown = sim.score;
    { const v = String(Math.floor(this.shown)), z = Math.max(0, 8 - v.length); if (this.c.score !== v) { this.c.score = v; this.e.score.innerHTML = `<i>${'0'.repeat(z)}</i>${v}`; } } this.bar('bestbar', this.best ? sim.score / this.best : 1);
    { const b = sim.boss; this.cls(this.e.bossbar, 'on', !!b && !b.down); if (b) { this.txt('bossname', `${b.name}   ${b.hp} HITS LEFT`); const w = `${(b.hp / b.max) * 100}%`; if (this.c.bw !== w) { this.c.bw = w; this.e.bosshp.style.width = w; } } }
    this.txt('dist', fmt(sim.dist)); this.txt('sector', sim.mode.length ? `${WORLDS[sim.world].name}  ${Math.min(99, Math.floor((sim.dist / sim.mode.length) * 100))}%` : WORLDS[sim.world].name);
    this.txt('speed', String(Math.round(toKmh(sim.speed) / 3) * 3)); this.bar('sbar', (toKmh(sim.speed) - 250) / 1100);
    this.txt('mult', `x${sim.multTotal}`); this.txt('combo', String(sim.combo));
    const t = sim.mult, lo = COMBO_TIERS[t - 1], hi = COMBO_TIERS[t]; this.bar('nbar', hi ? (sim.combo - lo) / (hi - lo) : 1);
    this.bar('cbar', sim.od > 0 ? 1 : sim.combo ? sim.comboT / COMBO_TIME : 0);
    this.cls(this.e.cbox, 'off', sim.combo === 0); this.cls(this.e.cbox, 'low', sim.combo > 0 && sim.od <= 0 && sim.comboT < 1.3);
    if (this.c.tier !== t) { this.c.tier = t; this.e.cbox.style.setProperty('--t', (t - 1) / 7); }
    const on = sim.od > 0, v = on ? Math.min(1, sim.od / (sim.odTime || OD.time)) : sim.energy / 100, n = Math.ceil(v * SEGS - 0.001);
    if (this.c.seg !== n) { this.c.seg = n; this.segs.forEach((s, i) => s.classList.toggle('on', i < n)); }
    this.cls(this.root, 'od', on); this.cls(this.e.od, 'ready', !on && sim.energy >= 100); this.cls(this.root, 'odready', !on && sim.energy >= 100 && sim.alive); this.cls(this.root, 'practice', !!sim.practice); this.cls(this.e.od, 'ending', on && sim.od < 1.5);
    this.txt('odl', on ? `LV${(sim.odTier || 0) + 1} OVERDRIVE` : sim.energy >= 100 ? (document.body.classList.contains('touch') ? 'TAP OD' : 'PRESS E') : 'ENERGY'); this.txt('odv', on ? sim.od.toFixed(1) : String(Math.floor(sim.energy)));
    this.powers(sim);
    this.txt('shield', !sim.mode.shield ? '' : sim.shield ? 'SHIELD UP' : sim.mode.regen ? `SHIELD ${Math.floor((sim.shieldT / sim.mode.regen) * 100)}%` : 'SHIELD LOST'); this.cls(this.e.shield, 'down', !!sim.mode.shield && !sim.shield);
    if (sim.mode.limit) { this.txt('time', sim.timeLeft.toFixed(sim.timeLeft < 10 ? 1 : 0)); this.cls(this.e.time, 'low', sim.timeLeft < 10); }
  }
  powers(sim) { // a chip per active power-up, with the time it has left
    const live = Object.keys(sim.pw).filter((k) => sim.pw[k] > 0); if (sim.bubble) live.push('barrier'); if (sim.graze > 0) live.push('graze'); // the graze meter rides along as a chip
    const P = this.e.pws;
    for (const k in this.chips) if (!live.includes(k)) { const c = this.chips[k].el; c.classList.add('gone'); setTimeout(() => c.remove(), 250); delete this.chips[k]; }
    for (const k of live) {
      if (!this.chips[k]) { const el = document.createElement('div'); el.className = 'chip'; el.style.setProperty('--c', k === 'graze' ? '#ffd45c' : POWERS[k].tint); el.innerHTML = `<b>${SHORT[k]}</b><i><s></s></i>`; P.append(el); this.chips[k] = { el, bar: el.querySelector('s'), v: -1 }; }
      const c = this.chips[k], v = k === 'barrier' ? 1 : k === 'graze' ? Math.round(sim.graze) / 100 : Math.round((sim.pw[k] / POWERS[k].time) * 200) / 200;
      if (c.v !== v) { c.v = v; c.bar.style.transform = `scaleX(${v})`; if (k === 'graze') { c.el.classList.toggle('full', sim.grazed); c.el.querySelector('b').textContent = sim.grazed ? 'GRAZE FULL' : 'GRAZE'; } else c.el.classList.toggle('low', k !== 'barrier' && sim.pw[k] < 1.8); }
    }
  }
  bump(k) { const n = this.e[k]; n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump'); }
  pop(text, sub, x, y, kind = '', tint = '') {
    const P = this.e.pops; while (P.childElementCount > 5) P.firstChild.remove();
    const d = document.createElement('div'); d.className = `pop ${kind}`; d.style.left = `${x}px`; d.style.top = `${y}px`; if (tint) d.style.setProperty('--c', tint); d.innerHTML = `<b>${text}</b>${sub ? `<span>${sub}</span>` : ''}`;
    d.addEventListener('animationend', () => d.remove()); P.append(d);
  }
  gate(worlds, side) { // the two destinations, left and right, with the one you are lined up for lit
    const g = this.e.gate, id = worlds ? worlds[0].id + worlds[1].id : '';
    if (this.c.gate !== id) { this.c.gate = id; if (worlds) worlds.forEach((w, i) => { g.children[i].style.setProperty('--c', w.tint); g.children[i].innerHTML = `<b>${w.name}</b><span>${w.genre}</span>`; }); g.classList.toggle('show', !!worlds); }
    if (worlds && this.c.gside !== side) { this.c.gside = side; g.children[0].classList.toggle('on', side === 0); g.children[1].classList.toggle('on', side === 1); }
  }
  ghost(g, sim) { // the gap to a ghost: metres ahead or behind, or where it went out
    const e = this.e.ghost; if (!g) { this.cls(e, 'show', false); return; } this.cls(e, 'show', true);
    if (g.done) { this.txt('ghost', g.finished ? 'GHOST FINISHED' : `GHOST OUT AT ${fmt(g.final)} M`); this.cls(e, 'ahead', !g.finished); return; }
    const gap = Math.round(sim.dist - g.dist); this.txt('ghost', `GHOST  ${gap >= 0 ? '+' : ''}${fmt(gap)} M`); this.cls(e, 'ahead', gap >= 0);
  }
  struck() { const b = this.e.bossbar; b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); }
  bannerOn() { return performance.now() < this.bannerT; }
  banner(text, sub, kind = '', tint = '') {
    this.bannerT = performance.now() + 1050;
    const b = this.e.banner; b.style.setProperty('--c', tint || '#fff'); b.className = 'h-banner'; void b.offsetWidth; b.innerHTML = `<b>${text}</b>${sub ? `<span>${sub}</span>` : ''}`; b.className = `h-banner show ${kind}`;
  }
  toast(title, sub) {
    const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = `<b>${title}</b><span>${sub}</span>`; d.addEventListener('animationend', () => d.remove()); const T = this.e.toasts; while (T.childElementCount > 2) T.firstChild.remove(); T.append(d);
  }
  hint(h) { // { key, text }
    const s = h ? h.key + h.text : ''; if (this.c.hint === s) return; this.c.hint = s;
    this.e.hint.innerHTML = h ? `${h.key.split(' ').map((k) => `<kbd>${k}</kbd>`).join('')}<span>${h.text}</span>` : ''; this.e.hint.classList.toggle('show', !!h);
  }
}
