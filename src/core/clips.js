// Clips: while you race, the game keeps the last 15 to 30 seconds of video and sound in memory. Pressing C
// (or SAVE CLIP) writes it to a video file. Two recorders run 15 seconds apart; each starts over at 30
// seconds, so one of them always holds at least 15 seconds. Nothing is kept once the run is over.
import { download, stamp } from './files.js';

const W = 1280, H = 720, FPS = 30, SPAN = 15, MAX = 30;
const TYPES = { // a codec list naming sound with no sound track stalls the recorder, so each case has its own
  sound: ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'],
  quiet: ['video/mp4;codecs=avc1.42E01F', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'],
};
const pick = (list, skipMp4) => list.find((t) => !(skipMp4 && t.startsWith('video/mp4')) && MediaRecorder.isTypeSupported(t)) || '';

export class Clips {
  constructor(src, audio) {
    this.src = src; this.audio = audio; this.on = false; this.recs = []; this.held = false;
    this.type = typeof MediaRecorder !== 'undefined' && HTMLCanvasElement.prototype.captureStream ? pick(TYPES.quiet) : null;
  }
  get supported() { return this.type !== null; }
  begin() {
    this.end(); if (!this.supported) return;
    if (!this.cv) {
      this.cv = Object.assign(document.createElement('canvas'), { width: W, height: H }); this.g = this.cv.getContext('2d');
      this.stream = this.cv.captureStream(FPS);
    }
    const a = this.audio; if (a.ready && a.ctx.state === 'running' && !this.sound) { /* a suspended context would stall the recorder */ try { this.sound = a.ctx.createMediaStreamDestination(); a.lim.connect(this.sound); this.stream.addTrack(this.sound.stream.getAudioTracks()[0]); } catch { this.sound = null; } }
    this.type = pick(this.sound ? TYPES.sound : TYPES.quiet, this.noMp4);
    this.on = true; this.held = false; this.t = 0; this.next = 0; this.recs = [this.recorder(), null];
  }
  end() { if (this.take) return; this.on = false; for (const r of this.recs) if (r) { r.dead = true; try { r.m.stop(); } catch { /* already stopped */ } } this.recs = []; }
  recorder() {
    const m = new MediaRecorder(this.stream, { mimeType: this.type || undefined, videoBitsPerSecond: 6e6 }), r = { m, parts: [], age: 0 };
    m.ondataavailable = (e) => { if (e.data.size) r.parts.push(e.data); }; m.start(1000); return r;
  }
  hold(on) { // paused games stop the tape
    if (!this.on || this.held === on) return; this.held = on;
    for (const r of this.recs) if (r) try { on ? r.m.pause() : r.m.resume(); } catch { /* not running */ }
  }
  // Called right after each frame is drawn, while the image is still in the WebGL buffer.
  frame(dt) {
    if (!this.on || this.held) return;
    for (const r of this.recs) if (r) r.age += dt;
    const r0 = this.recs[0]; if (!this.checked && r0.age > 3) { // some MP4 encoders accept the job and then deliver nothing: fall back to WebM
      this.checked = true; if (!r0.parts.length && this.type.startsWith('video/mp4')) { this.noMp4 = true; this.begin(); return; }
    }
    if (!this.recs[1] && this.recs[0].age >= SPAN) this.recs[1] = this.recorder();
    for (let i = 0; i < 2; i++) { const r = this.recs[i]; if (r && r.age >= MAX) { r.dead = true; r.m.stop(); this.recs[i] = this.recorder(); } }
    this.t += dt; if (this.t < this.next) return; this.next = this.t + 1 / FPS - 0.004;
    const g = this.g, s = this.src, k = Math.max(W / s.width, H / s.height), w = s.width * k, h = s.height * k;
    g.drawImage(s, (W - w) / 2, (H - h) / 2, w, h);
    g.font = '700 22px "Courier New", monospace'; g.textAlign = 'right'; g.fillStyle = 'rgba(255,255,255,.55)'; g.fillText('OVERDRIVE', W - 22, H - 20);
  }
  // A take: one recording from start to stop, for exporting a whole replay.
  takeStart() { this.begin(); if (!this.on) return; this.take = this.recorder(); }
  takeStop() {
    const r = this.take; this.take = null; if (!r) return;
    r.m.onstop = () => { const type = (this.type || 'video/webm').split(';')[0]; download(new Blob(r.parts, { type }), `overdrive-replay-${stamp()}.${type === 'video/mp4' ? 'mp4' : 'webm'}`); this.end(); };
    try { r.m.requestData(); r.m.stop(); } catch { this.end(); }
  }
  get length() { const r = this.best(); return r ? Math.round(r.age) : 0; }
  best() { return this.recs.filter(Boolean).sort((a, b) => b.age - a.age).find((r) => r.age <= MAX + 1) || null; }
  // Saves the longest recording held, then starts a fresh one in its place. Resolves to its length in seconds.
  save() {
    const r = this.best(); if (!this.on || !r || r.age < 1) return Promise.resolve(0);
    const i = this.recs.indexOf(r), secs = Math.round(r.age);
    this.recs[i] = this.recorder(); if (this.held) try { this.recs[i].m.pause(); } catch { /* fine */ }
    return new Promise((ok) => {
      r.m.onstop = () => { const type = (this.type || 'video/webm').split(';')[0]; download(new Blob(r.parts, { type }), `overdrive-clip-${stamp()}.${type === 'video/mp4' ? 'mp4' : 'webm'}`); ok(secs); };
      try { if (r.m.state === 'paused') r.m.resume(); r.m.requestData(); r.m.stop(); } catch { ok(0); }
    });
  }
}
