// Seasonal touches, from the computer's own clock: pumpkins for orbs around Halloween, snow on Meridian through
// December, fireworks over New Year. Settings > Seasonal touches turns them off.
export function season(now = new Date()) {
  const m = now.getMonth() + 1, d = now.getDate();
  if ((m === 12 && d === 31) || (m === 1 && d <= 2)) return 'newyear';
  if ((m === 10 && d >= 24) || (m === 11 && d <= 1)) return 'halloween';
  if (m === 12) return 'snow';
  return null;
}
export const SEASON_NAMES = { halloween: 'HALLOWEEN', snow: 'DECEMBER SNOW', newyear: 'NEW YEAR' };
