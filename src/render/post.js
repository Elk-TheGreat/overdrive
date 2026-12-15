// HDR pipeline: scene -> progressive bloom -> composite (motion blur, aberration, flashes, grade).
import * as THREE from 'three';

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const pass = (fs, uniforms, extra = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, ...extra });

export class Post {
  constructor(renderer) {
    this.r = renderer;
    this.scene = new THREE.Scene(); this.cam = new THREE.Camera();
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const t = () => ({ value: null });
    this.down = pass(/* glsl */ `
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c = min(max(texture2D(tex, vUv + o*px).rgb, vec3(0.)), vec3(24.)); return first > .5 ? c/(1. + .6*max(c.r, max(c.g, c.b))) : c; } // tame lone bright pixels, or the glow twinkles
      void main(){
        vec3 c = s(vec2(0))*.25 + (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125
               + (s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;
        if(first > .5){ float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.35, 1.1, l); }
        gl_FragColor = vec4(c, 1.);
      }`, { tex: t(), px: { value: new THREE.Vector2() }, first: { value: 0 } });
    this.up = pass(/* glsl */ `
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float gain;
      vec3 s(vec2 o){ return texture2D(tex, vUv + o*px).rgb; }
      void main(){
        vec3 c = s(vec2(0))*4. + (s(vec2(-1,0))+s(vec2(1,0))+s(vec2(0,-1))+s(vec2(0,1)))*2.
               + s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1));
        gl_FragColor = vec4(c/16.*gain, 1.);
      }`, { tex: t(), px: { value: new THREE.Vector2() }, gain: { value: 1 } }, { blending: THREE.AdditiveBlending, transparent: true });
    this.u = {
      uCRT: { value: 1 },
      tex: t(), bloom: t(), uBloom: { value: 0.9 }, uBlur: { value: 0 }, uChroma: { value: 0 }, uCenter: { value: new THREE.Vector2(0.5, 0.55) },
      uFlash: { value: new THREE.Vector4(1, 1, 1, 0) }, uVig: { value: 1 }, uHurt: { value: 0 }, uTime: { value: 0 }, uAspect: { value: 1.7 },
      uShock: { value: new THREE.Vector4(0.5, 0.4, 0, 0) }, uOD: { value: 0 }, uStyle: { value: 0 }, uTint: { value: new THREE.Color() }, uSat: { value: 1 }, uFade: { value: 1 }, uWarp: { value: 0 }, uRain: { value: 0 }, uDmg: { value: 0 }, uWet: { value: 0 }, uDark: { value: 0 }, uMirX: { value: 0 }, uNova: { value: 0 }, uCalm: { value: 0 }, uFilter: { value: 0 },
    };
    this.comp = pass(/* glsl */ `
      varying vec2 vUv;
      uniform sampler2D tex, bloom; uniform vec2 uCenter; uniform vec4 uFlash, uShock; uniform vec3 uTint;
      uniform float uDark, uMirX, uDmg, uWet, uCRT, uBloom, uBlur, uChroma, uVig, uHurt, uTime, uAspect, uOD, uStyle, uSat, uFade, uWarp, uRain, uNova, uCalm, uFilter;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec2 cu = vUv - .5; cu *= 1. + dot(cu*vec2(uAspect*.6, 1.), cu*vec2(uAspect*.6, 1.))*.07*uCRT; // a gently curved tube
        vec2 uv = cu + .5; float seam = 0.;
        if(uMirX > 0.){ seam = exp(-abs(vUv.x - uMirX)*90.)*step(uMirX, .995); if(vUv.x < uMirX) uv.x = 1. - uv.x; } // MIRROR WORLD: a seam sweeps across and flips the world
        vec2 q = (uv - uCenter)*vec2(uAspect, 1.); float r = length(q);
        // expanding shockwave: uShock = centre.xy, radius, strength
        vec2 sd = (uv - uShock.xy)*vec2(uAspect,1.); float sr = length(sd), band = (sr - uShock.z)/.11;
        uv -= normalize(sd + 1e-5)*exp(-band*band)*uShock.w*.06;
        float edge = smoothstep(.34, 1.0, r);          // the racing line stays sharp
        if(uDmg > .01){ // a damaged craft: the feed tears in thin horizontal bands now and then
          float row = floor(vUv.y*46.), tk = floor(uTime*14.), g = step(.93 - uDmg*.05, h(vec2(row, tk)))*step(.55, h(vec2(tk, 3.)));
          uv.x += (h(vec2(row + 9., tk)) - .5)*.035*g*uDmg;
        }
        float wetD = 0.;
        if(uWet > .01){ // rain on the lens: drops that streak sideways and down with speed
          vec2 g = vec2(uv.x*uAspect, uv.y)*vec2(9., 6.) + vec2(uTime*.4, uTime*1.6); vec2 id = floor(g), f = fract(g) - .5;
          float k = h(id); vec2 o = vec2(h(id + 3.) - .5, h(id + 5.) - .5)*.5; vec2 d = (f - o)*vec2(1., .7);
          float drop = smoothstep(.16, .05, length(d))*step(.62, k)*smoothstep(.2, .55, r)*uWet;
          uv += d*drop*.08; wetD = drop*(.4 + smoothstep(.1, -.2, d.y + d.x*.3));
        }
        { // HYPERNOVA: space twists around the edges of the screen
          float tw = uNova*edge*(.55*sin(uTime*1.7) + .25*sin(uTime*4.3 + r*6.));
          vec2 d = uv - uCenter; uv = uCenter + mat2(cos(tw), -sin(tw), sin(tw), cos(tw))*d;
        }
        if(uStyle > .5 && uStyle < 1.5) uv -= q*edge*uOD*.07*sin(uTime*3. + r*5.);                // singularity: breathing lens
        if(uStyle > 1.5 && uStyle < 2.5){                                                        // fracture: refracting shards at the rim
          vec2 g = vec2(uv.x*uAspect + uv.y*.6, uv.y - uv.x*.35)*7.; vec2 id = floor(g);
          uv += (vec2(h(id), h(id+7.)) - .5)*edge*uOD*.05;
        }
        vec2 dir = (uCenter - uv)*uBlur*edge;
        float jitter = h(gl_FragCoord.xy + fract(uTime)*91.);
        vec2 ca = (uv - uCenter)*uChroma*(.2 + edge);
        vec3 c = vec3(0.);
        #if SAMPLES > 1
        for(int i = 0; i < SAMPLES; i++){
          vec2 p = uv + dir*((float(i) + jitter)/float(SAMPLES));
          c += vec3(texture2D(tex, p - ca).r, texture2D(tex, p).g, texture2D(tex, p + ca).b);
        }
        c /= float(SAMPLES);
        #else
        c = vec3(texture2D(tex, uv - ca).r, texture2D(tex, uv).g, texture2D(tex, uv + ca).b);
        #endif
        c = min(max(c, vec3(0.)), vec3(60.));
        c += texture2D(bloom, uv).rgb*uBloom;
        c += vec3(.7,.9,1.)*seam*2. + vec3(.45,.75,1.)*uMirX*smoothstep(.43,.5,abs(vUv.x-.5))*.3; // a mirror's edge while it lasts
        float l = dot(c, vec3(.25,.6,.15));
        if(uStyle > 2.5) c = mix(c, vec3(l)*vec3(1.05,1.,1.12) + max(c - l, 0.)*vec3(.9,.1,.5), uOD*.8);   // whiteout: bleached grade
        c = mix(vec3(l), c, uSat);
        c += uTint*uOD*edge*.06;
        { // OVERDRIVE speed lines: thin radial streaks racing out of the vanishing point
          float an = atan(q.y, q.x), id = floor(an*55.), hh = h(vec2(id, floor(uTime*7. + id*.37)));
          float s = fract(r*1.6 - uTime*5.5 - hh*5.);
          vec3 lc = mix(mix(uTint, vec3(1.), .5), (.6 + .4*cos(6.283*(hh*3. + uTime*.7 + vec3(0.,.33,.67))))*1.3, uRain);
          c += lc*step(.86 - uRain*.1, hh)*smoothstep(.0, .1, s)*smoothstep(.5, .12, s)*smoothstep(.32, .9, r)*uOD*1.4*(1. - uCalm*.75);
        }
        c = mix(c, c.gbr*1.05, uNova*edge*(.5 + .5*sin(uTime*2.2))*.6*(1. - uCalm)); // and the colours turn over
        c = mix(c, c*vec3(.85,.8,1.25) + vec3(.03,.0,.06)*smoothstep(.3,1.,r), uWarp*.8); // TIME WARP: a cold violet stillness
        c *= 1. - smoothstep(.5, 1.25, length((vUv-.5)*vec2(uAspect*.8,1.15))*1.15)*.75*uVig;
        c += vec3(1.,.04,.35)*uHurt*smoothstep(.35,1.,length((vUv-.5)*vec2(1.3,1.5)));
        c = c*(1. + wetD*.35) + vec3(.07,.08,.1)*wetD; // lit rim of each raindrop
        c += vec3(1.,.03,.05)*uDmg*(.55 + .45*sin(uTime*7.))*.35*smoothstep(.45,1.1,length((vUv-.5)*vec2(1.3,1.5))); // shield down: a pulsing red edge
        c = mix(c, uFlash.rgb*2.2, uFlash.a);
        c = 1. - exp(-c*1.25);
        c = mix(c*12.92, 1.055*pow(max(c,0.), vec3(1./2.4)) - .055, step(.0031308, c));
        if(uFilter > .5){ // photo mode filters, in display space
          float L = dot(c, vec3(.299,.587,.114));
          if(uFilter < 1.5) c = vec3(smoothstep(.02,.95,L))*vec3(1.02,1.,.97);                                   // NOIR
          else if(uFilter < 2.5) c = vec3(L)*vec3(1.08,.9,.68) + (c - L)*.2;                                      // SEPIA
          else if(uFilter < 3.5) c = mix(c, vec3(L), .25)*vec3(.84,.96,1.14) + vec3(0.,.01,.03);                  // ARCTIC
          else if(uFilter < 4.5) c = mix(vec3(.98,.3,.82), vec3(.2,.95,1.), smoothstep(.12,.85,L))*(.3 + .8*L);   // VAPOR duotone
          else if(uFilter < 5.5) c = smoothstep(.06,.9,c)*1.04;                                                    // PUNCH
          else c = floor(c*5. + .5)/5.;                                                                            // 8-BIT
        }
        c += (h(gl_FragCoord.xy + fract(uTime*7.)*50.) - .5)*.022;
        if(uCRT > .5){ // scanlines, an aperture grille and a dark bezel edge
          float sl = .5 + .5*cos(gl_FragCoord.y*2.0944); c *= .8 + .2*sl;
          float m = mod(gl_FragCoord.x, 3.); c *= mix(vec3(1.), vec3(m < 1. ? 1.08 : .94, m >= 1. && m < 2. ? 1.08 : .94, m >= 2. ? 1.08 : .94), .6);
          vec2 e = smoothstep(vec2(0.), vec2(.006, .01), .5 - abs(cu)); c *= e.x*e.y;
        }
        gl_FragColor = vec4(c*uFade, 1.);
      }`, this.u, { defines: { SAMPLES: 8 } });
    this.mips = [];
    this.bloomOn = true;
  }
  configure({ samples, msaa, bloom }) {
    this.comp.defines.SAMPLES = samples; this.comp.needsUpdate = true;
    this.msaa = msaa; this.bloomOn = bloom;
    if (this.w) this.resize(this.w, this.h, true);
  }
  resize(w, h, force) {
    w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h));
    if (!force && w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.rt?.dispose(); this.mips.forEach((m) => m.dispose()); this.mips = [];
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.rt = new THREE.WebGLRenderTarget(w, h, { ...o, samples: this.msaa, depthBuffer: true });
    let mw = w, mh = h;
    for (let i = 0; i < 6; i++) { mw = Math.max(2, mw >> 1); mh = Math.max(2, mh >> 1); this.mips.push(new THREE.WebGLRenderTarget(mw, mh, { ...o, depthBuffer: false })); }
    this.u.uAspect.value = w / h;
  }
  draw(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  render(scene, camera) {
    const r = this.r;
    r.autoClear = true;
    r.setRenderTarget(this.rt); r.render(scene, camera);
    if (this.bloomOn) {
      let src = this.rt;
      const d = this.down.uniforms, u = this.up.uniforms;
      this.mips.forEach((m, i) => { d.tex.value = src.texture; d.px.value.set(1 / src.width, 1 / src.height); d.first.value = i ? 0 : 1; this.draw(this.down, m); src = m; });
      r.autoClear = false;
      for (let i = this.mips.length - 1; i > 0; i--) {
        const s = this.mips[i]; u.tex.value = s.texture; u.px.value.set(1 / s.width, 1 / s.height); u.gain.value = 0.82; this.draw(this.up, this.mips[i - 1]);
      }
      r.autoClear = true;
    }
    this.u.tex.value = this.rt.texture; this.u.bloom.value = this.mips[0].texture;
    const keep = this.u.uBloom.value; if (!this.bloomOn) this.u.uBloom.value = 0;
    this.draw(this.comp, null);
    this.u.uBloom.value = keep;
  }
}
