// Mastery: distance raced in a world unlocks other versions of that world; distance raced in a craft unlocks a decal,
// exhaust colours and a victory pose for it. All of it is looks only: nothing here changes how a run plays.
export const WORLD_RANKS = [3000, 10000, 25000]; // metres raced in the world
export const VARIANTS = { night: ['NIGHT', 'The world after dark, all the time'], storm: ['STORM', 'A thunderstorm that never ends'], neon: ['NEON', 'Its colours turned inside out'] };
export const VARIANT_ORDER = ['night', 'storm', 'neon'];
export const CRAFT_RANKS = [5000, 15000, 30000]; // metres raced in the craft
export const DECALS = { none: 'NONE', stripes: 'TWIN STRIPES', roundel: 'ROUNDELS', chevron: 'CHEVRONS' };
export const EXHAUSTS = { world: ['WORLD', null], white: ['WHITE HOT', [1, 0.95, 0.88]], ember: ['EMBER', [1, 0.22, 0.06]], toxic: ['TOXIC', [0.35, 1, 0.2]], violet: ['VIOLET', [0.62, 0.28, 1]], gold: ['GOLD', [1, 0.72, 0.16]] };
export const POSES = { flyby: 'FLY-BY', roll: 'BARREL ROLL', loop: 'LOOP', spin: 'SPIN' };
export const RANK_NAMES = ['ROOKIE', 'BRONZE', 'SILVER', 'GOLD'];
export const rankOf = (m, ranks) => ranks.filter((r) => (m || 0) >= r).length;
// What each rank unlocks: worlds get a variant per rank; crafts get decals at 1, exhausts at 2, poses at 3.
export const variantOpen = (rank, v) => VARIANT_ORDER.indexOf(v) < rank;
export const LOOK_RANK = { decal: 1, exhaust: 2, pose: 3 };
export const lookOf = (d, craft) => ({ decal: 'none', exhaust: 'world', pose: 'flyby', ...(d.looks?.[craft] || {}) });
