// The player's craft, its engine flames and its trail.
import * as THREE from 'three';
import { ADD, U, addMesh, faceted, damp } from './shared.js';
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
    const place = 'uniform mat4 uM; vec3 ship(vec3 p){ return (uM*vec4(p,1.)).xyz; }';
    this.meshes = [];
    this.paint = { uHull: { value: new THREE.Color() }, uS1: { value: new THREE.Color() }, uS2: { value: new THREE.Color() }, uPaint: { value: new THREE.Vector3(-1, 0, 0) }, uShow: { value: 0 } };
    const body = addMesh(scene, shipGeometry(), {
      uniforms: { uM: this.m, uHeat: this.heat, uVis: this.vis, uShield: this.shield, ...this.paint }, side: THREE.DoubleSide,
      vs: place + /* glsl */ `attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
        void main(){ vL = position; vB = bary; vG = glow; vN = mat3(uM)*normal; vW = ship(position); gl_Position = place(vW); }`,
      fs: /* glsl */ `varying vec3 vB, vN, vW, vL; varying float vG; uniform float uHeat, uVis, uShield, uShow; uniform vec3 uHull, uS1, uS2, uPaint;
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
          vec3 hot = mix(uA, vec3(1.), .35 + uOD*.5);
          c = mix(c, hot*(.95+uBeat*.5+uOD*1.4), smoothstep(.7,1.,vG));
          if(vG > .3 && vG < .8) c = vec3(.01,.015,.04) + s1*rim*.6 + spec*.5 + s1*.05;
          c += mix(uA,vec3(1.),.5)*rim*(uOD*.9 + uShield*.8) + vec3(1.,.1,.3)*uHeat*(.35+rim);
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
      uniforms: { uM: this.m, uLen: this.flame, uVis: this.vis }, ...ADD, side: THREE.DoubleSide,
      vs: place + `uniform float uLen; varying vec2 vU; void main(){ vU = uv; vec3 p = position; p.z = 1.08 + (p.z-1.08)*uLen; gl_Position = place(ship(p)); }`,
      fs: /* glsl */ `varying vec2 vU; uniform float uVis; void main(){ if(uVis < .5) discard; float r = abs(vU.x-.5)*2., t = vU.y;
        float n = noise(vec2(vU.x*4., t*5. - uTime*26.)); float a = smoothstep(1.-t*.75,0.,r)*pow(max(0.,1.-t),1.4)*(.65+.7*n);
        gl_FragColor = vec4(mix(uA, vec3(1.), smoothstep(.55,1.2,a)*.7 + uOD*.3)*a*(.6+uOD*.7), 1.); }`,
    }, { order: 6 });
    this.meshes.push(body, flame);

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
  setTrail(id) { this.t = TRAILS[id] || TRAILS.ion; this.tStyle.value = this.t.style; this.tg.setDrawRange(0, this.t.off.length * SEG * 6); }
  reset() { this.hist.length = 0; }

  update(dt, sim, { time, visible, hover = 1 }) {
    const p = sim.p, g = this.group, sliding = p.slide > 0;
    g.x = p.x;
    g.y = damp(g.y, p.y + (sliding ? 0.02 : 0.3 + Math.sin(time * 5) * 0.035 * hover), p.ground ? 22 : 60, dt);
    g.roll = damp(g.roll, Math.max(-0.95, Math.min(0.95, -p.vx * 0.032)), 16, dt);
    g.yaw = damp(g.yaw, Math.max(-0.4, Math.min(0.4, -p.vx * 0.012)), 14, dt);
    g.pitch = damp(g.pitch, p.ground ? (sliding ? -0.05 : 0) : Math.max(-0.4, Math.min(0.45, p.vy * 0.026)), 14, dt);
    g.squash = damp(g.squash, sliding ? 0.6 : 1, 24, dt);
    this.m.value.compose(V.set(g.x, g.y, 0), Q.setFromEuler(E.set(g.pitch, g.yaw, g.roll)), S.set(sliding ? 1.2 : 1.12, g.squash * 1.12, 1.08));
    const blink = sim.invuln > 0 && sim.alive && Math.sin(time * 48) < -0.2 && !sim.mode.zen;
    this.vis.value = visible && !blink ? 1 : 0;
    this.heat.value = damp(this.heat.value, sim.invuln > 0 ? 1 : 0, 8, dt);
    this.shield.value = damp(this.shield.value, sim.grace > 0 ? 1.2 * (0.5 + 0.5 * Math.sin(time * 30)) : sim.shield ? 0.12 : 0, 12, dt);
    this.flame.value = 0.8 + U.uSpeed.value * 1.3 + sim.odBlend * 1.8 + Math.sin(time * 70) * 0.08;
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
