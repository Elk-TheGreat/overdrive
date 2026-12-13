// GPU particles. The CPU only writes a particle once, at birth; the shader does the rest.
import * as THREE from 'three';
import { ADD, U, addMesh, Instances } from './shared.js';

const MAX = 3000;
export const SHAPE = { spark: 0, shard: 1, ring: 2, pixel: 3, glow: 4 };

export class Particles {
  constructor(scene) {
    this.inst = new Instances(new THREE.PlaneGeometry(1, 1), { p0: 4, p1: 4, p2: 4, p3: 4 }, MAX);
    this.inst.n = MAX; this.inst.commit(); this.head = 0; this.lo = MAX; this.hi = -1; this.density = 1;
    addMesh(scene, this.inst.geo, {
      ...ADD, side: THREE.DoubleSide,
      vs: /* glsl */ `attribute vec4 p0, p1, p2, p3; varying vec2 vU; varying vec4 vC; varying float vSh, vT;
        // p0 pos+birth, p1 velocity+life, p2 colour+size, p3 scroll,birthDist,gravity,shape
        void main(){
          float t = uTime - p0.w, k = t/p1.w; vU = uv*2.-1.; vSh = p3.w; vT = k;
          if(k < 0. || k >= 1. || p1.w <= 0.){ gl_Position = vec4(2.,2.,2.,1.); vC = vec4(0.); return; }
          float drag = (1. - exp(-t*2.2))/2.2;
          vec3 c = p0.xyz + p1.xyz*drag; c.y += .5*p3.z*t*t; c.z += (uDist - p3.y)*p3.x;
          if(c.y < .05) c.y = .05 + (.05 - c.y)*.35;
          vec3 vel = p1.xyz*exp(-t*2.2) + vec3(0., p3.z*t, 0.);
          float size = p2.w; vec3 q;
          if(p3.w < .5){ vec3 d = normalize(vel + vec3(1e-4)); vec3 s = normalize(cross(d, normalize(cameraPosition - c))); q = d*position.y*size*(1.+length(vel)*.16) + s*position.x*size*.28*(1.-k*.6); }
          else if(p3.w > 1.5 && p3.w < 2.5) q = vec3(position.xy, 0.)*size*(.2 + (1.-pow(1.-k,3.))*3.);
          else { float a = hash(p0.w*7. + p0.x*3.1)*6.28 + t*(p3.w < 1.5 ? 9. : 1.5)*(p1.x > 0. ? 1. : -1.); mat2 m = mat2(cos(a),sin(a),-sin(a),cos(a));
            vec2 f = position.xy; if(p3.w < 1.5) f.x *= .4 + .6*abs(cos(t*11. + p0.x)); q = vec3(m*f, 0.)*size*(p3.w > 3.5 ? 1. : (1.-k*k)); }
          vC = vec4(p2.rgb, pow(1.-k, p3.w > 1.5 && p3.w < 2.5 ? 2. : 1.2)); gl_Position = place(c + q);
        }`,
      fs: /* glsl */ `varying vec2 vU; varying vec4 vC; varying float vSh, vT;
        void main(){ float r = length(vU), a;
          if(vSh < .5) a = smoothstep(1.,.1,abs(vU.x))*smoothstep(1.,.4,abs(vU.y));
          else if(vSh < 1.5){ float e = min(vU.y + .8, .8 - abs(vU.x)*1.5 - vU.y*.8); if(e < 0.) discard; a = .35 + smoothstep(.2,.0,e)*1.2; }
          else if(vSh < 2.5) a = smoothstep(.16,.0,abs(r-.84))*1.1;
          else if(vSh < 3.5){ float e = 1. - max(abs(vU.x),abs(vU.y)); a = .25 + step(e,.28)*1.; }
          else a = exp(-r*r*5.)*smoothstep(1.,.7,r);
          gl_FragColor = vec4(vC.rgb*vC.a*a*(uMirror < 0. ? .4 : 1.), 1.); }`,
    }, { order: 7 });
  }
  emit(x, y, z, vx, vy, vz, life, color, gain, size, shape = 0, scroll = 0.25, gravity = 0) {
    const i = this.head, n = this.inst; this.head = (i + 1) % MAX;
    n.set('p0', i, x, y, z, U.uTime.value); n.set('p1', i, vx, vy, vz, life);
    n.set('p2', i, color.r * gain, color.g * gain, color.b * gain, size); n.set('p3', i, scroll, U.uDist.value, gravity, shape);
    this.lo = Math.min(this.lo, i); this.hi = Math.max(this.hi, i);
  }
  burst(n, o) {
    n = Math.round(n * this.density);
    const { x, y, z = 0, w = 0, h = 0, d = 0, speed = 8, up = 0, back = 0, life = 0.6, colors, gain = 1.6, size = 0.4, shape = 0, scroll = 0.25, gravity = 0 } = o;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, e = Math.acos(Math.random() * 2 - 1), v = speed * (0.35 + Math.random() * 0.9);
      this.emit(x + (Math.random() - 0.5) * w, y + (Math.random() - 0.5) * h, z - Math.random() * d, Math.sin(e) * Math.cos(a) * v, Math.cos(e) * v + up, Math.sin(e) * Math.sin(a) * v + back,
        life * (0.5 + Math.random() * 0.8), colors[(Math.random() * colors.length) | 0], gain * (0.6 + Math.random() * 0.7), size * (0.5 + Math.random()), shape, scroll, gravity);
    }
  }
  flush() {
    if (this.hi < 0) return;
    for (const k in this.inst.a) { const a = this.inst.a[k]; a.clearUpdateRanges(); a.addUpdateRange(this.lo * 4, (this.hi - this.lo + 1) * 4); a.needsUpdate = true; }
    this.lo = MAX; this.hi = -1;
  }
  clear() { this.inst.a.p1.array.fill(0); this.lo = 0; this.hi = MAX - 1; }
}
