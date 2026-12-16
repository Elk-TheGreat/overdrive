// The player's craft, its engine flames and its trail.
import * as THREE from 'three';
import { ADD, U, addMesh, faceted, damp } from './shared.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PAINTS } from '../game/progression.js';

// Lofts a faceted hull through cross-sections given as [z, halfWidth, top, mid, bottom, offsetX].
function loft(sections, emissive = 0, cap = emissive) {
  const pos = [], glow = [];
  const ring = ([z, w, t, m, b, ox = 0]) => [[ox, t, z], [ox + w * 0.62, m + (t - m) * 0.62, z], [ox + w, m, z], [ox + w * 0.5, b, z], [ox - w * 0.5, b, z], [ox - w, m, z], [ox - w * 0.62, m + (t - m) * 0.62, z]];
  const tri = (a, b, c, e) => { pos.push(...a, ...b, ...c); glow.push(e, e, e); };
  for (let i = 0; i < sections.length - 1; i++) {
    const A = ring(sections[i]), B = ring(sections[i + 1]);
    for (let k = 0; k < 7; k++) { const n = (k + 1) % 7; tri(A[k], B[k], B[n], emissive); tri(A[k], B[n], A[n], emissive); }
  }
  const end = ring(sections[sections.length - 1]); for (let k = 1; k < 6; k++) tri(end[0], end[k], end[k + 1], cap);
  return { pos, glow };
}
function blade(pts, thick, emissive = 0) { // flat convex plate: pts in order, extruded along y (or x for fins)
  const pos = [], glow = [], top = pts.map((p) => [p[0], p[1] + thick, p[2]]), bot = pts.map((p) => [p[0], p[1] - thick, p[2]]);
  const tri = (a, b, c) => { pos.push(...a, ...b, ...c); glow.push(emissive, emissive, emissive); };
  for (let i = 1; i < pts.length - 1; i++) { tri(top[0], top[i], top[i + 1]); tri(bot[0], bot[i + 1], bot[i]); }
  for (let i = 0; i < pts.length; i++) { const n = (i + 1) % pts.length; tri(top[i], bot[i], bot[n]); tri(top[i], bot[n], top[n]); }
  return { pos, glow };
}

const pod = (s, z0 = -0.25, z1 = 1.15, w = 0.15, x = 0.5) => loft([[z0, 0.04, 0.34, 0.28, 0.22, s * x], [z0 + 0.4, w, 0.42, 0.28, 0.14, s * x], [z1 - 0.2, w, 0.4, 0.28, 0.16, s * x], [z1, w * 0.73, 0.36, 0.28, 0.2, s * x]], 0, 1);
const fin = (s, x, z0, z1, h, lean = 0.45, y = 0.38) => { const f = blade([[0, 0, z0], [0, 0, z1], [h, 0, z1 + 0.2], [h, 0, z1 - 0.08]], 0.018); for (let i = 0; i < f.pos.length; i += 3) { const [u, t] = [f.pos[i], f.pos[i + 1]]; f.pos[i] = s * (x + u * lean + t); f.pos[i + 1] = y + u * 0.9; } return f; };
const build = (parts) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(parts.flatMap((p) => p.pos), 3)); g.setAttribute('glow', new THREE.Float32BufferAttribute(parts.flatMap((p) => p.glow), 1)); return faceted(g); };
// Each craft: a hull, a canopy (glow .55), engines ending near z 1.1 at x -0.5, 0 and 0.5 where the flames sit.
const CRAFT_GEO = {
  vector: () => shipGeometry(),
  dart: () => { // a long needle with small forward-swept wings
    const p = [loft([[-2.45, 0.02, 0.2, 0.17, 0.15], [-1.6, 0.12, 0.31, 0.21, 0.13], [-0.4, 0.21, 0.44, 0.26, 0.1], [0.7, 0.23, 0.43, 0.26, 0.12], [1.1, 0.17, 0.36, 0.27, 0.17]], 0, 1),
      loft([[-1.25, 0.02, 0.33, 0.31, 0.3], [-0.8, 0.1, 0.5, 0.4, 0.36], [-0.1, 0.1, 0.52, 0.42, 0.36], [0.35, 0.02, 0.44, 0.4, 0.36]], 0.55)];
    for (const s of [-1, 1]) p.push(blade([[s * 0.2, 0.25, 0.35], [s * 0.98, 0.2, -0.2], [s * 1.04, 0.2, 0.08], [s * 0.24, 0.25, 0.85]], 0.022), blade([[s * 0.95, 0.2, -0.24], [s * 1.06, 0.2, -0.22], [s * 1.08, 0.2, 0.1], [s * 1.0, 0.2, 0.1]], 0.04, 1),
      pod(s, 0.1, 1.15, 0.12), fin(s, 0.36, 0.55, 1.05, 0.5, 0.2));
    return build(p);
  },
  manta: () => { // a wide, flat ray
    const p = [loft([[-1.7, 0.04, 0.22, 0.2, 0.17], [-0.9, 0.3, 0.36, 0.24, 0.12], [0.3, 0.4, 0.4, 0.26, 0.1], [1.1, 0.3, 0.34, 0.26, 0.15]], 0, 1),
      loft([[-0.8, 0.02, 0.36, 0.34, 0.32], [-0.35, 0.16, 0.54, 0.44, 0.38], [0.25, 0.14, 0.55, 0.45, 0.38], [0.7, 0.03, 0.46, 0.43, 0.38]], 0.55)];
    for (const s of [-1, 1]) p.push(blade([[s * 0.3, 0.25, -1.2], [s * 1.62, 0.17, 0.42], [s * 1.5, 0.17, 0.9], [s * 0.35, 0.25, 0.95]], 0.03), blade([[s * 1.5, 0.17, 0.3], [s * 1.66, 0.17, 0.42], [s * 1.55, 0.17, 0.95], [s * 1.47, 0.17, 0.92]], 0.045, 1),
      blade([[s * 0.4, 0.27, -1.0], [s * 1.2, 0.21, 0.15], [s * 1.12, 0.21, 0.2], [s * 0.38, 0.27, -0.9]], 0.02, 1), pod(s, 0.05, 1.12, 0.13), fin(s, 0.42, 0.5, 1.0, 0.36, 0.3));
    return build(p);
  },
  bulwark: () => { // squat and armoured
    const p = [loft([[-1.75, 0.22, 0.34, 0.28, 0.14], [-1.25, 0.46, 0.56, 0.34, 0.06], [0.45, 0.52, 0.62, 0.34, 0.06], [1.12, 0.44, 0.56, 0.34, 0.1]], 0, 1),
      loft([[-1.05, 0.02, 0.58, 0.56, 0.54], [-0.65, 0.16, 0.76, 0.66, 0.58], [-0.1, 0.16, 0.78, 0.68, 0.58], [0.25, 0.03, 0.7, 0.66, 0.58]], 0.55)];
    for (const s of [-1, 1]) p.push(blade([[s * 0.5, 0.32, -1.1], [s * 0.86, 0.3, -0.6], [s * 0.9, 0.3, 0.9], [s * 0.52, 0.32, 1.0]], 0.09), blade([[s * 0.86, 0.33, -0.55], [s * 0.93, 0.33, -0.5], [s * 0.95, 0.33, 0.85], [s * 0.88, 0.33, 0.88]], 0.05, 1),
      pod(s, -0.2, 1.16, 0.2, 0.55), fin(s, 0.3, 0.45, 0.95, 0.32, 0.15, 0.6));
    return build(p);
  },
  phantom: () => { // two hulls joined by one wing
    const p = [loft([[-0.95, 0.02, 0.42, 0.4, 0.38], [-0.5, 0.15, 0.6, 0.48, 0.38], [0.2, 0.15, 0.6, 0.48, 0.38], [0.7, 0.04, 0.5, 0.46, 0.38]], 0.55),
      loft([[-0.6, 0.1, 0.4, 0.34, 0.3], [0.9, 0.12, 0.42, 0.34, 0.3], [1.1, 0.1, 0.38, 0.32, 0.3]], 0, 1)];
    for (const s of [-1, 1]) p.push(loft([[-2.0, 0.02, 0.25, 0.22, 0.2, s * 0.55], [-1.3, 0.13, 0.36, 0.25, 0.12, s * 0.55], [0.6, 0.17, 0.4, 0.26, 0.1, s * 0.55], [1.15, 0.13, 0.36, 0.27, 0.16, s * 0.55]], 0, 1),
      blade([[s * 0.1, 0.3, -0.5], [s * 0.5, 0.3, -0.7], [s * 0.6, 0.3, 0.5], [s * 0.1, 0.3, 0.7]], 0.025), blade([[s * 0.68, 0.24, -0.3], [s * 1.25, 0.2, 0.55], [s * 1.2, 0.2, 0.85], [s * 0.68, 0.24, 0.75]], 0.022),
      blade([[s * 1.18, 0.2, 0.5], [s * 1.28, 0.2, 0.56], [s * 1.24, 0.2, 0.9], [s * 1.16, 0.2, 0.86]], 0.04, 1), fin(s, 0.55, 0.5, 1.0, 0.45, -0.35, 0.4));
    return build(p);
  },
  comet: () => { // three engines and long swept wings with burning edges
    const p = [loft([[-2.1, 0.02, 0.22, 0.19, 0.16], [-1.3, 0.16, 0.36, 0.23, 0.12], [-0.2, 0.26, 0.48, 0.28, 0.08], [0.75, 0.3, 0.5, 0.28, 0.08], [1.18, 0.24, 0.44, 0.3, 0.12]], 0, 1),
      loft([[-1.0, 0.02, 0.4, 0.38, 0.36], [-0.55, 0.13, 0.58, 0.47, 0.4], [0.05, 0.13, 0.6, 0.48, 0.4], [0.55, 0.03, 0.5, 0.46, 0.4]], 0.55)];
    for (const s of [-1, 1]) p.push(blade([[s * 0.28, 0.27, -0.5], [s * 1.3, 0.2, 0.85], [s * 1.22, 0.2, 1.1], [s * 0.3, 0.27, 0.95]], 0.025), blade([[s * 0.3, 0.29, -0.55], [s * 1.33, 0.22, 0.82], [s * 1.28, 0.22, 0.86], [s * 0.27, 0.29, -0.45]], 0.03, 1),
      pod(s, -0.4, 1.18, 0.17), fin(s, 0.38, 0.6, 1.08, 0.55, 0.6));
    return build(p);
  },
};
// Body kits: parts bolted onto any craft, so its outline changes, not just its colour.
const KIT_GEO = {
  fins: () => { const p = []; for (const s of [-1, 1]) p.push(fin(s, 0.22, 0.35, 1.05, 0.95, 0.12, 0.45), blade([[s * 0.24, 1.28, 0.95], [s * 0.3, 1.28, 0.98], [s * 0.3, 0.6, 1.2], [s * 0.24, 0.6, 1.16]], 0.02, 1)); return p; },
  wing: () => { const p = [blade([[-1.0, 0.92, 0.82], [1.0, 0.92, 0.82], [0.95, 0.92, 1.2], [-0.95, 0.92, 1.2]], 0.035), blade([[-1.0, 0.95, 1.12], [1.0, 0.95, 1.12], [1.0, 0.95, 1.2], [-1.0, 0.95, 1.2]], 0.02, 1)];
    for (const s of [-1, 1]) p.push(loft([[0.95, 0.04, 0.92, 0.6, 0.4, s * 0.42], [1.1, 0.04, 0.92, 0.6, 0.4, s * 0.42]], 0)); return p; },
  boosters: () => { const p = []; for (const s of [-1, 1]) p.push(pod(s, -0.35, 1.3, 0.17, 0.98), blade([[s * 0.55, 0.3, 0.1], [s * 0.85, 0.3, 0.1], [s * 0.85, 0.3, 0.6], [s * 0.55, 0.3, 0.6]], 0.03)); return p; },
  canards: () => { const p = []; for (const s of [-1, 1]) p.push(blade([[s * 0.12, 0.33, -1.55], [s * 0.78, 0.3, -1.2], [s * 0.8, 0.3, -1.02], [s * 0.16, 0.33, -1.05]], 0.022), blade([[s * 0.72, 0.31, -1.22], [s * 0.82, 0.31, -1.2], [s * 0.84, 0.31, -1.02], [s * 0.74, 0.31, -1.04]], 0.03, 1)); return p; },
  blades: () => { const p = []; for (const s of [-1, 1]) p.push(blade([[s * 1.12, -0.15, -0.2], [s * 1.12, 0.75, 0.55], [s * 1.12, 0.75, 0.85], [s * 1.12, -0.15, 0.8]].map(([x, y, z]) => [x, y, z]), 0.02), blade([[s * 1.13, 0.75, 0.5], [s * 1.13, 0.8, 0.55], [s * 1.13, 0.8, 0.9], [s * 1.13, 0.75, 0.88]], 0.03, 1)); return p; },
};
export const craftGeometry = (id, kit = 'stock') => {
  const g = (CRAFT_GEO[id] || CRAFT_GEO.vector)(); if (!KIT_GEO[kit]) return g;
  const k = build(KIT_GEO[kit]()), out = mergeGeometries([g, k].map((x) => (x.index ? x.toNonIndexed() : x))); return out || g;
};

function shipGeometry() {
  const parts = [
    loft([[-1.95, 0.02, 0.2, 0.18, 0.16], [-1.2, 0.17, 0.34, 0.22, 0.12], [-0.3, 0.3, 0.5, 0.28, 0.08], [0.6, 0.32, 0.48, 0.28, 0.1], [1.05, 0.2, 0.38, 0.28, 0.16]], 0, 1),
    loft([[-0.95, 0.02, 0.38, 0.36, 0.34], [-0.45, 0.13, 0.57, 0.46, 0.4], [0.15, 0.13, 0.6, 0.48, 0.4], [0.7, 0.03, 0.5, 0.46, 0.4]], 0.55),
  ];
  for (const s of [-1, 1]) {
    parts.push(
      blade([[s * 0.26, 0.27, -0.75], [s * 0.95, 0.2, 0.45], [s * 1.02, 0.2, 0.95], [s * 0.3, 0.27, 0.8]], 0.025),
      blade([[s * 0.93, 0.2, 0.2], [s * 1.06, 0.2, 0.5], [s * 1.08, 0.2, 1.25], [s * 0.98, 0.2, 1.1]], 0.05, 1),
      blade([[s * 0.17, 0.27, -1.35], [s * 0.4, 0.23, -0.95], [s * 0.2, 0.27, -0.85]], 0.02, 1),
      loft([[-0.25, 0.04, 0.34, 0.28, 0.22, s * 0.5], [0.15, 0.15, 0.42, 0.28, 0.14, s * 0.5], [0.95, 0.15, 0.4, 0.28, 0.16, s * 0.5], [1.15, 0.11, 0.36, 0.28, 0.2, s * 0.5]], 0, 1),
      // canted tail fin
      (() => { const f = blade([[0, 0, 0.35], [0, 0, 1.1], [0.46, 0, 1.3], [0.46, 0, 1.02]], 0.018); for (let i = 0; i < f.pos.length; i += 3) { const [u, t] = [f.pos[i], f.pos[i + 1]]; f.pos[i] = s * (0.46 + u * 0.45 + t); f.pos[i + 1] = 0.38 + u * 0.9; } return f; })(),
    );
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(parts.flatMap((p) => p.pos), 3));
  g.setAttribute('glow', new THREE.Float32BufferAttribute(parts.flatMap((p) => p.glow), 1));
  return faceted(g);
}

export const TRAILS = {
  ion: { style: 0, off: [-0.5, 0.5], width: 0.16, len: 1 },
  helix: { style: 1, off: [0, 0], width: 0.13, len: 1.2, helix: 0.62 },
  ribbon: { style: 2, off: [0], width: 1.0, len: 1.1 },
  spectrum: { style: 3, off: [-0.95, -0.32, 0.32, 0.95], width: 0.13, len: 1.25 },
  pulse: { style: 4, off: [-1.0, 1.0], width: 0.3, len: 1.1 },
  comet: { style: 5, off: [-0.5, 0, 0.5], width: 0.42, len: 1.5 },
  prismatic: { style: 6, off: [0], width: 0.85, len: 1.4 },
};
const SEG = 44;

export class Ship {
  constructor(scene) {
    this.group = { x: 0, y: 0, roll: 0, pitch: 0, yaw: 0, squash: 1 };
    this.m = { value: new THREE.Matrix4() }; this.heat = { value: 0 }; this.vis = { value: 1 }; this.shield = { value: 0 };
    this.fxU = { uReady: { value: 0 }, uDamage: { value: 0 }, uBrake: { value: 0 }, uWeather: { value: new THREE.Vector3() }, uDecal: { value: 0 } }; this.flameC = { value: new THREE.Color() }; this.flameK = { value: 0 }; this.vt = 0; this.pose = 'flyby'; this.lastSpeed = 0; this.brakeT = 0;
    const place = 'uniform mat4 uM; vec3 ship(vec3 p){ return (uM*vec4(p,1.)).xyz; }';
    this.meshes = [];
    this.paint = { uHull: { value: new THREE.Color() }, uS1: { value: new THREE.Color() }, uS2: { value: new THREE.Color() }, uPaint: { value: new THREE.Vector3(-1, 0, 0) }, uShow: { value: 0 } };
    const body = this.body = addMesh(scene, shipGeometry(), {
      uniforms: { uM: this.m, uHeat: this.heat, uVis: this.vis, uShield: this.shield, ...this.paint, ...this.fxU }, side: THREE.DoubleSide,
      vs: place + /* glsl */ `attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
        void main(){ vL = position; vB = bary; vG = glow; vN = mat3(uM)*normal; vW = ship(position); gl_Position = place(vW); }`,
      fs: /* glsl */ `varying vec3 vB, vN, vW, vL; varying float vG; uniform float uHeat, uVis, uShield, uShow, uReady, uDamage, uBrake, uDecal; uniform vec3 uHull, uS1, uS2, uPaint, uWeather;
        void main(){ if(uVis < .5) discard;
          vec3 n = normalize(vN), v = normalize(cameraPosition - vW); if(dot(n,v) < 0.) n = -n;
          float key = max(0.,dot(n,normalize(vec3(-.6,.7,.35)))), fill = max(0.,dot(n,normalize(vec3(.8,.35,.2)))), rim = pow(clamp(1.-dot(n,v),0.,1.),3.);
          vec3 spec = vec3(pow(max(0.,dot(reflect(-v,n),normalize(vec3(0.,.55,-1.)))),18.));
          float live = smoothstep(.016,.006,abs(abs(vL.x) - .34 - max(0.,vL.z+.2)*.34))*step(-.5,vL.z)*step(vL.z,.72)*step(vL.y,.33)*step(0.,vN.y);
          float spine = smoothstep(.02,.004,abs(vL.x))*step(.42,vL.y)*step(.2,vL.z);
          float st = uPaint.x; vec3 c, s1 = uS1;
          if(st < -.5){ // stock: a dark hull lit in the world's colours
            c = vec3(.007,.008,.016) + vec3(.6,.75,1.)*(.03+key*(.10 + uShow*.12)) + uB*fill*.026 + vec3(.75,.85,1.)*pow(key,6.)*.07 + mix(uA,vec3(1.),.2)*rim*.20 + spec*.20;
            c += uB*live*1.3 + uA*spine*.9; s1 = uB;
          } else { // a paint job: real albedo under a studio key light, with gloss
            float z01 = clamp((vL.z + 1.95)/3.2, 0., 1.), under = smoothstep(.15,-.35,n.y);
            vec3 hull = uHull; float metal = uPaint.y;
            if(st > .5 && st < 1.5) hull = mix(uHull, uS2, under);
            else if(st < 2.5 && st > 1.5) hull = mix(uHull, uS2, smoothstep(.1,.9,z01));
            else if(st < 3.5 && st > 2.5) hull = .55 + .45*cos(6.283*(vL.z*.3 + vL.x*.25 + dot(n,v)*.8 + uTime*.12 + vec3(0.,.33,.67)));
            else if(st < 5.5 && st > 4.5) hull = mix(uHull, uS2, step(.62, fract(vL.z*2.6 + abs(vL.x)*1.7 + sin(vL.x*7. + vL.z*3.)*.16)));
            else if(st < 6.5 && st > 5.5){ vec2 g = vec2(vL.x*7., vL.z*7.); vec2 f = abs(fract(g) - .5); float h = hash2(floor(g));
              float ln = (h > .5 ? smoothstep(.06,.0,f.x) : smoothstep(.06,.0,f.y))*step(.35, hash2(floor(g)+3.));
              hull = uHull + uS1*ln*(.7 + .5*sin(uTime*4. + h*20.)); }
            else if(st > 6.5){ vec2 g = floor(vec2(vL.x + vL.z, vL.z - vL.x)*26.); hull = uHull*(.75 + .5*mod(g.x + g.y, 2.)); }
            vec3 r = reflect(-v, n); float sky = smoothstep(-.25,.55,r.y);
            vec3 envc = mix(uB*.25 + uFog, vec3(.95,.97,1.), sky) + uA*smoothstep(.12,.0,abs(r.y-.05))*.8; // horizon band in the world's colour
            if(st > 3.5 && st < 4.5) hull = hull*.25 + hull*envc*1.1; // chrome and gold: mostly reflection
            float lit = .16 + key*(.62 + uShow*.35) + fill*.2;
            c = hull*lit*(1. - metal*.35) + hull*envc*metal*.45 + spec*(.18 + metal*.5) + mix(uA,vec3(1.),.5)*rim*.10;
            c = mix(c, s1*1.25, live*.95); c = mix(c, s1*1.1, spine*.9);
          }
          if(uDecal > .5){ // craft mastery: a decal in the second colour
            float top = smoothstep(.3,.6,n.y), side = smoothstep(.5,.7,abs(n.x)), m = 0.;
            if(uDecal < 1.5) m = top*smoothstep(.05,.03,abs(abs(vL.x) - .13))*step(-1.6,vL.z)*step(vL.z,1.);
            else if(uDecal < 2.5){ float d = length(vec2(vL.z + .15, vL.y - .22)); m = side*(smoothstep(.2,.18,d) - smoothstep(.14,.12,d) + smoothstep(.07,.05,d)); }
            else m = top*step(fract(vL.z*1.8 + abs(vL.x)*1.5), .22)*step(abs(vL.x),.55)*step(-.9,vL.z)*step(vL.z,.8);
            c = mix(c, s1*(.3 + key*.9) + s1*rim*.3 + spec*.3, clamp(m, 0., 1.)*(1. - smoothstep(.3,.5,vG))*.92);
          }
          vec3 hot = mix(uA, vec3(1.), .35 + uOD*.5);
          c = mix(c, hot*(.95+uBeat*.5+uOD*1.4), smoothstep(.7,1.,vG));
          if(vG > .3 && vG < .8) c = vec3(.01,.015,.04) + s1*rim*.6 + spec*.5 + s1*.05;
          c += mix(uA,vec3(1.),.5)*rim*(uOD*.9 + uShield*.8) + vec3(1.,.1,.3)*uHeat*(.35+rim);
          // the world on the hull: rain sheen, frost on the upper panels, heat glow from below
          float up = max(0., n.y), grain = noise(vL.xz*9. + vL.y*3.);
          c = mix(c, c*.72 + vec3(.6,.75,.9)*spec*1.8 + vec3(.5,.65,.8)*rim*.25*step(.6, noise(vec2(vL.x*14., vL.z*3. - uTime*6.))), uWeather.x*.7);
          c = mix(c, vec3(.82,.92,1.)*(.35 + .55*up), uWeather.y*up*smoothstep(.35,.7,grain)*.7);
          c += vec3(1.,.38,.08)*uWeather.z*(rim*.5 + max(0., -n.y)*.6);
          // damage: scorch marks and glowing cracks that fade as the shield comes back
          float scorch = smoothstep(.4,.8,noise(vL.xz*3.1 + vL.y*2. + 3.));
          c = mix(c, c*.18 + vec3(.03,.025,.02), uDamage*scorch*.9);
          float crack = smoothstep(.07,0.,abs(noise(vL.xz*4.6 + vL.y + 11.) - .5))*smoothstep(.3,.6,uDamage);
          c += vec3(1.,.36,.08)*crack*uDamage*(1.4 + .8*sin(uTime*14. + vL.z*6.));
          // OVERDRIVE READY: the hull crackles with charge
          float pulse = .55 + .45*sin(uTime*9.), arc = step(.88, noise(vec2(vL.x*7. + vL.y*5., vL.z*4. - uTime*11.)));
          c += mix(uA, vec3(1.), .45)*uReady*(rim*1.8*pulse + live*1.4 + arc*1.2*pulse);
          // tail lights: always on, bright when you slow down
          float tail = smoothstep(.92,1.06,vL.z)*step(vL.y,.5)*step(.14,abs(vL.x))*step(abs(vL.x),.8)*(1. - smoothstep(.5,.9,vG));
          c += vec3(1.,.04,.1)*tail*(.25 + uBrake*2.6);
          gl_FragColor = vec4(uMirror < 0. ? c*.42 : c, 1.); }`,
    }, { order: 3 });
    // Engine flames: two crossed planes per nozzle.
    const fp = [], fu = [];
    for (const [x, w] of [[-0.5, 0.17], [0.5, 0.17], [0, 0.2]]) for (const v of [0, 1]) {
      const q = v ? [[x - w, 0.28], [x + w, 0.28]] : [[x, 0.28 - w], [x, 0.28 + w]], z0 = 1.08;
      const P = [[...q[0], z0, 0, 0], [...q[1], z0, 1, 0], [...q[1], z0 + 1, 1, 1], [...q[0], z0 + 1, 0, 1]];
      for (const i of [0, 1, 2, 0, 2, 3]) { fp.push(P[i][0], P[i][1], P[i][2]); fu.push(P[i][3], P[i][4]); }
    }
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(fp, 3)); fg.setAttribute('uv', new THREE.Float32BufferAttribute(fu, 2));
    this.flame = { value: 1 };
    const flame = addMesh(scene, fg, {
      uniforms: { uM: this.m, uLen: this.flame, uVis: this.vis, uFC: this.flameC, uFK: this.flameK }, ...ADD, side: THREE.DoubleSide,
      vs: place + `uniform float uLen; varying vec2 vU; void main(){ vU = uv; vec3 p = position; p.z = 1.08 + (p.z-1.08)*uLen; gl_Position = place(ship(p)); }`,
      fs: /* glsl */ `varying vec2 vU; uniform float uVis, uFK; uniform vec3 uFC; void main(){ if(uVis < .5) discard; float r = abs(vU.x-.5)*2., t = vU.y;
        float n = noise(vec2(vU.x*4., t*5. - uTime*26.)); float a = smoothstep(1.-t*.75,0.,r)*pow(max(0.,1.-t),1.4)*(.65+.7*n);
        gl_FragColor = vec4(mix(mix(uA, uFC, uFK), vec3(1.), smoothstep(.55,1.2,a)*.7 + uOD*.3)*a*(.6+uOD*.7), 1.); }`,
    }, { order: 6 });
    // brake-light flares: two soft red glows at the tail
    const bq = []; for (const x of [-0.46, 0.46]) for (const i of [0, 1, 2, 0, 2, 3]) { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i]; bq.push(x, 0.34, 1.12, c[0], c[1]); }
    const bgeo = new THREE.BufferGeometry(); bgeo.setAttribute('position', new THREE.Float32BufferAttribute(bq.filter((_, k) => k % 5 < 3), 3)); bgeo.setAttribute('uv', new THREE.Float32BufferAttribute(bq.filter((_, k) => k % 5 >= 3), 2));
    const brake = addMesh(scene, bgeo, {
      uniforms: { uM: this.m, uVis: this.vis, uBrake: this.fxU.uBrake }, ...ADD,
      vs: place + `uniform float uBrake; varying vec2 vU; void main(){ vU = uv; vec3 w = ship(position); vec4 q = place(w); q.xy += uv*(.13 + uBrake*.26)*vec2(1., 1.5)*projectionMatrix[1][1]*.9; gl_Position = q; }`,
      fs: /* glsl */ `varying vec2 vU; uniform float uVis, uBrake; void main(){ if(uVis < .5) discard; float r = length(vU), a = exp(-r*r*5.)*(.25 + uBrake*1.6) + exp(-vU.y*vU.y*60.)*exp(-vU.x*vU.x*1.5)*uBrake*.7;
        gl_FragColor = vec4(vec3(1.,.08,.12)*a + vec3(1.,.7,.7)*exp(-r*r*40.)*uBrake, 1.); }`,
    }, { reflect: false, order: 7 });
    // charge shell: a glowing skin just outside the hull while OVERDRIVE is ready
    const aura = this.aura = addMesh(scene, body.geometry, {
      uniforms: { uM: this.m, uVis: this.vis, uReady: this.fxU.uReady }, ...ADD, side: THREE.FrontSide,
      vs: place + `uniform float uReady; varying vec3 vN, vW, vL; void main(){ vL = position; vec3 p = position + normal*(.05 + .05*sin(uTime*9.))*uReady; vN = mat3(uM)*normal; vW = ship(p); gl_Position = place(vW); }`,
      fs: /* glsl */ `varying vec3 vN, vW, vL; uniform float uVis, uReady; void main(){ if(uVis < .5 || uReady < .02) discard;
        float fr = pow(1. - abs(dot(normalize(vN), normalize(cameraPosition - vW))), 2.2), run = .5 + .5*sin(vL.z*9. - uTime*16.);
        gl_FragColor = vec4(mix(uA, vec3(1.), .3)*fr*uReady*(.9 + .9*run), 1.); }`,
    }, { reflect: false, order: 5 });
    this.meshes.push(body, flame, brake, aura);

    // Trail ribbons
    this.hist = []; this.trailMeshes = [];
    const N = 4, g = this.tg = new THREE.BufferGeometry(), vn = N * (SEG + 1) * 2, idx = [];
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(vn * 3), 3).setUsage(THREE.DynamicDrawUsage));
    const uv = new Float32Array(vn * 3);
    for (let r = 0; r < N; r++) for (let i = 0; i <= SEG; i++) for (let s = 0; s < 2; s++) { const k = (r * (SEG + 1) + i) * 2 + s; uv.set([s * 2 - 1, i / SEG, r], k * 3); if (i < SEG && !s) idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    g.setAttribute('tuv', new THREE.BufferAttribute(uv, 3)); g.setIndex(idx);
    this.tStyle = { value: 0 };
    this.trail = addMesh(scene, g, {
      uniforms: { uStyle: this.tStyle, uVis: this.vis }, ...ADD, side: THREE.DoubleSide,
      vs: 'attribute vec3 tuv; varying vec3 vT; void main(){ vT = tuv; gl_Position = place(position); }',
      fs: /* glsl */ `varying vec3 vT; uniform float uStyle, uVis;
        void main(){ if(uVis < .5) discard; float r = abs(vT.x), t = vT.y, a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t); vec3 c = uA;
          if(uStyle < .5) a *= exp(-r*r*3.);
          else if(uStyle < 1.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : uB; }
          else if(uStyle < 2.5){ a *= .16 + smoothstep(.12,.0,abs(r-.93))*.9 + .3*step(.7,fract(t*16.-uTime*5.)); c = mix(uA,uB,t); }
          else if(uStyle < 3.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : (vT.z < 1.5 ? uC*1.3 : (vT.z < 2.5 ? uB : vec3(.9,.95,1.))); }
          else if(uStyle < 4.5){ a *= step(.42,fract(t*9. - uTime*3.5 + r*.22))*smoothstep(1.,.75,r)*1.1; c = mix(uB,vec3(1.),.15); }
          else { a *= exp(-r*r*4.)*(.35+.9*noise(vec2(vT.x*3.+vT.z*7., t*13.-uTime*16.))); c = mix(vec3(1.),uA,smoothstep(0.,.35,t)); c = mix(c,uB,smoothstep(.3,1.,t)); }
          if(uStyle > 5.5){ a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t)*(.5+.5*smoothstep(1.,.7,r)); c = .55+.45*cos(6.283*(vT.x*.42+t*.8-uTime*.5+vec3(0.,.67,.33))); }
          c = mix(c, vec3(1.), uOD*.35); gl_FragColor = vec4(c*a*(.30+uOD*.45), 1.); }`,
    }, { order: 5 });
    this.setTrail('ion');
  }
  setPaint(id) {
    const p = PAINTS[id] || PAINTS.stock, u = this.paint;
    u.uHull.value.set(p[2]); u.uS1.value.set(p[3]); u.uS2.value.set(p[4]);
    u.uPaint.value.set(p[5], { 4: 0.9, 0: 0.35, 7: 0.15, 6: 0.1 }[p[5]] ?? 0.3, 0);
  }
  setKit(id) { if (this.kit === id) return; this.kit = id; const c = this.craft; this.craft = null; this.setCraft(c || 'vector'); }
  setCraft(id) { if (this.craft === id) return; this.craft = id; const g = craftGeometry(id, this.kit), o = this.body.geometry; this.body.geometry = g; this.body.userData.mirror.geometry = g; this.aura.geometry = g; o.dispose(); }
  setLook(l, EX) { // craft mastery: decal, exhaust colour, victory pose
    this.fxU.uDecal.value = { none: 0, stripes: 1, roundel: 2, chevron: 3 }[l.decal] || 0; const c = EX[l.exhaust]?.[1];
    this.flameK.value = c ? 1 : 0; if (c) this.flameC.value.setRGB(...c); this.pose = l.pose || 'flyby';
  }
  setTrail(id) { this.t = TRAILS[id] || TRAILS.ion; this.tStyle.value = this.t.style; this.tg.setDrawRange(0, this.t.off.length * SEG * 6); }
  reset() { this.hist.length = 0; }

  update(dt, sim, { time, visible, hover = 1, weather = null }) {
    const p = sim.p, g = this.group, sliding = p.slide > 0;
    g.x = p.x;
    g.y = damp(g.y, p.y + (sliding ? 0.02 : 0.3 + Math.sin(time * 5) * 0.035 * hover), p.ground ? 22 : 60, dt);
    g.roll = damp(g.roll, p.wall ? -p.wall * 1.3 : Math.max(-0.95, Math.min(0.95, -p.vx * 0.032)), p.wall ? 10 : 16, dt); // up on the wall of the flip tunnel
    g.yaw = damp(g.yaw, Math.max(-0.4, Math.min(0.4, -p.vx * 0.012)), 14, dt);
    g.pitch = damp(g.pitch, p.ground ? (sliding ? -0.05 : 0) : Math.max(-0.4, Math.min(0.45, p.vy * 0.026)), 14, dt);
    g.squash = damp(g.squash, sliding ? 0.6 : 1, 24, dt);
    let pr = 0, pp = 0, py = 0, ph = 0; // the victory pose, once the finish fly-by has swung round
    if (this.vt > 0 && this.pose !== 'flyby') { const k = Math.min(1, Math.max(0, (this.vt - 0.9) / 1.1)), e = k * k * (3 - 2 * k), T = Math.PI * 2;
      if (this.pose === 'roll') pr = e * T * 2; else if (this.pose === 'loop') { pp = -e * T; ph = Math.sin(e * Math.PI) * 1.6; } else if (this.pose === 'spin') { py = e * T * 2; ph = Math.sin(e * Math.PI) * 0.5; } }
    this.m.value.compose(V.set(g.x, g.y + ph, 0), Q.setFromEuler(E.set(g.pitch + pp, g.yaw + py, g.roll + pr)), S.set(sliding ? 1.2 : 1.12, g.squash * 1.12, 1.08));
    const blink = sim.invuln > 0 && sim.alive && Math.sin(time * 48) < -0.2 && !sim.mode.zen;
    this.vis.value = visible && !blink ? 1 : 0;
    this.heat.value = damp(this.heat.value, sim.invuln > 0 ? 1 : 0, 8, dt);
    this.shield.value = damp(this.shield.value, sim.grace > 0 ? 1.2 * (0.5 + 0.5 * Math.sin(time * 30)) : sim.shield ? 0.12 : 0, 12, dt);
    if (!!p.wall !== !!this.onWall) { // a wall ride in the flip tunnel: the folded ground would hide the craft, so it is drawn on top
      this.onWall = !!p.wall;
      for (const m of this.meshes) { m.userData.ro ??= m.renderOrder; m.material.depthTest = !this.onWall; m.renderOrder = this.onWall ? 60 + m.userData.ro : m.userData.ro; }
      this.body.material.side = this.onWall ? THREE.FrontSide : THREE.DoubleSide; this.body.material.needsUpdate = true;
    }
    this.flame.value = 0.8 + U.uSpeed.value * 1.3 + sim.odBlend * 1.8 + Math.sin(time * 70) * 0.08;
    // reactions: charge when OVERDRIVE is ready, damage while the shield is down, brake lights when slowing
    const u = this.fxU, decel = dt > 0 ? (this.lastSpeed - sim.speed) / dt : 0; this.lastSpeed = sim.speed;
    if (decel > 2.5 || sim.pw?.warp > 0 || (sim.over && sim.alive)) this.brakeT = 0.35; else this.brakeT = Math.max(0, this.brakeT - dt);
    u.uBrake.value = damp(u.uBrake.value, this.brakeT > 0 ? 1 : p.slide > 0 ? 0.45 : 0, 18, dt);
    u.uReady.value = damp(u.uReady.value, sim.energy >= 100 && !(sim.od > 0) && sim.alive ? 1 : 0, 6, dt);
    const hurt = sim.mode.zen ? 0 : Math.max(sim.invuln > 0 ? 1 : 0, (sim.mode.shield || 0) > 0 && sim.shield === 0 ? 0.75 : 0);
    u.uDamage.value = damp(u.uDamage.value, hurt, hurt > u.uDamage.value ? 20 : 0.8, dt); this.damage = u.uDamage.value;
    if (weather) u.uWeather.value.lerp(weather, 1 - Math.exp(-dt * 1.5));
    this.trail.visible = visible; this.trail.userData.mirror.visible = visible;

    // Trail history is sampled in time, giving the ribbon a fluid lag behind lateral moves.
    this.hist.unshift({ t: time, x: g.x, y: g.y + 0.28, r: g.roll }); while (this.hist.length > 2 && this.hist[this.hist.length - 2].t < time - 1.1) this.hist.pop();
    const pos = this.tg.attributes.position, a = pos.array, T = this.t, life = 0.5 * T.len, flow = 17 + sim.odBlend * 6;
    let h = 0, o = 0;
    for (let i = 0; i <= SEG; i++) {
      const age = (i / SEG) * life, tt = time - age; while (h < this.hist.length - 2 && this.hist[h + 1].t > tt) h++;
      const A = this.hist[h], B = this.hist[h + 1] || A, f = A.t > B.t ? Math.min(1, Math.max(0, (A.t - tt) / (A.t - B.t))) : 0;
      const x = A.x + (B.x - A.x) * f, y = A.y + (B.y - A.y) * f, r = A.r + (B.r - A.r) * f, z = 1.15 + age * flow, c = Math.cos(r), s = Math.sin(r);
      for (let k = 0; k < T.off.length; k++) {
        o = (k * (SEG + 1) + i) * 6;
        let ox = T.off[k], oy = 0; const w = T.width * (T.style === 2 ? 1 - i / SEG * 0.5 : 1);
        if (T.helix) { const an = tt * 17 + k * Math.PI; ox = Math.cos(an) * T.helix; oy = Math.sin(an) * T.helix * 0.5; }
        a[o] = x + (ox - w) * c - oy * s; a[o + 1] = Math.max(0.06, y + (ox - w) * s + oy * c); a[o + 2] = z;
        a[o + 3] = x + (ox + w) * c - oy * s; a[o + 4] = Math.max(0.06, y + (ox + w) * s + oy * c); a[o + 5] = z;
      }
    }
    pos.needsUpdate = true;
  }
}
const V = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3();

// A rival's ghost: the same hull as a see-through hologram, placed where the recorded run was at this moment.
export class GhostShip {
  constructor(scene) {
    this.m = { value: new THREE.Matrix4() }; this.fade = { value: 0 }; this.craft = null;
    this.mesh = addMesh(scene, craftGeometry('vector'), {
      uniforms: { uM: this.m, uFade: this.fade }, ...ADD, side: THREE.DoubleSide,
      vs: /* glsl */ `uniform mat4 uM; attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
        void main(){ vL = position; vB = bary; vG = glow; vN = mat3(uM)*normal; vW = (uM*vec4(position,1.)).xyz; gl_Position = place(vW); }`,
      fs: /* glsl */ `varying vec3 vB, vN, vW, vL; varying float vG; uniform float uFade;
        void main(){ if(uFade < .01) discard;
          vec3 n = normalize(vN), v = normalize(cameraPosition - vW); float fr = pow(1. - abs(dot(n, v)), 2.);
          vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.5 + .02, vB); float e = 1. - min(l.x, min(l.y, l.z));
          float scan = .55 + .45*step(.5, fract(vL.z*5. - uTime*2.5));
          vec3 c = mix(vec3(.45,.95,1.), uB, .3)*(fr*1.4 + e*1.3 + .12)*scan + vec3(1.,.5,.85)*smoothstep(.7, 1., vG)*1.2;
          gl_FragColor = vec4(fog(c, 420.)*uFade, 1.); }`,
    }, { reflect: false, order: 7 });
  }
  setCraft(id) { if (this.craft === id) return; this.craft = id; const o = this.mesh.geometry; this.mesh.geometry = craftGeometry(id); o.dispose(); }
  update(g, sim, time) { // g: the ghost's state from GhostPlayer.at, or null
    if (!g) { this.fade.value = 0; return; }
    const dz = g.dist - sim.dist, dx = g.x - sim.p.x, near = Math.min(1, Math.max(0, (Math.abs(dz) - 1.5) / 5, (Math.abs(dx) - 0.9) / 1.4)); // thins out when it sits on top of you
    this.fade.value = g.done ? Math.max(0, this.fade.value - 0.03) : Math.max(0.18, near) * (dz < -9 ? 0 : 1) * Math.min(1, (330 - dz) / 60);
    const sl = g.slide ? 0.6 : 1;
    this.m.value.compose(V.set(g.x, g.y + (g.slide ? 0.02 : 0.3 + Math.sin(time * 5 + 1) * 0.03), -dz), Q.identity(), S.set(1.12, 1.12 * sl, 1.08));
  }
}
