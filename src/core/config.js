// Shared gameplay constants. 1 world unit = 1 metre.
export const LANES = 5;
export const LANE_W = 2.2;
export const laneX = (l) => (l - (LANES - 1) / 2) * LANE_W;
export const TRACK_HALF = (LANES * LANE_W) / 2;

export const PLAYER = {
  halfW: 0.5, halfLen: 0.7, height: 1.0, slideHeight: 0.5,
  jumpHeight: 2.4, jumpTime: 0.62, slideTime: 0.58,
  laneSharpness: 27, mouseSharpness: 32, jumpBuffer: 0.2,
  edgeGrace: 0.34, // clipping a hazard's edge by less than this slides you off it instead of crashing
};
PLAYER.gravity = (8 * PLAYER.jumpHeight) / PLAYER.jumpTime ** 2;
PLAYER.jumpVel = (4 * PLAYER.jumpHeight) / PLAYER.jumpTime;

export const VIEW_AHEAD = 340;

export const SCORE = { metre: 2, orb: 50, prism: 600, near: 250, smash: 200, perfect: 1500, portal: 1000, discover: 2500, pad: 300, event: 3000, strike: 800, boss: 25000 };
export const ENERGY = { orb: 1.5, prism: 15, near: 6, perfect: 12, dodge: 0.6 };
// Combo needed for each multiplier step (index 0 = x1).
export const COMBO_TIERS = [0, 12, 30, 60, 105, 170, 260, 380];
export const COMBO_TIME = 4.0;

export const OD = { time: 6, maxTime: 11, speed: 1.42, orbExtend: 0.05, smashExtend: 0.14, grace: 1.3, orbValue: 3 };

export const MODES = {
  classic: {
    id: 'classic', name: 'CLASSIC', tag: 'Endless. Faster every second.',
    v0: 44, vMax: 108, vLen: 4600, diffOffset: 0, diffLen: 4600,
    startEnergy: 50, shield: 1, regen: 16, lethal: true,
  },
  time: {
    id: 'time', name: 'TIME ATTACK', tag: '75 seconds. Every hit costs five.',
    v0: 56, vMax: 108, vLen: 4200, diffOffset: 500, diffLen: 4600,
    startEnergy: 60, shield: 0, regen: 0, lethal: false, limit: 75, hitPenalty: 5,
  },
  zen: {
    id: 'zen', name: 'ZEN', tag: 'Nothing can stop you. Just flow.',
    v0: 46, vMax: 60, vLen: 6000, diffOffset: 0, diffLen: 30000, gapScale: 1.45, zen: true,
    startEnergy: 40, shield: 0, regen: 0, lethal: false,
  },
  daily: {
    id: 'daily', name: 'DAILY CHALLENGE', tag: 'One course a day, the same for everyone.',
    v0: 50, vMax: 108, vLen: 4300, diffOffset: 350, diffLen: 4400,
    startEnergy: 50, shield: 1, regen: 0, lethal: true,
  },
  weekly: {
    id: 'weekly', name: 'WEEKLY GAUNTLET', tag: 'One long, hard course a week, the same for everyone.',
    v0: 52, vMax: 114, vLen: 3800, diffOffset: 1400, diffLen: 4000,
    startEnergy: 50, shield: 1, regen: 30, lethal: true, gapScale: 0.96,
  },
};
export const MODE_ORDER = ['classic', 'time', 'zen', 'daily', 'weekly'];
// The Weekly Gauntlet: medals for distance, each paying FLUX once a week.
export const WEEKLY_MEDALS = [3000, 6000, 9000], MEDAL_NAMES = ['BRONZE', 'SILVER', 'GOLD'], MEDAL_FLUX = [400, 900, 1800];
export const medalsFor = (dist) => WEEKLY_MEDALS.filter((m) => dist >= m).length;
export const weekKey = (d = new Date()) => { // ISO week in UTC, so it turns over at the same moment for everyone
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())), day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
  const w = Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7); return `${t.getUTCFullYear()}-W${String(w).padStart(2, '0')}`;
};

export const DAILY_MODS = [
  { id: 'surge', name: 'SURGE', desc: 'Everything runs 10% faster', apply: (m) => { m.v0 *= 1.1; m.vMax *= 1.08; } },
  { id: 'reactor', name: 'REACTOR', desc: 'Energy charges twice as fast', apply: (m) => { m.energyMul = 2; } },
  { id: 'swarm', name: 'SWARM', desc: 'Starts deep in the difficulty curve', apply: (m) => { m.diffOffset = 1600; } },
  { id: 'glass', name: 'GLASS', desc: 'No shield. Near misses pay double', apply: (m) => { m.shield = 0; m.nearMul = 2; } },
  { id: 'static', name: 'STATIC', desc: 'Moving hazards from the first second', apply: (m) => { m.early = true; m.diffOffset = 900; } },
];

// ---- Levels: fixed courses, one per world, each on three difficulties -------------------------
export const DIFFS = {
  easy: { id: 'easy', name: 'EASY', tag: 'Slower, roomier, three shields that recharge.', speed: 0.86, gap: 1.22, diff: -500, shield: 3, regen: 9 },
  medium: { id: 'medium', name: 'MEDIUM', tag: 'The course as designed. One shield.', speed: 1, gap: 1, diff: 0, shield: 1, regen: 16 },
  hard: { id: 'hard', name: 'HARD', tag: 'Faster and denser. No shield.', speed: 1.12, gap: 0.92, diff: 1300, shield: 0, regen: 0 },
};
export const DIFF_ORDER = ['easy', 'medium', 'hard'];
const LV = (name, world, len, at, phrases, intro, boss = null) => ({ name, world, len, at, phrases, intro, boss });
// A level across several worlds: gates split the course into equal legs, each a world of its own.
const LVR = (name, route, len, at, phrases, intro, boss = null) => ({ ...LV(name, route[0], len, at, phrases, intro, boss), route, legs: route.slice(1).map((_, k) => Math.round((len * (k + 1)) / route.length)) });
export const LEVELS = [
  LV('FIRST LIGHT', 'meridian', 1300, 0, ['scatter', 'hurdles', 'ducks'], 'Go around magenta, jump cyan, slide under violet'),
  LV('LOW TIDE', 'coast', 1500, 150, ['scatter', 'hurdles', 'ducks', 'pits', 'weave'], 'New: pits. Jump the cyan-rimmed gaps'),
  LV('UNDERTOW', 'reef', 1700, 300, ['scatter', 'weave', 'movers', 'corridor', 'pits'], 'Movers drift, then lock into their lane'),
  LV('SANDSTORM', 'dune', 1900, 500, ['scatter', 'popups', 'needle', 'pits', 'hurdles'], 'Pop-ups rise from the road. Read the floor'),
  LV('WHITEOUT', 'frost', 2100, 700, ['weave', 'shifters', 'slalom', 'drops', 'ducks'], 'New: drops. Blocks fall from the sky'),
  LV('SUGAR CRASH', 'candy', 2600, 900, ['mixed', 'crushers', 'scatter', 'hurdles', 'popups'], 'Boss: the Warden. Grab the gold cores to strike', 0),
  LV('NIGHT SHIFT', 'haunt', 2500, 1100, ['drops', 'squeeze', 'popups', 'corridor', 'shifters'], 'The road closes in. Keep calm'),
  LV('MELTDOWN', 'caldera', 2700, 1400, ['pits', 'crushers', 'needle', 'movers', 'mixed'], 'Everything moves. Trust the telegraphs'),
  LV('OVERGROWN', 'canopy', 2900, 1700, ['slalom', 'drops', 'weave', 'corridor', 'crushers', 'pits'], 'Long weaves through the jungle'),
  LV('CORE BREACH', 'hexcore', 3100, 2000, ['movers', 'shifters', 'needle', 'squeeze', 'crushers', 'popups'], 'Tight gaps at speed'),
  LV('REFRACTION', 'prism', 3400, 2400, ['mixed', 'slalom', 'drops', 'pits', 'shifters', 'gauntlet'], 'Every hazard, mixed'),
  LV('THE LINE', 'blackline', 3800, 2900, ['gauntlet', 'needle', 'crushers', 'drops', 'pits', 'squeeze', 'movers'], 'Boss: the Juggernaut. The end of circuit one', 1),
  // Circuit two: the four far worlds, then the old ones again, harder
  LV('SKY HIGH', 'cloud', 3000, 1800, ['weave', 'pits', 'drops', 'slalom', 'hurdles', 'lasers'], 'New: laser sweeps. Jump the cyan beams'),
  LV('LOW GRAVITY', 'lunar', 3200, 2000, ['hurdles', 'pits', 'shifters', 'needle', 'lasers', 'rollers'], 'New: rollers rush in at double speed'),
  LV('PETAL STORM', 'sakura', 3300, 2200, ['slalom', 'ducks', 'popups', 'corridor', 'pendulums', 'drops'], 'New: wrecking balls swing, then hang still. Boss: the Manta', 3),
  LV('SCRAP HEAP', 'rust', 3400, 2400, ['crushers', 'squeeze', 'rollers', 'drops', 'pendulums', 'pits'], 'The yard closes in from both sides'),
  LV('NEON RERUN', 'meridian', 3500, 2600, ['needle', 'scatter', 'movers', 'shifters', 'gauntlet'], 'Back where it started. Faster'),
  LV('RIPTIDE', 'coast', 3500, 2700, ['weave', 'pits', 'crushers', 'slalom', 'popups', 'hurdles', 'rollers'], 'Boss: the Hydra rises from the surf', 2),
  LV('ABYSS', 'reef', 3600, 2800, ['movers', 'squeeze', 'corridor', 'drops', 'needle'], 'Deep water, tight walls'),
  LV('MIRAGE', 'dune', 3600, 2900, ['popups', 'shifters', 'pits', 'lasers', 'crushers', 'rollers'], 'Nothing stays where it was'),
  LV('AVALANCHE', 'frost', 3700, 3000, ['drops', 'slalom', 'ducks', 'needle', 'pendulums', 'gauntlet'], 'The sky keeps falling. Boss: the Serpent', 5),
  LV('DEAD OF NIGHT', 'haunt', 3800, 3100, ['squeeze', 'shifters', 'popups', 'corridor', 'movers', 'drops'], 'Read every telegraph'),
  LV('ERUPTION', 'caldera', 4000, 3300, ['gauntlet', 'crushers', 'pits', 'rollers', 'lasers', 'drops'], 'Everything at once, at full heat'),
  LV('LIGHTSPEED', 'blackline', 4400, 3600, ['gauntlet', 'needle', 'squeeze', 'crushers', 'drops', 'pits', 'popups', 'shifters', 'lasers', 'pendulums'], 'Boss: the Colossus. The end of circuit two', 4),
  // Circuit three: the four newest worlds
  LV('STORMCHASER', 'storm', 3600, 3000, ['lasers', 'drops', 'weave', 'needle', 'rollers', 'pits'], 'Lightning drops blocks from the sky'),
  LV('GOLDEN PLAINS', 'savanna', 3700, 3100, ['rollers', 'hurdles', 'slalom', 'pendulums', 'popups', 'corridor'], 'The herd is running. Boss: the Behemoth', 7),
  LV('MALL RAT', 'vapor', 3800, 3200, ['shifters', 'popups', 'mixed', 'squeeze', 'lasers', 'ducks'], 'Nothing in the mall stays put'),
  LV('BOG BLAST', 'swamp', 3900, 3300, ['pits', 'movers', 'crushers', 'drops', 'weave', 'pendulums'], 'Boss: the Bog King rises from the bayou', 9),
  LV('SUPERCELL', 'storm', 4200, 3500, ['gauntlet', 'lasers', 'drops', 'rollers', 'squeeze', 'needle', 'shifters'], 'Boss: the Tempest. The storm at full strength', 6),
  LV('LAST RESORT', 'vapor', 4600, 3800, ['gauntlet', 'needle', 'squeeze', 'crushers', 'drops', 'pits', 'popups', 'shifters', 'lasers', 'pendulums', 'rollers'], 'Boss: the Mainframe. The end of circuit three', 8),
  // Circuit four: each level crosses several worlds through its own gates
  LVR('WORLD TOUR', ['meridian', 'coast', 'candy'], 5000, 3000, ['scatter', 'weave', 'hurdles', 'popups', 'rollers', 'drops', 'needle'], 'Three worlds, two gates, one run'),
  LVR('NIGHT AND DAY', ['haunt', 'cloud', 'caldera'], 5200, 3200, ['squeeze', 'pits', 'drops', 'lasers', 'shifters', 'crushers', 'corridor'], 'Boss: the Manta, above the clouds', 3),
  LVR('FAR SIDE', ['lunar', 'prism', 'storm'], 5400, 3400, ['hurdles', 'lasers', 'needle', 'slalom', 'shifters', 'drops', 'gauntlet'], 'Moon, crystal, lightning'),
  LVR('WILD THINGS', ['canopy', 'savanna', 'swamp'], 5600, 3600, ['rollers', 'pendulums', 'pits', 'movers', 'crushers', 'weave', 'popups'], 'Boss: the Serpent in the long grass', 5),
  LVR('NEON DREAMS', ['vapor', 'sakura', 'hexcore'], 5800, 3800, ['shifters', 'popups', 'mixed', 'squeeze', 'pendulums', 'needle', 'lasers'], 'Pastel, blossom, reactor'),
  LVR('GRAND FINALE', ['rust', 'dune', 'frost', 'blackline'], 6500, 4000, ['gauntlet', 'needle', 'squeeze', 'crushers', 'drops', 'pits', 'popups', 'shifters', 'lasers', 'pendulums', 'rollers', 'movers'], 'Four worlds. Boss: the Colossus. The very end', 4),
];
// Heat: every level is a notch wilder than the last. It drives the road's twist and sway, how often set
// pieces come, which ones appear, and the final stretch. Hazard rules never change with it.
export const levelHeat = (i) => Math.min(1, i / 29); // circuit four stays at full heat
export const CIRCUITS = [[0, 12], [12, 24], [24, 30], [30, 36]];
export const SET_PIECES = [ // [event, first level it appears in (0-based)]
  ['rush', 0], ['boost', 1], ['surge', 2], ['corkscrew', 3], ['hyper', 6], ['bridge', 8], ['stampede', 9], ['blackout', 12], ['mirror', 16], ['flip', 20],
];
// The secret course after circuit four, open once every level holds all three of its stars (on any difficulty):
// four worlds, every hazard, and the OVERMIND, the mind behind every boss, for four waves.
export const SECRET = LVR('OVERMIND', ['hexcore', 'storm', 'vapor', 'blackline'], 7200, 4400, ['gauntlet', 'needle', 'squeeze', 'crushers', 'drops', 'pits', 'popups', 'shifters', 'lasers', 'pendulums', 'rollers', 'movers', 'walls', 'trains'], 'The mind behind every boss', 10);
export function secretMode(diff) { return { ...courseMode(SECRET, diff, 1, 31, { id: 'overmind', name: 'OVERMIND' }), final: true }; }
export function levelMode(i, diff) {
  const e = i < 24 ? i : 23 + (Math.min(i, 30) - 23) * 0.4 + Math.max(0, i - 30) * 0.25; // the later circuits are wilder, not much faster
  return courseMode(LEVELS[i], diff, levelHeat(i), e, { id: 'level', name: `LEVEL ${i + 1}`, level: i });
}
function courseMode(L, diff, heat, e, base) {
  const D = DIFFS[diff];
  return {
    ...base, diff, length: L.len, phrases: L.phrases, boss: L.boss, heat, route: L.route, legs: L.legs,
    events: SET_PIECES.filter(([, at]) => (base.level ?? 99) >= at).map(([e]) => e), eventGap: 760 - 330 * heat, // metres between set pieces
    v0: (44 + e * 1.6) * D.speed, vMax: (68 + e * 3.4) * D.speed, vLen: 2600, diffOffset: Math.max(0, L.at + D.diff), diffLen: 4600, gapScale: D.gap,
    startEnergy: 40, shield: D.shield, regen: D.regen, lethal: true,
  };
}
// Easy, Medium and Hard for the endless modes. Medium is the mode as it always was; the Daily stays the same for everyone.
// REMIX: a new course every play, built from the levels' own parts. Each clear raises the rank: longer,
// hotter, deeper in the curve, with a boss every third rank. A crash ends the streak.
export const REMIX_OPEN = 11; // finish level 12 to open it
const REMIX_PHRASES = [...new Set(LEVELS.flatMap((l) => l.phrases))], REMIX_HARD = ['gauntlet', 'squeeze'];
export function remixCourse(rank, seed, worldIds) {
  let s = seed >>> 0; const rnd = () => ((s = (Math.imul(s ^ (s >>> 15), 2246822507) + 0x9e3779b9) >>> 0) / 4294967296);
  const pick = (arr, n) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
  const route = pick(worldIds, 3), pool = REMIX_PHRASES.filter((p) => rank >= 3 || !REMIX_HARD.includes(p));
  const len = Math.min(5200, 3000 + rank * 200), boss = rank % 3 === 2 ? Math.floor(rnd() * 10) : null;
  const L = { name: `REMIX ${rank + 1}`, world: route[0], len, phrases: pick(pool, 6 + Math.min(4, rank >> 1)), boss, route, legs: [Math.round(len / 3), Math.round((len * 2) / 3)], at: Math.min(4000, 1600 + rank * 260) };
  return L;
}
export function remixMode(rank, seed, diff, worldIds) {
  const L = remixCourse(rank, seed, worldIds);
  return { ...courseMode(L, diff, Math.min(1, 0.45 + rank * 0.08), Math.min(26, 14 + rank * 1.5), { id: 'remix', name: L.name, rank, remixSeed: seed }), course: L };
}
export const ENDLESS_DIFF = {
  easy: { speed: 0.86, top: 0.88, gap: 1.2, len: 1.35, shield: 3, regen: 9, penalty: 3, flux: 0.75 },
  medium: { speed: 1, top: 1, gap: 1, len: 1, shield: 1, regen: 16, penalty: 5, flux: 1 },
  hard: { speed: 1.1, top: 1.08, gap: 0.92, len: 0.8, shield: 0, regen: 0, penalty: 8, flux: 1.4, offset: 900 },
};
export const HAS_DIFF = ['classic', 'time'];
export function withDiff(m, diff = 'medium') {
  if (!HAS_DIFF.includes(m.id) || !ENDLESS_DIFF[diff]) return m;
  const D = ENDLESS_DIFF[diff];
  m.diff = diff; m.v0 *= D.speed; m.vMax *= D.top; m.gapScale = (m.gapScale || 1) * D.gap; m.diffLen *= D.len; m.diffOffset += D.offset || 0;
  if (m.lethal) { m.shield = D.shield; m.regen = D.regen; } else if (m.hitPenalty) { m.hitPenalty = D.penalty; m.tag = `${m.limit} seconds. Every hit costs ${D.penalty}.`; }
  return m;
}
export const bestKey = (mode, diff) => (HAS_DIFF.includes(mode) && diff && diff !== 'medium' ? `${mode}.${diff}` : mode);
export const STAR_ORBS = 0.7; // the energy star: a clean line through a level collects 76-86%
export const levelSeed = (i) => 7700 + i * 131; // the same course every time: it can be learned

// ---- Upgrades: bought with FLUX, earned by racing. Never used in the Daily Challenge ------------
// OVERDRIVE levels: each OVERDRIVE CORE upgrade adds a new layer on top of the last.
export const OD_TIERS = [
  { name: 'IGNITION', adds: 'Warp tunnel, hex gates and an energy aura' },
  { name: 'ARC', adds: 'Lightning crackles around your craft; every smash adds extra combo' },
  { name: 'SHOCKWAVE', adds: 'Launching OVERDRIVE blasts away every hazard in the next 45 m' },
  { name: 'HELIX', adds: 'Twin light spirals coil through the tunnel; energy is worth double' },
  { name: 'SUPERNOVA', adds: 'The tunnel burns in every colour, gates spin; smashes score double' },
  { name: 'HYPERNOVA', adds: 'Space twists around you; OVERDRIVE ends in a nova that clears 80 m' },
];
export const UP_COST = [250, 600, 1200, 2400, 4500];
export const UPGRADES = [
  { id: 'shield', name: 'SHIELD CAPACITOR', desc: 'Your shield recharges faster', show: (l) => `${(16 * (1 - 0.08 * l)).toFixed(1)} s recharge (Classic)` },
  { id: 'magnet', name: 'ORB MAGNET', desc: 'Collect energy from further away', show: (l) => `+${l * 12}% pickup range` },
  { id: 'core', name: 'OVERDRIVE CORE', desc: 'Every level makes OVERDRIVE longer and wilder', show: (l) => `LV${l + 1} ${OD_TIERS[l].name}, ${(6 + l * 0.5).toFixed(1)} s`, next: (l) => OD_TIERS[l + 1]?.adds },
  { id: 'charge', name: 'PRE-CHARGE', desc: 'Start every run with more energy', show: (l) => `${Math.min(100, 50 + l * 8)}% start (Classic)` },
  { id: 'keeper', name: 'COMBO KEEPER', desc: 'Your combo waits longer before fading', show: (l) => `${(4 + l * 0.35).toFixed(2)} s window` },
];
export function applyUpgrades(m, up = {}) {
  const l = (k) => Math.max(0, Math.min(5, up[k] | 0));
  if (m.regen) m.regen *= 1 - 0.08 * l('shield');
  m.magnet = 1 + 0.12 * l('magnet');
  m.odTime = OD.time + 0.5 * l('core'); m.odTier = l('core'); m.odMax = OD.maxTime + 0.8 * l('core');
  m.startEnergy = Math.min(100, m.startEnergy + 8 * l('charge'));
  m.comboTime = COMBO_TIME + 0.35 * l('keeper');
  return m;
}
// Craft: shapes with small trade-offs, unlocked through play. Like upgrades, they sit out the Daily and Weekly.
export const CRAFTS = {
  vector: { name: 'VECTOR', desc: 'Balanced. Nothing to give up' },
  dart: { name: 'DART', desc: 'Lane changes 25% quicker; pickup range 10% smaller', lane: 1.25, magnet: 0.9 },
  manta: { name: 'MANTA', desc: 'Pickup range 25% wider; combo window 0.4 s shorter', magnet: 1.25, combo: -0.4 },
  bulwark: { name: 'BULWARK', desc: 'Shield recharges 30% faster; OVERDRIVE 1 s shorter', regen: 0.7, od: -1 },
  phantom: { name: 'PHANTOM', desc: 'Near misses pay 50% more score and energy; orbs charge 15% less', near: 1.5, orbE: 0.85 },
  comet: { name: 'COMET', desc: 'OVERDRIVE lasts 1.5 s longer; energy charges 10% slower', od: 1.5, energy: 0.9 },
};
export const EQUAL_MODES = ['daily', 'weekly']; // the same for everyone: no upgrades, no craft perks
export function applyCraft(m, id) {
  const c = CRAFTS[id]; if (!c || EQUAL_MODES.includes(m.id)) return m;
  m.laneK = c.lane || 1; m.magnet = (m.magnet || 1) * (c.magnet || 1); m.comboTime = (m.comboTime || COMBO_TIME) + (c.combo || 0);
  if (m.regen && c.regen) m.regen *= c.regen;
  if (c.od) { m.odTime = (m.odTime || OD.time) + c.od; m.odMax = (m.odMax || OD.maxTime) + c.od; }
  if (c.near) { m.nearMul = (m.nearMul || 1) * c.near; m.nearE = c.near; }
  m.orbE = c.orbE || 1; m.energyMul = (m.energyMul || 1) * (c.energy || 1);
  return m;
}
export const fluxFor = (run) => Math.floor((run.score / 2500 + run.dist / 45) * (run.mode === 'zen' ? 0.5 : 1) * (HAS_DIFF.includes(run.mode) ? ENDLESS_DIFF[run.diff || 'medium'].flux : 1));

// UTC, so the course changes at the same moment for every player.
export const dailyKey = (d = new Date()) => d.toISOString().slice(0, 10);
export const baseSpeed = (m, s) => m.v0 + (m.vMax - m.v0) * (1 - Math.exp(-s / m.vLen));
export const difficulty = (m, s) => 1 - Math.exp(-(s + m.diffOffset) / m.diffLen);
// Displayed speed is stylised: it keeps the arcade feel while staying proportional.
export const toKmh = (v) => v * 9;
