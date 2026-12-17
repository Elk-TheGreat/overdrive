// Local persistence. Everything lives in one versioned localStorage record.
const KEY = 'overdrive.save.v1', PROF = 'overdrive.profiles';
// Player profiles: each has its own save; the first keeps the original key, so older saves become PLAYER 1.
const keyOf = (id) => (id ? `${KEY}.p${id}` : KEY);
export function profiles() {
  try { const p = JSON.parse(localStorage.getItem(PROF)); if (p && Array.isArray(p.list) && p.list.length) { if (!p.list.some((x) => x.id === p.cur)) p.cur = p.list[0].id; return p; } } catch { /* none yet */ }
  return { cur: 0, list: [{ id: 0, name: 'PLAYER 1' }] };
}
export function saveProfiles(p) { try { localStorage.setItem(PROF, JSON.stringify(p)); return true; } catch { return false; } }
export function readProfile(id) { try { return JSON.parse(localStorage.getItem(keyOf(id))); } catch { return null; } }
export function writeProfile(id, data) { try { localStorage.setItem(keyOf(id), JSON.stringify(data)); return true; } catch { return false; } }
export function dropProfile(id) { try { localStorage.removeItem(keyOf(id)); } catch { /* fine */ } }

export const DEFAULTS = () => ({
  settings: {
    quality: 'high', dynamic: true, bloom: 0.45, blur: 0, shake: 0.5, flash: 0.6, fov: 66, look: 3, crt: true, retro: true, fps: false, fullscreen: location.hash === '#app',
    master: 0.8, music: 0.75, sfx: 0.85, mouse: false, sens: 1, rumble: true, cb: false, calm: false, speed: 1, announcer: true, cinema: true, seasonal: true, assist: false, cues: false, hc: false, clips: true, ghosts: true,
  },
  equipped: { paint: 'stock', craft: 'vector', kit: 'stock', env: 'meridian', trail: 'ion', fx: 'sparks', orb: 'orb', od: 'hyperlight' },
  history: [], // the last 200 runs: [day, mode, score, dist]
  killers: {}, // hazard type -> hits taken from it
  worldDist: {}, // world -> metres raced there
  craftDist: {}, // craft -> metres raced in it
  looks: {}, // craft -> { decal, exhaust, pose } (see game/mastery.js)
  variants: {}, // world -> night | storm | neon
  tours: {}, // tournament key -> { code, best, last, n, at }
  editor: {}, // the course editor's work in progress and course pack
  mode: 'classic',
  best: {}, // mode -> { score, dist, time, combo, speed }
  daily: {}, // date -> { score, dist, runs }
  weekly: {}, // ISO week -> { score, dist, runs, medals }
  ghosts: {}, // L<level>.<diff>, D<date>, W<week>, E<mode>.<diff> -> a saved ghost (see game/ghost.js)
  remix: { rank: 0, best: 0 }, secret: {}, secretSeen: false,
  bossKinds: [], // every kind of boss ever brought down (MONSTER HUNTER)
  weeklyGold: false, touchSetup: 0, // a Weekly gold ever earned; touch defaults applied once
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
    const d = DEFAULTS(); let raw = null; this.prof = profiles(); this.key = keyOf(this.prof.cur);
    try { raw = JSON.parse(localStorage.getItem(this.key)); } catch { /* corrupt or unavailable: start fresh */ }
    this.data = d;
    if (raw && typeof raw === 'object') for (const k in d) {
      if (raw[k] === undefined || raw[k] === null) continue;
      d[k] = Array.isArray(d[k]) ? (Array.isArray(raw[k]) ? raw[k] : d[k]) : typeof d[k] === 'object' ? { ...d[k], ...raw[k] } : raw[k];
    }
    this.migrate(raw);
  }
  // Newer looks: older saves keep their scores but pick up the current picture settings once (v3: arcade, no motion blur, CRT on).
  migrate(raw) { if (raw?.settings && raw.settings.look !== 3) { const n = DEFAULTS().settings; for (const k of (raw.settings.look === 2 ? ['blur', 'look', 'crt', 'retro'] : ['bloom', 'blur', 'shake', 'flash', 'fov', 'look', 'crt', 'retro'])) this.data.settings[k] = n[k]; this.write(); } }
  write() { try { localStorage.setItem(this.key, JSON.stringify(this.data)); this.ok = true; } catch { this.ok = false; } }
  reset() { const keep = this.data.settings; this.data = DEFAULTS(); this.data.settings = keep; this.write(); }
}
