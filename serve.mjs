// Development server only. The game itself needs no server.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
createServer(async (q, r) => {
  const p = normalize(new URL(q.url, 'http://x').pathname).replace(/^([\\/]|\.\.)+/, '') || 'index.html';
  try { const b = await readFile(join(import.meta.dirname, 'game', p)); r.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(5178, '127.0.0.1');
