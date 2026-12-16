import { MODES, baseSpeed } from '../core/config.js';
// The twenty worlds and the portals between them. Pure data and logic: no graphics, no sound.
import { RNG } from '../core/rng.js';

const W = (id, name, desc, genre, tint) => ({ id, name, desc, genre, tint });
export const WORLDS = Object.fromEntries([
  W('meridian', 'MERIDIAN', 'A midnight city under a dead star', 'PHONK', '#19e3ff'),
  W('coast', 'SOL COAST', 'Palms, surf and a sun that never sets', 'SYNTHWAVE', '#ffa24a'),
  W('reef', 'CORAL DEEP', 'The road runs along the sea bed', 'DRUM & BASS', '#2fd6c8'),
  W('dune', 'RED SANDS', 'Pyramids and ruins under two suns', 'DESERT TRAP', '#e8b25c'),
  W('frost', 'FROSTLINE', 'Snowbound pines beneath the peaks', 'TRANCE', '#a9dcff'),
  W('candy', 'SUGAR RUSH', 'Lollipops, gumdrops, no brakes', 'CHIPTUNE', '#8dffb0'),
  W('haunt', 'GRAVE SHIFT', 'Something is awake in the manor', 'ELECTRO SWING', '#9be36a'),
  W('caldera', 'CALDERA', 'Straight through the volcano', 'METAL', '#ff7a2a'),
  W('canopy', 'LOST CANOPY', 'Temples, giants and green light', 'TRIBAL HOUSE', '#b6e04a'),
  W('cloud', 'CLOUDREACH', 'Islands adrift above the clouds', 'EUROBEAT', '#7fd8ff'),
  W('lunar', 'TRANQUILITY', 'A moon base under a full Earth', 'SPACE DISCO', '#c9d4ff'),
  W('sakura', 'PETAL PASS', 'Shrines and blossom at dusk', 'CITY POP', '#ff9ec8'),
  W('rust', 'RUSTWORKS', 'Furnaces, cranes and scrap', 'BREAKBEAT', '#ff9a3c'),
  W('hexcore', 'HEXCORE', 'Inside the reactor shaft', 'TECHNO', '#7d6bff'),
  W('prism', 'PRISM VOID', 'Crystal shards, endless aurora', 'MELODIC PHONK', '#b98cff'),
  W('blackline', 'BLACKLINE', 'White light. Nothing else', 'DARK PHONK', '#e6edff'),
  W('storm', 'THUNDERHEAD', 'Wind farms under a living storm', 'DUBSTEP', '#ffe14a'),
  W('savanna', 'SUNSET PLAINS', 'Acacias, giants and a red sun', 'AFROBEAT', '#ff8a3a'),
  W('vapor', 'VAPOR MALL', 'Marble heads in a pastel dream', 'FUTURE FUNK', '#ff9ee8'),
  W('swamp', 'TOXIC BAYOU', 'Glowing water and leaking barrels', 'SWAMP ROCK', '#9dff3a'),
].map((w) => [w.id, w]));
export const WORLD_IDS = Object.keys(WORLDS);

// A pair of portals roughly every 45 seconds of Classic racing; the road around them is kept clear of hazards.
export const PORTAL = { secs: 45, before: 60, after: 2.1 }; // after: seconds of clear road (room for the world fly-over)
const AT = [];
{ let s = 0, t = 0; for (let n = 1; n <= 300; n++) { while (t < n * PORTAL.secs) { s += baseSpeed(MODES.classic, s) * 0.05; t += 0.05; } AT.push(Math.round(s)); } }
export const portalAt = (n) => AT[Math.min(n, AT.length) - 1];
// Mid-run events (orb rush, surge, boost lane) a third and two thirds of the way between portals.
export const eventAt = (k) => { const n = k >> 1, a = n ? portalAt(n) : 0, b = portalAt(n + 1); return a + (b - a) * (k % 2 ? 0.68 : 0.34); };
// Moves a planned hazard row (s .. s + len) past a portal if it would crowd it.
export function clearOfPortals(s, len, v) {
  const after = Math.max(45, v * PORTAL.after);
  let n = 1; while (n < AT.length && portalAt(n) + after <= s) n++;
  const p = portalAt(n);
  return s + len > p - PORTAL.before && s < p + after ? p + after : s;
}

// Deals a pair of worlds for each portal gate: unvisited ones first, then whatever was not offered last time.
export class Deck {
  constructor(seed) { this.rng = new RNG((seed ^ 0x5eed51de) >>> 0); this.last = []; }
  draw(current, visited = [current]) {
    const rank = WORLD_IDS.map((w) => [w, this.rng.next() + (visited.includes(w) ? 10 : 0) + (this.last.includes(w) ? 5 : 0)]);
    this.last = rank.filter(([w]) => w !== current).sort((a, b) => a[1] - b[1]).slice(0, 2).map(([w]) => w);
    return this.last;
  }
}
