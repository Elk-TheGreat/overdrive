// Songs written as data for the pattern player in music.js. One genre per world.
//   gain: whole song, lead: how far the hook sits above the band (both set by measuring loudness)
//   drums: strings of 16 sixteenths, digits are loudness (k kick, s snare or clap, h hat, o open hat, p percussion)
//   bass, hook: 32 sixteenths in semitones from the chord root / the key; null rests
//   chords: four bars of [root, quality]; comp: a rhythm for chord stabs; arp: chord tones to cycle through
const _ = null;
const FOUR = '9...9...9...9...', BACK = '....9.......9...';

export const GENRE_SONGS = {
  coast: {
    name: 'GOLDEN HOUR LOOP', key: 33, bpm: 122, lead: 2.1, gain: 1, scale: [0, 3, 5, 7, 10],
    drums: { k: FOUR, s: BACK, h: '5.7.5.7.5.7.5.75', o: '..6...6...6...6.', od: { k: '9...9...9...9.9.' } }, snare: 'snare',
    bassVoice: 'saw', bass: [0, _, 0, 0, 12, _, 0, _, 0, _, 0, 0, 12, _, 0, 10, 0, _, 0, 0, 12, _, 0, _, 0, _, 0, 0, 12, _, 7, 10],
    hookVoice: 'supersaw', hooks: {
      A: [12, _, _, _, _, _, 10, _, 7, _, _, _, 3, _, 5, _, 7, _, _, _, _, _, 5, _, 3, _, _, _, 2, _, 3, _],
      B: [15, _, _, 14, _, _, 12, _, _, _, 10, _, 12, _, _, _, 7, _, _, 10, _, _, 12, _, _, _, 14, _, 10, _, _, _],
    },
    chords: [[0, 'm'], [-4, 'M'], [3, 'M'], [-2, 'M']], pad: 0.9, arpVoice: 'pluck', arp: [0, 1, 2, 3, 2, 1, 0, 2],
  },
  reef: {
    name: 'BLUE HOUR ROLLERS', key: 29, bpm: 172, push: 0.4, lead: 0.95, gain: 1, scale: [0, 3, 5, 7, 10],
    drums: { k: '9.........8.....', s: BACK, h: '7.5.6.5.7.5.6.57', p: '.......3.2.....3', od: { k: '9.....7...8.....' } }, snare: 'snare', perc: 'rim',
    bassVoice: 'reese', bassLen: 5, bass: [0, _, _, _, _, _, 0, _, _, _, 0, _, _, _, 3, _, 0, _, _, _, _, _, 0, _, _, _, -5, _, _, _, -2, _],
    hookVoice: 'keys', hooks: {
      A: [14, _, _, _, 12, _, _, 10, _, _, 7, _, _, _, _, _, 10, _, _, _, 7, _, _, 5, _, _, 3, _, _, _, _, _],
      B: [7, _, _, 10, _, _, 14, _, _, _, _, _, 15, _, 14, _, 10, _, _, 7, _, _, 12, _, _, _, _, _, _, _, 10, _],
    },
    chords: [[0, 'm9'], [-4, 'M9'], [-2, 'M'], [-5, 'm9']], pad: 1.2, arpVoice: 'soft', arp: [2, 0, 3, 1],
  },
  dune: {
    name: 'SERPENT ROAD', key: 30, bpm: 144, lead: 1.75, gain: 1, scale: [0, 1, 4, 5, 7],
    drums: { k: '9.....7...8.....', s: '........9.......', h: '7.5.7.5.7.5575.5', p: '8..55.6.8.5.6.55', od: { k: '9..9..7...8..9..' } }, snare: 'clap', perc: 'tom',
    bassVoice: '808', bass: [0, _, _, _, _, _, 0, _, _, _, 0, _, _, _, _, _, 0, _, _, _, _, _, 1, _, _, _, 0, _, _, _, 4, _],
    hookVoice: 'oud', hooks: {
      A: [12, _, 13, 12, _, _, 10, _, 8, _, 7, _, 5, 4, _, _, 5, _, 7, _, 8, 7, 5, _, 4, _, 1, _, 0, _, _, _],
      B: [0, _, 4, _, 5, _, 7, _, 8, 7, 8, _, 10, _, 8, _, 7, _, _, 8, 7, 5, 4, _, 5, 4, 1, _, 0, _, _, _],
    },
    chords: [[0, '5'], [0, '5'], [1, '5'], [0, '5']], pad: 0.7, arpVoice: 'oud', arp: [0, 1, 2, 1],
  },
  frost: {
    name: 'NORTHERN ENGINE', key: 30, bpm: 138, lead: 2.4, gain: 1, scale: [0, 3, 5, 7, 10],
    drums: { k: FOUR, s: BACK, h: '3.5.3.5.3.5.3.5.', o: '..8...8...8...8.' }, snare: 'clap',
    bassVoice: 'saw', bass: [_, _, 0, 0, _, _, 0, 0, _, _, 0, 0, _, _, 0, 12, _, _, 0, 0, _, _, 0, 0, _, _, 0, 0, _, _, 12, 0],
    hookVoice: 'supersaw', hooks: {
      A: [7, _, _, 7, _, _, 10, _, _, 12, _, _, 10, _, 7, _, 8, _, _, 8, _, _, 7, _, _, 5, _, _, 3, _, 5, _],
      B: [12, _, _, 12, _, _, 14, _, _, 15, _, _, 14, _, 12, _, 10, _, _, 10, _, _, 12, _, _, 7, _, _, 8, _, 10, _],
    },
    chords: [[0, 'm'], [-4, 'M'], [3, 'M'], [-2, 'M']], pad: 1.1, arpVoice: 'pluck', arp: [0, 2, 3, 1, 2, 3, 0, 3],
  },
  candy: {
    name: 'LEVEL SUGAR', key: 36, bpm: 156, lead: 2.7, gain: 0.9, scale: [0, 2, 4, 7, 9],
    drums: { k: '9...9...9...9.7.', s: BACK, h: '6.4.6.4.6.4.6.44', od: { k: '9.9.9.9.9.9.9.9.' } }, snare: 'chipnoise', hat: 'chiphat',
    bassVoice: 'pulse', bass: [0, _, 12, _, 0, _, 12, _, 0, _, 12, _, 0, _, 12, 7, 0, _, 12, _, 0, _, 12, _, 0, _, 12, _, 7, _, 12, _],
    hookVoice: 'chip', hooks: {
      A: [12, _, 16, _, 19, _, 16, _, 21, _, 19, _, 16, 14, 12, _, 14, _, 17, _, 21, _, 17, _, 19, _, 17, 16, 14, _, _, _],
      B: [24, _, 23, _, 19, _, 16, _, 21, _, _, 19, _, _, 16, _, 17, _, 21, _, 24, _, 21, _, 23, _, 21, 19, 17, _, 14, _],
    },
    chords: [[0, 'M'], [-5, 'M'], [-3, 'm'], [5, 'M']], arpVoice: 'chip', arp: [0, 1, 2, 3], arpMin: 0,
  },
  haunt: {
    name: 'MIDNIGHT MANSION', key: 31, bpm: 124, swing: 0.34, lead: 1.8, gain: 1, scale: [0, 3, 5, 7, 11],
    drums: { k: FOUR, s: '....8.......8..4', h: '7.457.457.457.45', p: '..5...5...5...5.', od: { s: '....9..5....9.55' } }, snare: 'snare', perc: 'rim',
    bassVoice: 'upright', bass: [0, _, _, _, 7, _, _, _, 3, _, _, _, 7, _, _, _, 0, _, _, _, 7, _, _, 6, 5, _, _, _, 7, _, 10, _],
    hookVoice: 'brass', hooks: {
      A: [7, _, _, 6, 7, _, 3, _, _, _, 0, _, 2, 3, _, _, 5, _, _, 4, 5, _, 2, _, _, _, -1, _, 0, _, _, _],
      B: [12, _, 11, 12, _, _, 7, _, 8, _, 7, 8, _, _, 3, _, 5, _, 3, 5, _, _, 2, _, 3, _, 2, -1, 0, _, _, _],
    },
    chords: [[0, 'm'], [5, 'm'], [-5, '7'], [0, 'm']], compVoice: 'organ', comp: '..7...7...7..57.', arpVoice: 'organ', arp: [3, 2, 1, 2], arpMin: 0.6,
  },
  caldera: {
    name: 'MOLTEN THRONE', key: 28, bpm: 160, lead: 1.9, gain: 0.72, scale: [0, 3, 5, 7, 10],
    drums: { k: '9.7.9.779.7.9.77', s: BACK, h: '8...8...8...8...', o: '....3.......3...', od: { k: '9797979797979797' } }, snare: 'snare',
    bassVoice: 'pick', bass: [0, _, 0, 0, _, 0, _, 0, 0, _, 0, _, 0, 0, _, 0, 0, _, 0, 0, _, 0, _, 0, 0, _, 0, _, 3, _, 1, _],
    hookVoice: 'guitar', hooks: {
      A: [12, _, _, _, 15, _, 14, _, 12, _, _, _, 7, _, _, _, 8, _, _, _, 10, _, 8, _, 7, _, _, _, 3, _, 1, _],
      B: [0, 7, 12, 7, 15, 7, 12, 7, 0, 7, 12, 7, 14, 7, 12, 7, 1, 8, 13, 8, 15, 8, 13, 8, 3, 10, 15, 10, 17, 15, 14, 10],
    },
    chords: [[0, '5'], [0, '5'], [-4, '5'], [1, '5']], compVoice: 'chug', comp: '9.69.6.69.6.96.6', arpVoice: null,
  },
  canopy: {
    name: 'ROOTS OF THE SUN', key: 33, bpm: 126, lead: 1.6, gain: 1, scale: [0, 3, 5, 7, 10],
    drums: { k: FOUR, s: '............7...', h: '4564456445644564', p: '8..6..7...6.7.5.', o: '..5...5...5...5.', od: { s: BACK } }, snare: 'clap', perc: 'tom', perc2: ['rim', '7..7...7..7.7...'],
    bassVoice: 'round', bass: [0, _, _, 0, _, _, 0, _, _, _, 7, _, _, 10, _, _, 0, _, _, 0, _, _, 0, _, _, _, -2, _, _, 3, _, _],
    hookVoice: 'marimba', hooks: {
      A: [12, _, _, 10, _, 7, _, _, 10, _, 12, _, _, 7, _, _, 12, _, _, 10, _, 14, _, _, 12, _, 10, _, 7, _, 5, _],
      B: [0, _, 7, _, 12, 7, _, 10, _, 7, _, 5, 7, _, 3, _, 0, _, 7, _, 12, 7, _, 15, _, 14, _, 12, 10, _, 7, _],
    },
    chords: [[0, 'm'], [0, 'm'], [5, 'M'], [3, 'M']], pad: 0.7, arpVoice: 'marimba', arp: [0, 2, 1, 3, 2],
  },
  hexcore: {
    name: 'REACTOR HYMN', key: 28, bpm: 140, lead: 1.35, gain: 1, scale: [0, 3, 5, 7, 10],
    drums: { k: FOUR, s: '....6.......6...', h: '4.4.4.4.4.4.4.44', o: '..9...9...9...9.', p: '...5..5....5..5.' }, snare: 'clap', perc: 'rim',
    bassVoice: 'rumble', bass: [_, 0, 0, 0, _, 0, 0, 0, _, 0, 0, 0, _, 0, 0, 0, _, 0, 0, 0, _, 0, 0, 0, _, 0, 0, 0, _, 0, 1, 0],
    hookVoice: 'acid', hooks: {
      A: [0, _, 0, 12, _, 0, 3, _, 0, 0, _, 12, 0, _, 1, _, 0, _, 0, 12, _, 0, 3, _, 0, 7, _, 12, 10, _, 1, _],
      B: [12, 0, _, 0, 15, _, 0, 12, _, 0, 0, _, 13, _, 0, _, 12, 0, _, 0, 15, _, 0, 18, _, 12, 0, _, 13, _, 1, 0],
    },
    chords: [[0, 'm'], [0, 'm'], [1, 'M'], [0, 'm']], pad: 0.5, arpVoice: null, compVoice: 'stab', comp: '...6..6.....6...',
  },
};
