// OVERDRIVE spectacle: a hyperspace tunnel of light streaks, hex gates rushing past, and an energy
// aura around the craft. The aura doubles as the Barrier power-up's bubble.
import * as THREE from 'three';
import { ADD, addMesh, damp } from './shared.js';

const LEN = 320, RINGS = 9, GAP = 36;

export class Warp {
  constructor(scene) {
    this.u = { uAmt: { value: 0 }, uP1: { value: new THREE.Color() }, uP2: { value: new THREE.Color() }, uRun: { value: 0 } };
    // the tunnel: an open cylinder around the road, its streaks scrolling at warp speed
    const tube = new THREE.CylinderGeometry(15, 15, LEN, 64, 1, true).rotateX(Math.PI / 2).translate(0, 2.5, -LEN / 2);
    addMesh(scene, tube, {
      ...ADD, side: THREE.BackSide, uniforms: this.u,
      vs: /* glsl */ `varying vec3 vW; void main(){ vW = position; gl_Position = place(position); }`,
      fs: /* glsl */ `uniform float uAmt, uRun; uniform vec3 uP1, uP2; varying vec3 vW;
        void main(){
          float an = atan(vW.y - 2.5, vW.x), col = floor(an*30.), h = hash(col), z = -vW.z;
          float s = fract(z*.012*(1. + h) - uRun*(.9 + h*1.4) + h*9.);
          float streak = smoothstep(.0, .05, s)*smoothstep(.45 + h*.3, .05, s)*step(.35, h);
          float side = smoothstep(-.2, .6, (vW.y - .5)/15.);           // nothing under the road
          float fade = smoothstep(4., 24., z)*smoothstep(LEN, LEN*.55, z);
          vec3 c = mix(uP1, uP2, hash(col + 3.))*streak*(1.2 + h) + uP2*.05;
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
        vs: /* glsl */ `uniform float uZ; void main(){ gl_Position = place(position + vec3(0., 3.2, uZ)); }`,
        fs: /* glsl */ `uniform float uAmt, uZ; uniform vec3 uP1, uP2;
          void main(){ float f = smoothstep(2., 20., -uZ)*smoothstep(${(RINGS * GAP).toFixed(1)}, ${(RINGS * GAP * 0.6).toFixed(1)}, -uZ);
            gl_FragColor = vec4(mix(uP1, vec3(1.), .3)*2.2*f*uAmt, 1.); }`,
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
    this.run = 0; this.amt = 0; this.pop = 0;
  }
  update(dt, sim, ship, pal) {
    const od = sim.odBlend;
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
