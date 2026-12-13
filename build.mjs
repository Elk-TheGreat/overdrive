// Bundles src/ into game/, which runs by itself with no server and no network.
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
const threeLicense = readFileSync('node_modules/three/LICENSE', 'utf8').trim();
import { copyFileSync } from 'node:fs';
await build({ entryPoints: ['src/main.js'], bundle: true, format: 'iife', minify: true, target: 'chrome110', outfile: 'game/game.js', legalComments: 'eof', banner: { js: `/*! OVERDRIVE (c) 2026 Elk-TheGreat. All rights reserved. See LICENSE.\n * Includes three.js, https://threejs.org\n * ${threeLicense.replace(/\*\//g, '* /').replace(/\n/g, '\n * ')}\n */` }, logLevel: 'info' });
await build({ entryPoints: ['src/ui/style.css'], bundle: true, minify: true, outfile: 'game/style.css', logLevel: 'info' });
copyFileSync('src/index.html', 'game/index.html');
