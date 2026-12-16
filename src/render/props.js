// Solid, sunlit scenery for the painted worlds: one flat-shaded material and a handful of primitive
// shapes, assembled in painted.js into palms, pines, temples and so on.
import * as THREE from 'three';
import { U, addMesh, Instances } from './shared.js';

const flat = (g) => { const f = g.index ? g.toNonIndexed() : g; f.computeVertexNormals(); return f; };
const base = (g) => flat(g.translate(0, 0.5, 0)); // stands on the ground, one unit tall
const tube = (a, n = 12) => new THREE.TorusGeometry(0.42, 0.08, 6, n, a);
function frond() { // a drooping leaf growing along +x
  const v = [], N = 5, at = (u) => [u, 0.34 * Math.sin(u * 2.3) - 0.62 * u * u * u, 0.17 * Math.sin(Math.PI * Math.min(1, u * 0.92 + 0.08))];
  for (let i = 0; i < N; i++) {
    const [x0, y0, w0] = at(i / N), [x1, y1, w1] = at((i + 1) / N);
    for (const s of [-1, 1]) v.push(x0, y0, 0, x1, y1, 0, x1, y1 - w1 * 0.5, s * w1, x0, y0, 0, x1, y1 - w1 * 0.5, s * w1, x0, y0 - w0 * 0.5, s * w0);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
}
const GEO = {
  box: () => base(new THREE.BoxGeometry(1, 1, 1)), cyl: () => base(new THREE.CylinderGeometry(0.42, 0.5, 1, 7)), rod: () => base(new THREE.CylinderGeometry(0.5, 0.5, 1, 10)), hex: () => base(new THREE.CylinderGeometry(0.5, 0.5, 1, 6)),
  cone: () => base(new THREE.ConeGeometry(0.5, 1, 8)), pyr: () => base(new THREE.ConeGeometry(0.7071, 1, 4).rotateY(Math.PI / 4)),
  dome: () => flat(new THREE.SphereGeometry(0.5, 12, 5, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 2, 1)),
  ball: () => flat(new THREE.IcosahedronGeometry(0.5, 2)), gem: () => flat(new THREE.OctahedronGeometry(0.5)),
  ring: () => flat(tube(Math.PI * 2, 18)), arch: () => flat(tube(Math.PI)), frond,
};

export class Props {
  constructor() { this.lists = {}; }
  // size and colour are triples; y is the foot of standing shapes and the centre of ball, gem, ring and arch
  // ph: animation phase. Parts of one creature share it, so they move as one body.
  add(shape, x, y, z, size, color, { yaw = 0, tilt = 0, sway = 0, spin = 0, bob = 0, glow = 0, stripe = 0, ph = x * 1.7 + z * 0.37 } = {}) {
    (this.lists[shape] ||= []).push([x, y, z, yaw, size, color, glow, sway, spin, bob, tilt, stripe, ph]);
  }
  build(parent, loop) {
    for (const k in this.lists) {
      const l = this.lists[k], inst = new Instances(GEO[k](), { iPos: 4, iSize: 4, iCol: 4, iMove: 4, iPh: 1 }, l.length, false);
      l.forEach(([x, y, z, yaw, s, c, glow, sway, spin, bob, tilt, stripe, ph], i) => {
        inst.set('iPh', i, ph);
        inst.set('iPos', i, x, y, z, yaw); inst.set('iSize', i, s[0], s[1], s[2], stripe); inst.set('iCol', i, c[0], c[1], c[2], glow); inst.set('iMove', i, sway, spin, bob, tilt);
      });
      inst.n = l.length; inst.commit();
      addMesh(parent, inst.geo, {
        uniforms: { uLoop: { value: loop }, uSmash: U.uSmash, uSun: U.uSun, uSunC: U.uSunC, uAmb: U.uAmb }, side: k === 'frond' ? THREE.DoubleSide : THREE.FrontSide, vs: VS, fs: FS,
      }, { reflect: false, order: 1 });
    }
  }
}

const VS = /* glsl */ `
  attribute vec4 iPos, iSize, iCol, iMove; attribute float iPh; uniform float uLoop; uniform vec2 uSmash; varying vec3 vN, vL; varying vec4 vC; varying float vSt;
  void main(){
    float z = mod(iPos.z + uDist, uLoop) - uLoop + 40., ph = iPh;
    vec3 q = position*iSize.xyz, n = normal/iSize.xyz; float c = cos(iMove.w), s = sin(iMove.w); mat2 t = mat2(c,s,-s,c); q.xy = t*q.xy; n.xy = t*n.xy;
    float a = iPos.w + uTime*iMove.y; c = cos(a); s = sin(a); mat2 y = mat2(c,s,-s,c); q.xz = y*q.xz; n.xz = y*n.xz;
    float lift = q.y*q.y/max(iSize.y*iSize.y, 1.); q.x += sin(uTime*1.3 + ph)*iMove.x*min(lift, 1.5); q.y += sin(uTime*.9 + ph)*iMove.z;
    // OVERDRIVE smashes the scenery near the road: a prop whose last pass of the shock front (28 m ahead of the
    // craft) fell inside the run of road driven in OVERDRIVE (uSmash) is flung up and out, tumbling, then gone.
    // It stands again the next time the scenery loops round.
    vec3 off = vec3(0.);
    float pass = uDist - mod(uDist - (uLoop - 68. - iPos.z), uLoop);
    if (abs(iPos.x) < 21. && iSize.y < 9. && pass >= uSmash.x && pass <= uSmash.y) {
      float e = uDist - pass, sd = sign(iPos.x + .001), spin = e*(.05 + .03*hash(ph));
      c = cos(spin); s = sin(spin); mat2 r = mat2(c,s,-s,c); q.yz = r*q.yz; n.yz = r*n.yz; q.xy = r*q.xy; n.xy = r*n.xy;
      off = vec3(sd*e*(.35 + .25*hash(ph + 3.)), e*.6 - e*e*.0045, -e*.25);
      q *= 1. - smoothstep(70., 120., e);
    }
    vN = n; vL = position; vC = iCol; vSt = iSize.w; gl_Position = place(vec3(iPos.xy, z) + q + off);
  }`;
const FS = /* glsl */ `
  varying vec3 vN, vL; varying vec4 vC; varying float vSt; uniform vec3 uSun, uSunC, uAmb;
  void main(){
    vec3 n = normalize(vN), col = vC.rgb; if(!gl_FrontFacing) n = -n;
    if(vSt > .5){ float k = fract(vL.y*vSt + atan(vL.z, vL.x)*.159); col = mix(col, vec3(.80,.80,.76), mix(.5, smoothstep(.46,.52,k)*smoothstep(1.,.94,k), near(50., 140.))); }
    float l = max(0., dot(n, uSun)*.6 + .4);
    vec3 c = col*(uAmb*(.75 + .25*n.y) + uSunC*l*l) + vC.rgb*vC.w;
    gl_FragColor = vec4(fog(c, 235.), 1.);
  }`;
