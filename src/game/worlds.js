// The twelve worlds and the portals between them. Pure data and logic: no graphics, no sound.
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
  W('hexcore', 'HEXCORE', 'Inside the reactor shaft', 'TECHNO', '#7d6bff'),
  W('prism', 'PRISM VOID', 'Crystal shards, endless aurora', 'MELODIC PHONK', '#b98cff'),
  W('blackline', 'BLACKLINE', 'White light. Nothing else', 'DARK PHONK', '#e6edff'),
].map((w) => [w.id, w]));
export const WORLD_IDS = Object.keys(WORLDS);

// A pair of portals stands at each of these distances; the stretch around them is kept clear of hazards.
export const PORTAL = { first: 600, every: 900, before: 60, after: 0.75 }; // after: seconds of clear road
export const portalAt = (n) => PORTAL.first + (n - 1) * PORTAL.every;
// Moves a planned hazard row (s .. s + len) past a portal if it would crowd it.
export function clearOfPortals(s, len, v) {
  const after = Math.max(45, v * PORTAL.after);
  const n = Math.max(1, Math.ceil((s - after - PORTAL.first) / PORTAL.every) + 1), p = portalAt(n);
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
