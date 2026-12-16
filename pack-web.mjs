// Builds dist/web: the browser version that can be installed as an app and played offline.
// index.html is the single-file game; the manifest, icons and offline cache sit beside it.
import { readFileSync as read, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const html = read('OVERDRIVE.html'), v = createHash('sha256').update(html).digest('hex').slice(0, 12);
mkdirSync('dist/web', { recursive: true });
writeFileSync('dist/web/index.html', html);
writeFileSync('dist/web/sw.js', read('pwa/sw.js', 'utf8').replace('__VERSION__', v));
for (const f of ['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable.png']) copyFileSync(`pwa/${f}`, `dist/web/${f}`);
console.log(`dist/web ready (version ${v})`);
