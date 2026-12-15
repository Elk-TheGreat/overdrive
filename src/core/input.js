// Keyboard, mouse and controller. Gameplay keys act on press, with auto-repeat for held lane changes.
const LEFT = ['KeyA', 'ArrowLeft'], RIGHT = ['KeyD', 'ArrowRight'], JUMP = ['Space', 'KeyW', 'ArrowUp'], SLIDE = ['ShiftLeft', 'ShiftRight', 'KeyS', 'ArrowDown', 'ControlLeft'];
const FIRST = 0.15, REPEAT = 0.085;

export class Input {
  constructor() {
    this.held = new Set(); this.dir = 0; this.rep = 0; this.sim = null; this.mouseOn = false; this.sens = 1; this.mx = 0;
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
      if (e.button === 0) this.sim.jump(); else if (e.button === 2) this.sim.slide(); else this.onOverdrive();
    });
    addEventListener('mouseup', (e) => { if (e.button === 2 && this.sim) this.sim.slideEnd(); });
  }
  attach(sim) { this.sim = sim; this.clear(); if (sim && this.mouseOn) { this.mx = sim.p.x / 4.4; } }
  clear() { this.held.clear(); this.dir = 0; if (this.sim) this.sim.slideEnd(); }
  down(e) {
    const c = e.code, s = this.sim;
    if (e.target?.matches?.('textarea')) { if (c === 'Escape') this.onKey(c, e); return; } // typing a ghost code
    if (/^(Arrow|Space|Tab|F1$|F3|Slash|Quote)/.test(c) || (s && c !== 'F11' && c !== 'F12' && !e.altKey)) e.preventDefault();
    if (e.repeat) return;
    this.held.add(c);
    if (this.onKey(c, e)) return;
    if (!s) return;
    if (LEFT.includes(c)) this.steer(-1); else if (RIGHT.includes(c)) this.steer(1);
    else if (JUMP.includes(c)) s.jump(); else if (SLIDE.includes(c)) s.slide();
    else if (c === 'KeyE' || c === 'Enter') this.onOverdrive(); else if (c === 'KeyM') this.onMouseToggle();
  }
  steer(d) { this.dir = d; this.rep = FIRST; this.sim.move(d); }
  up(c) {
    this.held.delete(c); if (!this.sim) return;
    if (SLIDE.includes(c) && !SLIDE.some((k) => this.held.has(k))) this.sim.slideEnd();
    const l = LEFT.some((k) => this.held.has(k)), r = RIGHT.some((k) => this.held.has(k));
    if (this.dir < 0 && !l) { this.dir = r ? 1 : 0; this.rep = FIRST; } else if (this.dir > 0 && !r) { this.dir = l ? -1 : 0; this.rep = FIRST; }
  }
  // Controller (standard mapping): stick or d-pad steers, A or up jumps, B, LT or down slides,
  // X, Y, RB or RT fire OVERDRIVE, Start pauses. In menus the same pad navigates.
  poll(dt) {
    const g = [...(navigator.getGamepads?.() || [])].find((p) => p && p.connected) || null;
    this.pad = g; if (!g) { this.padWas = null; return; }
    const b = (i) => !!g.buttons[i]?.pressed, ax = g.axes[0] || 0, ay = g.axes[1] || 0;
    const now = { L: b(14) || ax < -0.5, R: b(15) || ax > 0.5, U: b(12) || ay < -0.6, D: b(13) || ay > 0.6, A: b(0), B: b(1), O: b(2) || b(3) || b(5) || b(7), S: b(6), ST: b(9), BK: b(8) };
    const was = this.padWas || now; this.padWas = now; const hit = (k) => now[k] && !was[k];
    if (hit('ST')) this.onKey('Escape', {}); if (hit('BK')) this.onKey('KeyC', {}); // Back / View saves a clip
    const s = this.sim;
    if (s) {
      const dir = now.L ? -1 : now.R ? 1 : 0;
      if (dir !== this.padDir) { this.padDir = dir; if (dir) this.steer(dir); else if (!LEFT.concat(RIGHT).some((k) => this.held.has(k))) this.dir = 0; }
      if (hit('A') || hit('U')) s.jump();
      const sl = now.B || now.S || now.D, slw = was.B || was.S || was.D;
      if (sl && !slw) s.slide(); else if (!sl && slw && !SLIDE.some((k) => this.held.has(k))) s.slideEnd();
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
  rumble(s, ms) { if (this.rumbleOn) this.pad?.vibrationActuator?.playEffect?.('dual-rumble', { duration: ms, strongMagnitude: Math.min(1, s), weakMagnitude: Math.min(1, s * 1.4) })?.catch?.(() => {}); }
  update(dt) { if (this.sim && this.dir && (this.rep -= dt) <= 0) { this.rep = REPEAT; this.sim.move(this.dir); } }
}
