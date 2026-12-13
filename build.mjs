// Bundles src/ into game/, which runs by itself with no server and no network.
import { build } from 'esbuild';
import { copyFileSync } from 'node:fs';
await build({ entryPoints: ['src/main.js'], bundle: true, format: 'iife', minify: true, target: 'chrome110', outfile: 'game/game.js', legalComments: 'eof', logLevel: 'info' });
await build({ entryPoints: ['src/ui/style.css'], bundle: true, minify: true, outfile: 'game/style.css', logLevel: 'info' });
copyFileSync('src/index.html', 'game/index.html');
