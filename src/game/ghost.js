// Ghost runs: the craft's path sampled ten times a second. Saved ghosts are a compact byte string;
// share codes are the same bytes plus a small header, deflated, as text that can be pasted anywhere.
export const GHOST_HZ = 10;
const Q = 20; // positions are kept to 5 cm

export class Recorder {
  constructor() { this.d = []; this.x = []; this.y = []; this.sl = []; this.next = 0; }
  tick(sim) { // called every frame; takes a sample each time a tenth of a second of race time has passed
    const p = sim.p;
    while (sim.time >= this.next) { this.d.push(sim.dist); this.x.push(p.x); this.y.push(p.y); this.sl.push(p.slide > 0 ? 1 : 0); this.next += 1 / GHOST_HZ; }
  }
  get n() { return this.d.length; }
}

// ---- bytes: zigzag varints of the change since the last sample
const zz = (v) => (v << 1) ^ (v >> 31), unzz = (v) => (v >>> 1) ^ -(v & 1);
function put(out, v) { v >>>= 0; while (v > 127) { out.push((v & 127) | 128); v >>>= 7; } out.push(v); }
function get(b, o) { let v = 0, s = 0, c; do { c = b[o.i++]; v |= (c & 127) << s; s += 7; } while (c & 128); return v >>> 0; }
export function packPath(r) {
  const out = []; let pd = 0, px = 0, py = 0;
  put(out, r.n);
  for (let i = 0; i < r.n; i++) {
    const d = Math.round(r.d[i] * Q), x = Math.round(r.x[i] * Q), y = Math.round(r.y[i] * Q);
    put(out, d - pd); put(out, zz(x - px)); put(out, (zz(y - py) << 1) | r.sl[i]); pd = d; px = x; py = y;
  }
  return Uint8Array.from(out);
}
export function unpackPath(b, o = { i: 0 }) {
  const n = get(b, o), d = new Float32Array(n), x = new Float32Array(n), y = new Float32Array(n), sl = new Uint8Array(n); let pd = 0, px = 0, py = 0;
  for (let i = 0; i < n; i++) { pd += get(b, o); px += unzz(get(b, o)); const k = get(b, o); py += unzz(k >>> 1); sl[i] = k & 1; d[i] = pd / Q; x[i] = px / Q; y[i] = py / Q; }
  return { n, d, x, y, sl };
}
const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000)); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
// Saved ghosts: { meta, path } with the path as base64 bytes.
export const saveGhost = (meta, rec) => ({ ...meta, path: b64(packPath(rec)) });
export const loadGhost = (g) => (g && g.path ? new GhostPlayer(g, unpackPath(unb64(g.path))) : null);

// ---- share codes: "OD1-" + base64url(deflate(header json, path bytes))
async function pipe(u8, stream) { return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(stream)).arrayBuffer()); }
export async function shareCode(g) {
  const { path, ...meta } = g, head = new TextEncoder().encode(JSON.stringify(meta)), body = unb64(path), all = [];
  put(all, head.length); const raw = new Uint8Array(all.length + head.length + body.length); raw.set(all); raw.set(head, all.length); raw.set(body, all.length + head.length);
  const z = await pipe(raw, new CompressionStream('deflate-raw'));
  return 'OD1-' + b64(z).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export async function readCode(text) { // returns a saved-ghost object, or throws with a reason a player can act on
  const t = String(text || '').replace(/\s+/g, ''), m = /^OD1-([A-Za-z0-9_-]+)$/.exec(t);
  if (!m) throw new Error('That is not an OVERDRIVE ghost code. Codes start with OD1-');
  let raw; try { raw = await pipe(unb64(m[1].replace(/-/g, '+').replace(/_/g, '/')), new DecompressionStream('deflate-raw')); } catch { throw new Error('The code is incomplete. Copy the whole code and try again'); }
  const o = { i: 0 }, n = get(raw, o), meta = JSON.parse(new TextDecoder().decode(raw.subarray(o.i, o.i + n)));
  return { ...meta, path: b64(raw.subarray(o.i + n)) };
}

// Plays a ghost back against race time.
export class GhostPlayer {
  constructor(meta, path) { this.meta = meta; this.p = path; this.end = (path.n - 1) / GHOST_HZ; }
  at(t, out = {}) {
    const p = this.p, f = Math.max(0, Math.min(p.n - 1, t * GHOST_HZ)), i = Math.min(p.n - 2, Math.floor(f)), k = p.n > 1 ? f - i : 0, j = Math.max(0, i);
    out.dist = p.d[j] + (p.d[j + 1] - p.d[j]) * k || p.d[j] || 0; out.x = p.x[j] + (p.x[j + 1] - p.x[j]) * k || p.x[j] || 0; out.y = p.y[j] + (p.y[j + 1] - p.y[j]) * k || 0;
    out.slide = p.sl[Math.round(f)] === 1; out.done = t >= this.end; return out;
  }
  get finalDist() { return this.p.n ? this.p.d[this.p.n - 1] : 0; }
}
