// OVERDRIVE spectacle: a hyperspace tunnel of light streaks, hex gates rushing past, and an energy
// aura around the craft. The aura doubles as the Barrier power-up's bubble.
import * as THREE from 'three';
import { ADD, addMesh, damp } from './shared.js';

const LEN = 320, RINGS = 9, GAP = 36;

export class Warp {
  constructor(scene) {
    this.u = { uAmt: { value: 0 }, uP1: { value: new THREE.Color() }, uP2: { value: new THREE.Color() }, uRun: { value: 0 }, uTier: { value: 0 } };
    // the tunnel: an open cylinder around the road, its streaks scrolling at warp speed
    const tube = new THREE.CylinderGeometry(15, 15, LEN, 64, 1, true).rotateX(Math.PI / 2).translate(0, 2.5, -LEN / 2);
    addMesh(scene, tube, {
      ...ADD, side: THREE.BackSide, uniforms: this.u,
      vs: /* glsl */ `varying vec3 vW; void main(){ vW = position; gl_Position = place(position); }`,
      fs: /* glsl */ `uniform float uAmt, uRun, uTier; uniform vec3 uP1, uP2; varying vec3 vW;
        void main(){
          float an = atan(vW.y - 2.5, vW.x), col = floor(an*30.), h = hash(col), z = -vW.z;
          float s = fract(z*.012*(1. + h) - uRun*(.9 + h*1.4) + h*9.);
          float streak = smoothstep(.0, .05, s)*smoothstep(.45 + h*.3, .05, s)*step(.35 - step(4.5, uTier)*.25, h);
          float side = smoothstep(-.2, .6, (vW.y - .5)/15.);           // nothing under the road
          float fade = smoothstep(4., 24., z)*smoothstep(LEN, LEN*.55, z);
          vec3 c = mix(uP1, uP2, hash(col + 3.))*streak*(1.2 + h) + uP2*.05;
          if(uTier > 3.5) c = mix(c, (.55 + .45*cos(6.283*(hash(col + 5.) + z*.004 - uRun*.4 + vec3(0.,.33,.67))))*streak*(1.5 + h), .85); // SUPERNOVA: every colour
          if(uTier > 2.5){ // HELIX: two bands of light coil down the tunnel
            float hb = fract(an*.31831 + z*.028 - uRun*1.4); float band = smoothstep(.07, .0, abs(hb - .5));
            c += mix(vec3(1.), uP1, .4)*band*2.2*(.7 + .3*sin(z*.2 - uRun*30.));
          }
          gl_FragColor = vec4(c*side*fade*uAmt, 1.);
        }`.replace(/LEN/g, LEN.toFixed(1)),
    }, { reflect: false, order: 4 });
    // hex gates: six-sided rings that fly at you along the road
    this.rings = [];
    const hex = new THREE.TorusGeometry(9.5, 0.16, 3, 6).rotateZ(Math.PI / 6);
    for (let i = 0; i < RINGS; i++) {
      const ru = { ...this.u, uZ: { value: -i * GAP } };
      addMesh(scene, hex, {
        ...ADD, uniforms: ru,
        vs: /* glsl */ `uniform float uZ, uTier, uRun; void main(){ float a = step(3.5, uTier)*(uRun*2. + uZ*.03); vec3 p = position; p.xy = mat2(cos(a), -sin(a), sin(a), cos(a))*p.xy;
          gl_Position = place(p + vec3(0., 3.2, uZ)); }`,
        fs: /* glsl */ `uniform float uAmt, uZ, uTier, uRun; uniform vec3 uP1, uP2;
          void main(){ vec3 col = uTier > 3.5 ? .55 + .45*cos(6.283*(uZ*.01 + uRun*.3 + vec3(0.,.33,.67))) : uP1; float f = smoothstep(2., 20., -uZ)*smoothstep(${(RINGS * GAP).toFixed(1)}, ${(RINGS * GAP * 0.6).toFixed(1)}, -uZ);
            gl_FragColor = vec4(mix(col, vec3(1.), .3)*2.2*f*uAmt, 1.); }`,
      }, { reflect: false, order: 4 });
      this.rings.push(ru.uZ);
    }
    // the aura: a fresnel shell; hexagon cells show when it is the Barrier
    this.au = { uPos: { value: new THREE.Vector3() }, uOd: { value: 0 }, uBar: { value: 0 }, uPop: { value: 0 }, uP1: this.u.uP1 };
    addMesh(scene, new THREE.IcosahedronGeometry(1, 3), {
      ...ADD, uniforms: this.au,
      vs: /* glsl */ `uniform vec3 uPos; uniform float uPop; varying vec3 vN, vV, vP;
        void main(){ vP = position; vec3 w = uPos + position*vec3(1.55, 1.05, 2.0)*(1. + uPop*1.5); vN = normal;
          vec4 v = modelViewMatrix*vec4(w, 1.); vV = -v.xyz; gl_Position = place(w); }`,
      fs: /* glsl */ `uniform float uOd, uBar, uPop; uniform vec3 uP1; varying vec3 vN, vV, vP;
        void main(){
          float fr = pow(1. - abs(dot(normalize(vN), normalize(vec3(0., .25, 1.)))), 2.2);
          vec2 g = vec2(atan(vP.z, vP.x)*3., vP.y*5.); vec2 c = fract(g) - .5; float cell = smoothstep(.36, .46, max(abs(c.x)*1.15 + abs(c.y)*.6, abs(c.y)*1.2));
          float wave = .6 + .4*sin(vP.y*9. - uTime*7.);
          vec3 od = mix(uP1, vec3(1.), .25)*fr*wave*uOd*1.1;
          vec3 bar = vec3(.25, 1., .6)*(fr*.6 + cell*fr*.9 + cell*.05)*uBar;
          gl_FragColor = vec4((od + bar)*(1. - uPop*.6), 1.);
        }`,
    }, { reflect: false, order: 6 });
    // ARC (LV2+): forked lightning crackling around the craft, rebuilt every few frames
    const AN = 7, SEGS = 9, ap = new Float32Array(AN * SEGS * 6 * 3), ad = new Float32Array(AN * SEGS * 6 * 2);
    this.ag = new THREE.BufferGeometry(); this.ag.setAttribute('position', new THREE.BufferAttribute(ap, 3).setUsage(THREE.DynamicDrawUsage)); this.ag.setAttribute('fade', new THREE.BufferAttribute(ad, 2));
    this.arcU = { uArc: { value: 0 }, uP1: this.u.uP1 }; this.arcN = AN; this.arcS = SEGS; this.arcT = 0;
    addMesh(scene, this.ag, {
      ...ADD, side: THREE.DoubleSide, uniforms: this.arcU,
      vs: /* glsl */ `attribute vec2 fade; varying vec2 vF; void main(){ vF = fade; gl_Position = place(position); }`,
      fs: /* glsl */ `uniform float uArc; uniform vec3 uP1; varying vec2 vF; void main(){ float x = abs(vF.y), core = smoothstep(.35, 0., x), glow = (1. - x)*(1. - x); gl_FragColor = vec4((mix(uP1, vec3(1.), .3)*glow*1.2 + vec3(1.)*core*1.6)*vF.x*uArc, 1.); }`,
    }, { reflect: false, order: 7 });
    // SHOCKWAVE (LV3+): a ring of light that tears down the road, flattening everything in it
    this.bu = { uBlast: { value: 0 }, uR: { value: 45 }, uNovaC: { value: 0 }, uP1: this.u.uP1 };
    addMesh(scene, new THREE.TorusGeometry(1, 0.06, 4, 48), {
      ...ADD, uniforms: this.bu,
      vs: /* glsl */ `uniform float uBlast, uR; varying float vA; void main(){ float k = 1. - pow(1. - uBlast, 2.);
        vec3 p = position*(2.5 + k*9.); p.y = max(p.y, -.2); vA = 1. - uBlast; gl_Position = place(p + vec3(0., 1.4, -k*uR)); }`,
      fs: /* glsl */ `uniform float uBlast, uNovaC; uniform vec3 uP1; varying float vA;
        void main(){ vec3 c = mix(mix(uP1, vec3(1.), .5), .6 + .4*cos(6.283*(uBlast*2. + vec3(0.,.33,.67))), uNovaC); gl_FragColor = vec4(c*3.*vA*step(.001, uBlast), 1.); }`,
    }, { reflect: false, order: 7 });
    this.blastT = 0;
    this.run = 0; this.amt = 0; this.pop = 0;
  }
  blast(range, nova) { this.blastT = 1; this.bu.uR.value = range; this.bu.uNovaC.value = nova ? 1 : 0; }
  arcs(ship, on) { // jagged bolts from the hull out into the air
    const a = this.ag.attributes.position.array, f = this.ag.attributes.fade.array, N = this.arcN, S = this.arcS; let o = 0, q = 0;
    for (let i = 0; i < N; i++) {
      const live = on && Math.random() < 0.8, ang = Math.random() * Math.PI * 2, len = 1.4 + Math.random() * 2.2, w = 0.05 + Math.random() * 0.04;
      let x = ship.x + Math.cos(ang) * 0.7, y = ship.y + 0.45 + Math.sin(ang) * 0.35, z = (Math.random() - 0.3) * 1.6;
      const dx = Math.cos(ang) * len / S, dy = Math.sin(ang) * len / S * 0.8, dz = (Math.random() - 0.5) * len / S;
      for (let k = 0; k < S; k++) {
        const nx = x + dx + (Math.random() - 0.5) * 0.38, ny = Math.max(0.05, y + dy + (Math.random() - 0.5) * 0.38), nz = z + dz + (Math.random() - 0.5) * 0.25;
        const px = -(ny - y), py = nx - x, pl = Math.hypot(px, py) || 1, ox = (px / pl) * w, oy = (py / pl) * w, v = live ? (1 - k / S) : 0;
        const quad = [[x - ox, y - oy, z], [x + ox, y + oy, z], [nx + ox, ny + oy, nz], [x - ox, y - oy, z], [nx + ox, ny + oy, nz], [nx - ox, ny - oy, nz]];
        const sd = [-1, 1, 1, -1, 1, -1]; for (let j = 0; j < 6; j++) { const p = quad[j]; a[o++] = p[0]; a[o++] = p[1]; a[o++] = p[2]; f[q++] = v; f[q++] = sd[j]; }
        x = nx; y = ny; z = nz;
      }
    }
    this.ag.attributes.position.needsUpdate = true; this.ag.attributes.fade.needsUpdate = true;
  }
  update(dt, sim, ship, pal) {
    const od = sim.odBlend, tier = sim.odTier || 0; this.u.uTier.value = tier;
    this.arcU.uArc.value = damp(this.arcU.uArc.value, sim.od > 0 && tier >= 1 ? 1 : 0, 8, dt);
    if (this.arcU.uArc.value > 0.01 && (this.arcT -= dt) <= 0) { this.arcT = 0.045; this.arcs(ship, sim.od > 0); }
    this.blastT = Math.max(0, this.blastT - dt * 1.6); this.bu.uBlast.value = this.blastT > 0 ? 1 - this.blastT : 0;
    this.amt = damp(this.amt, sim.od > 0 ? 1 : 0, sim.od > 0 ? 5 : 2.5, dt);
    this.u.uAmt.value = this.amt * (0.85 + 0.15 * Math.sin(this.run * 40));
    this.u.uP1.value.copy(pal.a); this.u.uP2.value.copy(pal.b);
    this.run += dt * (0.8 + od * 1.6);
    this.u.uRun.value = this.run;
    for (const z of this.rings) { z.value += sim.speed * dt * 1.25; if (z.value > 4) z.value -= RINGS * GAP; }
    this.pop = Math.max(0, this.pop - dt * 2.5);
    const a = this.au; a.uPos.value.set(ship.x, ship.y + 0.45, 0.1);
    a.uOd.value = damp(a.uOd.value, od, 8, dt); a.uBar.value = damp(a.uBar.value, sim.bubble ? 1 : this.pop, 10, dt); a.uPop.value = this.pop > 0 ? 1 - this.pop : 0;
  }
  burst() { this.pop = 1; } // the Barrier breaks
}
