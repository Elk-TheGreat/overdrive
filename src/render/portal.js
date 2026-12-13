// The portal gate: two rings, each showing the sky of the world behind it. The window is drawn after the old
// scenery but before the road and hazards, so whatever waits on the far side is never hidden.
import * as THREE from 'three';
import { ADD, addMesh } from './shared.js';
import { SKY } from './sky.js';

const RX = 2.72, RY = 5.6, CY = 5.3, CX = 2.85, RANGE = 330;
const vs = (extra = '') => `varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow, uX;
  void main(){ vU = position.xy; vec3 w = vec3(uX, ${CY.toFixed(2)}, uZ) + (position*vec3(${RX}, ${RY}, 1.)${extra})*uGrow; vW = w; gl_Position = place(w); }`;

export class Portals {
  constructor(scene) {
    const c = () => ({ value: new THREE.Color() });
    this.sides = [-1, 1].map((side) => {
      const u = { uZ: { value: 0 }, uGrow: { value: 0 }, uOn: { value: 0 }, uX: { value: side * CX }, uK: { value: 0 }, uPA: c(), uPB: c(), uPC: c(), uPF: c(), uTint: c() };
      const window = addMesh(scene, new THREE.CircleGeometry(1, 48), {
        uniforms: u, depthWrite: false, vs: vs(),
        fs: /* glsl */ `varying vec2 vU; varying vec3 vW; uniform float uK, uOn; uniform vec3 uPA, uPB, uPC, uPF, uTint; ${SKY}
          void main(){ float r = length(vU); vec3 d = normalize(vec3(vU.x*.55, vU.y*.42 + .22, -1.)); d.xy += vU*.04*sin(r*9. - uTime*2.)*smoothstep(.35,1.,r);
            vec3 c = sky(normalize(d), uK, uPA, uPB, uPC, uPF)*1.2 + uTint*(pow(r,5.)*.6 + .04);
            gl_FragColor = vec4(c*(.72 + .28*uOn), 1.); }`,
      }, { reflect: false, order: 1.5 });
      const ring = addMesh(scene, new THREE.TorusGeometry(1, 0.07, 8, 72), {
        uniforms: u, vs: vs(),
        fs: /* glsl */ `varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float a = atan(vU.y, vU.x), s = smoothstep(.1,.2,abs(fract(a*1.9099 + uTime*.35) - .5)); gl_FragColor = vec4(mix(uTint, vec3(1.), .35)*(.7 + s*.6 + uOn*.7), 1.); }`,
      });
      const halo = addMesh(scene, new THREE.PlaneGeometry(2, 2), {
        uniforms: u, ...ADD, vs: vs(' + vec3(position.xy*vec2(1.7, 2.2), 0.)'),
        fs: /* glsl */ `varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float r = length(vU*vec2(1.62,1.54)), a = exp(-abs(r-1.)*5.)*step(1.,r)*smoothstep(1.55,1.1,r); gl_FragColor = vec4(uTint*a*(.22+.3*uOn)*arrive(), 1.); }`,
      }, { reflect: false, order: 5 });
      return { u, meshes: [window, ring, halo] };
    });
    // One great outer ring frames the pair, so the gate reads from far down the road.
    const f = this.frame = { uZ: { value: 0 }, uGrow: { value: 0 }, uX: { value: 0 }, uTint: c(), uTint2: c() };
    this.sides.push({ u: null, meshes: [addMesh(scene, new THREE.TorusGeometry(1, 0.035, 6, 96), {
      uniforms: f, vs: `varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow; void main(){ vU = position.xy; vec3 w = vec3(0., 5., uZ) + position*vec3(9.6, 10.4, 12.)*uGrow; vW = w; gl_Position = place(w); }`,
      fs: /* glsl */ `varying vec2 vU; varying vec3 vW; uniform vec3 uTint, uTint2;
        void main(){ gl_FragColor = vec4(mix(uFog, mix(mix(uTint, uTint2, smoothstep(-.35,.35,vU.x)), vec3(1.), .12)*.95, arrive()), 1.); }`,
    }, { reflect: false })] });
    this.show(false);
  }
  show(on) { for (const s of this.sides) for (const m of s.meshes) { m.visible = on; if (m.userData.mirror) m.userData.mirror.visible = on && this.reflect !== false; } }
  update(portal, dist, look, side) {
    const ds = portal ? portal.s - dist : 1e9, on = ds > -2 && ds < RANGE;
    this.show(on); if (!on) return;
    const f = this.frame; f.uZ.value = -ds; f.uGrow.value = Math.min(1, (RANGE - ds) / 60); f.uTint.value.set(look(portal.worlds[0]).tint); f.uTint2.value.set(look(portal.worlds[1]).tint);
    this.sides.forEach(({ u }, i) => {
      if (!u) return;
      const e = look(portal.worlds[i]);
      u.uZ.value = -ds; u.uGrow.value = Math.min(1, (RANGE - ds) / 60); u.uK.value = e.sky; u.uTint.value.set(e.tint); u.uOn.value += ((side === i ? 1 : 0) - u.uOn.value) * 0.18;
      u.uPA.value.copy(e.a); u.uPB.value.copy(e.b); u.uPC.value.copy(e.c); u.uPF.value.copy(e.fog);
    });
  }
}
