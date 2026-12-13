// Packs game/ into one self-contained OVERDRIVE.html. Needs only Node.js.
import { readFileSync as read, writeFileSync } from 'node:fs';
const js = read('game/game.js', 'utf8').replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const swaps = [
  ['<link rel="icon" href="icon.png">', `<link rel="icon" href="data:image/png;base64,${read('game/icon.png').toString('base64')}">`],
  ['<link rel="stylesheet" href="style.css">', `<style>${read('game/style.css', 'utf8')}</style>`],
  ['<script src="game.js"></script>', `<script>${js}</script>`],
];
let html = read('game/index.html', 'utf8');
for (const [a, b] of swaps) { if (!html.includes(a)) throw new Error(`missing ${a}`); html = html.replace(a, () => b); }
writeFileSync('OVERDRIVE.html', html);
console.log(`OVERDRIVE.html ${(html.length / 1024).toFixed(0)} KB`);
