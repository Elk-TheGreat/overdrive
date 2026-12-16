// Sky, floor, speed lines, drifting particles and the neon worlds. Scenery scrolls in the vertex shader (modulo
// its own loop length), so thousands of metres of city cost nothing on the CPU.
import * as THREE from 'three';
import { U, ADD, COMMON, addMesh, Instances, faceted, damp } from './shared.js';
import { RNG } from '../core/rng.js';
import { WORLDS } from '../game/worlds.js';
import { SKY } from './sky.js';
import { PAINTED, BUILD_PAINTED } from './painted.js';

const box = new THREE.BoxGeometry(1, 1, 1);
const col = (h) => new THREE.Color(h);

// Neon worlds light everything with three colours; painted worlds (painted.js) use sunlit solid scenery.
export const ENVIRONMENTS = {
  meridian: { sky: 0, a: '#19e3ff', b: '#ff2fa8', c: '#7b3cff', fog: '#0a0620' },
  hexcore: { sky: 1, a: '#7d6bff', b: '#18d8ff', c: '#ff2fa8', fog: '#07051c' },
  prism: { sky: 2, a: '#a56bff', b: '#ff46b8', c: '#22dcff', fog: '#0b0824' },
  blackline: { sky: 3, a: '#dfe9ff', b: '#ff2f9a', c: '#8f9cc8', fog: '#06070d' },
  ...PAINTED,
};
const LOOKS = {};
for (const id in ENVIRONMENTS) { const e = ENVIRONMENTS[id]; LOOKS[id] = { sky: e.sky, tint: WORLDS[id].tint, a: col(e.a), b: col(e.b), c: col(e.c), fog: Array.isArray(e.fog) ? new THREE.Color().setRGB(...e.fog) : col(e.fog) }; }
export const look = (id) => LOOKS[id];

const SCROLL = /* glsl */ `
  uniform float uLoop;
  float scroll(float z){ return mod(z + uDist, uLoop) - uLoop + 40.; }   // recycled once behind the camera
`;

// ---- sky -----------------------------------------------------------------
function makeSky(scene) {
  const style = { value: 0 };
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), new THREE.ShaderMaterial({
    uniforms: { ...U, uSky: style }, side: THREE.BackSide, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position = p.xyww; }',
    fragmentShader: `${COMMON} varying vec3 vD; uniform float uSky, uFlip, uDark, uGloom, uHC; uniform vec3 uGrade; ${SKY}
      void main(){ vec3 d = normalize(vD); d.y = mix(d.y, -d.y, uFlip); d = normalize(d + vec3(0., 1e-3, 0.)); vec3 c = sky(d, uSky, uA, uB, uC, uFog)*(1. - uDark*.93)*(1. - uGloom*.68)*(1. - uHC*.72)*uGrade;
        c += (uA*.5+vec3(.3))*exp(-abs(d.y)*22.)*uOD*.4*smoothstep(0.,.3,-d.z); gl_FragColor = vec4(c, 1.); }`,
  }));
  mesh.frustumCulled = false; mesh.renderOrder = -100; scene.add(mesh);
  return style;
}

// ---- floor ---------------------------------------------------------------
function makeFloor(scene) {
  const g = new THREE.PlaneGeometry(1, 1, 40, 110); g.rotateX(-Math.PI / 2);
  const u = { uStyle: { value: 0 }, uPlayer: { value: 0 }, uGloss: { value: 1 }, uPB: { value: -1 } };
  const m = addMesh(scene, g, {
    uniforms: u, transparent: true,
    vs: /* glsl */ `varying vec3 vW; void main(){ float s = .5 - position.z; s = s*s; vec3 w = vec3(position.x*420., 0., 24. - s*480.); w.x *= mix(.4,1.,s); vW = w; gl_Position = place(w); }`,
    fs: /* glsl */ `
      varying vec3 vW; uniform float uStyle, uPlayer, uGloss, uPB; uniform vec2 uBridge;
      float line(float d, float w){ float a = fwidth(d); return smoothstep(w + a, w - a*.2, abs(d))*min(1., w/max(a,1e-4)*1.4); }
      void main(){
        float x = vW.x, s = uDist - vW.z, ax = abs(x);
        float on = smoothstep(5.62, 5.58, ax);
        vec3 c = min(uFog*.22, vec3(.016,.016,.02)) + vec3(.004,.004,.01);
        // lane dividers
        float lx = abs(fract((x + 5.5)/2.2 + .5) - .5)*2.2;
        float dash = smoothstep(.1,.14,fract(s/9.))*smoothstep(.62,.58,fract(s/9.));
        c += vec3(.012,.016,.03)*on; c += mix(uA,vec3(.7,.8,1.),.5)*line(lx,.03)*on*(.22 + mix(.17, dash*.35, near(40., 120.)));
        // faint plating and rungs under the speed blur
        c += vec3(.2,.27,.5)*line(abs(fract(s/18.)-.5)*18. - 9., .06)*on*.35; // neutral: magenta on the road must always mean a hazard
        c += vec3(.22,.3,.6)*on*.035*mix(.5, step(.5, hash2(floor(vec2((x+5.5)/2.2*2., s/4.5)))), near(25., 80.));
        // twin edge rails
        float e = ax - 5.75; c += mix(uA,vec3(1.),.35)*line(e,.06)*.9 + uA*exp(-abs(e)*2.4)*.22*(1.+uBeat*.2);
        // pulses racing ahead of the player on every beat
        float pz = fract(s/150. - uTime*1.6); c += uB*smoothstep(.8,1.,pz)*line(e,.2)*.5*near(30., 120.);
        // light pool beneath the craft
        c += uA*exp(-pow((x-uPlayer)*.75,2.) - pow((vW.z-.4)*.38,2.))*.38;
        // open ground
        if(ax > 5.7){
          float far = smoothstep(150.,20.,ax);
          float q = near(15., 75.);   // ground detail settles to a flat tone before it can shimmer
          if(uStyle < .5) c += uB*(line(abs(fract(x/12.)-.5)*12.-6.,.05)+line(abs(fract(s/24.)-.5)*24.-12.,.07))*.14*far;
          else if(uStyle < 1.5) c += uB*line(abs(fract(s/12.)-.5)*12.-6.,.12)*.3*far*near(40.,150.) + uC*line(abs(fract(x/4.)-.5)*4.-2.,.03)*.3;
          else if(uStyle < 2.5) c += uC*pow(noise(vec2(x*.16, s*.07)+uTime*.12),4.)*.55*far;
          else if(uStyle < 3.5) c += uA*line(abs(fract((x + s*.5)/16.)-.5)*16.-8.,.04)*.35*far;
          else {
            vec3 g; float n = mix(.5, noise(vec2(x*.5, s*.22)), q), w = noise(vec2(x*.08, s*.03));
            if(uStyle < 4.5){ float shore = -15. - 3.*noise(vec2(s*.045, 1.)) - .7*sin(uTime*.9 + s*.02); g = vec3(.30,.185,.105)*(.75+.4*n);
              if(x < shore){ float sw = mix(.5, noise(vec2(x*.35 + uTime*.5, s*.16 - uTime*.4)), q); g = mix(vec3(.055,.12,.17), vec3(.40,.17,.11), .35 + .35*sw); }
              g += vec3(.5,.45,.4)*smoothstep(1.2,.1,abs(x - shore))*.6; }
            else if(uStyle < 5.5){ float ca = 1. - abs(noise(vec2(x*.45, s*.3) + uTime*.35)*2. - 1.); g = vec3(.075,.165,.17)*(.8+.3*n) + vec3(.10,.26,.26)*pow(ca,5.)*q; }
            else if(uStyle < 6.5) g = vec3(.37,.195,.085)*(.78 + .3*mix(.5, .5+.5*sin(s*.8 + x*.5 + w*14.), near(10.,55.)) + .18*w);
            else if(uStyle < 7.5) g = vec3(.36,.44,.55)*(.82 + .26*w + .1*n);
            else if(uStyle < 8.5){ float k = step(.5, fract(x/14.)) + step(.5, fract(s/28.)); g = mix(vec3(.16,.34,.27), vec3(.36,.33,.20), mix(.5, abs(k-1.), near(60.,150.)))*.9; }
            else if(uStyle < 9.5) g = vec3(.022,.042,.026)*(.6+.8*n) + vec3(.05,.09,.06)*smoothstep(.35,.9,noise(vec2(x*.07+uTime*.1, s*.04)))*1.1;
            else if(uStyle < 10.5){ float cr = abs(noise(vec2(x*.17, s*.11))*2.-1.); g = vec3(.028,.018,.018)*(.6+.8*n) + vec3(1.,.24,.02)*(smoothstep(.16,.0,cr)*.85 + smoothstep(.5,0.,cr)*.07)*(.85+.15*sin(uTime*1.2+w*9.)); }
            else if(uStyle < 11.5) g = vec3(.050,.095,.026)*(.6+.75*n) + vec3(.03,.03,.005)*w;
            else if(uStyle < 12.5) g = mix(vec3(.035,.05,.10), vec3(.10,.12,.18), smoothstep(.3,.8,noise(vec2(x*.06+uTime*.05, s*.03))))*(.85+.2*n);
            else if(uStyle < 13.5){ float cr = abs(noise(vec2(x*.09, s*.06))*2.-1.); g = vec3(.085,.085,.10)*(.7+.5*n) - vec3(.06)*smoothstep(.12,.0,cr) + vec3(.06)*smoothstep(.2,.12,cr)*smoothstep(.0,.12,cr); }
            else if(uStyle < 14.5) g = vec3(.09,.15,.07)*(.7+.5*n) + vec3(.55,.22,.32)*smoothstep(.78,.86,noise(vec2(x*1.3, s*.9)))*q;
            else if(uStyle < 15.5){ float pl = max(line(abs(fract(x/6.)-.5)*6.-3.,.06), line(abs(fract(s/9.)-.5)*9.-4.5,.06)); g = vec3(.085,.06,.05)*(.6+.8*n) + vec3(.16,.07,.02)*smoothstep(.6,.9,w) - vec3(.03)*pl; }
            else if(uStyle < 16.5) g = vec3(.03,.05,.035)*(.6+.8*n) + vec3(.03,.04,.05)*smoothstep(.4,.8,noise(vec2(x*.2 - uTime*1.5, s*.1)))*q; // wind-flattened grass
            else if(uStyle < 17.5) g = vec3(.34,.18,.06)*(.75+.35*n) + vec3(.1,.08,.02)*smoothstep(.5,.8,w); // dry red earth
            else if(uStyle < 18.5){ float k = step(.5, fract(x/8.)) + step(.5, fract(s/8.)); g = mix(vec3(.30,.20,.34), vec3(.16,.30,.33), mix(.5, abs(k-1.), near(60.,150.))); } // pastel checker tiles
            else { float ripple = noise(vec2(x*.3 + uTime*.2, s*.15)); g = vec3(.02,.045,.02)*(.6+.8*n) + vec3(.25,.6,.05)*smoothstep(.62,.8,ripple)*smoothstep(.4,.7,w)*q*.6; } // toxic water
            c = c*.4 + g + uA*exp(-abs(e)*2.4)*.12;
          }
        }
        // overdrive turns the road into a live conductor
        float vein = smoothstep(.72,.98,noise(vec2(x*1.5, s*.16 - uTime*9.)));
        c += mix(uA,vec3(1.),.5)*vein*on*uOD*.9;
        // personal-best line
        if(uPB > 0.){ float b = s - uPB; c += vec3(1.,.95,1.)*(smoothstep(.9,.7,abs(b)) + exp(-abs(b)*.35)*.35)*smoothstep(6.,5.6,ax)*step(.35,fract(x*1.2+.2)+step(.8,-abs(b)+1.6))*1.6; }
        // the narrow bridge: past the middle three lanes the road falls away into a glowing drop
        float dz = -vW.z, br = smoothstep(uBridge.x - 4., uBridge.x, dz)*smoothstep(uBridge.y + 4., uBridge.y, dz), ex = ax - 3.4;
        if(br > 0.){
          vec3 ab = uFog*.06 + uA*exp(-max(ex, 0.)*.7)*.08 + uB*pow(noise(vec2(x*.04, s*.015 - uTime*.08)), 3.)*.12*smoothstep(0., 8., ex);
          ab += uA*line(abs(fract(s/7.) - .5)*7. - 3.5, .1)*step(0., ex)*step(ex, 1.1)*.5;   // the girders under the span
          c = mix(c, ab, br*step(0., ex));
          c += br*(mix(uA, vec3(1.), .35)*line(ex, .06)*1.2 + uA*exp(-abs(ex)*2.6)*.3*(1. + uBeat*.3)); // its rails
        }
        float f = exp(-vDepth*vDepth/55225.);
        float alpha = mix(1., mix(.93,.98,smoothstep(20.,120.,vDepth)), uGloss);
        if(uStyle > 3.5 && ax > 5.7) alpha = 1.; if(br*step(0., ex) > .5) alpha = 1.;
        float dk = (1. - uDark*.9)*(1. - uGloom*.5)*(1. - uHC*.55); c *= mix(dk, 1., br)*uGrade; // in a blackout only the rails still glow
        c += uDark*(mix(uA,vec3(1.),.35)*line(ax - 5.75, .06)*.8);
        gl_FragColor = vec4(mix(uFog*dk*uGrade, c, f), mix(1., alpha, f));
      }`,
  }, { reflect: false, order: 0 });
  return { mesh: m, u };
}

// ---- speed lines -----------------------------------------------------------
function makeStreaks(scene, n) {
  const q = new THREE.PlaneGeometry(1, 1), inst = new Instances(q, { i0: 4 }, n, false), r = new RNG(4);
  for (let i = 0; i < n; i++) { const a = r.range(-0.25, Math.PI + 0.25), d = r.range(6.5, 26); inst.set('i0', i, Math.cos(a) * d, Math.max(0.3, Math.sin(a) * d * 0.7 + 0.6), r.range(0, 260), r.next()); }
  inst.n = n; inst.commit();
  const len = { value: 4 }, amt = { value: 0 };
  addMesh(scene, inst.geo, {
    uniforms: { uLen: len, uAmt: amt }, ...ADD, side: THREE.DoubleSide,
    vs: /* glsl */ `attribute vec4 i0; uniform float uLen; varying vec2 vU; varying float vS;
      void main(){ vU = uv; vS = i0.w; float z = mod(i0.z + uDist*(1.15 + i0.w*.5), 260.) - 240.;
        vec2 side = normalize(vec2(-i0.y + 1.5, i0.x)); vec3 w = vec3(i0.xy + side*position.x*(.025 + .03*i0.w), z + position.y*uLen*(.5 + i0.w));
        gl_Position = place(w); }`,
    fs: /* glsl */ `varying vec2 vU; varying float vS; uniform float uAmt;
      void main(){ float a = smoothstep(0.,.5,vU.y)*smoothstep(1.,.5,vU.y)*smoothstep(200.,60.,vDepth);
        vec3 c = vS < .55 ? uA : (vS < .85 ? vec3(.9,.95,1.) : uB); gl_FragColor = vec4(c*a*uAmt*(.35+uOD*1.1), 1.); }`,
  }, { reflect: false, order: 6 });
  return { len, amt };
}

// ---- drifting particles: snow, embers, bubbles, dust, fireflies ----------------
function makeAir(scene, n) {
  const inst = new Instances(new THREE.PlaneGeometry(1, 1), { i0: 4 }, n, false), r = new RNG(8);
  for (let i = 0; i < n; i++) inst.set('i0', i, r.next(), r.next(), r.next(), r.next());
  inst.n = n; inst.commit();
  const u = { uTint: { value: new THREE.Color() }, uAir: { value: new THREE.Vector4() }, uRing: { value: 0 } }; // uAir: size, fall, drift, alpha
  const mesh = addMesh(scene, inst.geo, {
    uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vs: /* glsl */ `attribute vec4 i0; uniform vec4 uAir; varying vec2 vU; varying float vA;
      void main(){ vU = uv*2.-1.; float z = mod(i0.z*130. + uDist*.85, 130.) - 122., k = .6 + i0.w*.8;
        vec3 w = vec3(mod(i0.x*90. + uTime*uAir.z*k, 90.) - 45. + sin(uTime*1.1 + i0.w*40.)*.6, mod(i0.y*26. - uTime*uAir.y*k, 26.), z);
        w.x += (w.x < 0. ? -6.2 : 6.2)*smoothstep(8.,0.,abs(w.x));           // keep the racing line clear
        vA = smoothstep(122.,70.,-z)*smoothstep(-2.,10.,-z)*smoothstep(0.,2.,w.y)*smoothstep(26.,20.,w.y);
        vec3 e = normalize(cross(vec3(0.,1.,0.), cameraPosition - w)); float sz = max(uAir.x*k, -z*.0022);
        gl_Position = place(w + e*position.x*sz*2. + vec3(0.,position.y*sz*2.,0.)); }`,
    fs: /* glsl */ `varying vec2 vU; varying float vA; uniform vec3 uTint; uniform vec4 uAir; uniform float uRing;
      void main(){ float r = length(vU), a = mix(smoothstep(1.,.2,r), smoothstep(.3,.1,abs(r-.7)) + .15*step(r,.7), uRing); gl_FragColor = vec4(uTint, a*vA*uAir.w*(1.-uOD*.5)); }`,
  }, { reflect: false, order: 6 });
  return { mesh, u };
}

// ---- scenery -----------------------------------------------------------------
// Instanced, faceted shapes with neon trim. kind: 0 tower, 1 neon strut, 2 facade sign, 3 slab.
const SCENE_FS = /* glsl */ `
  varying vec3 vP, vS, vN; varying vec4 vI;
  void main(){
    // Clamped because MSAA can sample just outside a face, where the glow terms would explode into white specks.
    vec3 p = clamp(vP, -.5, .5)*vS, e3 = vS*.5 - abs(p), n = abs(vN); float kind = vI.x, seed = vI.y;
    // Anything repeating along the direction of travel strobes at speed, so side walls carry long flowing strips instead.
    float e = n.x > .5 ? min(e3.y, e3.z*2.5 + .12) : (n.y > .5 ? e3.x : min(e3.x,e3.y));
    vec2 f = n.x > .5 ? p.zy : (n.y > .5 ? p.xz : p.xy);
    vec3 tint = seed < .45 ? uA : (seed < .8 ? uB : uC);
    float aa = .02 + vDepth*.0011, h = p.y/vS.y + .5;
    vec3 c = uFog*.35;
    if(kind < .5){
      vec2 g = f/vec2(n.x > .5 ? 14. : 1.5, 2.1), id = floor(g), q = fract(g);
      float r = hash2(id + seed*71.), lit = step(.64, r);
      float win = smoothstep(.1,.16,q.x)*smoothstep(.9,.84,q.x)*smoothstep(.22,.3,q.y)*smoothstep(.8,.72,q.y);
      float far = smoothstep(25.,85.,vDepth); win = mix(win, .34, far); lit = mix(lit, .36, far); r = mix(r, .80, far);
      c += mix(tint, vec3(.8,.9,1.), .25*r)*win*lit*(.10 + .55*pow(r,12.))*(.45 + .55*smoothstep(8.,70.,vDepth))*step(n.y,.5);
      float band = smoothstep(.012,0.,abs(fract(h*(1.+floor(seed*3.)) - uTime*.07 - seed*5.) - .5));
      c += tint*band*1.1*step(n.y,.5)*near(50., 140.);
      c += tint*(smoothstep(.07+aa,.0,e)*1.15 + exp(-e*1.8)*.07)*(.35 + .65*smoothstep(.2,1.,h));
      c += tint*exp(-h*vS.y*.16)*.10;
    } else if(kind < 1.5){
      c = mix(tint, vec3(1.), .12)*(.85 + .2*uBeat + uOD*1.2)*vI.z;
    } else if(kind < 2.5){
      float bar = step(.35, hash2(vec2(floor(f.y*1.6), seed)));
      c = tint*(.35 + mix(.75, bar*1.2, near(40., 120.)))*(.85 + .15*sin(uTime*1.1 + seed*40.)) + tint*smoothstep(.12,0.,e)*1.6;
    } else {
      c = vec3(.004) + tint*(smoothstep(.05+aa,0.,e)*1.1*near(60., 220.) + exp(-e*2.2)*.05) + tint*smoothstep(.03+aa,0.,abs(fract(p.y/6.+seed)-.5)*6.)*.12;
    }
    c = mix(vec3(dot(c, vec3(.3,.5,.2))), c, .62)*(kind > .5 && kind < 1.5 ? .34 : .40);
    gl_FragColor = vec4(fog(c, 255.), 1.);
  }`;
const SCENE_VS = SCROLL + /* glsl */ `
  attribute vec4 iPos, iInfo; attribute vec3 iSize; varying vec3 vP, vS, vN; varying vec4 vI;
  void main(){ float sz = scroll(iPos.z), thin = iInfo.x > .5 && iInfo.x < 1.5 ? max(0., -sz)*.0034 : 0.;
    vec3 size = max(iSize, vec3(thin)); vI = iInfo; vI.z = min(1., (min(iSize.x, iSize.y) + .02)/max(min(size.x, size.y), .01)); // thin lights keep at least a pixel of width, dimmed to match
    vP = position; vS = size; vN = normal; float a = iPos.w, c = cos(a), s = sin(a);
    vec3 q = position*size; q.xy = mat2(c,s,-s,c)*q.xy;
    gl_Position = place(vec3(iPos.xy, 0.) + vec3(q.xy, q.z + sz)); }`;

function boxes(parent, loop, list) { // list of [x, y, z, rot, w, h, d, kind, seed]
  const inst = new Instances(box, { iPos: 4, iSize: 3, iInfo: 4 }, list.length, false);
  list.forEach((b, i) => { inst.set('iPos', i, b[0], b[1], b[2], b[3]); inst.set('iSize', i, b[4], b[5], b[6]); inst.set('iInfo', i, b[7], b[8], 0, 0); });
  inst.n = list.length; inst.commit();
  addMesh(parent, inst.geo, { uniforms: { uLoop: { value: loop } }, vs: SCENE_VS, fs: SCENE_FS }, { order: 1 });
}

const CRYSTAL = {
  vs: SCROLL + /* glsl */ `attribute vec4 iPos, iInfo; attribute vec3 iSize, bary; varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vB = bary; vSeed = iInfo.y; vH = position.y; float t = iPos.w + uTime*iInfo.z, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
      vec3 q = position*iSize; q.xz = m*q.xz; float k = iInfo.w, ck = cos(k), sk = sin(k); q.xy = mat2(ck,sk,-sk,ck)*q.xy;
      vN = normal; vN.xz = m*vN.xz; gl_Position = place(vec3(iPos.x, iPos.y + sin(uTime*.7 + iInfo.y*30.)*.6, scroll(iPos.z)) + q); }`,
  fs: /* glsl */ `varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vec3 tint = vSeed < .4 ? uA : (vSeed < .75 ? uB : uC); vec3 w = fwidth(vB); vec3 l = smoothstep(vec3(0.), w*1.6 + .012, vB);
      float e = mix(.3, 1. - min(l.x, min(l.y, l.z)), near(40., 130.)); float li = .5 + .5*dot(normalize(vN), normalize(vec3(.5,.7,.6)));
      vec3 c = tint*(.05 + .42*li*li*li) + uC*.07*(1.-li) + mix(tint,vec3(1.),.35)*e*1.2 + tint*smoothstep(.5,0.,abs(vH))*.12*(1.+uBeat*.3);
      c = mix(vec3(dot(c, vec3(.3,.5,.2))), c, .65)*.45; gl_FragColor = vec4(fog(c, 255.), 1.); }`,
};

const BUILD = {
  meridian(g) {
    const r = new RNG(11), L = 640, list = [];
    for (let i = 0; i < 210; i++) {
      const side = i % 2 ? 1 : -1, row = r.weighted([[0, 3], [1, 3], [2, 2]]);
      const w = r.range(6, 13), d = r.range(8, 20), h = [r.range(8, 26), r.range(22, 58), r.range(50, 125)][row];
      const x = side * ([r.range(17, 24), r.range(34, 52), r.range(66, 120)][row] + w / 2), z = (i / 210) * L + r.range(-6, 6), seed = r.next();
      list.push([x, h / 2, z, 0, w, h, d, 0, seed]);
      if (row && r.chance(0.35)) list.push([x, h + 3.5, z, 0, 0.35, 7, 0.35, 1, seed]);
      if (row < 2 && r.chance(0.4)) list.push([x - side * (w / 2 + 0.5), h * r.range(0.4, 0.75), z, 0, 0.7, h * 0.3, 2.6, 2, r.next()]);
    }
    for (let z = 0; z < L; z += 160) for (const [x, y, rot, w, h] of [[-10.5, 5.5, 0.16, 0.45, 12], [10.5, 5.5, -0.16, 0.45, 12], [0, 11.6, 0, 18.4, 0.45], [0, 12.6, 0, 13, 0.16]]) list.push([x, y, z, rot, w, h, 0.5, 1, z % 320 ? 0.1 : 0.6]);
    for (let z = 0; z < L; z += 16) for (const s of [-1, 1]) list.push([s * 8.2, 0.9, z, 0, 0.12, 1.8, 0.12, 1, z % 64 ? 0.1 : 0.6]);
    boxes(g, L, list);
  },
  hexcore(g) {
    const r = new RNG(23), L = 480, list = [], R = 15;
    for (let z = 0; z < L; z += 24) {
      const main = z % 96 === 0;
      for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3 + Math.PI / 2, x = Math.cos(a) * R, y = 5.5 + Math.sin(a) * R;
        list.push([x, y, z, a + Math.PI / 2, R * 1.16, main ? 0.34 : 0.16, main ? 0.6 : 0.2, 1, main ? 0.6 : 0.1]);
        if (k !== 3) for (let j = -1; j <= 1; j++) if (r.chance(0.8)) { const t = a + Math.PI / 2; list.push([x * 1.1 + Math.cos(t) * j * 5.6, y + Math.sin(a) * 1.5 + Math.sin(t) * j * 5.6, z + 12, t, 5.2, r.range(0.5, 2), 21, 3, r.next()]); }
      }
    }
    for (let z = 0; z < L; z += 12) for (const s of [-1, 1]) list.push([s * 8.4, 0.35, z, 0, 0.3, 0.7, 5, 1, z % 48 ? 0.9 : 0.6]);
    boxes(g, L, list);
  },
  prism(g) {
    const r = new RNG(31), L = 600, n = 190, inst = new Instances(faceted(new THREE.OctahedronGeometry(1)), { iPos: 4, iSize: 3, iInfo: 4 }, n, false);
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1, big = r.chance(0.3), w = big ? r.range(4, 10) : r.range(0.7, 2.6), h = w * r.range(1.8, 4.2), up = !big && r.chance(0.35);
      inst.set('iPos', i, side * (big ? r.range(26, 95) : r.range(11, 40)), up ? r.range(9, 30) : h * r.range(0.25, 0.8), (i / n) * L, r.next() * 6);
      inst.set('iSize', i, w, h, w); inst.set('iInfo', i, 0, r.next(), up ? r.range(-0.8, 0.8) : 0, r.range(-0.35, 0.35));
    }
    inst.n = n; inst.commit();
    addMesh(g, inst.geo, { uniforms: { uLoop: { value: L } }, ...CRYSTAL }, { order: 1 });
    const list = [];
    for (let z = 0; z < L; z += 150) for (const s of [-1, 1]) list.push([s * 6.3, 8.2, z, s * 0.65, 0.3, 19, 0.3, 1, 0.1], [s * 4.6, 14, z + 3, s * 0.65, 0.14, 12, 0.14, 1, 0.6]);
    for (let z = 0; z < L; z += 15) for (const s of [-1, 1]) list.push([s * 7.6, 0.5, z, 0.78, 0.42, 0.42, 0.42, 1, 0.9]);
    boxes(g, L, list);
  },
  blackline(g) {
    const r = new RNG(47), L = 600, list = [];
    for (let i = 0; i < 150; i++) {
      const side = i % 2 ? 1 : -1, h = r.range(10, 80), w = r.range(1.2, 3);
      list.push([side * r.range(13, 80), h / 2 - 2, (i / 150) * L, r.chance(0.2) ? side * 0.3 : 0, w, h, r.range(8, 26), 3, r.chance(0.07) ? 0.6 : 0.1]);
    }
    for (let z = 0; z < L; z += 50) {
      const t = z % 200 === 0, w = t ? 12 : 10, s = t ? 0.6 : 0.1;
      list.push([-w, 7, z, 0, 0.14, 14, 0.14, 1, s], [w, 7, z, 0, 0.14, 14, 0.14, 1, s], [0, 14, z, 0, w * 2, 0.14, 0.14, 1, s]);
    }
    boxes(g, L, list);
  },
  ...BUILD_PAINTED,
};

export class Environment {
  constructor(scene) {
    this.scene = scene;
    this.sky = makeSky(scene); this.floor = makeFloor(scene); this.streaks = makeStreaks(scene, 160); this.air = makeAir(scene, 420);
    this.groups = {}; this.id = null; this.target = look('meridian'); this.curveT = 0;
    for (const id in BUILD) { const g = this.groups[id] = new THREE.Group(); BUILD[id](g); g.visible = false; scene.add(g); } // all built up front: portals must not hitch
  }
  set(id) {
    if (this.id === id && (this.variants?.[id] || null) === this.variant) return;
    if (this.id) this.groups[this.id].visible = false;
    this.id = id; this.groups[id].visible = true; this.variant = this.variants?.[id] || null; this.target = look(id);
    if (this.variant === 'neon') { const t = this.target; this.target = { ...t, a: t.c.clone(), b: t.a.clone(), c: t.b.clone(), fog: t.fog.clone().multiplyScalar(0.55) }; } // NEON: the palette turned round
    const e = ENVIRONMENTS[id]; let air = e.air;
    this.sky.value = e.sky; this.floor.u.uStyle.value = e.sky;
    if (e.sun) { U.uSun.value.set(...e.sun[0]).normalize(); U.uSunC.value.setRGB(...e.sun[1]); U.uAmb.value.setRGB(...e.sun[2]); }
    const snow = this.season === 'snow' && id === 'meridian' ? { color: [0.92, 0.96, 1], size: 0.085, fall: 2.4, drift: 1.4, alpha: 0.95 } : null; // December snow on Meridian
    air = snow || air;
    this.air.mesh.visible = !!air;
    if (air) { this.air.u.uTint.value.setRGB(...air.color); this.air.u.uAir.value.set(air.size, air.fall, air.drift, air.alpha); this.air.u.uRing.value = air.ring || 0; }
    this.snap();
  }
  snap() { for (const [u, k] of [['uA', 'a'], ['uB', 'b'], ['uC', 'c'], ['uFog', 'fog']]) U[u].value.copy(this.target[k]); }
  update(dt, { od, odPal, speed, playerX, curve, bend = 1 }) {
    for (const [u, k] of [['uA', 'a'], ['uB', 'b'], ['uC', 'c'], ['uFog', 'fog']]) {
      const c = U[u].value, t = this.target[k], s = 1 - Math.exp(-dt * (od > 0.5 ? 9 : 2.5));
      if (odPal && od > 0.02) { tmp.copy(t).lerp(odPal[k], Math.min(1, od * 1.1)); c.lerp(tmp, s); } else c.lerp(t, s);
    }
    this.curveT += dt * 0.12 * curve * (0.7 + bend * 0.3);
    const cv = U.uCurve.value, t = this.curveT;
    cv.x = damp(cv.x, (Math.sin(t * 2.1) + Math.sin(t * 1.27 + 1)) * 0.00022 * curve * bend, 2, dt);
    cv.y = damp(cv.y, (-0.00016 + Math.sin(t * 1.7) * 0.00013 * bend) * curve, 2, dt);
    this.floor.u.uPlayer.value = playerX;
    this.streaks.len.value = 2 + speed * 9 + od * 12; this.streaks.amt.value = Math.max(0, speed * 0.8 - 0.15) + od * 0.7;
  }
}
const tmp = new THREE.Color();
