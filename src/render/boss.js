// The three bosses: big faceted machines that hover over the road ahead, built from primitives like
// everything else. Each part is one mesh; the whole boss moves through shared uniforms.
import * as THREE from 'three';
import { U, addMesh, faceted, damp } from './shared.js';

const geo = {
  ico: (r, d = 1) => new THREE.IcosahedronGeometry(r, d), oct: (r) => new THREE.OctahedronGeometry(r), ring: (r, t) => new THREE.TorusGeometry(r, t, 5, 18),
  box: (x, y, z) => new THREE.BoxGeometry(x, y, z), cyl: (a, b, h, n = 8) => new THREE.CylinderGeometry(a, b, h, n), cone: (r, h, n = 6) => new THREE.ConeGeometry(r, h, n),
};
// [geometry, offset, rotation (x, y, z), spin axis (0 none, 1 z, 2 y, 3 x), spin speed, look (0 hull, 1 glow, 2 eye), sway (necks)]
const P = (g, o, r = [0, 0, 0], ax = 0, sp = 0, look = 0, sway = 0) => ({ g, o, r, ax, sp, look, sway });
const MODELS = [
  { tint: '#ff2f9a', glow: '#ffd2ee', parts: [ // THE WARDEN: an eye inside spinning rings, with four pods
    P(geo.ico(2.6, 1), [0, 0, 0], [0, 0, 0], 2, 0.4, 2),
    P(geo.ring(5.4, 0.45), [0, 0, 0], [0, 0, 0], 1, 0.7, 1), P(geo.ring(7.2, 0.35), [0, 0, 0], [0, 0, 0.5], 1, -0.45, 1),
    ...[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b]) => P(geo.oct(1.5), [a * 9.5, b * 3.5, 1], [0, 0, 0], 2, 1.6, 0)),
    P(geo.box(22, 0.6, 2.4), [0, -0.2, 1.5], [0, 0, 0], 0, 0, 0), P(geo.box(0.6, 12, 1.6), [0, 0, 1.5], [0, 0, 0], 0, 0, 0),
  ] },
  { tint: '#ff8a2a', glow: '#ffe3b0', parts: [ // THE JUGGERNAUT: an armoured hover-tank with a plough and twin cannons
    P(geo.box(13, 4.5, 9), [0, 0, 0]), P(geo.box(9, 2.6, 7), [0, 3.4, -0.5]), P(geo.cone(5.5, 3.5, 4), [0, -1.2, 5.8], [Math.PI / 2, Math.PI / 4, 0], 0, 0, 0),
    ...[-1, 1].map((s) => P(geo.cyl(0.9, 0.9, 9), [s * 3, 3.6, 5], [Math.PI / 2, 0, 0], 0, 0, 1)),
    ...[-1, 1].map((s) => P(geo.cyl(2.6, 2.6, 2, 10), [s * 7.4, -1.6, 0], [0, 0, Math.PI / 2], 3, 4, 0)),
    P(geo.ico(1.4, 1), [0, 3.6, 3.2], [0, 0, 0], 2, 0.6, 2),
  ] },
  { tint: '#3dffb0', glow: '#d0fff0', parts: [ // THE HYDRA: a body with three swaying necks
    P(geo.ico(4.2, 1), [0, -1, 0], [0, 0, 0], 2, 0.2, 0),
    ...[-1, 0, 1].flatMap((s, h) => [0, 1, 2, 3].map((k) => P(geo.ico(1.6 - k * 0.15, 1), [s * (2.2 + k * 1.5), 2 + k * 2.1, 1 + k * 0.6], [0, 0, 0], 0, 0, 0, h * 10 + (k + 1) * 0.22))),
    ...[-1, 0, 1].map((s, h) => P(geo.cone(1.4, 3.2, 5), [s * 8.2, 10.6, 4], [Math.PI / 2, 0, 0], 0, 0, 2, h * 10 + 0.88)),
    ...[-1, 1].map((s) => P(geo.cone(1.6, 5, 4), [s * 5, -2, -2], [0, 0, s * 2.2], 0, 0, 1)),
  ] },
];

const VS = /* glsl */ `
  attribute vec3 bary; uniform vec4 uBoss, uPart; uniform vec3 uOff, uRot; uniform float uSway; varying vec3 vB, vN; varying float vLook;
  mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1,0,0, 0,c,s, 0,-s,c); }
  mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0,-s, 0,1,0, s,0,c); }
  mat3 rz(float a){ float c=cos(a),s=sin(a); return mat3(c,s,0, -s,c,0, 0,0,1); }
  void main(){
    vB = bary; vLook = uPart.w;
    float t = uTime*uPart.y; mat3 sp = uPart.x > 2.5 ? rx(t) : uPart.x > 1.5 ? ry(t) : uPart.x > .5 ? rz(t) : mat3(1.);
    mat3 r = rz(uRot.z)*ry(uRot.y)*rx(uRot.x);
    vec3 off = uOff; if(uSway > 0.){ off.x += sin(uTime*1.7 + uSway*3.)*fract(uSway)*2.2; off.y += cos(uTime*1.3 + uSway*3.)*fract(uSway)*1.2; }
    vec3 q = r*(sp*position) + off; vN = r*(sp*normal);
    float roll = uBoss.w; q.xy = mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*q.xy;
    gl_Position = place(uBoss.xyz + q*2.1);
  }`;
const FS = /* glsl */ `
  uniform vec3 uTint, uGlow; uniform float uHit, uHP; varying vec3 vB, vN; varying float vLook;
  void main(){
    vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), n = .5+.5*normalize(vN).y;
    vec3 c = vec3(.035,.03,.05)*(.6+n) + uTint*e*(.9 + uBeat*.4);
    if(vLook > .5) c = uTint*(1.1 + .5*sin(uTime*6.)) + uGlow*e;
    if(vLook > 1.5) c = mix(uGlow, uTint, .35)*(1.6 + .8*sin(uTime*9.)) * (.4 + .6*uHP);
    c += vec3(1.)*uHit*1.6;
    gl_FragColor = vec4(fog(c, 520.), 1.);
  }`;

export class Bosses {
  constructor(scene) {
    this.group = new THREE.Group(); scene.add(this.group);
    this.u = { uBoss: { value: new THREE.Vector4(0, 40, -400, 0) }, uHit: { value: 0 }, uHP: { value: 1 }, uTint: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() } };
    this.models = MODELS.map((m) => {
      const g = new THREE.Group(); g.visible = false; this.group.add(g);
      for (const p of m.parts) {
        const uniforms = { ...this.u, uPart: { value: new THREE.Vector4(p.ax, p.sp, 1, p.look) }, uOff: { value: new THREE.Vector3(...p.o) }, uRot: { value: new THREE.Vector3(...p.r) }, uSway: { value: p.sway } };
        addMesh(g, faceted(p.g), { vs: VS, fs: FS, uniforms }, { reflect: false, order: 2 });
      }
      return { g, tint: new THREE.Color(m.tint), glow: new THREE.Color(m.glow) };
    });
    this.kind = -1; this.t = 0; this.state = 'off'; this.pos = new THREE.Vector3(0, 40, -400); this.hit = 0; this.beam = 0;
    // the strike beam, from the craft to the boss
    const bg = new THREE.BoxGeometry(1, 1, 1).translate(0, 0, -0.5);
    this.bu = { uP0: { value: new THREE.Vector3() }, uP1: { value: new THREE.Vector3() }, uOn: { value: 0 } };
    addMesh(this.group, bg, { uniforms: this.bu, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vs: /* glsl */ `uniform vec3 uP0, uP1; varying float vT; void main(){ vT = -position.z; vec3 p = mix(uP0, uP1, vT); p.xy += position.xy*mix(.5, 2.2, vT); gl_Position = place(p); }`,
      fs: /* glsl */ `uniform float uOn; varying float vT; void main(){ gl_FragColor = vec4(vec3(1.,.82,.3)*uOn*(1.2 - vT*.5), 1.); }` }, { reflect: false, order: 6 });
  }
  get z() { return this.pos.z; }
  // Returns the world position of the boss for effects, or null when none is on screen.
  update(dt, sim, ship) {
    const b = sim.boss;
    if (b && this.state === 'off') { this.kind = b.kind; this.state = 'in'; this.t = 0; this.pos.set(0, 46, -420); this.models.forEach((m, i) => { m.g.visible = i === b.kind; }); this.u.uTint.value.copy(this.models[b.kind].tint); this.u.uGlow.value.copy(this.models[b.kind].glow); }
    if (this.state === 'off') return null;
    this.t += dt;
    if (b && this.state === 'in' && b.down) this.state = 'down';
    if (!b && this.state === 'in') this.state = 'out';
    const tx = Math.sin(this.t * 0.7) * 4 + Math.sin(this.t * 1.9) * 1, ty = 11 + Math.sin(this.t * 1.3) * 0.7;
    if (this.state === 'in') { this.pos.x = damp(this.pos.x, tx, 2, dt); this.pos.y = damp(this.pos.y, ty, 1.6, dt); this.pos.z = damp(this.pos.z, -68, 1.3, dt); }
    else if (this.state === 'out') { this.pos.y += dt * 18; this.pos.z -= dt * 160; if (this.pos.z < -600) this.off(); }
    else if (this.state === 'down') { this.pos.y -= dt * (6 + this.t); this.pos.z += dt * 30; this.u.uBoss.value.w += dt * 1.5; if (this.pos.y < -14) this.off(); }
    this.hit = Math.max(0, this.hit - dt * 5); this.beam = Math.max(0, this.beam - dt * 4);
    const u = this.u; u.uBoss.value.x = this.pos.x; u.uBoss.value.y = this.pos.y; u.uBoss.value.z = this.pos.z;
    if (this.state === 'in') u.uBoss.value.w = Math.sin(this.t * 0.9) * 0.12;
    u.uHit.value = this.hit; u.uHP.value = b ? b.hp / b.max : 0;
    this.bu.uP0.value.set(ship.x, ship.y + 0.4, -1); this.bu.uP1.value.copy(this.pos); this.bu.uOn.value = this.beam;
    return this.pos;
  }
  struck() { this.hit = 1; this.beam = 1; }
  off() { this.state = 'off'; this.models.forEach((m) => { m.g.visible = false; }); this.u.uBoss.value.w = 0; this.bu.uOn.value = 0; }
}
