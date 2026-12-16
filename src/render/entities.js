// Obstacles, their floor markers, and collectibles.
// Colour is the language: magenta = go around, cyan = jump, violet-white = slide.
import * as THREE from 'three';
import { ADD, addMesh, Instances, faceted } from './shared.js';
import { obstacleX, obstacleY, POWERS, POWER_IDS } from '../game/generator.js';
import { laneX } from '../core/config.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// One silhouette per power-up, so it reads before its colour does.
const POW_SHAPES = {
  magnet: () => new THREE.TorusGeometry(0.46, 0.17, 5, 12, Math.PI * 1.2).rotateZ(-Math.PI * 0.1 + Math.PI),
  double: () => mergeGeometries([new THREE.OctahedronGeometry(0.36).translate(-0.3, 0, 0), new THREE.OctahedronGeometry(0.36).translate(0.3, 0, 0)]),
  warp: () => mergeGeometries([new THREE.ConeGeometry(0.42, 0.5, 6).translate(0, 0.25, 0).rotateX(Math.PI), new THREE.ConeGeometry(0.42, 0.5, 6).translate(0, 0.25, 0)].map((g) => g.toNonIndexed())).translate(0, 0, 0),
  barrier: () => new THREE.DodecahedronGeometry(0.5),
  charge: () => new THREE.OctahedronGeometry(0.4).scale(0.6, 1.5, 0.6),
  repair: () => mergeGeometries([new THREE.BoxGeometry(0.75, 0.24, 0.24), new THREE.BoxGeometry(0.24, 0.75, 0.24)].map((g) => g.toNonIndexed())), // a plus: shield repair
};

// Each world dresses its solid hazards in its own material: [pattern, body, trim]. Edges, telegraph slits and
// floor spill keep the shared colour language, so a themed hazard still reads at a glance.
export const SKINS = {
  meridian: [0, '#3a2a6a', '#ffd28a'], coast: [1, '#b0703c', '#ffb35a'], reef: [2, '#e0607a', '#ffd6a8'], dune: [3, '#b98a50', '#4a2e14'],
  frost: [4, '#86bde6', '#e4f6ff'], candy: [5, '#fff0f6', '#ff3b7a'], haunt: [6, '#9aa0aa', '#78d850'], caldera: [7, '#2a1410', '#ff6a1a'],
  canopy: [8, '#9a9870', '#5fb02a'], cloud: [9, '#e6ecf6', '#ffc94a'], lunar: [10, '#c0c6d4', '#ffcf6a'], sakura: [11, '#8e1c26', '#ffcc55'],
  rust: [12, '#7a3a1a', '#ffcc22'], hexcore: [13, '#2a2050', '#ffd45c'], prism: [14, '#7a5ad0', '#ff8ad8'], blackline: [15, '#c8cfe0', '#ffffff'],
  storm: [16, '#3a4258', '#ffe14a'], savanna: [17, '#a8642a', '#f0c060'], vapor: [18, '#d8c8e8', '#ff8ee0'], swamp: [19, '#3c4a22', '#9dff3a'],
};
// A themed piece on top of each solid hazard, so its outline tells you the world too. Tones: 0 body, 1 trim,
// 2 glowing trim, 3 white, 4 near black. Built one unit wide, standing on y = 0.
const T = (g, tone, x = 0, y = 0, z = 0, rx = 0, rz = 0) => { g = g.index ? g.toNonIndexed() : g; g.rotateX(rx); g.rotateZ(rz); g.translate(x, y, z); g.setAttribute('tone', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count).fill(tone), 1)); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'tone'].includes(k)) g.deleteAttribute(k); return g; };
const box3 = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, b, h, n = 10) => new THREE.CylinderGeometry(a, b, h, n), cone = (r, h, n = 10) => new THREE.ConeGeometry(r, h, n), ball = (r, d = 1) => new THREE.IcosahedronGeometry(r, d);
const TOPPERS = {
  meridian: () => [T(box3(0.7, 0.3, 0.7), 0, 0, 0.15), T(box3(0.07, 1.5, 0.07), 0, 0.15, 1.05), T(ball(0.12), 2, 0.15, 1.85), T(box3(0.5, 0.2, 0.05), 2, -0.1, 0.5, 0.36)],
  coast: () => [T(cyl(0.04, 0.04, 1.2), 3, 0, 0.6), T(cone(0.8, 0.4, 12), 1, 0, 1.3), T(cone(0.81, 0.36, 12), 3, 0, 1.27)],
  reef: () => [T(cone(0.16, 1.1, 6), 1, 0, 0.5, 0, 0, 0.35), T(cone(0.14, 0.9, 6), 1, 0.25, 0.4, 0.15, 0, -0.4), T(cone(0.12, 0.7, 6), 1, -0.3, 0.3, -0.1, 0.3, 0.6), T(ball(0.1, 0), 2, 0.1, 1.02)],
  dune: () => [T(new THREE.ConeGeometry(0.75, 0.9, 4).rotateY(Math.PI / 4), 0, 0, 0.45), T(new THREE.ConeGeometry(0.18, 0.22, 4).rotateY(Math.PI / 4), 2, 0, 0.82)],
  frost: () => [T(box3(1.06, 0.22, 1.06), 3, 0, 0.05), T(ball(0.45, 1).scale(1.1, 0.5, 1), 3, 0.1, 0.15), ...[-0.35, -0.05, 0.3].map((x, i) => T(cone(0.07, 0.4 + i * 0.12, 5), 3, x, -0.2 - i * 0.06, 0.52, Math.PI))],
  candy: () => [T(new THREE.SphereGeometry(0.42, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 1.3, 1), 1), T(ball(0.13), 2, 0, 0.62), T(cyl(0.015, 0.015, 0.3, 4), 4, 0.05, 0.85, 0, 0, -0.3)],
  haunt: () => [T(new THREE.CylinderGeometry(0.42, 0.42, 0.22, 14, 1, false, -Math.PI / 2, Math.PI), 0, 0, 0, 0, Math.PI / 2, 0), T(box3(0.84, 0.3, 0.22), 0, 0, 0.0), T(box3(0.07, 0.6, 0.07), 1, 0, 0.75), T(box3(0.34, 0.07, 0.07), 1, 0, 0.88)],
  caldera: () => [T(cone(0.22, 1.0, 5), 0, -0.25, 0.5, 0, 0, 0.25), T(cone(0.26, 1.3, 5), 0, 0.15, 0.62, 0.1, 0, -0.15), T(cone(0.18, 0.7, 5), 0, 0.35, 0.35, -0.2, 0.2, -0.5), T(ball(0.1, 0), 2, 0.02, 1.25), T(ball(0.08, 0), 2, -0.38, 0.96)],
  canopy: () => [T(ball(0.45, 0), 1, -0.15, 0.3), T(ball(0.35, 0), 1, 0.25, 0.42, 0.1), T(ball(0.3, 0), 1, 0, 0.7, -0.1), T(cone(0.04, 0.9, 4), 1, 0.4, -0.2, 0.52, Math.PI)],
  cloud: () => [T(new THREE.SphereGeometry(0.45, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2), 1), T(cyl(0.02, 0.02, 0.5, 4), 1, 0, 0.6), T(ball(0.07), 2, 0, 0.88)],
  lunar: () => [T(cyl(0.05, 0.05, 0.6), 0, 0, 0.3), T(cone(0.5, 0.22, 14), 0, 0, 0.72, 0, Math.PI + 0.5), T(cyl(0.02, 0.02, 0.4, 4), 4, 0, 0.8, 0.05, 0.5), T(ball(0.06), 2, 0, 0.95, 0.15)],
  sakura: () => [T(new THREE.ConeGeometry(0.8, 0.32, 4).rotateY(Math.PI / 4), 4, 0, 0.16), T(box3(0.5, 0.25, 0.5), 0, 0, 0.42), T(new THREE.ConeGeometry(0.6, 0.26, 4).rotateY(Math.PI / 4), 4, 0, 0.66), T(cyl(0.03, 0.03, 0.4, 4), 1, 0, 0.95), T(ball(0.07), 2, 0, 1.17)],
  rust: () => [T(cyl(0.22, 0.26, 0.18), 4, 0, 0.09), T(cyl(0.18, 0.18, 0.3, 10), 2, 0, 0.33), T(new THREE.SphereGeometry(0.18, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2), 2, 0, 0.48), T(box3(0.06, 0.06, 0.06), 4, 0, 0.66)],
  hexcore: () => [T(cyl(0.34, 0.4, 0.3, 6), 0, 0, 0.15), T(new THREE.TorusGeometry(0.28, 0.04, 4, 6), 2, 0, 0.45, 0, Math.PI / 2), T(cyl(0.12, 0.12, 0.5, 6), 2, 0, 0.55)],
  prism: () => [T(new THREE.OctahedronGeometry(0.3).scale(0.8, 2.4, 0.8), 2, 0, 0.6), T(new THREE.OctahedronGeometry(0.2).scale(0.8, 2, 0.8), 1, 0.3, 0.3, 0.1, 0, -0.5), T(new THREE.OctahedronGeometry(0.18).scale(0.8, 2, 0.8), 1, -0.3, 0.25, -0.1, 0, 0.5)],
  blackline: () => [T(box3(1.02, 0.06, 1.02), 3, 0, 0.03), T(box3(0.04, 0.5, 0.04), 3, 0, 0.3)],
  storm: () => [T(cyl(0.04, 0.06, 1.3, 6), 0, 0, 0.65), T(ball(0.16, 1), 2, 0, 1.4), T(new THREE.TorusGeometry(0.22, 0.025, 4, 12), 2, 0, 1.0, 0, Math.PI / 2)],
  savanna: () => [T(cyl(0.38, 0.38, 0.25, 12), 0, 0, 0.12), T(cone(0.7, 0.7, 12), 1, 0, 0.6), T(cyl(0.02, 0.02, 0.3, 4), 4, 0, 1.05)],
  vapor: () => [T(box3(0.45, 0.2, 0.45), 0, 0, 0.1), T(cyl(0.12, 0.14, 0.25, 8), 0, 0, 0.32), T(ball(0.3, 2).scale(0.9, 1.1, 1), 0, 0, 0.7), T(box3(0.5, 0.08, 0.06), 4, 0, 0.72, 0.28), T(new THREE.SphereGeometry(0.31, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2.4), 1, 0, 0.75, -0.03)],
  swamp: () => [T(cyl(0.32, 0.32, 0.7, 12), 0, 0, 0.35), T(new THREE.TorusGeometry(0.32, 0.03, 4, 14), 1, 0, 0.2, 0, Math.PI / 2), T(new THREE.TorusGeometry(0.32, 0.03, 4, 14), 1, 0, 0.55, 0, Math.PI / 2), T(new THREE.SphereGeometry(0.3, 12, 4, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.35, 1), 2, 0, 0.7), T(cone(0.07, 0.45, 6), 2, 0.2, 0.35, 0.3, Math.PI)],
};
// A footing where each solid hazard meets the ground: one unit wide and deep, low, scaled to the hazard's footprint.
const flat = (r, h) => new THREE.SphereGeometry(r, 12, 4, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, h / r, 1), disc = (r) => new THREE.CylinderGeometry(r, r, 0.02, 16);
const around = (n, f) => Array.from({ length: n }, (_, i) => f(i, (i / n) * Math.PI * 2));
const FOOTS = {
  meridian: () => [T(box3(1.08, 0.02, 0.06), 2, 0, 0.01, 0.52), T(box3(1.08, 0.02, 0.06), 2, 0, 0.01, -0.52)],
  coast: () => around(7, (i, a) => T(flat(0.16 + (i % 3) * 0.05, 0.07), 3, Math.cos(a) * 0.55, 0, Math.sin(a) * 0.55)),
  reef: () => [...around(5, (i, a) => T(cone(0.07, 0.35 + (i % 2) * 0.2, 5), 1, Math.cos(a) * 0.58, 0.15, Math.sin(a) * 0.58)), ...around(4, (i, a) => T(ball(0.05, 0), 2, Math.cos(a + 0.5) * 0.5, 0.5 + i * 0.25, Math.sin(a + 0.5) * 0.5))],
  dune: () => [T(flat(0.62, 0.32).scale(1, 1, 0.6), 0, -0.3, 0, 0.15), T(flat(0.5, 0.22).scale(1, 1, 0.7), 0, 0.35, 0, -0.2)],
  frost: () => [T(flat(0.6, 0.35).scale(1, 1, 0.7), 3, -0.2, 0, 0.3), T(flat(0.45, 0.25), 3, 0.4, 0, -0.25), T(flat(0.3, 0.18), 3, -0.45, 0, -0.4)],
  candy: () => around(14, (i, a) => T(box3(0.12, 0.04, 0.04), i % 2 ? 1 : 2, Math.cos(a * 3.1) * (0.35 + (i % 4) * 0.08), 0.02, Math.sin(a * 2.3) * 0.6, 0, a)),
  haunt: () => [T(new THREE.TorusGeometry(0.62, 0.05, 4, 18), 2, 0, 0.03, 0, Math.PI / 2), ...around(5, (i, a) => T(box3(0.16, 0.1 + (i % 2) * 0.08, 0.14), 0, Math.cos(a) * 0.62, 0.05, Math.sin(a) * 0.62, a, 0))],
  caldera: () => [T(disc(0.7).scale(1, 1, 0.75), 2, 0, 0.01), ...around(6, (i, a) => T(cone(0.1, 0.22, 5), 0, Math.cos(a) * 0.68, 0.1, Math.sin(a) * 0.52))],
  canopy: () => around(5, (i, a) => T(new THREE.TorusGeometry(0.3, 0.035, 4, 8, Math.PI), 1, Math.cos(a) * 0.5, 0, Math.sin(a) * 0.5, 0, 0).rotateY(a)),
  cloud: () => around(6, (i, a) => T(ball(0.2 + (i % 2) * 0.08, 1), 3, Math.cos(a) * 0.55, 0.05, Math.sin(a) * 0.55)),
  lunar: () => [T(new THREE.TorusGeometry(0.66, 0.08, 4, 20), 0, 0, 0.02, 0, Math.PI / 2), ...around(4, (i, a) => T(ball(0.07, 0), 0, Math.cos(a + 1) * 0.8, 0.03, Math.sin(a + 1) * 0.8))],
  sakura: () => around(12, (i, a) => T(flat(0.07, 0.015).scale(1.6, 1, 1), i % 3 ? 3 : 1, Math.cos(a * 2.7) * (0.3 + (i % 3) * 0.13), 0.01, Math.sin(a * 1.9) * 0.6)),
  rust: () => [T(box3(0.4, 0.06, 0.25), 4, -0.45, 0.08, 0.35, 0, 0.3), T(box3(0.3, 0.05, 0.3), 0, 0.5, 0.06, -0.3, 0, -0.25), T(cyl(0.06, 0.06, 0.5, 6), 0, 0.3, 0.05, 0.5, 0, Math.PI / 2)],
  hexcore: () => [T(new THREE.TorusGeometry(0.62, 0.03, 4, 6), 2, 0, 0.02, 0, Math.PI / 2), T(new THREE.TorusGeometry(0.45, 0.025, 4, 6), 2, 0, 0.02, 0, Math.PI / 2)],
  prism: () => around(5, (i, a) => T(new THREE.OctahedronGeometry(0.12).scale(0.7, 2.4, 0.7), 2, Math.cos(a) * 0.62, 0.15, Math.sin(a) * 0.62, 0.3 * Math.cos(a), 0.3 * Math.sin(a))),
  blackline: () => [T(box3(1.12, 0.01, 0.02), 3, 0, 0.005, 0.56), T(box3(1.12, 0.01, 0.02), 3, 0, 0.005, -0.56), T(box3(0.02, 0.01, 1.12), 3, 0.56, 0.005), T(box3(0.02, 0.01, 1.12), 3, -0.56, 0.005)],
  storm: () => [T(disc(0.75).scale(1, 1, 0.8), 4, 0, 0.01), T(new THREE.TorusGeometry(0.7, 0.02, 4, 20), 2, 0, 0.02, 0, Math.PI / 2)],
  savanna: () => around(6, (i, a) => T(cone(0.09, 0.35 + (i % 3) * 0.12, 4), 1, Math.cos(a) * 0.6, 0.15, Math.sin(a) * 0.6, 0.2 * Math.sin(a), 0.2 * Math.cos(a))),
  vapor: () => [T(box3(1.12, 0.12, 1.12), 3, 0, 0.06), T(box3(1.16, 0.04, 1.16), 1, 0, 0.12)],
  swamp: () => [T(disc(0.72).scale(1, 1, 0.8), 2, 0, 0.01), ...around(3, (i, a) => T(flat(0.08, 0.06), 2, Math.cos(a) * 0.45, 0.02, Math.sin(a) * 0.4))],
};
const footGeo = (id) => { const g = mergeGeometries((FOOTS[id] || FOOTS.meridian)()); g.computeVertexNormals(); return g; };
// The finish gate: two pillars and a beam in the world's own materials, a chequered banner, and the world's
// topper on each pillar. Tones as for the toppers, plus 5 for the chequer.
const finishGeo = (id) => {
  const top = (TOPPERS[id] || TOPPERS.meridian)(), parts = [];
  for (const s of [-1, 1]) {
    parts.push(T(box3(1, 7.6, 1), 0, s * 6.7, 3.8), ...[1.2, 3.4, 5.6].map((y) => T(box3(1.14, 0.2, 1.14), 2, s * 6.7, y)));
    for (const g of top) parts.push(g.clone().scale(1.7, 1.7, 1.7).translate(s * 6.7, 8.5, 0));
  }
  parts.push(T(box3(14.6, 1.1, 1.2), 0, 0, 8.0), T(box3(13.4, 0.14, 1.26), 2, 0, 7.4), T(box3(12.4, 1.7, 0.12), 5, 0, 6.1));
  const g = mergeGeometries(parts); g.computeVertexNormals(); return g;
};
const topperGeo = (id) => { const g = mergeGeometries((TOPPERS[id] || TOPPERS.meridian)()); g.computeVertexNormals(); return g; };
const HAZ = /* glsl */ `
  const vec3 HOT = vec3(1.,.05,.30), JUMPC = vec3(.02,.80,1.), SLIDEC = vec3(.50,.16,1.);
  uniform float uSkin; uniform vec3 uBody, uTrim;
  vec3 charged(vec3 c){ return mix(c, vec3(1.,.96,1.)*max(c.r,max(c.g,c.b)), uOD*.4); } // brittle and white-hot in OVERDRIVE
  // The world's material on a hazard face. q: face coordinates in metres, y: height above its base, h: its height.
  vec3 skin(vec2 q, float y, float h){
    int s = int(uSkin + .5); vec3 b = uBody;
    if(s == 1){ float pl = fract(q.y*2.2); b *= .62 + .3*smoothstep(0.,.1,pl)*smoothstep(1.,.88,pl) + .15*noise(q*vec2(1.2,9.)); b = mix(b, uTrim, smoothstep(.1,.04,abs(y-h+.3))); } // boardwalk planks, a painted rail
    else if(s == 2){ float n = noise(q*2.3 + 7.)*.6 + noise(q*5.1)*.4; b *= .55 + n*.8; b = mix(b, uTrim, smoothstep(.7,.8,n)*.8); } // coral
    else if(s == 3){ float band = step(.5, fract(y*.9)); float g = step(.55, hash2(floor(q*vec2(3.,4.))))*band*step(.3, fract(q.x*3.)); b *= .82 + .18*band; b = mix(b, uTrim, g*.7); } // carved sandstone
    else if(s == 4){ float f = noise(q*1.8)*.7 + noise(q*4.)*.3; b = mix(b, uTrim, smoothstep(.45,.8,f)*.8); b += vec3(.4,.6,.9)*pow(f,5.)*1.2; } // ice
    else if(s == 5){ b = mix(b, uTrim, step(.5, fract((q.x + y)*.8))); } // candy stripes
    else if(s == 6){ float cr = smoothstep(.035,0.,abs(noise(q*1.3)-.5)); b *= (.7 + .3*noise(q*6.))*(1. - cr*.75); b = mix(b, uTrim*.6, smoothstep(.55,.8,noise(q*1.1 + 3.))*(1. - y/h)); } // cracked stone, moss
    else if(s == 7){ float n = noise(q*1.2), seam = smoothstep(.07,0.,abs(n-.5)); b = b*(.6 + .4*noise(q*5.)) + uTrim*seam*(1.5 + uBeat*.6); } // basalt with lava seams
    else if(s == 8){ vec2 g = fract(q*vec2(1.1,1.5) + vec2(step(.5, fract(q.y*.75))*.5, 0.)); b *= .5 + .5*smoothstep(0.,.07,min(g.x,g.y)); b = mix(b, uTrim*.8, smoothstep(.55,.75,noise(q*vec2(3.,.7)))*.75); } // temple blocks, vines
    else if(s == 9){ float v = smoothstep(.05,0.,abs(noise(q*1.4 + noise(q*3.)*1.6)-.5)); b = mix(b, uTrim, v*.5); b = mix(b, uTrim, smoothstep(.13,.06,abs(y-h+.28))); } // marble, gilded band
    else if(s == 10){ vec2 g = fract(q*vec2(.9,1.1)); b *= .68 + .32*smoothstep(0.,.04,min(g.x,g.y)); b += uTrim*smoothstep(.07,.04,length(g-.1)); } // panels, rivets
    else if(s == 11){ b = mix(b, uTrim, smoothstep(.03,0.,abs(fract(y*.42)-.5)-.4)); b *= .85 + .15*smoothstep(.3,.7,noise(q*vec2(.4,6.))); } // lacquer, gold bands
    else if(s == 12){ vec2 g = fract(q*.8); b *= (.5 + .5*noise(q*2.5))*(.7 + .3*smoothstep(0.,.04,min(g.x,g.y))); if(y < .6) b = mix(b, uTrim, step(.5, fract((q.x + y)*1.4))); } // rusted plate, hazard stripes
    else if(s == 13){ vec2 g = fract(q*1.5) - .5; b += uTrim*smoothstep(.05,0.,min(abs(g.x),abs(g.y)))*step(.5, hash2(floor(q*1.5)))*(.7 + uBeat*.5); } // circuit traces
    else if(s == 14){ b = mix(b, uTrim, (.5 + .5*sin(q.x*1.7 + q.y*2.3 + uTime*.8))*.7); } // crystal
    else if(s == 15){ b *= .8 + .2*smoothstep(0.,h,y); } // white monolith
    else if(s == 16){ float n = noise(q*1.6), bolt = smoothstep(.04,0.,abs(n-.5)); b *= .7 + .3*noise(q*5.); b += uTrim*bolt*(.4 + 2.2*(1. - uCalm*.85)*step(.85, hash(floor(uTime*5.) + floor(q.x)))); } // slate split by flickering lightning
    else if(s == 17){ float zz = abs(fract(q.x*1.2 + abs(fract(y*1.6)-.5)) - .5); b *= .75 + .25*noise(q*vec2(8.,1.5)); b = mix(b, uTrim, smoothstep(.06,.02,zz)*step(.5, fract(y*.8))); b = mix(b, vec3(.05,.02,.01), smoothstep(.06,.0,abs(fract(y*.8)-.5)-.2)*.6); } // painted clay, zigzags
    else if(s == 18){ b = mix(b, uTrim, smoothstep(0.,h,y)*.75); if(y < .7) b = mix(vec3(.9), vec3(.1,.08,.12), step(.5, mod(floor(q.x*2.5) + floor(y*2.5), 2.))); } // pastel fade on a checker plinth
    else if(s == 19){ float drip = smoothstep(.35,.0, abs(fract(q.x*1.4)-.5)*2. - (1. - y/h)*.8*hash2(vec2(floor(q.x*1.4), 2.))); vec2 g = fract(q*vec2(.8,1.)); b *= (.6 + .4*noise(q*3.))*(.75 + .25*smoothstep(0.,.05,g.y)); b = mix(b, uTrim*(1.1 + uBeat*.3), drip*step(y, h)*.85); } // rusted drum, slime running down
    else { vec2 g = fract(q*vec2(1.4,1.8)); b += uTrim*step(.25,g.x)*step(g.x,.75)*step(.3,g.y)*step(g.y,.7)*step(.6, hash2(floor(q*vec2(1.4,1.8))))*.6; } // lit windows
    return b;
  }
`;
const BOX_VS = /* glsl */ `
  attribute vec4 iPos; attribute vec4 iSize; varying vec3 vP, vS, vN; varying float vKind;
  void main(){ vP = position; vS = iSize.xyz; vN = normal; vKind = iSize.w;
    gl_Position = place(iPos.xyz + vec3(0., iSize.y*.5, -iSize.z*.5) + position*iSize.xyz); }`;

export const ORB_SHAPES = {
  orb: () => new THREE.IcosahedronGeometry(0.36, 1),
  shard: () => new THREE.OctahedronGeometry(0.42).scale(0.72, 1.25, 0.72),
  cube: () => new THREE.BoxGeometry(0.5, 0.5, 0.5).rotateX(0.615).rotateZ(Math.PI / 4),
  halo: () => new THREE.TorusGeometry(0.34, 0.085, 4, 6),
  delta: () => new THREE.TetrahedronGeometry(0.5),
  pumpkin: () => { // Halloween: a ribbed, squat pumpkin with a stem
    const g = new THREE.SphereGeometry(0.38, 12, 8), p = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.z, v.x), k = 1 + 0.09 * Math.cos(a * 8); v.x *= k; v.z *= k; v.y *= 0.78; p.setXYZ(i, v.x, v.y, v.z); }
    const stem = new THREE.CylinderGeometry(0.035, 0.05, 0.16, 5).translate(0, 0.33, 0);
    return mergeGeometries([g.toNonIndexed(), stem.toNonIndexed()].map((x) => { x.deleteAttribute('uv'); return x; }));
  },
  star: () => { // an icosahedron with a spike on every face
    const p = new THREE.IcosahedronGeometry(0.2, 0).attributes.position, v = [];
    for (let i = 0; i < p.count; i += 3) { const a = [0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(p, i + k)), t = a[0].clone().add(a[1]).add(a[2]).normalize().multiplyScalar(0.52); for (let k = 0; k < 3; k++) v.push(...a[k], ...a[(k + 1) % 3], ...t); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); return g;
  },
};

export class Entities {
  constructor(scene) {
    this.skinU = { uSkin: { value: 0 }, uBody: { value: new THREE.Color() }, uTrim: { value: new THREE.Color() } }; this.setSkin('meridian');
    const unit = new THREE.BoxGeometry(1, 1, 1), attrs = { iPos: 4, iSize: 4 };
    // Solid monoliths: blocks (0), pop-ups (1), long walls (2)
    this.solid = new Instances(unit, attrs, 120);
    addMesh(scene, this.solid.geo, { uniforms: this.skinU,
      vs: BOX_VS,
      fs: HAZ + /* glsl */ `varying vec3 vP, vS, vN; varying float vKind;
        void main(){
          if(vKind > 5.5){ // pit: a dark gap with a cyan rim and chevrons pointing at the far edge
            vec3 q = clamp(vP, -.5, .5)*vS; vec2 e = vS.xz*.5 - abs(q.xz); float ed = min(e.x, e.y), aa = .04 + vDepth*.002;
            float rim = smoothstep(.34+aa, .06, ed), lip = smoothstep(.05+aa, 0., abs(ed-.34)); // bright edge, then the drop
            float steps = 0.; for(int k=1;k<4;k++){ float o = .34 + float(k)*.32; steps += smoothstep(.04+aa, 0., abs(ed-o))*(.55 - float(k)*.13); } // receding walls fake depth
            float ch = step(.55, fract(q.z*.45 - abs(q.x)*.3 + uTime*1.4))*smoothstep(1.2,1.6,ed);
            vec3 c = vec3(.002,.003,.008) + uTrim*.12*noise(q.xz*.5 + vec2(0., uTime*.7))*smoothstep(.5,1.5,ed)*near(20.,120.) + JUMPC*(rim*2.6 + lip*1.2 + steps*near(20.,90.) + ch*.45*near(30.,110.)) + JUMPC*.35*(1.-near(60.,160.));
            gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); return;
          }
          vec3 p = clamp(vP, -.5, .5)*vS, e3 = vS*.5 - abs(p), n = abs(vN); float y = p.y + vS.y*.5;
          float e = n.x > .5 ? min(e3.y,e3.z) : (n.y > .5 ? min(e3.x,e3.z) : min(e3.x,e3.y));
          float aa = .03 + vDepth*.0012;
          vec2 q = n.z > .5 ? p.xy + vec2(0., vS.y*.5) : (n.x > .5 ? p.zy + vec2(0., vS.y*.5) : p.xz);
          float sh = n.z > .5 ? .62 : (n.y > .5 ? .9 : .36);
          vec3 c = mix(mix(uBody*.8, skin(q, y, vS.y), near(15., 230.))*sh*1.05, HOT*sh*.6, .07);
          float edge = smoothstep(.05+aa, .01, e) + exp(-e*9.)*.12;
          if(n.z > .5){
            float nr = near(60., 170.), slit = nr*smoothstep(.10+aa,.03,abs(p.x))*smoothstep(.25,.5,y)*smoothstep(vS.y-.25,vS.y-.5,y);
            c += HOT*slit*(1.6+uBeat*.3) + HOT*(1.-nr)*.1;
            float tri = abs(fract((y - abs(p.x)*.9)*.9 - uTime*.6)-.5);
            c += HOT*smoothstep(.07,.0,tri)*.14*near(40., 110.);
            if(uCB > .5){ // colour-blind symbol: a bold X, go around
              float s = min(vS.y, 1.7), tx = p.x - 2.2*floor(p.x/2.2 + .5); vec2 l = vec2(tx, y - vS.y*.5)/s;
              float xd = min(abs(l.x - l.y), abs(l.x + l.y)), x = smoothstep(.075, .05, xd)*step(max(abs(l.x), abs(l.y)), .3);
              c = mix(c, vec3(1.)*1.7, x);
            }
          } else if(vKind > 1.5 && n.x > .5){
            float bar = smoothstep(.42,.5,abs(fract((p.z - p.y)*.22 + uTime*2.2)-.5));
            c += HOT*mix(.18, bar*.5, near(40.,110.)) + HOT*smoothstep(.08,.0,abs(y-.9))*.9;
          } else c += HOT*.05*step(.5,fract(y*1.4 + p.z*.4));
          if(vKind > .5 && vKind < 1.5) c += vec3(1.)*smoothstep(.06,0.,abs(fract(y*.8-uTime*3.)-.5)*.5)*.35*near(40., 110.);
          c += mix(HOT, vec3(1.), .22)*edge*mix(.8, 1.35, near(60., 200.))*(1. + uLevel*.3);
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.);
        }`,
    });
    // Energy fields: low barriers (3) and overhead gates (4). Translucent, so the road stays readable.
    this.field = new Instances(unit, attrs, 120);
    addMesh(scene, this.field.geo, { uniforms: this.skinU,
      transparent: true, depthWrite: false, side: THREE.DoubleSide, vs: BOX_VS,
      fs: HAZ + /* glsl */ `varying vec3 vP, vS, vN; varying float vKind;
        void main(){
          if(vKind > 6.5){ // a boss's strike: a burning column from the sky
            vec3 p = vP; float r = length(p.xz*2.), core = exp(-r*r*7.), sh = .7 + .3*sin(uTime*40. + vP.y*20.);
            vec3 c = mix(vec3(1.,.08,.05), vec3(1.,.85,.7), core)*(1.2 + core*2.)*sh; float a = (core*.9 + .35)*smoothstep(.5,.1,p.y);
            gl_FragColor = vec4(fog(c, 380.), clamp(a, 0., 1.)); return; }
          bool low = vKind < 3.5; vec3 p = clamp(vP, -.5, .5)*vS, n = abs(vN); vec3 base = low ? JUMPC : SLIDEC;
          float y = p.y + vS.y*.5, top = vS.y - y, aa = .02 + vDepth*.0012, side = vS.x*.5 - abs(p.x);
          float live = low ? top : y;                                         // the edge you must clear
          float rail = smoothstep(.07+aa,.02,live), a = .0; vec3 c = vec3(0.);
          if(n.z > .5){
            float cx = abs(fract(p.x/1.1)-.5)*1.1, dir = low ? -1. : 1.;
            float chev = fract(y*1.05 - dir*cx + dir*uTime*1.7); // chevrons point the way to go: up over a barrier, down under a gate
            float mark = mix(.34, smoothstep(.22,.3,chev)*smoothstep(.58,.5,chev), near(45., 130.));
            float fade = low ? 1. : smoothstep(2.6,.1,y);
            a = mark*.8*fade + .42 + exp(-live*3.)*.35;
            c = base*(mark*1.3*fade + .30 + exp(-live*4.)*.7);
            c += base*smoothstep(.07+aa,.0,side)*1.6; a += smoothstep(.07+aa,0.,side)*.7;
            if(uCB > .5){ // colour-blind symbols: a solid arrow up (jump) or down (slide)
              float tx = p.x - 2.2*floor(p.x/2.2 + .5), k;
              if(low){ float s = max(.45, min(vS.y, 1.4)); vec2 l = vec2(tx, y - vS.y*.5)/s; k = step(-.32, l.y)*step(abs(l.x), (.34 - l.y)*.62); }
              else { vec2 l = vec2(tx, y - .62)/.95; k = step(l.y, .32)*step(abs(l.x), (l.y + .34)*.62); }
              c = mix(c, vec3(1.)*1.8, k); a = max(a, k);
            }
          } else { a = .25; c = base*.35; if(n.y > .5 && (low ? vN.y > 0. : vN.y < 0.)){ c = base*2.2; a = .9; } }
          c += mix(base, vec3(1.), .25)*rail*(1.5+uBeat*.15); a += rail;
          if(!low){ float beam = smoothstep(.12,.02,abs(top-.14)); c += base*beam*1.6; a += beam; }
          float f = exp(-vDepth*vDepth/176400.)*arrive();
          if(uMirror < 0.) { c *= .42; a *= .6; }
          gl_FragColor = vec4(charged(c), clamp(a,0.,1.)*f);
        }`,
    }, { order: 4 });
    // Rollers and wrecking balls: big faceted spheres. iSpin.x = radius, .y = roll angle, .z = cable top (0 none)
    this.ball = new Instances(faceted(new THREE.IcosahedronGeometry(1, 0)), { iPos: 4, iSpin: 4 }, 40);
    addMesh(scene, this.ball.geo, { uniforms: this.skinU,
      vs: /* glsl */ `attribute vec4 iPos, iSpin; attribute vec3 bary; varying vec3 vB, vN; varying float vK;
        void main(){ vB = bary; vK = iSpin.w; float a = iSpin.y, c = cos(a), s = sin(a); mat2 m = mat2(c,s,-s,c);
          vec3 q = position; q.yz = m*q.yz; vN = normal; vN.yz = m*vN.yz; q *= iSpin.x;
          if(iSpin.w > .5){ q.xy += position.xy*.0; } gl_Position = place(iPos.xyz + q); }`,
      fs: HAZ + /* glsl */ `varying vec3 vB, vN; varying float vK;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.22,.0,length(vB-.3333));
          vec3 sk = mix(uBody*.75, skin(normalize(vN).xy*2.2 + normalize(vN).zz, 1. + normalize(vN).y, 2.), nr);
          vec3 c = mix(sk*(.3 + (.5+.5*n.y)*.5), HOT*.4, .2) + mix(HOT,vec3(1.),.3)*e*2.0 + HOT*core*(1.+uBeat*.3)*1.2*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`,
    });
    // Movers: spinning caltrops.
    this.mover = new Instances(faceted(new THREE.OctahedronGeometry(1)), { iPos: 4 }, 24);
    addMesh(scene, this.mover.geo, { uniforms: this.skinU,
      vs: /* glsl */ `attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
        void main(){ vB = bary; float t = uTime*3.4 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*vec3(1.18,1.36,1.18); q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,
      fs: HAZ + /* glsl */ `varying vec3 vB, vN;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.25,.0,length(vB-.3333));
          vec3 sk = mix(uBody*.75, skin(normalize(vN).xy*2. + normalize(vN).zz, 1. + normalize(vN).y, 2.), nr);
          vec3 c = mix(sk*(.3 + (.5+.5*n.y)*.5), HOT*.45, .22) + mix(HOT,vec3(1.),.25)*e*2.2 + HOT*core*(1.+uBeat*.3)*1.4*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`,
    });
    // Floor markers: light spill under hazards (0-2) and landing-zone warnings (5).
    this.mark = new Instances(new THREE.PlaneGeometry(1, 1, 1, 24).rotateX(-Math.PI / 2), attrs, 240); // split along its length so long marks follow the road over hills and bends
    addMesh(scene, this.mark.geo, { uniforms: this.skinU,
      ...ADD,
      vs: /* glsl */ `attribute vec4 iPos, iSize; varying vec2 vP, vS; varying vec2 vK;
        void main(){ vP = position.xz*iSize.xz; vS = iSize.xz*.5; vK = vec2(iSize.w, iPos.w); gl_Position = place(vec3(iPos.x,.03,iPos.z) + position*vec3(iSize.x,1.,iSize.z)); }`,
      fs: HAZ + /* glsl */ `varying vec2 vP, vS; varying vec2 vK;
        void main(){ vec3 c = vK.x < .5 ? HOT : (vK.x < 1.5 ? JUMPC : (vK.x < 2.5 ? SLIDEC : HOT)); float a;
          if(vK.x > 7.5){ // a risk lane: gold rails and x3 chevrons running forward
            vec2 q = vP/vS; float e = 1. - abs(q.x), ch = step(.55, fract(vP.y*.35 - abs(vP.x)*.4 + uTime*2.));
            a = (smoothstep(.14,0.,e)*1.5 + ch*.3*smoothstep(.1,.3,e) + .08)*vK.y*step(abs(q.y),1.);
            gl_FragColor = vec4(vec3(1.,.75,.2)*a*exp(-vDepth*vDepth/62500.), 1.); return; }
          if(vK.x > 6.5){ // a boss has locked onto this lane: it flashes red
            vec2 q = vP/vS; float e = 1. - abs(q.x), blink = .45 + .55*step(.5, fract(uTime*7.)), sweep = step(.6, fract(vP.y*.08 + uTime*2.5));
            a = (smoothstep(0.,.25,e)*.55 + smoothstep(.12,0.,e)*1.4 + sweep*.25)*blink*vK.y*step(abs(q.y),1.);
            gl_FragColor = vec4(vec3(1.,.06,.05)*a*exp(-vDepth*vDepth/62500.), 1.); return; }
          if(vK.x > 5.5){ vec2 q = vP/vS; float ch = step(.5, fract(vP.y*.5 - abs(vP.x)*.55 + uTime*3.)) /* chevrons point and run forward */, e = max(abs(q.x), abs(q.y));
            c = mix(vec3(1.,.78,.15), vec3(.4,1.,.5), .5+.5*sin(uTime*6.)); a = (ch*.9 + smoothstep(.8,.98,e)*1.6)*step(e,1.)*vK.y;
            gl_FragColor = vec4(c*a*exp(-vDepth*vDepth/62500.), 1.); return; }
          if(vK.x < 3.){ vec2 q = vP/vS; a = pow(max(0.,1.-dot(q,q)),2.)*.65; }
          else { vec2 e = vS - abs(vP); float ed = min(e.x,e.y); float st = mix(.5, step(.5,fract((vP.x+vP.y*.35)*.8 - uTime*1.2)), near(30., 90.));
            a = (smoothstep(.12,.04,ed)*1.6 + st*.45*smoothstep(0.,.1,ed))*(.85+.15*sin(uTime*7.))*vK.y; }
          gl_FragColor = vec4(charged(c)*a*exp(-vDepth*vDepth/62500.), 1.); }`,
    }, { reflect: false, order: 3 });

    // Collectibles: a faceted core plus a soft halo.
    this.core = new Instances(faceted(ORB_SHAPES.orb()), { iPos: 4, iLook: 4 }, 260);
    this.coreMesh = addMesh(scene, this.core.geo, this.coreSpec = {
      vs: /* glsl */ `attribute vec4 iPos, iLook; attribute vec3 bary; varying vec3 vB, vN; varying vec4 vL;
        void main(){ vB = bary; vL = iLook; float t = uTime*2.6 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*iLook.x; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,
      uniforms: { uPump: this.pump = { value: 0 } },
      fs: /* glsl */ `varying vec3 vB, vN; varying vec4 vL; uniform float uPump;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float nr = near(35., 110.), e = mix(.35, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 tint = vL.y > 1.5 ? vec3(1.,.70,.12) : mix(vec3(.06,.72,1.), vec3(1.,.14,.62), vL.y); if(uPump > .5 && vL.y < 1.5) tint = mix(vec3(1.,.42,.04), vec3(1.,.2,.02), vL.y); tint = mix(tint, vec3(1.,.97,1.), uOD*.6);
          float f = mix(.75, .5+.5*normalize(vN).z, nr); vec3 c = tint*(.12 + f*f*.6) + mix(tint,vec3(1.),.25)*e*.6 + vec3(.12)*pow(max(f,0.),6.)*nr;
          gl_FragColor = vec4(fog(c*mix(.55, 1., near(60., 200.)), 290.), 1.); }`,
    });
    this.halo = new Instances(new THREE.PlaneGeometry(1, 1), { iPos: 4, iLook: 4 }, 260);
    addMesh(scene, this.halo.geo, {
      ...ADD, side: THREE.DoubleSide,
      vs: /* glsl */ `attribute vec4 iPos, iLook; varying vec2 vU; varying vec4 vL;
        void main(){ vU = uv*2.-1.; vL = iLook; gl_Position = place(iPos.xyz + vec3(position.xy*iLook.x*(2.1+uBeat*.2), .0)); }`,
      fs: /* glsl */ `varying vec2 vU; varying vec4 vL;
        void main(){ float r = length(vU); float a = exp(-r*r*5.)*.20*near(60., 200.);
          if(vL.y > .5){ float an = atan(vU.y,vU.x)+uTime*1.5; a += smoothstep(.07,.0,abs(r-.72))*step(.3,fract(an*.955))*1.1; }
          vec3 tint = vL.y > 1.5 ? vec3(1.,.72,.15) : mix(vec3(.1,.75,1.), vec3(1.,.2,.8), vL.y); gl_FragColor = vec4(tint*a*smoothstep(1.,.8,r)*exp(-vDepth*vDepth/62500.)*(1.+uOD*.5), 1.); }`,
    }, { order: 5 });
    // Rings of light: teleport gates (an entrance and its twin, one colour per pair) and magnet coils at the road's edge
    this.ring = new Instances(new THREE.TorusGeometry(1, 0.07, 6, 32), { iPos: 4, iCol: 4 }, 48);
    addMesh(scene, this.ring.geo, {
      ...ADD, side: THREE.DoubleSide,
      vs: /* glsl */ `attribute vec4 iPos, iCol; varying vec4 vC; varying vec3 vP;
        void main(){ vC = iCol; vP = position; float s = iPos.w*(1. + .06*sin(uTime*7. + iCol.w*9.)); gl_Position = place(iPos.xyz + position*s); }`,
      fs: /* glsl */ `varying vec4 vC; varying vec3 vP;
        void main(){ float an = atan(vP.y, vP.x), run = .55 + .45*sin(an*6. - uTime*9.*sign(vC.w - .5));
          gl_FragColor = vec4(vC.rgb*run*1.6*arrive()*(1. + uOD*.4), 1.); }`,
    }, { order: 5 });
    // Power-ups: a faceted emblem in the power's colour, inside a spinning cage of light
    this.pow = [...POWER_IDS, 'repair'].map((k) => {
      const g0 = POW_SHAPES[k](), inst = new Instances(faceted(g0.index ? g0.toNonIndexed() : g0), { iPos: 4 }, 8);
      addMesh(scene, inst.geo, {
        uniforms: { uPc: { value: new THREE.Color(k === 'repair' ? '#5dff8a' : POWERS[k].tint) } },
        vs: /* glsl */ `attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
          void main(){ vB = bary; float t = uTime*2.2 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
            vec3 q = position*1.25; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,
        fs: /* glsl */ `uniform vec3 uPc; varying vec3 vB, vN;
          void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), f = .5+.5*normalize(vN).z;
            vec3 c = uPc*(.25 + f*.7) + mix(uPc, vec3(1.), .5)*e*(1.4 + .6*sin(uTime*8.)) + vec3(.2)*pow(f, 8.);
            gl_FragColor = vec4(fog(c, 300.), 1.); }`,
      }, { reflect: false, order: 3 });
      return inst;
    });
    this.cage = new Instances(new THREE.PlaneGeometry(1, 1), { iPos: 4, iCol: 4 }, 24);
    addMesh(scene, this.cage.geo, {
      ...ADD, side: THREE.DoubleSide,
      vs: /* glsl */ `attribute vec4 iPos, iCol; varying vec2 vU; varying vec4 vC;
        void main(){ vU = uv*2.-1.; vC = iCol; gl_Position = place(iPos.xyz + vec3(position.xy*iPos.w, 0.)); }`,
      fs: /* glsl */ `varying vec2 vU; varying vec4 vC;
        void main(){ float r = length(vU), an = atan(vU.y, vU.x);
          float ring = smoothstep(.05, .0, abs(r - .78))*step(.45, fract(an*1.273 + uTime*.9)) + smoothstep(.035, .0, abs(r - .62))*step(.5, fract(-an*.955 + uTime*1.4))*.8;
          float a = (exp(-r*r*4.)*.35 + ring*1.3)*smoothstep(1., .85, r)*(.85 + .15*sin(uTime*10.));
          gl_FragColor = vec4(vC.rgb*a*exp(-vDepth*vDepth/62500.), 1.); }`,
    }, { order: 5 });
    this.powC = POWER_IDS.map((k) => new THREE.Color(POWERS[k].tint)); this.repC = new THREE.Color('#5dff8a');
    // Themed toppers
    this.top = new Instances(topperGeo('meridian'), { iPos: 4, iSize: 4 }, 120);
    this.foot = new Instances(footGeo('meridian'), { iPos: 4, iSize: 4 }, 120);
    for (const inst of [this.top, this.foot]) addMesh(scene, inst.geo, { uniforms: this.skinU,
      vs: /* glsl */ `uniform float uSkin; attribute vec4 iPos, iSize; attribute float tone; varying vec3 vN; varying float vT, vY;
        void main(){ vN = normal; vT = tone; vY = position.y; vec3 p = position; float t = uTime + iPos.x*.7 + iPos.z*.13, k = iPos.w;
          // each world's toppers move in their own way (k = 1 for toppers, 0 for footings)
          if(k > .5){
            if(abs(uSkin - 5.) < .5){ float j = sin(t*7.); p.xz *= 1. + .1*j; p.y *= 1. - .12*j; }                                  // jelly
            else if(abs(uSkin - 6.) < .5) p.y += .15 + .12*sin(t*2.2);                                                                // a ghostly float
            else if(abs(uSkin - 9.) < .5 || abs(uSkin - 2.) < .5) p.y += .08*sin(t*1.7);                                            // bobbing
            else if(abs(uSkin - 14.) < .5 || abs(uSkin - 13.) < .5 || abs(uSkin - 10.) < .5){ float a = t*.9, c = cos(a), s = sin(a); p.xz = mat2(c,s,-s,c)*p.xz; } // turning
            else if(abs(uSkin - 8.) < .5 || abs(uSkin - 17.) < .5) p.x += p.y*.08*sin(t*1.3);                                       // swaying in the wind
          }
          gl_Position = place(iPos.xyz + p*iSize.xyz); }`,
      fs: HAZ + /* glsl */ `varying vec3 vN; varying float vT, vY;
        void main(){ vec3 n = normalize(vN); float l = .45 + .55*max(0., dot(n, normalize(vec3(.3,.9,.5)))), nr = near(30., 200.);
          vec3 base = vT < .5 ? uBody : vT < 1.5 ? uTrim : vT < 2.5 ? uTrim : vT < 3.5 ? vec3(.95) : vec3(.03,.03,.04);
          vec3 c = base*l*.95 + (vT > 1.5 && vT < 2.5 ? uTrim*(1.3 + uBeat*.6) : vec3(0.)) + HOT*.12*smoothstep(.15,.0,vY)*nr;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`,
    });
    this.gateU = { uGateZ: { value: 0 } };
    this.gate = addMesh(scene, finishGeo('meridian'), { uniforms: { ...this.skinU, ...this.gateU },
      vs: /* glsl */ `uniform float uGateZ; attribute float tone; varying vec3 vN, vQ; varying float vT; void main(){ vN = normal; vT = tone; vQ = position; gl_Position = place(position + vec3(0., 0., uGateZ)); }`,
      fs: HAZ + /* glsl */ `varying vec3 vN, vQ; varying float vT;
        void main(){ vec3 n = normalize(vN); float l = .45 + .55*max(0., dot(n, normalize(vec3(.3,.9,.5))));
          vec3 base = vT < .5 ? uBody : vT < 1.5 ? uTrim : vT < 2.5 ? uTrim : vT < 3.5 ? vec3(.95) : vT < 4.5 ? vec3(.03,.03,.04) : vec3(1.);
          vec3 c = base*l*.95 + (vT > 1.5 && vT < 2.5 ? uTrim*(1.4 + uBeat*.8) : vec3(0.));
          if(vT > 4.5){ float k = mod(floor(vQ.x*1.6) + floor((vQ.y - 5.25)*1.6), 2.); c = mix(vec3(.04), vec3(1.15), k) + uTrim*.25*(.5 + .5*sin(uTime*6. + vQ.x)); }
          gl_FragColor = vec4(mix(uFog, fog(c, 420.), arrive()), 1.); }`,
    }, { reflect: false, order: 2 });
    this.gate.visible = false;
    this.y = { y0: 0, y1: 0, k: 1 };
  }
  setSkin(id) {
    const k = SKINS[id] || SKINS.meridian, u = this.skinU; this.skinId = id; u.uSkin.value = k[0]; u.uBody.value.set(k[1]); u.uTrim.value.set(k[2]);
    if (this.gate) { this.gate.geometry.dispose(); this.gate.geometry = finishGeo(id); }
    if (!this.top) return; // swap the topper and footing shapes in place
    for (const [inst, g] of [[this.top, topperGeo(id)], [this.foot, footGeo(id)]]) { const geo = inst.geo; for (const a of ['position', 'normal', 'tone']) geo.setAttribute(a, g.attributes[a]); geo.index = null; geo.setDrawRange(0, g.attributes.position.count); }
  }
  setOrb(id, season = null) {
    const pump = season === 'halloween'; this.pump.value = pump ? 1 : 0; const g = faceted((pump ? ORB_SHAPES.pumpkin : ORB_SHAPES[id] || ORB_SHAPES.orb)());
    for (const k in this.core.geo.attributes) if (!this.core.a[k]) this.core.geo.deleteAttribute(k);
    for (const k in g.attributes) this.core.geo.setAttribute(k, g.attributes[k]);
    this.core.geo.setDrawRange(0, g.attributes.position.count);
  }

  update(sim, time, lens = null) { // lens: hide whatever would fly through a camera standing on the road
    const inLens = (x, y0, z, hw, len) => lens && Math.abs(x - lens.x) < hw + 2.2 && Math.abs(z - len / 2 - lens.z) < len / 2 + 2.6 && y0 < lens.y + 1.4;
    const { solid, field, mover, mark, core, halo, ball } = this, y = this.y;
    const top = this.top;
    const foot = this.foot, L = sim.mode.length, gd = L ? L - sim.dist : 1e9;
    this.gate.visible = gd < 340 && gd > -25 && !lens; this.gateU.uGateZ.value = -gd;
    for (const i of [solid, field, mover, mark, core, halo, ball, top, foot, this.cage, this.ring, ...this.pow]) i.reset();
    const put = (inst, x, yy, z, w, a, b, c, kind) => { const i = inst.next(); if (i >= 0) { inst.set('iPos', i, x, yy, z, w); inst.set('iSize', i, a, b, c, kind); } };
    for (const o of sim.gen.obstacles) {
      if (o.dead) continue;
      const ds = o.s - sim.dist; if (ds > 335) break;
      const z = o.roll && ds > 0 ? -ds * (1 + o.roll) : -ds, x = obstacleX(o, ds); obstacleY(o, ds, y); // rollers are drawn twice as far out and close twice as fast
      const w = o.hw * 2, h = y.y1 - y.y0; if (inLens(x, y.y0, z, o.hw, o.len)) continue;
      if (o.type === 'low' || o.type === 'high') {
        put(field, x, y.y0, z, 0, w, h, o.len, o.type === 'low' ? 3 : 4);
        put(mark, x, 0, z - o.len / 2, 1, w * 1.1, 1, 5, o.type === 'low' ? 1 : 2);
      } else if (o.type === 'mover') {
        const i = mover.next(); if (i >= 0) mover.set('iPos', i, x, 1.42, z - o.len / 2, o.id);
        put(mark, x, 0, z - o.len / 2, 1, 4.4, 1, 5, 0);
      } else if (o.type === 'roller') {
        const i = ball.next(); if (i >= 0) { ball.set('iPos', i, x, 1.45, z - o.len / 2, 0); ball.set('iSpin', i, 1.65, ((sim.dist + ds * 2) * -0.6) % 6.2832, 0, 0); }
        put(mark, x, 0, -ds - o.len / 2, 1, 4.2, 1, 5, 0);
      } else if (o.type === 'pendulum') {
        const i = ball.next(); if (i >= 0) { ball.set('iPos', i, x, 1.6, z - o.len / 2, 0); ball.set('iSpin', i, 1.45, (time * 0.6) % 6.2832, 0, 1); }
        put(solid, x, 3.0, z - o.len / 2 + 0.06, 0, 0.12, 9, 0.12, 2); // the cable
        put(mark, x, 0, z - o.len / 2, 1, 4.2, 1, 5, 0);
      } else if (o.type === 'laser') {
        put(field, x, y.y0, z, 0, w, h, o.len, 3); put(field, x, 0.45, z, 0, w, 0.08, 0.08, 3); // a jump field with a bright beam through it
        put(mark, x, 0, z - o.len / 2, 1, w * 1.1, 1, 5, 1);
      } else if (o.type === 'strike') {
        put(field, x, y.y0, z, 0, w * 0.7, 30, o.len, 7); // the beam, falling until it lands
        const lock = Math.min(1, Math.max(0, (o.settle1 * 2 - ds) / (o.settle1 * 0.35))), lr = Math.min(Math.max(ds, 0), 80);
        if (lr > 1 && lock > 0) put(mark, x, 0, -ds + lr / 2, lock, w * 1.02, 1, lr, 7); // the lane between you and it flashes red
        put(mark, x, 0, z - o.len / 2, 1, w * 1.3, 1, o.len + 3, 0);
      } else if (o.type === 'train') { // a long carriage rushing down its lane, headlights first; its lane flashes until it arrives
        put(solid, x, 0, z, 0, w * 0.96, 2.9, o.len, 2); put(solid, x, 2.9, z - 0.4, 0, w * 0.6, 0.25, o.len - 0.8, 1);
        put(field, x - w * 0.28, 1.05, z + 0.05, 0, 0.42, 0.42, 0.1, 3); put(field, x + w * 0.28, 1.05, z + 0.05, 0, 0.42, 0.42, 0.1, 3);
        const lr = Math.min(Math.max(ds, 0), 90); if (lr > 1) put(mark, x, 0, -ds + lr / 2, 0.55 + 0.45 * Math.sin(time * 16), w * 1.02, 1, lr, 7);
      } else if (o.type === 'pit') {
        put(solid, x, 0, z, 0, w, 0.05, o.len, 6);
        put(field, x, 0, z, 0, w, 0.42, 0.12, 3); put(field, x, 0, z - o.len + 0.12, 0, w, 0.7, 0.12, 3); // light curtains on both edges
        put(mark, x, 0, z - o.len / 2, 1, w * 1.1, 1, 5, 1);
      } else {
        if (h > 0.02) put(solid, x, y.y0, z, 0, w, h, o.len, o.type === 'popup' || o.type === 'drop' || o.type === 'riser' ? 1 : o.type === 'wall' || o.type === 'crusher' ? 2 : 0);
        if (h > 0.3 && y.y0 < 0.3 && o.type !== 'wall') { const i = foot.next(); if (i >= 0) { foot.set('iPos', i, x, 0, z - o.len / 2, 0); foot.set('iSize', i, w * 1.08, 1, o.len + 0.9, 0); } }
        if (h > 0.3 && o.type !== 'wall') { const i = top.next(), k = Math.min(w, 2.4) * 0.5; if (i >= 0) { top.set('iPos', i, x, y.y1 - 0.02, z - o.len / 2, 1); top.set('iSize', i, k * 1.9, k * 1.5, Math.min(k * 1.9, o.len * 1.1), 0); } }
        if (h > 0.4) put(mark, x, 0, z - o.len / 2, 1, 4.2, 1, o.len + 4.5, 0);
      }
      // Telegraph where a moving hazard will actually be.
      if (o.type === 'riser' || o.type === 'mover' || o.type === 'popup' || o.type === 'crusher' || o.type === 'drop' || o.type === 'roller' || o.type === 'pendulum' || o.type === 'laser') { const len = Math.min(9, sim.speed * 0.14); put(mark, o.x, 0, z - o.len / 2, Math.min(1, Math.max(0, (o.settle1 * 1.5 - ds) / (o.settle1 * 0.4))), 2.0, 1, len, 5); }
    }
    const ring = (x, yy, z, size, c, dir) => { const i = this.ring.next(); if (i >= 0) { this.ring.set('iPos', i, x, yy, z, size); this.ring.set('iCol', i, c[0], c[1], c[2], dir); } };
    for (const r of sim.gen.rails) { // grind rails: a bright bar on posts down one lane
      const a = r.s - sim.dist, b = r.end - sim.dist; if (a > 300) break; if (b < -6) continue; const z0 = -Math.max(a, -6), len = Math.min(b, 300) - Math.max(a, -6);
      put(solid, r.x, r.y - 0.16, z0, 0, 0.2, 0.12, len, 1); put(field, r.x, r.y - 0.1, z0, 0, 0.26, 0.05, len, 3);
      for (let s = Math.ceil((sim.dist + Math.max(a, -6)) / 7) * 7; s < r.end && s < sim.dist + 300; s += 7) put(solid, r.x, 0, -(s - sim.dist), 0, 0.09, r.y - 0.16, 0.09, 2);
    }
    for (const t of sim.gen.teles) { // the entrance in your lane, its twin over the exit lane, joined by colour
      const ds = t.s - sim.dist; if (ds > 300) break; if (ds < -6) continue; const h = (t.id * 0.37) % 1, c = [0.5 + 0.5 * Math.cos(6.283 * h), 0.5 + 0.5 * Math.cos(6.283 * (h + 0.33)), 0.5 + 0.5 * Math.cos(6.283 * (h + 0.67))];
      ring(laneX(t.from), 1.25, -ds, 1.05, c, 1); ring(laneX(t.from), 1.25, -ds, 0.7, c, 0); ring(laneX(t.to), 1.25, -ds, 1.05, c, 0);
      put(mark, laneX(t.from), 0, -ds + 2, 1, 2.2, 1, 6, 6); put(mark, laneX(t.to), 0, -ds - 3, 1, 2.2, 1, 6, 6);
    }
    for (const ph of sim.gen.phrases) { // magnet fields: coils down the side that pulls
      const zn = ph.zone; if (!zn || zn.kind !== 'magnet' || !zn.side) continue; const a = zn.a - sim.dist, b = (zn.b || zn.a + 400) - sim.dist; if (a > 300) break; if (b < -10) continue;
      for (let s = Math.ceil((sim.dist + Math.max(a, -8)) / 14) * 14; s < sim.dist + Math.min(b, 300); s += 14) ring(zn.side * 6.4, 1.8, -(s - sim.dist), 1.6, [0.3, 0.6, 1], zn.side > 0 ? 1 : 0);
    }
    for (const b of sim.gen.pads) { const ds = b.s - sim.dist; if (ds > 300) break; if (ds > -4) put(mark, b.x, 0, -ds + 1.6, b.got ? 0.25 : 1, 2.4, 1, 3.2, 6); }
    for (const o of sim.gen.orbs) {
      if (o.got) continue;
      const ds = o.s - sim.dist; if (ds > 300) break; if (inLens(o.px, o.py - 0.4, -ds, 0.4, 0.4)) continue;
      const i = core.next(); if (i < 0) break; halo.next();
      const s = (o.prism ? 1.9 : 1) * Math.min(1, (300 - ds) / 40), bob = o.prism ? Math.sin(time * 3 + o.id) * 0.12 : 0;
      const open = o.weak && sim.boss?.exposed === o.wave, big = o.weak ? (open ? 2.6 + Math.sin(time * 14) * 0.3 : 1) : o.strike ? 1.7 : o.triple ? 1.3 : 1, look = open || (o.strike && !o.weak) || o.triple ? 2 : o.prism ? 1 : 0; // triple orbs in a risk lane burn gold; a weak spot burns big only while it is open
      core.set('iPos', i, o.px, o.py + bob, -ds, o.id * 0.35); core.set('iLook', i, s * big, look, 0, 0);
      halo.set('iPos', i, o.px, o.py + bob, -ds, 0); halo.set('iLook', i, s * big, look, 0, 0);
    }
    for (const w of sim.gen.pows) {
      if (w.got) continue;
      const ds = w.s - sim.dist; if (ds > 300) break; if (ds < -3) continue;
      const k = POWER_IDS.indexOf(w.kind), inst = this.pow[k], i = inst.next(), j = this.cage.next(), bob = Math.sin(time * 3 + w.id) * 0.15, c = this.powC[k];
      if (i >= 0) inst.set('iPos', i, w.x, w.y + bob, -ds, w.id);
      if (j >= 0) { this.cage.set('iPos', j, w.x, w.y + bob, -ds, 3.4); this.cage.set('iCol', j, c.r, c.g, c.b, 0); }
    }
    for (const r of sim.gen.repairs) { // a shield repair, only while your shield is down
      if (!r.live || r.got) continue;
      const ds = r.s - sim.dist; if (ds > 110) break; if (ds < -3) continue;
      const inst = this.pow[this.pow.length - 1], i = inst.next(), j = this.cage.next(), bob = Math.sin(time * 4 + r.id) * 0.18, c = this.repC, k = Math.min(1, (110 - ds) / 20);
      if (i >= 0) inst.set('iPos', i, r.x, r.y + bob - (1 - k) * 3, -ds, r.id);
      if (j >= 0) { this.cage.set('iPos', j, r.x, r.y + bob - (1 - k) * 3, -ds, 3.6 * k); this.cage.set('iCol', j, c.r, c.g, c.b, 0); }
      put(mark, r.x, 0, -ds, 1, 2.4, 1, 3, 0);
    }
    for (const ph of sim.gen.phrases) { // a risk lane glows gold from end to end
      const q = ph.risk; if (!q) continue; if (q.a - sim.dist > 330) break; if (q.b < sim.dist - 4) continue;
      const a = Math.max(q.a, sim.dist - 3), len = q.b - a; if (len > 1) put(mark, laneX(q.lane), 0, -((a + q.b) / 2 - sim.dist), 1, 2.1, 1, len, 8);
    }
    for (const i of [solid, field, mover, mark, core, halo, ball, top, this.foot, this.cage, this.ring, ...this.pow]) i.commit();
  }
}
