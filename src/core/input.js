// Keyboard, mouse and controller. Gameplay keys act on press, with auto-repeat for held lane changes.
// Default bindings; Settings > Keys and buttons replaces them. Two keys per action, plus controller buttons.
export const KEYS = { left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'], jump: ['Space', 'ArrowUp'], slide: ['ShiftLeft', 'ArrowDown'], od: ['KeyE', 'Enter'] };
export const PADS = { jump: [0], slide: [1, 6], od: [2, 3, 5, 7] };
const EXTRA = { jump: ['KeyW'], slide: ['KeyS', 'ShiftRight', 'ControlLeft'] }; // always on while the defaults are in use
const FIRST = 0.15, REPEAT = 0.085;

export class Input {
  constructor() {
    this.setBinds(); this.held = new Set(); this.dir = 0; this.rep = 0; this.sim = null; this.mouseOn = false; this.sens = 1; this.mx = 0;
    this.onKey = () => {}; this.onOverdrive = () => {}; this.onMouseToggle = () => {};
    addEventListener('keydown', (e) => this.down(e));
    addEventListener('keyup', (e) => this.up(e.code));
    addEventListener('blur', () => this.clear());
    addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('mousemove', (e) => {
      if (document.pointerLockElement) this.mx = Math.max(-1, Math.min(1, this.mx + (e.movementX / innerWidth) * 3.2 * this.sens));
      else this.mx = Math.max(-1, Math.min(1, ((e.clientX / innerWidth) * 2 - 1) * 1.7 * this.sens));
      if (this.sim && this.mouseOn) this.sim.setMouse(this.mx);
    });
    addEventListener('mousedown', (e) => {
      if (!this.sim || !this.mouseOn) return;
      if (e.button === 0) this.doJump(); else if (e.button === 2) this.doSlide(); else this.onOverdrive();
    });
    addEventListener('mouseup', (e) => { if ((e.button === 2 || (this.assist && e.button === 0)) && this.sim) this.doSlideEnd(); });
    // Touch: swipe left or right to change lanes (keep swiping to cross several), up to jump, down to slide
    // (held while the finger stays down), double-tap for OVERDRIVE. On-screen buttons pause and fire OVERDRIVE.
    this.T = new Map(); this.lastTap = 0; const opt = { passive: false };
    addEventListener('touchstart', (e) => {
      if (!this.touch) { this.touch = true; document.body.classList.add('touch'); this.onTouch?.(); }
      const btn = e.target.closest?.('.tbtn'); if (btn) { e.preventDefault(); if (btn.dataset.t === 'pause') this.onKey('Escape', {}); else this.onOverdrive(); return; }
      if (!this.sim || e.target.closest?.('#ui .screen')) return;
      e.preventDefault();
      if (this.assist) { this.doJump(); for (const t of e.changedTouches) this.T.set(t.identifier, { x: t.clientX, y: t.clientY, ox: t.clientX, oy: t.clientY, t: performance.now(), acted: true, sliding: true }); return; } // one button: any touch dodges
      for (const t of e.changedTouches) this.T.set(t.identifier, { x: t.clientX, y: t.clientY, ox: t.clientX, oy: t.clientY, t: performance.now(), acted: false, jumped: false, sliding: false });
    }, opt);
    addEventListener('touchmove', (e) => {
      if (!this.sim || !this.T.size) return; e.preventDefault(); if (this.assist) return;
      const th = Math.min(innerWidth, innerHeight) * 0.08;
      for (const t of e.changedTouches) {
        const s = this.T.get(t.identifier); if (!s) continue;
        const dx = t.clientX - s.ox, dy = t.clientY - s.oy;
        if (Math.abs(dx) > th * (s.lanes ? 2.6 : 1) && Math.abs(dx) > Math.abs(dy) * 1.1) { this.sim.move(Math.sign(dx)); s.lanes = (s.lanes || 0) + 1; s.ox = t.clientX; s.oy = t.clientY; s.acted = true; } // further lanes need a longer swipe
        else if (dy < -th && Math.abs(dy) > Math.abs(dx)) { if (!s.jumped) this.doJump(); s.jumped = s.acted = true; s.oy = t.clientY; s.ox = t.clientX; }
        else if (dy > th && Math.abs(dy) > Math.abs(dx)) { if (!s.sliding) this.doSlide(); s.sliding = s.acted = true; s.oy = t.clientY; s.ox = t.clientX; }
      }
    }, opt);
    const end = (e) => {
      for (const t of e.changedTouches) {
        const s = this.T.get(t.identifier); if (!s) continue; this.T.delete(t.identifier);
        if (s.sliding && this.sim && ![...this.T.values()].some((o) => o.sliding)) this.doSlideEnd();
        if (!s.acted && performance.now() - s.t < 260 && this.sim) { const n = performance.now(); if (n - this.lastTap < 320) { this.onOverdrive(); this.lastTap = 0; } else this.lastTap = n; }
      }
    };
    addEventListener('touchend', end); addEventListener('touchcancel', end);
  }
  setBinds(keys = {}, pads = {}) { // missing or empty actions fall back to the defaults
    this.B = {}; for (const k in KEYS) this.B[k] = keys[k]?.length ? [...keys[k]] : [...KEYS[k], ...(EXTRA[k] || [])];
    this.PB = {}; for (const k in PADS) this.PB[k] = pads[k]?.length ? [...pads[k]] : [...PADS[k]];
  }
  // One-button assist: steering is done for you and every jump or slide input becomes one "dodge" button.
  doJump() { if (!this.sim) return; if (this.assist) this.onDodge(true); else this.sim.jump(true); }
  doSlide() { if (!this.sim) return; if (this.assist) this.onDodge(true); else this.sim.slide(); }
  doSlideEnd() { if (!this.sim) return; if (this.assist) this.onDodge(false); else this.sim.slideEnd(); }
  attach(sim) { this.sim = sim; this.clear(); if (sim && this.mouseOn) { this.mx = sim.p.x / 4.4; } }
  clear() { this.held.clear(); this.T?.clear(); this.dir = 0; if (this.sim) this.sim.slideEnd(); }
  isSlideKey(c) { return this.B.slide.includes(c) || (this.assist && this.B.jump.includes(c)); }
  down(e) {
    const c = e.code, s = this.sim;
    if (e.target?.matches?.('textarea, input.pname')) { if (c === 'Escape') this.onKey(c, e); return; } // typing a code or a name
    if (/^(Arrow|Space|Tab|F1$|F3|Slash|Quote)/.test(c) || (s && c !== 'F11' && c !== 'F12' && !e.altKey)) e.preventDefault();
    if (e.repeat) return;
    this.held.add(c);
    if (this.onKey(c, e)) return;
    if (!s) return;
    if (this.B.left.includes(c)) { if (!this.assist) this.steer(-1); } else if (this.B.right.includes(c)) { if (!this.assist) this.steer(1); }
    else if (this.B.jump.includes(c)) this.doJump(); else if (this.B.slide.includes(c)) this.doSlide();
    else if (this.B.od.includes(c)) this.onOverdrive(); else if (c === 'KeyM') this.onMouseToggle();
  }
  steer(d) { if (this.assist) return; this.dir = d; this.rep = FIRST; this.sim.move(d); }
  up(c) {
    this.held.delete(c); if (!this.sim) return;
    if (this.isSlideKey(c) && ![...this.held].some((k) => this.isSlideKey(k))) this.doSlideEnd();
    const l = this.B.left.some((k) => this.held.has(k)), r = this.B.right.some((k) => this.held.has(k));
    if (this.dir < 0 && !l) { this.dir = r ? 1 : 0; this.rep = FIRST; } else if (this.dir > 0 && !r) { this.dir = l ? -1 : 0; this.rep = FIRST; }
  }
  // Controller (standard mapping): stick or d-pad steers, A or up jumps, B, LT or down slides,
  // X, Y, RB or RT fire OVERDRIVE, Start pauses. In menus the same pad navigates.
  poll(dt) {
    const g = [...(navigator.getGamepads?.() || [])].find((p) => p && p.connected) || null;
    this.pad = g; if (!g) { this.padWas = null; return; }
    const b = (i) => !!g.buttons[i]?.pressed, ax = g.axes[0] || 0, ay = g.axes[1] || 0, any = (l) => l.some(b);
    if (this.capture) { const i = g.buttons.findIndex((x, k) => x.pressed && k !== 9 && !(this.padHeld || []).includes(k)); this.padHeld = g.buttons.map((x, k) => (x.pressed ? k : -1)).filter((k) => k >= 0); if (i >= 0) this.capture(i); return; } // Settings is waiting for a button
    const now = { L: b(14) || ax < -0.5, R: b(15) || ax > 0.5, U: b(12) || ay < -0.6, D: b(13) || ay > 0.6, A: b(0), B: b(1), J: any(this.PB.jump), SL: any(this.PB.slide), O: any(this.PB.od), ST: b(9), BK: b(8) };
    const was = this.padWas || now; this.padWas = now; const hit = (k) => now[k] && !was[k];
    if (hit('ST')) this.onKey('Escape', {}); if (hit('BK')) this.onKey('KeyC', {}); // Back / View saves a clip
    const s = this.sim;
    if (s) {
      const dir = now.L ? -1 : now.R ? 1 : 0;
      if (dir !== this.padDir) { this.padDir = dir; if (dir) this.steer(dir); else if (!this.B.left.concat(this.B.right).some((k) => this.held.has(k))) this.dir = 0; }
      if (hit('J') || hit('U')) this.doJump();
      const sl = now.SL || now.D || (this.assist && now.J), slw = was.SL || was.D || (this.assist && was.J);
      if (sl && !slw && !(this.assist && hit('J'))) this.doSlide(); else if (!sl && slw && ![...this.held].some((k) => this.isSlideKey(k))) this.doSlideEnd();
      if (hit('O')) this.onOverdrive();
    } else {
      this.padDir = 0;
      const nav = now.U ? 'ArrowUp' : now.D ? 'ArrowDown' : now.L ? 'ArrowLeft' : now.R ? 'ArrowRight' : null;
      if (nav !== this.padNav) { this.padNav = nav; this.navT = 0.38; if (nav) this.onKey(nav, {}); } else if (nav && (this.navT -= dt) <= 0) { this.navT = 0.11; this.onKey(nav, {}); }
      if (hit('A')) this.onKey('Enter', {});
      if (hit('B')) this.onKey('Escape', {});
    }
  }
  // A pattern: [strength, ms, pause after] steps, so each hazard has a feel of its own on a controller.
  pattern(steps) { if (!this.rumbleOn || !this.pad) return; let t = 0; for (const [s, ms, gap = 40] of steps) { setTimeout(() => this.rumble(s, ms), t); t += ms + gap; } }
  rumble(s, ms) { if (this.rumbleOn && !this.pad && this.touch && s >= 0.3) navigator.vibrate?.(Math.round(ms * Math.min(1, s))); if (this.rumbleOn) this.pad?.vibrationActuator?.playEffect?.('dual-rumble', { duration: ms, strongMagnitude: Math.min(1, s), weakMagnitude: Math.min(1, s * 1.4) })?.catch?.(() => {}); }
  update(dt) { if (this.sim && this.dir && (this.rep -= dt) <= 0) { this.rep = REPEAT; this.sim.move(this.dir); } }
}
