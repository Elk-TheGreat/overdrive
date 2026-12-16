// Uniforms and GLSL shared by every material, plus small helpers for instancing and reflections.
import * as THREE from 'three';

export const U = {
  uTime: { value: 0 }, uDist: { value: 0 }, uCurve: { value: new THREE.Vector2() },
  uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uC: { value: new THREE.Color() },
  uFog: { value: new THREE.Color() },
  uOD: { value: 0 }, uSpeed: { value: 0 }, uTwist: { value: new THREE.Vector4(0, 1, 0, 0) }, uHill: { value: 0 }, uFlip: { value: 0 }, uDark: { value: 0 }, uGloom: { value: 0 }, uGrade: { value: new THREE.Vector3(1, 1, 1) }, uBridge: { value: new THREE.Vector2(-1, -1) }, uLevel: { value: 0 }, uBeat: { value: 0 }, uWarn: { value: 0 }, uCalm: { value: 0 }, uCB: { value: 0 },
  uSmash: { value: new THREE.Vector2(-1e9, -1e9) }, uHC: { value: 0 }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: new THREE.Color() }, uAmb: { value: new THREE.Color() },
};

export const COMMON = /* glsl */ `
  uniform float uTime, uDist, uOD, uSpeed, uBeat, uWarn, uLevel, uCalm, uCB;
  uniform vec3 uA, uB, uC, uFog;
  float hash(float n){ return fract(sin(n*127.1)*43758.5453); }
  float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x), mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x), f.y); }
`;
const VERT = /* glsl */ `
  uniform vec2 uCurve; uniform float uMirror, uHill, uFlip; uniform vec4 uTwist;
  float hill(float s){ return sin(s*.0151)*.6 + sin(s*.0237 + 1.3)*.4; }
  varying float vDepth;
  // The world bends away from the player; at z = 0 the bend is zero, so collisions stay exact.
  // uTwist: a corkscrew between depths x and y turning z radians, plus a gentle sway of w radians a metre.
  // Both are zero at the player, so the road under you is always level.
  vec4 place(vec3 w){
    w.y *= uMirror;
    float d = max(0., -w.z); vDepth = d;
    float L = max(1., uTwist.y - uTwist.x), an = uTwist.z*(smoothstep(0., 1., (d - uTwist.x)/L) - smoothstep(0., 1., -uTwist.x/L)) + uTwist.w*d;
    // The corkscrew carries the road and everything on it; its pull fades with distance from the road, so the
    // ground beside it bends into a vortex and the far scenery stays where it is.
    an *= 1. - smoothstep(6.5, 26., length(w.xy - vec2(0., .6)));
    if(an != 0.){ float c = cos(an), s = sin(an); w.xy = mat2(c, s, -s, c)*w.xy; }
    // Gravity flip: the world beside the road folds up into a ceiling overhead; the road and all on it stay put.
    if(uFlip > 0.) w.y = mix(w.y, 13. - w.y, uFlip*smoothstep(6.6, 11., abs(w.x)));
    w.xy += uCurve * d * d;
    // Terrain shifts: the land ahead rolls in hills and dips, flattening out before it reaches you.
    w.y += uHill*(hill(uDist + d) - hill(uDist))*smoothstep(0., 45., d);
    return projectionMatrix * viewMatrix * vec4(w, 1.);
  }
`;
const FRAG = /* glsl */ `
  uniform float uMirror, uDark, uLit, uGloom, uHC; uniform vec3 uGrade; varying float vDepth;
  // Fine detail becomes flicker once it is smaller than a pixel, so patterns settle to a flat tone with distance.
  float near(float a, float b){ return smoothstep(b, a, vDepth); }
  // New hazards and orbs melt in out of the haze instead of popping.
  float arrive(){ return smoothstep(332., 270., vDepth); }
  vec3 fog(vec3 c, float range){
    float q = vDepth/range, f = exp(-q*q);
    if(uMirror < 0.) c *= .42;
    float dk = (1. - uDark*(1. - uLit)*.94)*(1. - uGloom*(.62 - uLit*.3)); // BLACKOUT: the world goes dark; hazards, orbs and craft keep their light. A storm dims it all
    vec3 g = mix(uGrade, vec3(1.), uLit*.6); // time of day
    if(uHC > 0.){ // HIGH CONTRAST: scenery fades to a dim grey; hazards, orbs and craft stay at full colour and a little brighter
      c = mix(c, vec3(dot(c, vec3(.3,.59,.11)))*.3, uHC*(1. - uLit)); c *= 1. + uHC*uLit*.3;
    }
    return mix(uFog*g*(1. - uDark*.9)*(1. - uGloom*.6)*(1. - uHC*.6*(1. - uLit)), c*dk*g, f);
  }
`;

let litNow = 0; // materials made inside lit() keep their light in a blackout
export function lit(f) { litNow = 1; try { return f(); } finally { litNow = 0; } }
export function material({ vs, fs, uniforms = {}, mirror = false, ...opts }) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uMirror: { value: mirror ? -1 : 1 }, uLit: { value: litNow }, ...uniforms },
    vertexShader: COMMON + VERT + vs, fragmentShader: COMMON + FRAG + fs,
    side: mirror ? THREE.DoubleSide : THREE.FrontSide, ...opts,
  });
}
export const ADD = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };

// Builds a mesh and (optionally) its reflection below the floor. Reflections draw first and
// are covered by the translucent floor, which gives glossy mirroring without a second pass.
export const mirrors = new Set();
export function addMesh(parent, geo, spec, { reflect = true, order = 2 } = {}) {
  const main = new THREE.Mesh(geo, material(spec));
  main.frustumCulled = false; main.renderOrder = order; parent.add(main);
  if (reflect) {
    const m = new THREE.Mesh(geo, material({ ...spec, mirror: true }));
    m.frustumCulled = false; m.renderOrder = order - 10; parent.add(m);
    main.userData.mirror = m; mirrors.add(m);
  }
  return main;
}

// Instanced geometry with named float attributes, rewritten each frame.
export class Instances {
  constructor(base, attrs, max, dynamic = true) {
    const g = this.geo = new THREE.InstancedBufferGeometry();
    g.index = base.index;
    for (const k in base.attributes) g.setAttribute(k, base.attributes[k]);
    this.max = max; this.n = 0; this.a = {};
    for (const [name, size] of Object.entries(attrs)) {
      const at = new THREE.InstancedBufferAttribute(new Float32Array(max * size), size);
      if (dynamic) at.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute(name, at); this.a[name] = at;
    }
    g.instanceCount = 0;
  }
  reset() { this.n = 0; }
  set(name, i, x, y, z, w) {
    const a = this.a[name], o = i * a.itemSize, r = a.array;
    r[o] = x; if (a.itemSize > 1) r[o + 1] = y; if (a.itemSize > 2) r[o + 2] = z; if (a.itemSize > 3) r[o + 3] = w;
  }
  next() { return this.n < this.max ? this.n++ : -1; }
  commit() {
    this.geo.instanceCount = this.n;
    for (const k in this.a) { const a = this.a[k]; a.clearUpdateRanges(); a.addUpdateRange(0, this.n * a.itemSize); a.needsUpdate = true; }
  }
}

// Non-indexed copy with barycentric coordinates, for glowing facet edges.
export function faceted(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.computeVertexNormals();
  const n = g.attributes.position.count, b = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) b[i * 3 + (i % 3)] = 1;
  g.setAttribute('bary', new THREE.BufferAttribute(b, 3));
  return g;
}
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
