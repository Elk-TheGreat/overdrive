// Local persistence. Everything lives in one versioned localStorage record.
const KEY = 'overdrive.save.v1';

export const DEFAULTS = () => ({
  settings: {
    quality: 'high', dynamic: true, bloom: 0.45, blur: 0, shake: 0.5, flash: 0.6, fov: 66, look: 3, crt: true, retro: true, fps: false, fullscreen: location.hash === '#app',
    master: 0.8, music: 0.75, sfx: 0.85, mouse: false, sens: 1, rumble: true, cb: false, calm: false, speed: 1, clips: true, ghosts: true,
  },
  equipped: { paint: 'stock', craft: 'vector', kit: 'stock', env: 'meridian', trail: 'ion', fx: 'sparks', orb: 'orb', od: 'hyperlight' },
  history: [], // the last 200 runs: [day, mode, score, dist]
  killers: {}, // hazard type -> hits taken from it
  worldDist: {}, // world -> metres raced there
  mode: 'classic',
  best: {}, // mode -> { score, dist, time, combo, speed }
  daily: {}, // date -> { score, dist, runs }
  weekly: {}, // ISO week -> { score, dist, runs, medals }
  ghosts: {}, // L<level>.<diff>, D<date>, W<week>, E<mode>.<diff> -> a saved ghost (see game/ghost.js)
  remix: { rank: 0, best: 0 },
  ach: {}, // id -> ISO date
  seen: [], // unlocked items already viewed in the garage
  envs: [], // environments raced in
  flux: 0, // currency for upgrades
  up: {}, // upgrade id -> level 0-5
  levels: {}, // level index -> { easy|medium|hard: { stars: [finish, energy, clean], score } }
  levelDiff: 'medium',
  totals: { runs: 0, time: 0, dist: 0, orbs: 0, prisms: 0, near: 0, perfect: 0, smashes: 0, overdrives: 0, hits: 0, score: 0, maxCombo: 0, maxMult: 1, maxSpeed: 0, bestSmash: 0, bestNearStreak: 0 },
});

export class Save {
  constructor() {
    this.ok = true;
    const d = DEFAULTS(); let raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY)); } catch { /* corrupt or unavailable: start fresh */ }
    this.data = d;
    if (raw && typeof raw === 'object') for (const k in d) {
      if (raw[k] === undefined || raw[k] === null) continue;
      d[k] = Array.isArray(d[k]) ? (Array.isArray(raw[k]) ? raw[k] : d[k]) : typeof d[k] === 'object' ? { ...d[k], ...raw[k] } : raw[k];
    }
    this.migrate(raw);
  }
  // Newer looks: older saves keep their scores but pick up the current picture settings once (v3: arcade, no motion blur, CRT on).
  migrate(raw) { if (raw?.settings && raw.settings.look !== 3) { const n = DEFAULTS().settings; for (const k of (raw.settings.look === 2 ? ['blur', 'look', 'crt', 'retro'] : ['bloom', 'blur', 'shake', 'flash', 'fov', 'look', 'crt', 'retro'])) this.data.settings[k] = n[k]; this.write(); } }
  write() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); this.ok = true; } catch { this.ok = false; } }
  reset() { const keep = this.data.settings; this.data = DEFAULTS(); this.data.settings = keep; this.write(); }
}
