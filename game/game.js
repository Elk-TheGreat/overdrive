/*! OVERDRIVE (c) 2026 Elk-TheGreat. All rights reserved. See LICENSE.
 * Includes three.js, https://threejs.org
 * The MIT License
 * 
 * Copyright © 2010-2026 three.js authors
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */
(()=>{var yt=s=>(s-2)*2.2;var dt={halfW:.5,halfLen:.7,height:1,slideHeight:.5,jumpHeight:2.4,jumpTime:.62,slideTime:.58,laneSharpness:27,mouseSharpness:32,jumpBuffer:.2,edgeGrace:.34};dt.gravity=8*dt.jumpHeight/dt.jumpTime**2;dt.jumpVel=4*dt.jumpHeight/dt.jumpTime;var vc=340,ui={metre:2,orb:50,prism:600,near:250,smash:200,perfect:1500,portal:1e3,discover:2500,pad:300,event:3e3,strike:800,boss:25e3},Yn={orb:1.5,prism:15,near:6,perfect:12,dodge:.6},Kn=[0,12,30,60,105,170,260,380],zs=4,Ri={time:6,maxTime:11,speed:1.42,orbExtend:.05,smashExtend:.14,grace:1.3,orbValue:3},di={classic:{id:"classic",name:"CLASSIC",tag:"Endless. Faster every second.",v0:44,vMax:108,vLen:4600,diffOffset:0,diffLen:4600,startEnergy:50,shield:1,regen:16,lethal:!0},time:{id:"time",name:"TIME ATTACK",tag:"75 seconds. Every hit costs five.",v0:56,vMax:108,vLen:4200,diffOffset:500,diffLen:4600,startEnergy:60,shield:0,regen:0,lethal:!1,limit:75,hitPenalty:5},zen:{id:"zen",name:"ZEN",tag:"Nothing can stop you. Just flow.",v0:46,vMax:60,vLen:6e3,diffOffset:0,diffLen:3e4,gapScale:1.45,zen:!0,startEnergy:40,shield:0,regen:0,lethal:!1},daily:{id:"daily",name:"DAILY CHALLENGE",tag:"One course a day, the same for everyone.",v0:50,vMax:108,vLen:4300,diffOffset:350,diffLen:4400,startEnergy:50,shield:1,regen:0,lethal:!0},weekly:{id:"weekly",name:"WEEKLY GAUNTLET",tag:"One long, hard course a week, the same for everyone.",v0:52,vMax:114,vLen:3800,diffOffset:1400,diffLen:4e3,startEnergy:50,shield:1,regen:30,lethal:!0,gapScale:.96}},xc=["classic","time","zen","daily","weekly"],ms=[3e3,6e3,9e3],Ir=["BRONZE","SILVER","GOLD"],Hs=[400,900,1800],yc=s=>ms.filter(e=>s>=e).length,Zn=(s=new Date)=>{let e=new Date(Date.UTC(s.getUTCFullYear(),s.getUTCMonth(),s.getUTCDate())),t=e.getUTCDay()||7;e.setUTCDate(e.getUTCDate()+4-t);let i=Math.ceil(((e-Date.UTC(e.getUTCFullYear(),0,1))/864e5+1)/7);return`${e.getUTCFullYear()}-W${String(i).padStart(2,"0")}`},Lr=[{id:"surge",name:"SURGE",desc:"Everything runs 10% faster",apply:s=>{s.v0*=1.1,s.vMax*=1.08}},{id:"reactor",name:"REACTOR",desc:"Energy charges twice as fast",apply:s=>{s.energyMul=2}},{id:"swarm",name:"SWARM",desc:"Starts deep in the difficulty curve",apply:s=>{s.diffOffset=1600}},{id:"glass",name:"GLASS",desc:"No shield. Near misses pay double",apply:s=>{s.shield=0,s.nearMul=2}},{id:"static",name:"STATIC",desc:"Moving hazards from the first second",apply:s=>{s.early=!0,s.diffOffset=900}}],Wt={easy:{id:"easy",name:"EASY",tag:"Slower, roomier, three shields that recharge.",speed:.86,gap:1.22,diff:-500,shield:3,regen:9},medium:{id:"medium",name:"MEDIUM",tag:"The course as designed. One shield.",speed:1,gap:1,diff:0,shield:1,regen:16},hard:{id:"hard",name:"HARD",tag:"Faster and denser. No shield.",speed:1.12,gap:.92,diff:1300,shield:0,regen:0}},pn=["easy","medium","hard"],ut=(s,e,t,i,n,r,a=null)=>({name:s,world:e,len:t,at:i,phrases:n,intro:r,boss:a}),Bs=(s,e,t,i,n,r,a=null)=>({...ut(s,e[0],t,i,n,r,a),route:e,legs:e.slice(1).map((o,l)=>Math.round(t*(l+1)/e.length))}),xt=[ut("FIRST LIGHT","meridian",1300,0,["scatter","hurdles","ducks"],"Go around magenta, jump cyan, slide under violet"),ut("LOW TIDE","coast",1500,150,["scatter","hurdles","ducks","pits","weave"],"New: pits. Jump the cyan-rimmed gaps"),ut("UNDERTOW","reef",1700,300,["scatter","weave","movers","corridor","pits"],"Movers drift, then lock into their lane"),ut("SANDSTORM","dune",1900,500,["scatter","popups","needle","pits","hurdles"],"Pop-ups rise from the road. Read the floor"),ut("WHITEOUT","frost",2100,700,["weave","shifters","slalom","drops","ducks"],"New: drops. Blocks fall from the sky"),ut("SUGAR CRASH","candy",2600,900,["mixed","crushers","scatter","hurdles","popups"],"Boss: the Warden. Grab the gold cores to strike",0),ut("NIGHT SHIFT","haunt",2500,1100,["drops","squeeze","popups","corridor","shifters"],"The road closes in. Keep calm"),ut("MELTDOWN","caldera",2700,1400,["pits","crushers","needle","movers","mixed"],"Everything moves. Trust the telegraphs"),ut("OVERGROWN","canopy",2900,1700,["slalom","drops","weave","corridor","crushers","pits"],"Long weaves through the jungle"),ut("CORE BREACH","hexcore",3100,2e3,["movers","shifters","needle","squeeze","crushers","popups"],"Tight gaps at speed"),ut("REFRACTION","prism",3400,2400,["mixed","slalom","drops","pits","shifters","gauntlet"],"Every hazard, mixed"),ut("THE LINE","blackline",3800,2900,["gauntlet","needle","crushers","drops","pits","squeeze","movers"],"Boss: the Juggernaut. The end of circuit one",1),ut("SKY HIGH","cloud",3e3,1800,["weave","pits","drops","slalom","hurdles","lasers"],"New: laser sweeps. Jump the cyan beams"),ut("LOW GRAVITY","lunar",3200,2e3,["hurdles","pits","shifters","needle","lasers","rollers"],"New: rollers rush in at double speed"),ut("PETAL STORM","sakura",3300,2200,["slalom","ducks","popups","corridor","pendulums","drops"],"New: wrecking balls swing, then hang still. Boss: the Manta",3),ut("SCRAP HEAP","rust",3400,2400,["crushers","squeeze","rollers","drops","pendulums","pits"],"The yard closes in from both sides"),ut("NEON RERUN","meridian",3500,2600,["needle","scatter","movers","shifters","gauntlet"],"Back where it started. Faster"),ut("RIPTIDE","coast",3500,2700,["weave","pits","crushers","slalom","popups","hurdles","rollers"],"Boss: the Hydra rises from the surf",2),ut("ABYSS","reef",3600,2800,["movers","squeeze","corridor","drops","needle"],"Deep water, tight walls"),ut("MIRAGE","dune",3600,2900,["popups","shifters","pits","lasers","crushers","rollers"],"Nothing stays where it was"),ut("AVALANCHE","frost",3700,3e3,["drops","slalom","ducks","needle","pendulums","gauntlet"],"The sky keeps falling. Boss: the Serpent",5),ut("DEAD OF NIGHT","haunt",3800,3100,["squeeze","shifters","popups","corridor","movers","drops"],"Read every telegraph"),ut("ERUPTION","caldera",4e3,3300,["gauntlet","crushers","pits","rollers","lasers","drops"],"Everything at once, at full heat"),ut("LIGHTSPEED","blackline",4400,3600,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums"],"Boss: the Colossus. The end of circuit two",4),ut("STORMCHASER","storm",3600,3e3,["lasers","drops","weave","needle","rollers","pits"],"Lightning drops blocks from the sky"),ut("GOLDEN PLAINS","savanna",3700,3100,["rollers","hurdles","slalom","pendulums","popups","corridor"],"The herd is running. Boss: the Behemoth",7),ut("MALL RAT","vapor",3800,3200,["shifters","popups","mixed","squeeze","lasers","ducks"],"Nothing in the mall stays put"),ut("BOG BLAST","swamp",3900,3300,["pits","movers","crushers","drops","weave","pendulums"],"Boss: the Bog King rises from the bayou",9),ut("SUPERCELL","storm",4200,3500,["gauntlet","lasers","drops","rollers","squeeze","needle","shifters"],"Boss: the Tempest. The storm at full strength",6),ut("LAST RESORT","vapor",4600,3800,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums","rollers"],"Boss: the Mainframe. The end of circuit three",8),Bs("WORLD TOUR",["meridian","coast","candy"],5e3,3e3,["scatter","weave","hurdles","popups","rollers","drops","needle"],"Three worlds, two gates, one run"),Bs("NIGHT AND DAY",["haunt","cloud","caldera"],5200,3200,["squeeze","pits","drops","lasers","shifters","crushers","corridor"],"Boss: the Manta, above the clouds",3),Bs("FAR SIDE",["lunar","prism","storm"],5400,3400,["hurdles","lasers","needle","slalom","shifters","drops","gauntlet"],"Moon, crystal, lightning"),Bs("WILD THINGS",["canopy","savanna","swamp"],5600,3600,["rollers","pendulums","pits","movers","crushers","weave","popups"],"Boss: the Serpent in the long grass",5),Bs("NEON DREAMS",["vapor","sakura","hexcore"],5800,3800,["shifters","popups","mixed","squeeze","pendulums","needle","lasers"],"Pastel, blossom, reactor"),Bs("GRAND FINALE",["rust","dune","frost","blackline"],6500,4e3,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums","rollers","movers"],"Four worlds. Boss: the Colossus. The very end",4)],Np=s=>Math.min(1,s/29),Ru=[[0,12],[12,24],[24,30],[30,36]],Op=[["rush",0],["boost",1],["surge",2],["corkscrew",3],["hyper",6],["bridge",8],["stampede",9],["blackout",12],["mirror",16],["flip",20]];function Ia(s,e){let t=s<24?s:23+(Math.min(s,30)-23)*.4+Math.max(0,s-30)*.25;return Cu(xt[s],e,Np(s),t,{id:"level",name:`LEVEL ${s+1}`,level:s})}function Cu(s,e,t,i,n){let r=Wt[e];return{...n,diff:e,length:s.len,phrases:s.phrases,boss:s.boss,heat:t,route:s.route,legs:s.legs,events:Op.filter(([,a])=>(n.level??99)>=a).map(([a])=>a),eventGap:760-330*t,v0:(44+i*1.6)*r.speed,vMax:(68+i*3.4)*r.speed,vLen:2600,diffOffset:Math.max(0,s.at+r.diff),diffLen:4600,gapScale:r.gap,startEnergy:40,shield:r.shield,regen:r.regen,lethal:!0}}var Pu=11,Up=[...new Set(xt.flatMap(s=>s.phrases))],kp=["gauntlet","squeeze"];function Fp(s,e,t){let i=e>>>0,n=()=>(i=Math.imul(i^i>>>15,2246822507)+2654435769>>>0)/4294967296,r=(u,d)=>{let f=[...u];for(let p=f.length-1;p>0;p--){let y=Math.floor(n()*(p+1));[f[p],f[y]]=[f[y],f[p]]}return f.slice(0,d)},a=r(t,3),o=Up.filter(u=>s>=3||!kp.includes(u)),l=Math.min(5200,3e3+s*200),c=s%3===2?Math.floor(n()*10):null;return{name:`REMIX ${s+1}`,world:a[0],len:l,phrases:r(o,6+Math.min(4,s>>1)),boss:c,route:a,legs:[Math.round(l/3),Math.round(l*2/3)],at:Math.min(4e3,1600+s*260)}}function Iu(s,e,t,i){let n=Fp(s,e,i);return{...Cu(n,t,Math.min(1,.45+s*.08),Math.min(26,14+s*1.5),{id:"remix",name:n.name,rank:s,remixSeed:e}),course:n}}var Pr={easy:{speed:.86,top:.88,gap:1.2,len:1.35,shield:3,regen:9,penalty:3,flux:.75},medium:{speed:1,top:1,gap:1,len:1,shield:1,regen:16,penalty:5,flux:1},hard:{speed:1.1,top:1.08,gap:.92,len:.8,shield:0,regen:0,penalty:8,flux:1.4,offset:900}},An=["classic","time"];function La(s,e="medium"){if(!An.includes(s.id)||!Pr[e])return s;let t=Pr[e];return s.diff=e,s.v0*=t.speed,s.vMax*=t.top,s.gapScale=(s.gapScale||1)*t.gap,s.diffLen*=t.len,s.diffOffset+=t.offset||0,s.lethal?(s.shield=t.shield,s.regen=t.regen):s.hitPenalty&&(s.hitPenalty=t.penalty,s.tag=`${s.limit} seconds. Every hit costs ${t.penalty}.`),s}var gs=(s,e)=>An.includes(s)&&e&&e!=="medium"?`${s}.${e}`:s,Lu=.7,Du=s=>7700+s*131,Xn=[{name:"IGNITION",adds:"Warp tunnel, hex gates and an energy aura"},{name:"ARC",adds:"Lightning crackles around your craft; every smash adds extra combo"},{name:"SHOCKWAVE",adds:"Launching OVERDRIVE blasts away every hazard in the next 45 m"},{name:"HELIX",adds:"Twin light spirals coil through the tunnel; energy is worth double"},{name:"SUPERNOVA",adds:"The tunnel burns in every colour, gates spin; smashes score double"},{name:"HYPERNOVA",adds:"Space twists around you; OVERDRIVE ends in a nova that clears 80 m"}],Da=[250,600,1200,2400,4500],Nu=[{id:"shield",name:"SHIELD CAPACITOR",desc:"Your shield recharges faster",show:s=>`${(16*(1-.08*s)).toFixed(1)} s recharge (Classic)`},{id:"magnet",name:"ORB MAGNET",desc:"Collect energy from further away",show:s=>`+${s*12}% pickup range`},{id:"core",name:"OVERDRIVE CORE",desc:"Every level makes OVERDRIVE longer and wilder",show:s=>`LV${s+1} ${Xn[s].name}, ${(6+s*.5).toFixed(1)} s`,next:s=>Xn[s+1]?.adds},{id:"charge",name:"PRE-CHARGE",desc:"Start every run with more energy",show:s=>`${Math.min(100,50+s*8)}% start (Classic)`},{id:"keeper",name:"COMBO KEEPER",desc:"Your combo waits longer before fading",show:s=>`${(4+s*.35).toFixed(2)} s window`}];function Dr(s,e={}){let t=i=>Math.max(0,Math.min(5,e[i]|0));return s.regen&&(s.regen*=1-.08*t("shield")),s.magnet=1+.12*t("magnet"),s.odTime=Ri.time+.5*t("core"),s.odTier=t("core"),s.odMax=Ri.maxTime+.8*t("core"),s.startEnergy=Math.min(100,s.startEnergy+8*t("charge")),s.comboTime=zs+.35*t("keeper"),s}var _c={vector:{name:"VECTOR",desc:"Balanced. Nothing to give up"},dart:{name:"DART",desc:"Lane changes 25% quicker; pickup range 10% smaller",lane:1.25,magnet:.9},manta:{name:"MANTA",desc:"Pickup range 25% wider; combo window 0.4 s shorter",magnet:1.25,combo:-.4},bulwark:{name:"BULWARK",desc:"Shield recharges 30% faster; OVERDRIVE 1 s shorter",regen:.7,od:-1},phantom:{name:"PHANTOM",desc:"Near misses pay 50% more score and energy; orbs charge 15% less",near:1.5,orbE:.85},comet:{name:"COMET",desc:"OVERDRIVE lasts 1.5 s longer; energy charges 10% slower",od:1.5,energy:.9}},Bp=["daily","weekly"];function Nr(s,e){let t=_c[e];return!t||Bp.includes(s.id)||(s.laneK=t.lane||1,s.magnet=(s.magnet||1)*(t.magnet||1),s.comboTime=(s.comboTime||zs)+(t.combo||0),s.regen&&t.regen&&(s.regen*=t.regen),t.od&&(s.odTime=(s.odTime||Ri.time)+t.od,s.odMax=(s.odMax||Ri.maxTime)+t.od),t.near&&(s.nearMul=(s.nearMul||1)*t.near,s.nearE=t.near),s.orbE=t.orbE||1,s.energyMul=(s.energyMul||1)*(t.energy||1)),s}var Ou=s=>Math.floor((s.score/2500+s.dist/45)*(s.mode==="zen"?.5:1)*(An.includes(s.mode)?Pr[s.diff||"medium"].flux:1)),Rn=(s=new Date)=>s.toISOString().slice(0,10),Gs=(s,e)=>s.v0+(s.vMax-s.v0)*(1-Math.exp(-e/s.vLen)),Uu=(s,e)=>1-Math.exp(-(e+s.diffOffset)/s.diffLen),vs=s=>s*9;function bc(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}var ct=class{constructor(e){this.a=e>>>0}next(){let e=this.a+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}weighted(e){let t=this.next()*e.reduce((i,n)=>i+n[1],0);for(let[i,n]of e)if((t-=n)<=0)return i;return e[e.length-1][0]}};var ku="overdrive.save.v1",Mc=()=>({settings:{quality:"high",dynamic:!0,bloom:.45,blur:0,shake:.5,flash:.6,fov:66,look:3,crt:!0,retro:!0,fps:!1,fullscreen:location.hash==="#app",master:.8,music:.75,sfx:.85,mouse:!1,sens:1,rumble:!0,cb:!1,calm:!1,speed:1,clips:!0,ghosts:!0},equipped:{paint:"stock",craft:"vector",kit:"stock",env:"meridian",trail:"ion",fx:"sparks",orb:"orb",od:"hyperlight"},history:[],killers:{},worldDist:{},mode:"classic",best:{},daily:{},weekly:{},ghosts:{},remix:{rank:0,best:0},ach:{},seen:[],envs:[],flux:0,up:{},levels:{},levelDiff:"medium",totals:{runs:0,time:0,dist:0,orbs:0,prisms:0,near:0,perfect:0,smashes:0,overdrives:0,hits:0,score:0,maxCombo:0,maxMult:1,maxSpeed:0,bestSmash:0,bestNearStreak:0}}),Na=class{constructor(){this.ok=!0;let e=Mc(),t=null;try{t=JSON.parse(localStorage.getItem(ku))}catch{}if(this.data=e,t&&typeof t=="object")for(let i in e)t[i]===void 0||t[i]===null||(e[i]=Array.isArray(e[i])?Array.isArray(t[i])?t[i]:e[i]:typeof e[i]=="object"?{...e[i],...t[i]}:t[i]);this.migrate(t)}migrate(e){if(e?.settings&&e.settings.look!==3){let t=Mc().settings;for(let i of e.settings.look===2?["blur","look","crt","retro"]:["bloom","blur","shake","flash","fov","look","crt","retro"])this.data.settings[i]=t[i];this.write()}}write(){try{localStorage.setItem(ku,JSON.stringify(this.data)),this.ok=!0}catch{this.ok=!1}}reset(){let e=this.data.settings;this.data=Mc(),this.data.settings=e,this.write()}};var Sc=["KeyA","ArrowLeft"],wc=["KeyD","ArrowRight"],zp=["Space","KeyW","ArrowUp"],Oa=["ShiftLeft","ShiftRight","KeyS","ArrowDown","ControlLeft"];var Ua=class{constructor(){this.held=new Set,this.dir=0,this.rep=0,this.sim=null,this.mouseOn=!1,this.sens=1,this.mx=0,this.onKey=()=>{},this.onOverdrive=()=>{},this.onMouseToggle=()=>{},addEventListener("keydown",e=>this.down(e)),addEventListener("keyup",e=>this.up(e.code)),addEventListener("blur",()=>this.clear()),addEventListener("contextmenu",e=>e.preventDefault()),addEventListener("mousemove",e=>{document.pointerLockElement?this.mx=Math.max(-1,Math.min(1,this.mx+e.movementX/innerWidth*3.2*this.sens)):this.mx=Math.max(-1,Math.min(1,(e.clientX/innerWidth*2-1)*1.7*this.sens)),this.sim&&this.mouseOn&&this.sim.setMouse(this.mx)}),addEventListener("mousedown",e=>{!this.sim||!this.mouseOn||(e.button===0?this.sim.jump():e.button===2?this.sim.slide():this.onOverdrive())}),addEventListener("mouseup",e=>{e.button===2&&this.sim&&this.sim.slideEnd()})}attach(e){this.sim=e,this.clear(),e&&this.mouseOn&&(this.mx=e.p.x/4.4)}clear(){this.held.clear(),this.dir=0,this.sim&&this.sim.slideEnd()}down(e){let t=e.code,i=this.sim;if(e.target?.matches?.("textarea")){t==="Escape"&&this.onKey(t,e);return}(/^(Arrow|Space|Tab|F1$|F3|Slash|Quote)/.test(t)||i&&t!=="F11"&&t!=="F12"&&!e.altKey)&&e.preventDefault(),!e.repeat&&(this.held.add(t),!this.onKey(t,e)&&i&&(Sc.includes(t)?this.steer(-1):wc.includes(t)?this.steer(1):zp.includes(t)?i.jump():Oa.includes(t)?i.slide():t==="KeyE"||t==="Enter"?this.onOverdrive():t==="KeyM"&&this.onMouseToggle()))}steer(e){this.dir=e,this.rep=.15,this.sim.move(e)}up(e){if(this.held.delete(e),!this.sim)return;Oa.includes(e)&&!Oa.some(n=>this.held.has(n))&&this.sim.slideEnd();let t=Sc.some(n=>this.held.has(n)),i=wc.some(n=>this.held.has(n));this.dir<0&&!t?(this.dir=i?1:0,this.rep=.15):this.dir>0&&!i&&(this.dir=t?-1:0,this.rep=.15)}poll(e){let t=[...navigator.getGamepads?.()||[]].find(h=>h&&h.connected)||null;if(this.pad=t,!t){this.padWas=null;return}let i=h=>!!t.buttons[h]?.pressed,n=t.axes[0]||0,r=t.axes[1]||0,a={L:i(14)||n<-.5,R:i(15)||n>.5,U:i(12)||r<-.6,D:i(13)||r>.6,A:i(0),B:i(1),O:i(2)||i(3)||i(5)||i(7),S:i(6),ST:i(9),BK:i(8)},o=this.padWas||a;this.padWas=a;let l=h=>a[h]&&!o[h];l("ST")&&this.onKey("Escape",{}),l("BK")&&this.onKey("KeyC",{});let c=this.sim;if(c){let h=a.L?-1:a.R?1:0;h!==this.padDir&&(this.padDir=h,h?this.steer(h):Sc.concat(wc).some(f=>this.held.has(f))||(this.dir=0)),(l("A")||l("U"))&&c.jump();let u=a.B||a.S||a.D,d=o.B||o.S||o.D;u&&!d?c.slide():!u&&d&&!Oa.some(f=>this.held.has(f))&&c.slideEnd(),l("O")&&this.onOverdrive()}else{this.padDir=0;let h=a.U?"ArrowUp":a.D?"ArrowDown":a.L?"ArrowLeft":a.R?"ArrowRight":null;h!==this.padNav?(this.padNav=h,this.navT=.38,h&&this.onKey(h,{})):h&&(this.navT-=e)<=0&&(this.navT=.11,this.onKey(h,{})),l("A")&&this.onKey("Enter",{}),l("B")&&this.onKey("Escape",{})}}pattern(e){if(!this.rumbleOn||!this.pad)return;let t=0;for(let[i,n,r=40]of e)setTimeout(()=>this.rumble(i,n),t),t+=n+r}rumble(e,t){this.rumbleOn&&this.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:Math.min(1,e),weakMagnitude:Math.min(1,e*1.4)})?.catch?.(()=>{})}update(e){this.sim&&this.dir&&(this.rep-=e)<=0&&(this.rep=.085,this.sim.move(this.dir))}};var zt=(s,e,t,i,n)=>({id:s,name:e,desc:t,genre:i,tint:n}),st=Object.fromEntries([zt("meridian","MERIDIAN","A midnight city under a dead star","PHONK","#19e3ff"),zt("coast","SOL COAST","Palms, surf and a sun that never sets","SYNTHWAVE","#ffa24a"),zt("reef","CORAL DEEP","The road runs along the sea bed","DRUM & BASS","#2fd6c8"),zt("dune","RED SANDS","Pyramids and ruins under two suns","DESERT TRAP","#e8b25c"),zt("frost","FROSTLINE","Snowbound pines beneath the peaks","TRANCE","#a9dcff"),zt("candy","SUGAR RUSH","Lollipops, gumdrops, no brakes","CHIPTUNE","#8dffb0"),zt("haunt","GRAVE SHIFT","Something is awake in the manor","ELECTRO SWING","#9be36a"),zt("caldera","CALDERA","Straight through the volcano","METAL","#ff7a2a"),zt("canopy","LOST CANOPY","Temples, giants and green light","TRIBAL HOUSE","#b6e04a"),zt("cloud","CLOUDREACH","Islands adrift above the clouds","EUROBEAT","#7fd8ff"),zt("lunar","TRANQUILITY","A moon base under a full Earth","SPACE DISCO","#c9d4ff"),zt("sakura","PETAL PASS","Shrines and blossom at dusk","CITY POP","#ff9ec8"),zt("rust","RUSTWORKS","Furnaces, cranes and scrap","BREAKBEAT","#ff9a3c"),zt("hexcore","HEXCORE","Inside the reactor shaft","TECHNO","#7d6bff"),zt("prism","PRISM VOID","Crystal shards, endless aurora","MELODIC PHONK","#b98cff"),zt("blackline","BLACKLINE","White light. Nothing else","DARK PHONK","#e6edff"),zt("storm","THUNDERHEAD","Wind farms under a living storm","DUBSTEP","#ffe14a"),zt("savanna","SUNSET PLAINS","Acacias, giants and a red sun","AFROBEAT","#ff8a3a"),zt("vapor","VAPOR MALL","Marble heads in a pastel dream","FUTURE FUNK","#ff9ee8"),zt("swamp","TOXIC BAYOU","Glowing water and leaking barrels","SWAMP ROCK","#9dff3a")].map(s=>[s.id,s])),Oi=Object.keys(st),Vs={secs:45,before:60,after:.75},ka=[];{let s=0,e=0;for(let t=1;t<=300;t++){for(;e<t*Vs.secs;)s+=Gs(di.classic,s)*.05,e+=.05;ka.push(Math.round(s))}}var Ws=s=>ka[Math.min(s,ka.length)-1],Fu=s=>{let e=s>>1,t=e?Ws(e):0,i=Ws(e+1);return t+(i-t)*(s%2?.68:.34)};function Bu(s,e,t){let i=Math.max(45,t*Vs.after),n=1;for(;n<ka.length&&Ws(n)+i<=s;)n++;let r=Ws(n);return s+e>r-Vs.before&&s<r+i?r+i:s}var Fa=class{constructor(e){this.rng=new ct((e^1592611294)>>>0),this.last=[]}draw(e,t=[e]){let i=Oi.map(n=>[n,this.rng.next()+(t.includes(n)?10:0)+(this.last.includes(n)?5:0)]);return this.last=i.filter(([n])=>n!==e).sort((n,r)=>n[1]-r[1]).slice(0,2).map(([n])=>n),this.last}};var mn=0,Ui=1,Jn=2,Tc=1.3,zu={L:Ui,J:Ui,G:Ui,Z:Ui,H:Jn,K:Jn},$s=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s));function Ur(s,e){return s.slideIn?e<=s.settle0?s.x:s.x+s.slideIn*$s((e-s.settle0)/(s.settle1-s.settle0)):!s.amp||e<=s.settle0?s.x:s.x+s.amp*Math.sin((e-s.settle0)*s.freq)*$s((e-s.settle0)/(s.settle1-s.settle0))}function za(s,e,t){if(s.type==="popup"){let i=1-$s((e-s.settle0)/(s.settle1-s.settle0));t.y0=s.y0,t.y1=s.y1*i-.05,t.k=i}else if(s.shift){let i=$s((e-s.settle0)/(s.settle1-s.settle0));t.y0=s.y0+s.shift*i,t.y1=s.y1+s.shift*i,t.k=1-i}else t.y0=s.y0,t.y1=s.y1,t.k=1;return t}var Ec={B:{type:"block",y0:0,y1:3.4,len:1.6},L:{type:"low",y0:0,y1:.95,len:.6},H:{type:"high",y0:.75,y1:3.6,len:.7},M:{type:"mover",y0:0,y1:2.6,len:1.8},P:{type:"popup",y0:0,y1:3.4,len:1.6},J:{type:"low",y0:0,y1:.95,len:.6,shift:2.6},K:{type:"high",y0:.75,y1:3.6,len:.7,shift:-.75},G:{type:"pit",y0:-3,y1:.2,len:6},C:{type:"crusher",y0:0,y1:3,len:1.5},D:{type:"drop",y0:0,y1:3.4,len:1.6,shift:12},R:{type:"roller",y0:0,y1:2.6,len:2.4,roll:1},W:{type:"pendulum",y0:.15,y1:3,len:2.2},Z:{type:"laser",y0:0,y1:.9,len:.4},S:{type:"strike",y0:0,y1:3.4,len:2.4,shift:16}},Hp="LHJKGZ",Hu=[["scatter",0,3,1],["hurdles",0,2,1],["ducks",250,2,1],["weave",700,2,2.2],["needle",800,1.5,2],["corridor",1e3,1.4,1.6],["movers",1200,1.5,2.4],["mixed",1300,1.5,3],["slalom",1700,1,2.4],["popups",1900,1,2.2],["squeeze",2200,.8,1.5],["shifters",2400,.8,2],["gauntlet",3e3,.5,4],["pits",900,1.2,1.8],["crushers",1500,1,2],["drops",1700,1,2],["lasers",1e3,1.2,1.8],["rollers",1300,1,2],["pendulums",1600,1,2]],Gp=["movers","popups","shifters","crushers","drops","rollers","pendulums"],Or=[{name:"THE WARDEN",attacks:["drops","lasers","drops","needle"],rage:["rollers","crushers","pendulums"]},{name:"THE JUGGERNAUT",attacks:["rollers","crushers","rollers","scatter"],rage:["lasers","drops","pendulums"]},{name:"THE HYDRA",attacks:["pendulums","popups","movers","pendulums"],rage:["crushers","rollers","drops"]},{name:"THE MANTA",attacks:["lasers","shifters","drops","lasers"],rage:["pits","rollers","movers"]},{name:"THE COLOSSUS",attacks:["crushers","pendulums","popups","crushers"],rage:["drops","rollers","lasers"]},{name:"THE SERPENT",attacks:["rollers","movers","lasers","weave"],rage:["pendulums","pits","crushers"]},{name:"THE TEMPEST",attacks:["lasers","drops","needle","drops"],rage:["shifters","rollers","movers"]},{name:"THE BEHEMOTH",attacks:["rollers","hurdles","pendulums","rollers"],rage:["lasers","crushers","drops"]},{name:"THE MAINFRAME",attacks:["shifters","lasers","popups","shifters"],rage:["drops","movers","pendulums"]},{name:"THE BOG KING",attacks:["pits","movers","crushers","weave"],rage:["pendulums","rollers","lasers"]}],Vp=["gauntlet","squeeze","slalom","needle","popups"],Wp=[["ZIPPER",["weave","slalom"]],["GAUNTLET RUN",["gauntlet","needle"]],["STAIRCASE",["hurdles","ducks","hurdles"]],["CROSSFIRE",["lasers","crushers"]],["MINEFIELD",["pits","drops"]],["BOWLING ALLEY",["rollers","pendulums"]],["SHELL GAME",["shifters","popups"]]],fi={magnet:{name:"MAGNET",desc:"Every orb flies to you",time:9,tint:"#38d8ff"},double:{name:"DOUBLE SCORE",desc:"Everything pays twice",time:9,tint:"#ffc93a"},warp:{name:"TIME WARP",desc:"The world slows down",time:6,tint:"#b26bff"},barrier:{name:"BARRIER",desc:"Shrugs off the next hit",time:0,tint:"#46ff9c"},charge:{name:"OVERCHARGE",desc:"OVERDRIVE ready now",time:0,tint:"#ff5fd2"}},kr=Object.keys(fi),qs=class{constructor(e,t){this.mode=e,this.rng=new ct(t),this.prng=new ct((t^5370206)+977),this.pows=[],this.powGap=2,this.bossN=this.prng.int(0,Or.length-1),this.obstacles=[],this.orbs=[],this.rows=[],this.path=[],this.phrases=[],this.pads=[],this.repairs=[],this.rrng=new ct((t^190881)+31),this.repGap=3,this.ev=0,this.lastEvent="",this.bossDone=!1,this.vMul=1,this.nextId=1,this.prev={s:0,end:20,lane:2,action:mn},this.lastPhrase="",this.phrase=null,this.opening()}get d(){return Uu(this.mode,this.prev.end)}get v(){return Gs(this.mode,this.prev.end)*this.vMul}eventAt(e){let t=this.mode;return t.eventGap?320+e*t.eventGap:Fu(e)}ensure(e){for(;this.prev.end<e;)this.nextPhrase()}opening(){this.begin("opening"),this.reward(.9,2),this.row("LLLLL",2,{orbs:!0}),this.row("B.BBB",1,{orbs:!0}),this.row("BBB.B",3,{orbs:!0}),this.end()}begin(e,t=null){this.phrase={id:this.nextId++,name:e,event:t,s:this.prev.end,orbs:0,got:0,pads:0,padGot:0,hit:!1,end:1/0},this.phrases.push(this.phrase)}end(){this.phrase.end=this.prev.end+6,this.phrase=null,this.reward(this.mode.zen?2.2:1.35-.55*this.d,this.clampLane(this.rng.int(0,4),2))}nextPhrase(){let e=this.mode;if(e.custom){if(this.customDone){this.reward(2,this.prev.lane);return}this.customDone=!0,this.begin("custom"),e.custom.forEach((l,c)=>{if(!/[^.]/.test(l)){this.hop(this.prev.lane,.8);return}let h=".LHGZ",u=-1,d=1e9;for(let f=0;f<5;f++){if(!h.includes(l[f]))continue;let p=Math.abs(f-this.prev.lane)*2+(l[f]==="."?0:1);p<d&&(d=p,u=f)}this.row([...l],u,{scale:1.05}),c%8===7&&c<e.custom.length-1&&(this.end(),this.begin("custom"))}),this.end();return}if(e.boss!=null&&!this.bossDone&&this.prev.end>=e.length*.28){this.bossDone=!0,this.fight(e.boss);return}for(;this.eventAt(this.ev)<this.prev.end-this.v*3;)this.ev++;if(this.prev.end+this.v>=this.eventAt(this.ev)&&!(e.length&&this.prev.end>e.length-this.v*7)){let l=this.ev++;!e.zen&&!e.length&&l%6===2?this.fight(this.bossN++%Or.length):this.event();return}let t=this.rng,i=this.d,n=this.prev.end+this.mode.diffOffset,r=Hu.filter(([l,c])=>l!==this.lastPhrase&&(this.mode.phrases?this.mode.phrases.includes(l):n>=c||this.mode.early&&Gp.includes(l))&&!(this.mode.zen&&Vp.includes(l))).map(([l,,c,h])=>[l,c+(h-c)*i]);if(!e.zen&&i>.25&&t.chance(.15)&&(!e.phrases||e.phrases.includes("hurdles")||e.phrases.includes("ducks"))){this.begin("risk"),this.risk(),this.end();return}let a=Wp.filter(([,l])=>l.every(c=>e.phrases?e.phrases.includes(c):Hu.some(([h,u])=>h===c&&n>=u)));if(!e.zen&&i>.35&&a.length&&t.chance(.18)){let[l,c]=t.pick(a);this.begin("combo"),this.phrase.combo=l;for(let h of c)this[h](3+Math.round(i*2));this.end();return}let o=t.weighted(r);this.lastPhrase=o,this.begin(o),this[o](Math.round(4+4*i*t.range(.7,1.1))),this.end()}clampLane(e,t){let i=this.prev.lane;return Math.max(0,Math.min(4,Math.max(i-t,Math.min(i+t,e))))}step(e=2,t=0){let i=this.prev.lane,n=[];for(let r=0;r<5;r++){let a=Math.abs(r-i);a<=e&&a>=t&&n.push([r,a===0?.6:a===1?2:1.5])}return this.rng.weighted(n)}need(e,t){let i=Math.abs(e-this.prev.lane),n=this.prev.action,r=.2+.125*i;return t!==mn&&(r=Math.max(r,.42+.05*i)),n===Ui&&t!==mn&&(r=Math.max(r,.74)),n===Jn&&t===Ui&&(r=Math.max(r,.56)),r}gap(e,t,i=1,n=2){let r=(1.02-.56*this.d)*i*(this.mode.gapScale||1),a=this.prev.end+Math.max(r,this.need(e,t))*this.v,o=Bu(a,n,this.v);for(let l of this.mode.legs||[]){let c=Math.max(45,this.v*Vs.after);o+n>l-Vs.before&&o<l+c&&(o=l+c)}return o-this.prev.end}newRow(e){return{id:this.nextId++,s:e,end:e,phrase:this.phrase,n:0,passed:!1,near:!1,hit:!1}}row(e,t,i={}){let n=this.rng,r=this.v,a=zu[e[t]]||mn,o=this.prev.end+this.gap(t,a,i.scale),l=this.newRow(o);for(let c=0;c<5;c++){let h=e[c];if(h===".")continue;let u=c;if(Hp.includes(h))for(;u+1<5&&e[u+1]===h;)u++;let d=this.add(Ec[h],o,(yt(c)+yt(u))/2,(u-c+1)*2.2/2-.12,l);h==="M"?(d.amp=n.range(2.6,4.6)*(n.chance(.5)?1:-1),d.freq=Math.PI*2/(r*n.range(1.1,1.5)),d.settle0=r*.42,d.settle1=r*1):h==="P"?(d.settle0=r*.78,d.settle1=r*1.3):h==="C"?(d.slideIn=(Math.sign(d.x-yt(t))||1)*9,d.settle0=r*.55,d.settle1=r*1.25):h==="D"?(d.settle0=r*.62,d.settle1=r*1.3):h==="R"?(d.settle0=0,d.settle1=r*1.5):h==="W"?(d.amp=n.range(3,5)*(n.chance(.5)?1:-1),d.freq=Math.PI*2/(r*n.range(1.4,1.8)),d.settle0=r*.48,d.settle1=r*1.1):h==="Z"?(d.slideIn=(Math.sign(d.x)||(n.chance(.5)?1:-1))*11,d.settle0=r*.6,d.settle1=r*1.2):h==="S"?(d.settle0=r*(this.rage?.62:.8),d.settle1=r*(this.rage?1:1.3),d.rage=this.rage):(h==="J"||h==="K")&&(d.settle0=r*.72,d.settle1=r*1.15),c=u}return this.commit(l,t,a,i)}add(e,t,i,n,r){let a={id:this.nextId++,...e,s:t,x:i,hw:n,row:r,danger:-9,dead:!1,passed:!1,warned:!1};return this.obstacles.push(a),r.n++,r.end=Math.max(r.end,t+a.len),a}commit(e,t,i,n={}){this.rows.push(e);let r={s:e.s,end:e.end,lane:t,action:i},a=n.orbs?1:this.mode.zen?.95:.62;return this.rng.chance(a)&&this.trail(this.prev,r),this.prev=r,this.path.push(r),r}trail(e,t,i=1){let n=this.v,r=t.s-e.end,a=Math.max(3.2,n*.072)/i,o=yt(e.lane),l=yt(t.lane),c=Math.min(r*.6,n*.42),h=n*dt.jumpTime*.5,u=(f,p)=>{let y=(p-(f.s+f.end)/2)/h;return f.action===Ui?Math.max(0,1-y*y)*dt.jumpHeight:0},d=t.s+(t.action===Ui?h*.4:-1);for(let f=e.end+2;f<d;f+=a){let p=o+(l-o)*$s((f-e.end-1)/c),y=t.action===Jn&&t.s-f<n*.14?.45:.7;this.orb(f,p,y+Math.max(u(e,f),u(t,f)))}}orb(e,t,i,n=!1,r=!1){(!this.mode.length||e<this.mode.length)&&(this.orbTotal=(this.orbTotal||0)+1),this.orbs.push({id:this.nextId++,s:e,x:t,y:i,prism:n,strike:r,phrase:n?null:this.phrase,got:!1,px:t,py:i,pull:0}),this.phrase&&!n&&this.phrase.orbs++}reward(e,t){let i=this.rng,n=this.v,r=this.prev,a=Math.max(e,.5)*n,o=r.end+4,l=Math.floor(a/Math.max(3.2,n*.072)),c=yt(r.lane),h=yt(t),u=i.chance(.35)&&!r.action?1.1:0;for(let f=0;f<l;f++){let p=f/l,y=(o+p*a-(r.s+r.end)/2)/(n*dt.jumpTime*.5),g=r.action===Ui?Math.max(0,1-y*y)*dt.jumpHeight:0;this.orb(o+p*a,c+(h-c)*$s(p*1.3)+Math.sin(p*9)*u*p*(1-p)*4,.7+g)}if(r.s>0&&i.chance(.5)){let f=t<=2?t+i.int(1,2):t-i.int(1,2);this.orb(o+a*.6,yt(f),i.chance(.5)?2.3:.9,!0)}if(r.s>0&&this.mode.shield>0&&--this.repGap<=0&&(this.repGap=3+this.rrng.int(0,2),this.repairs.push({id:this.nextId++,s:o+a*.45,x:yt(t),y:1,got:!1,live:null})),r.s>0&&!this.mode.noPowers&&--this.powGap<=0&&this.prng.chance(.45)){let f=kr.filter(y=>!(this.mode.zen&&y==="barrier")&&y!==this.lastPow),p=this.lastPow=this.prng.pick(f);this.powGap=2+this.prng.int(0,2),this.pows.push({id:this.nextId++,s:o+a*.82,x:yt(t),y:1.05,kind:p,got:!1})}let d={s:o+a,end:o+a,lane:t,action:mn};this.prev=d,this.path.push(d)}event(){let e=this.prev.end>2500?["blackout","mirror","flip","bridge"]:[],t=(this.mode.events||(this.mode.zen?["rush","boost","flip"]:["rush","surge","boost",...e])).filter(n=>n!==this.lastEvent),i=this.lastEvent=this.rng.pick(t);this.begin(i,i),this[i](),this.end()}hop(e,t,i=1,n=!1){let r=this.prev.end+Math.max(this.need(e,mn)*this.v,.5*t*this.v),a={s:r,end:r,lane:e,action:mn};this.trail(this.prev,a,i),n&&(this.pads.push({id:this.nextId++,s:r,x:yt(e),got:!1,phrase:this.phrase}),this.phrase.pads++),this.prev=a,this.path.push(a)}fight(e){this.begin("boss","boss");let t=Or[e],i=this.phrase;i.boss={kind:e,strikes:0},this.reward(2.4,this.prev.lane);let n=this.mode.phrases,r=t.rage.find(a=>!n||n.includes(a))||t.attacks[0];for(let a=0;a<3;a++){a===2&&(i.boss.rageAt=this.prev.end,this.rage=!0),this.strikes(a===2||a&&!this.mode.length?2:1);for(let o=0;o<1+a+(a&&!this.mode.length?1:0);o++)this[a===2&&o===0?r:t.attacks[(o+a)%t.attacks.length]](2);a===2&&(this.rage=!1);for(let o=0;o<4;o++)this.hop(this.step(1,o?1:0),.7),this.orb(this.prev.end,yt(this.prev.lane),.95,!1,!0),(!this.mode.length||this.prev.end<this.mode.length-20)&&i.boss.strikes++}i.boss.hp=Math.max(1,Math.ceil(i.boss.strikes*.7)),this.end()}strikes(e){for(let t=0;t<e;t++){let i=this.prev.lane,n=i===0?1:i===4?3:i+(this.rng.chance(.5)?1:-1),r=Array(5).fill(".");r[i]="S";let a=i+(i-n),o=n+(n-i);(this.rage||this.d>.45&&this.rng.chance(.45))&&(a>=0&&a<5?r[a]="S":this.rage&&o>=0&&o<5&&(r[o]="S")),this.row(r,n,{scale:1.2})}}rollers(e){for(let t=0;t<e;t++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.8),i,"R");if(this.d>.4)for(let r=0;r<5;r++)r!==i&&n[r]==="."&&this.rng.chance(.3)&&(n[r]="B");this.row(n,i,{scale:1.05})}}pendulums(e){for(let t=0;t<e;t++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.4),i,"W");this.row(n,i,{scale:1.15})}}lasers(e){for(let t=0;t<e;t++){let i=this.step(1);t%2&&this.d>.2?this.row(this.cells(this.density(),i),i):this.row(this.fillWith(this.cells(Math.floor(this.d*2.5),i),"Z"),i,{scale:1.05})}}rush(){let e=9+Math.round(this.d*4),t=this.prev.lane<2?1:-1;for(let i=0;i<e;i++)(this.prev.lane+t<0||this.prev.lane+t>=5)&&(t=-t,this.orb(this.prev.end+this.v*.2,yt(this.prev.lane),1.6,!0)),this.hop(this.prev.lane+t,.62,2)}boost(){let e=7+Math.round(this.d*3);for(let t=0;t<e;t++)this.hop(this.step(1,1),.72,1,!0)}corkscrew(){let e=this.phrase,t=8+Math.round(this.d*3);this.hop(this.prev.lane,.5),e.twist={a:this.prev.end,b:0,turns:this.rng.chance(.5)?1:-1};let i=this.prev.lane<2?1:-1;for(let n=0;n<t;n++)(this.prev.lane+i<0||this.prev.lane+i>=5)&&(i=-i,this.orb(this.prev.end+this.v*.2,yt(this.prev.lane),1.6,!0)),this.hop(this.prev.lane+i,.55,2);e.twist.b=this.prev.end,this.hop(this.prev.lane,1.4)}hyper(){let e=this.phrase,t=(this.mode.phrases||["scatter","hurdles","needle"]).filter(i=>!["corridor","squeeze","gauntlet","slalom"].includes(i));this.vMul=Tc,this.hop(this.prev.lane,.6);for(let i=0;i<2;i++)this[this.rng.pick(t)](3+Math.round(this.d*2));e.fastEnd=this.prev.end,this.hop(this.prev.lane,1.1),this.vMul=1}risk(){let e=this.phrase,t=this.mode,i=!t.phrases||t.phrases.includes("hurdles"),n=!t.phrases||t.phrases.includes("ducks"),r=this.prev.lane<=2?0:4;for(;this.prev.lane!==r;)this.hop(this.prev.lane+Math.sign(r-this.prev.lane)*Math.min(2,Math.abs(r-this.prev.lane)),.8);let a=this.orbs.length;e.risk={lane:r,a:this.prev.end,b:0};let o=5+Math.round(this.d*3);for(let l=0;l<o;l++){let c=Array(5).fill(".");c[r]=i&&n?l%2?"H":"L":i?"L":"H",this.row(c,r,{scale:1.1,orbs:!0})}e.risk.b=this.prev.end+3;for(let l=a;l<this.orbs.length;l++)Math.abs(this.orbs[l].x-yt(r))<1.2&&(this.orbs[l].triple=!0)}zoneOf(e,t){let i=this.phrase;this.hop(this.prev.lane,.9),i.zone={kind:e,a:this.prev.end,b:0},t(),i.zone.b=this.prev.end+4,this.hop(this.prev.lane,1.3)}soft(){let e=["scatter","hurdles","ducks","weave","needle","mixed"],t=this.mode.phrases,i=e.filter(n=>!t||t.includes(n));return i.length?i:["scatter"]}blackout(){this.zoneOf("dark",()=>{for(let e=0;e<2;e++)this[this.rng.pick(this.soft())](3+Math.round(this.d*2))})}mirror(){this.zoneOf("mirror",()=>{for(let e=0;e<2;e++)this[this.rng.pick(this.soft())](3+Math.round(this.d))})}flip(){this.zoneOf("flip",()=>{for(let e=0;e<2;e++)this[this.rng.pick(this.mode.zen?["weave"]:this.soft())](3+Math.round(this.d*2))})}bridge(){(this.prev.lane<1||this.prev.lane>3)&&this.hop(Math.min(3,Math.max(1,this.prev.lane)),.8),this.zoneOf("bridge",()=>{let e=6+Math.round(this.d*4),t=this.mode.phrases,i=!t||t.includes("hurdles"),n=!t||t.includes("ducks");for(let r=0;r<e;r++){let a=[1,2,3].filter(h=>Math.abs(h-this.prev.lane)<=2),o=this.rng.pick(a),l=Array(5).fill(".");for(let h of[1,2,3])h!==o&&this.rng.chance(.5+this.d*.3)&&(l[h]="B");let c=this.rng.next();i&&c<.25?l[o]="L":n&&c<.45&&(l[o]="H"),this.row(l,o,{scale:1.05})}})}stampede(){let e=["rollers","pendulums","drops","crushers","movers","popups"],t=this.mode.phrases,i=e.filter(n=>!t||t.includes(n));for(let n=0;n<3;n++)this[this.rng.pick(i.length?i:["scatter","needle"])](2)}surge(){let e=2+Math.round(this.d*2),t=(this.mode.phrases||["needle","mixed","scatter"]).filter(i=>!["corridor","squeeze","gauntlet","slalom"].includes(i));for(let i=0;i<3;i++)this[this.rng.pick(t)](e)}cells(e,t,i="B"){let n=Array(5).fill("."),r=[0,1,2,3,4].filter(a=>a!==t);for(let a=0;a<e&&r.length;a++)n[r.splice(this.rng.int(0,r.length-1),1)[0]]=i;return n}fillWith(e,t){return e.map(i=>i==="."?t:i)}density(){return Math.min(4,1+Math.floor(this.d*3.2+this.rng.next()*1.4))}scatter(e){for(let t=0;t<e;t++){let i=this.step(2),n=this.cells(this.density(),i);i!==this.prev.lane&&this.rng.chance(.7)&&(n[this.prev.lane]="B"),this.row(n,i)}}bars(e,t){for(let i=0;i<e;i++){let n=this.step(1);i%2&&this.d>.12?this.row(this.cells(this.density(),n),n):this.row(this.fillWith(this.cells(Math.floor(this.d*3),n),t),n)}}hurdles(e){this.bars(e,"L")}ducks(e){this.bars(e,"H")}weave(e){let t=this.rng.chance(.5);for(let i=0;i<e;i++,t=!t){let n=this.step(this.d>.5?1:0);this.row(this.fillWith(this.cells(this.d>.4?2:0,n),t?"L":"H"),n)}}needle(e){for(let t=0;t<e;t++){let i=this.step(2,1);this.row(this.cells(4,i),i)}}slalom(e){let t=this.prev.lane<2?1:this.prev.lane>2?-1:this.rng.pick([1,-1]);for(let i=0;i<e+2;i++){(this.prev.lane+t<0||this.prev.lane+t>=5)&&(t=-t);let n=this.prev.lane+t;this.row(this.cells(4,n),n,{scale:i?.66:1,orbs:!0})}}mixed(e){for(let t=0;t<e;t++){let i=this.step(2),n=[];for(let r=0;r<5;r++)n.push(this.rng.weighted(r===i?[[".",1.2],["L",1.5],["H",1.5]]:[["B",2.4+this.d*2],["L",1],["H",1],[".",1.2-this.d]]));n.every(r=>r===".")&&(n[(i+1)%5]="B"),this.row(n,i)}}movers(e){for(let t=0;t<e;t++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.8),i,"M");if(this.d>.45)for(let r=0;r<5;r++)r!==i&&n[r]==="."&&this.rng.chance(.4)&&(n[r]="B");this.d>.5&&this.rng.chance(.35)&&(n[i]=this.rng.pick(["L","H"])),this.row(n,i,{scale:1.1})}}popups(e){for(let t=0;t<e;t++){let i=this.step(2,1),n=this.cells(2+Math.floor(this.d*2),i,"P");n[this.prev.lane]="P",this.row(n,i)}}shifters(e){for(let t=0;t<e;t++){let i=this.step(1);this.row(this.fillWith(this.cells(Math.floor(this.d*2.4),i),this.rng.pick(["J","K"])),i,{scale:1.1})}}corridor(e){for(let t=0;t<Math.ceil(e/3);t++){let i=this.step(2,1),n=this.v,r=n*this.rng.range(.9,1.3),a=this.prev.end+this.gap(i,mn,1.1,r),o=this.newRow(a),l={type:"wall",y0:0,y1:2.6,len:r};for(let u=0;u<5;u++)u!==i&&this.add(Math.abs(u-i)===1?l:Ec.B,a,yt(u),.98,o);o.end=a+2,this.commit(o,i,mn,{orbs:!0});let c=this.rng.pick(["L","H"]),h=this.newRow(a+r*.55);this.add(Ec[c],h.s,yt(i),.98,h),this.commit(h,i,zu[c],{orbs:!0}),this.prev={...this.prev,end:a+r},this.path.push({s:a+r,end:a+r,lane:i,action:mn})}}squeeze(e){for(let t=0;t<Math.ceil(e/3);t++){let i=this.clampLane(this.rng.int(1,3),2),n=Array(5).fill("."),r=[0,4,1,3,2].filter(a=>a!==i);for(let a=0;a<3;a++)n[r[a]]="B",a===2&&(n[r[3]]="B"),this.row([...n],i,{scale:.62,orbs:!0});this.row(this.rng.pick(["LLLLL","HHHHH"]),i)}}gauntlet(e){for(let t=0;t<e+1;t++)this[this.rng.pick(["needle","mixed","movers","popups","shifters","weave","pits","crushers","drops","lasers","rollers","pendulums"])](1)}pits(e){for(let t=0;t<e;t++){let i=this.step(1),n=this.cells(Math.max(0,this.density()-1),i);if(this.d>.25&&this.rng.chance(.3))this.row("GGGGG",i);else{n[i]="G";for(let r of[i-1,i+1])n[r]==="."&&this.rng.chance(.25+this.d*.4)&&(n[r]="G");this.row(n,i)}}}crushers(e){for(let t=0;t<e;t++){let i=this.step(2),n=this.cells(2+Math.floor(this.d*1.6),i,"C");this.row(n,i,{scale:1.12})}}drops(e){for(let t=0;t<e;t++){let i=this.step(2,1),n=this.cells(1+Math.floor(this.d*2.4),i,"D");n[this.prev.lane]="D",this.row(n,i,{scale:1.08})}}prune(e){let t=(i,n)=>{let r=0;for(;r<i.length&&n(i[r]);)r++;r&&i.splice(0,r)};this.obstacles.length&&this.obstacles[0].s<e&&(this.obstacles=this.obstacles.filter(i=>i.s+i.len>e)),this.orbs.length&&(this.orbs[0].s<e||this.orbs[0].got)&&(this.orbs=this.orbs.filter(i=>i.s>e&&!i.got)),t(this.pads,i=>i.s<e),t(this.pows,i=>i.s<e),t(this.repairs,i=>i.s<e),t(this.rows,i=>i.passed),t(this.path,i=>i.end<e),t(this.phrases,i=>i.done)}};var $p=1/120,Ac={y0:0,y1:0,k:1},Xs=(s,e,t)=>Math.max(e,Math.min(t,s)),Rc=s=>Xs(Math.round(s/2.2+4/2),0,4),xs=class{constructor(e,t,i="meridian"){this.mode=e,this.world=i,this.visited=[i],this.deck=new Fa(t),this.lastDir=1,this.gen=new qs(e,t),this.events=[],this.boss=null,this.time=0,this.dist=0,this.boost=.35,this.speed=e.v0*1.35,this.timeLeft=e.limit||0,this.p={x:0,y:0,vx:0,vy:0,lane:2,ground:!0,slide:0,slideHeld:!1,jumpBuf:0,mouse:null,h:dt.height},this.score=0,this.combo=0,this.mult=1,this.comboT=0,this.energy=e.startEnergy,this.ready=!1,this.od=0,this.odUsed=0,this.odSmash=0,this.odBlend=0,this.grace=0,this.shield=e.shield,this.shieldT=0,this.invuln=0,this.slow=0,this.pw={magnet:0,double:0,warp:0},this.hyper=!1,this.hyperK=0,this.stretch=!1,this.bubble=!1,this.warpBlend=0,this.orbStreak=0,this.orbT=0,this.alive=!0,this.over=!1,this.finished=!1,this.sector=1,this.lastHit=0,this.odTime=e.odTime||Ri.time,this.odMax=e.odMax||Ri.maxTime,this.comboTime=e.comboTime||zs,this.magnet=e.magnet||1,this.odTier=e.odTier||0,e.length?(this.legs=[...e.legs||[]],this.nextLeg()):this.nextPortal(),this.stats={orbs:0,prisms:0,bosses:0,events:0,powers:0,near:0,dodges:0,perfect:0,smashes:0,bestSmash:0,overdrives:0,hits:0,maxCombo:0,maxMult:1,worlds:1,maxSpeed:0,jumps:0,slides:0,nearStreak:0,bestNearStreak:0,cleanDist:0},this.gen.ensure(vc)}emit(e,t={}){t.type=e,this.events.push(t)}get invincible(){return this.od>0||this.grace>0}get multTotal(){return this.mult*(this.od>0?2:1)*(this.surge||this.stretch?2:1)*(this.pw.double>0?2:1)}get lo(){return this.zone==="bridge"?1:0}get hi(){return this.zone==="bridge"?3:4}move(e){let t=this.p,i=Xs(t.lane+e,this.lo,this.hi);t.mouse=null,this.lastDir=e,i!==t.lane&&(t.lane=i,this.emit("lane",{dir:e}))}setMouse(e){this.p.mouse=Xs(e,-1,1)*yt(4)}jump(){this.p.jumpBuf=dt.jumpBuffer}slide(){let e=this.p;e.slideHeld=!0,e.ground||(e.vy=Math.min(e.vy,-26)),e.slide<=0&&(this.stats.slides++,this.emit("slide")),e.slide=dt.slideTime,e.jumpBuf=0}slideEnd(){this.p.slideHeld=!1}overdrive(){return!this.alive||this.over||this.energy<100||this.od>0?!1:(this.od=this.odTime,this.odUsed=this.odTime,this.odSmash=0,this.energy=0,this.ready=!1,this.grace=0,this.stats.overdrives++,this.comboT=this.comboTime,this.emit("overdrive",{tier:this.odTier}),this.odTier>=2&&this.blast(45),!0)}update(e){if(!this.alive||this.over)return;let t=Math.max(1,Math.ceil(e/$p));for(let i=0;i<t&&this.alive&&!this.over;i++)this.step(e/t);this.gen.ensure(this.dist+vc),this.gen.prune(this.dist-16)}step(e){let t=this.mode,i=this.p,n=this.stats;this.time+=e,this.odBlend+=((this.od>0?1:0)-this.odBlend)*(1-Math.exp(-e*(this.od>0?9:2.6))),this.boost*=Math.exp(-e*1.4),this.slow*=Math.exp(-e*2.4),this.warpBlend+=((this.pw.warp>0?1:0)-this.warpBlend)*(1-Math.exp(-e*3));for(let h in this.pw)this.pw[h]>0&&(this.pw[h]-=e)<=0&&(this.pw[h]=0,this.emit("powerEnd",{kind:h}));this.hyperK+=((this.hyper?1:0)-this.hyperK)*(1-Math.exp(-e*6)),this.speed=Gs(t,this.dist)*(1+(Tc-1)*this.hyperK)*(1+(Ri.speed-1)*this.odBlend+this.boost)*(1-this.slow)*(1-.3*this.warpBlend);let r=this.speed*e;this.dist+=r;let a=this.stats.wd||={};if(a[this.world]=(a[this.world]||0)+r,n.maxSpeed=Math.max(n.maxSpeed,vs(this.speed)),n.cleanDist=Math.max(n.cleanDist,this.dist-this.lastHit),this.score+=r*ui.metre*this.multTotal,t.limit&&(this.timeLeft-=e)<=0){this.timeLeft=0,this.over=!0,n.bestSmash=Math.max(n.bestSmash,this.odSmash),this.emit("timeup");return}this.od>0&&(this.od-=e)<=0&&(this.od=0,this.grace=Ri.grace,n.bestSmash=Math.max(n.bestSmash,this.odSmash),this.emit("odend",{smashed:this.odSmash,tier:this.odTier}),this.odTier>=5&&(this.grace=Math.max(this.grace,.6),this.blast(80,!0))),this.grace=Math.max(0,this.grace-e),this.invuln=Math.max(0,this.invuln-e),t.regen&&this.shield<t.shield&&(this.shieldT+=e)>=t.regen&&(this.shield=t.shield,this.shieldT=0,this.emit("shield")),(this.orbT-=e)<=0&&(this.orbStreak=0),this.combo>0&&this.od<=0&&(this.comboT-=e)<=0&&this.fadeCombo(),(i.lane<this.lo||i.lane>this.hi)&&(i.lane=Xs(i.lane,this.lo,this.hi));let o=i.mouse!==null,l=o?Xs(i.mouse,yt(this.lo),yt(this.hi)):yt(i.lane),c=i.x;if(i.x+=(l-i.x)*(1-Math.exp(-e*(o?dt.mouseSharpness:dt.laneSharpness)*(t.laneK||1))),o&&(i.lane=Rc(i.x)),this.dist>=this.portal.s)if(!this.portal.finish)this.enterPortal();else{this.over=this.finished=!0,this.portal.s=1e12,this.emit("finish");return}i.slide>0&&(i.slide-=e,i.slideHeld&&(i.slide=Math.max(i.slide,.05))),i.jumpBuf>0&&(i.jumpBuf-=e,i.ground&&(i.vy=dt.jumpVel,i.ground=!1,i.slide=0,i.slideHeld=!1,i.jumpBuf=0,n.jumps++,this.emit("jump"))),i.ground||(i.vy-=dt.gravity*e,i.y+=i.vy*e,i.y<=0&&(i.y=0,i.ground=!0,this.emit("land",{v:-i.vy}),i.vy=0)),i.h=i.slide>0?dt.slideHeight:dt.height,this.collide(c),this.alive&&(i.vx=(i.x-c)/e,this.collect(e),this.passRows())}nextLeg(){let e=this.mode,t=(e.legs||[]).length-this.legs.length;this.portal=this.legs.length?{s:this.legs.shift(),worlds:[e.route[t+1],e.route[t+1]],leg:!0,near:!1}:{s:e.length,worlds:[this.world,this.world],finish:!0}}nextPortal(){this.portal={s:Ws(this.sector),worlds:this.deck.draw(this.world,this.visited),near:!1}}get portalSide(){return this.p.x<-.3?0:this.p.x>.3?1:this.lastDir<0?0:1}enterPortal(){let e=this.portalSide,t=!this.visited.includes(this.portal.worlds[e]);this.world=this.portal.worlds[e],this.sector++,t&&(this.visited.push(this.world),this.stats.worlds=this.visited.length),this.emit("portal",{world:this.world,side:e,fresh:t,n:this.sector,pts:this.addScore(t?ui.discover:ui.portal)}),this.addCombo(3,!0),this.mode.length?this.nextLeg():this.nextPortal()}collide(e){let t=this.p,i=this.speed;for(let n of this.gen.obstacles){let r=n.s-this.dist;if(r>i*2)break;if(!n.warned&&n.settle1&&r<n.settle1&&(n.warned=!0,this.emit("warn",{o:n,x:n.x})),n.dead||n.passed)continue;if(r+n.len<=-dt.halfLen){n.passed=!0,this.passObstacle(n);continue}if(r>i*.45)continue;let a=Ur(n,Math.max(0,r)),o=n.hw+dt.halfW;if(za(n,Math.max(0,r),Ac),Math.abs(t.x-a)<o&&t.y<Ac.y1-.08&&t.y+t.h>Ac.y0+.04){if(r>=dt.halfLen){n.danger=this.time;continue}if(!(n.type==="pit"&&this.invincible)){if(this.invincible){this.smash(n,a);continue}if(n.type!=="wall"&&o-Math.abs(t.x-a)<dt.edgeGrace){let c=Math.sign(e-a)||Math.sign(t.x-a)||1;t.x=a+c*(o+.01),t.mouse===null&&Math.abs(yt(t.lane)-a)<o&&(t.lane=Rc(t.x+c*2.2*.45)),this.time-n.scraped<.25||(n.scraped=this.time,this.emit("scrape",{x:t.x-c*.5,side:c,edge:!0}));continue}if(n.type==="wall"&&Math.abs(e-a)>=o-.02&&r<-dt.halfLen){let c=Math.sign(e-a)||1;t.x=a+c*o,t.mouse===null&&(t.lane=Rc(t.x)),this.time-n.scraped<.25||(n.scraped=this.time,this.emit("scrape",{x:t.x-c*.5,side:c}));continue}if(this.invuln>0){n.dead=!0,n.row.hit=!0,this.emit("ghost",{o:n,x:a});continue}if(this.hit(n,a),!this.alive)return}}}}passObstacle(e){if(e.row.near||e.row.hit||this.invincible)return;let t=this.p,i=this.time-e.danger,n=Math.abs(t.x-e.x)-e.hw-dt.halfW,r=n<0;if(i<(r?.17:.24)||!r&&n<.28&&e.type!=="wall"){let a=this.stats;e.row.near=!0,a.near++,a.nearStreak++,a.bestNearStreak=Math.max(a.bestNearStreak,a.nearStreak);let o=this.addScore(ui.near*(this.mode.nearMul||1)*(1+Math.min(a.nearStreak-1,4)*.25));this.addEnergy(Yn.near*(this.mode.nearE||1)),this.addCombo(3,!0),this.emit("near",{pts:o,streak:a.nearStreak,side:r?0:Math.sign(e.x-t.x)||1,o:e})}}passRows(){for(let t of this.gen.rows){if(t.end>this.dist-dt.halfLen-.5)break;t.passed||(t.passed=!0,!t.hit&&(this.stats.dodges++,t.near||(this.stats.nearStreak=0),this.addCombo(1,!1),this.addEnergy(Yn.dodge),this.emit("dodge")))}this.surge=!1,this.hyper=!1,this.zone=null;let e=this.mode.length;e&&!this.stretch&&this.dist>=e*.86&&(this.stretch=!0,this.emit("stretch"));for(let t of this.gen.phrases){if(t.s-this.speed*(t.boss?2.6:1.9)>this.dist)break;t.risk&&!t.told&&(t.told=!0,this.emit("risk",{lane:t.risk.lane})),t.event&&(t.told||(t.told=!0,t.boss?(this.boss={...t.boss,max:t.boss.hp,name:Or[t.boss.kind].name,down:!1,ph:t},this.emit("bossIn",{boss:this.boss})):this.emit("event",{name:t.event})),t.zone&&this.dist>=t.zone.a-2&&this.dist<t.zone.b&&(this.zone=t.zone.kind),this.dist>=t.s&&this.dist<t.end&&((t.event==="surge"||t.event==="hyper"||t.event==="stampede")&&(this.surge=!0),t.event==="hyper"&&this.dist<t.fastEnd&&(this.hyper=!0)))}{let t=this.boss;t&&!t.down&&!t.rage&&(t.hp<=t.max/2||t.rageAt&&this.dist>=t.rageAt-this.speed*2)&&(t.rage=!0,this.emit("bossRage",{boss:t}))}for(let t of this.gen.phrases){if(t.end>this.dist)break;if(!t.done){if(t.done=!0,t.boss){this.boss&&!this.boss.down&&this.emit("bossEscape",{boss:this.boss}),this.boss=null;continue}if(t.event){let i=t.event==="rush"||t.event==="corkscrew"?t.got>=t.orbs*.85:t.event==="boost"?t.padGot>=t.pads-1:!t.hit;i&&(this.stats.events=(this.stats.events||0)+1,(this.stats.cleared||={})[t.event]=(this.stats.cleared[t.event]||0)+1),this.emit("eventEnd",{name:t.event,ok:i,pts:i?this.addScore(ui.event):0,got:t.event==="boost"?t.padGot:t.got,of:t.event==="boost"?t.pads:t.orbs}),i&&(this.addEnergy(Yn.perfect),this.addCombo(5,!0));continue}if(t.combo&&!t.hit&&(this.stats.combos=(this.stats.combos||0)+1,this.emit("comboClear",{name:t.combo,pts:this.addScore(ui.event)}),this.addCombo(5,!0)),!t.hit&&t.orbs>=6&&t.got>=t.orbs*.85){this.stats.perfect++;let i=this.addScore(ui.perfect);this.addEnergy(Yn.perfect),this.addCombo(5,!0),this.emit("perfect",{pts:i}),this.mult>=Kn.length&&(this.stats.clutch=(this.stats.clutch||0)+1,this.emit("clutch",{pts:this.addScore(ui.perfect*3)}))}}}}collect(e){let t=this.p,i=this.od>0,n=t.y+t.h*.6;for(let r of this.gen.orbs){let a=r.s-this.dist;if(a>46)break;if(r.got||a<-2.5)continue;if(i||r.pull>0||this.pw.magnet>0&&a<34){r.pull=Math.min(1,r.pull+e*4);let l=1-Math.exp(-e*26*r.pull*(1-Xs(a/46,0,1)));r.px+=(t.x-r.px)*l,r.py+=(n-r.py)*l}let o=this.magnet;Math.abs(a)<1.3*o&&Math.abs(r.px-t.x)<(r.prism?1.3:1.15)*o&&Math.abs(r.py-n)<1.25*o&&this.take(r,i)}for(let r of this.gen.pows){let a=r.s-this.dist;if(a>3)break;r.got||a<-2||Math.abs(a)<1.5&&Math.abs(r.x-t.x)<1.5&&Math.abs(r.y-n)<1.8&&this.power(r)}for(let r of this.gen.repairs){let a=r.s-this.dist;if(a>110)break;r.live===null&&(r.live=this.mode.shield>0&&this.shield<this.mode.shield),!(!r.live||r.got||a<-2)&&Math.abs(a)<1.5&&Math.abs(r.x-t.x)<1.6&&Math.abs(r.y-n)<1.9&&(r.got=!0,this.shield=Math.min(this.mode.shield,this.shield+1),this.shieldT=0,this.stats.repairs=(this.stats.repairs||0)+1,this.emit("repair",{x:r.x}))}for(let r of this.gen.pads){let a=r.s-this.dist;if(a>3)break;r.got||a<-2||Math.abs(a)<1.6&&Math.abs(r.x-t.x)<1.35&&t.y<1.6&&(r.got=!0,r.phrase&&r.phrase.padGot++,this.boost=Math.min(.42,this.boost+.2),this.addEnergy(Yn.prism*.4),this.addCombo(2,!0),this.emit("pad",{pts:this.addScore(ui.pad),x:r.x}))}}power(e){e.got=!0,this.stats.powers++;let t=e.kind,i=fi[t];i.time&&(this.pw[t]=i.time),t==="barrier"&&(this.bubble=!0),t==="charge"&&(this.od>0?this.extend(2.5):(this.energy=99.9,this.addEnergy(1))),this.addCombo(3,!0),this.emit("power",{kind:t,x:e.x,pts:this.addScore(ui.pad*2)})}take(e,t){e.got=!0,e.phrase&&e.phrase.got++,this.orbStreak++,this.orbT=.9,this.stats.orbs++,e.prism&&this.stats.prisms++,e.strike&&this.strike(t),e.triple&&(this.stats.triples=(this.stats.triples||0)+1);let i=this.addScore((e.prism?ui.prism:ui.orb)*(e.triple?3:1)*(t?Ri.orbValue*(this.odTier>=3?2:1):1));t?this.extend(e.prism?.8:Ri.orbExtend):this.addEnergy((e.prism?Yn.prism:Yn.orb)*(this.mode.orbE||1)),this.addCombo(e.prism?5:1,!0),this.emit("orb",{o:e,pts:i,streak:this.orbStreak,prism:e.prism,hot:t})}strike(e){let t=this.boss;!t||t.down||(t.hp=Math.max(0,t.hp-(e?2:1)),this.addScore(ui.strike),this.emit("strike",{boss:t}),t.hp<=0&&(t.down=!0,this.stats.bosses=(this.stats.bosses||0)+1,(this.stats.bossKinds||=[]).push(t.kind),this.addEnergy(40),this.addCombo(10,!0),this.emit("bossDown",{boss:t,pts:this.addScore(ui.boss)})))}extend(e){let t=Math.min(e,this.odMax-this.odUsed,this.odTime-this.od);t>0&&(this.od+=t,this.odUsed+=t)}blast(e,t=!1){let i=0;for(let n of this.gen.obstacles){let r=n.s-this.dist;if(r>e)break;n.dead||n.passed||n.type==="pit"||r+n.len<-1||(this.smash(n,Ur(n,Math.max(0,r)),!0),i++)}this.emit("blast",{range:e,n:i,nova:t})}smash(e,t,i=!1){let n=this.od>0||i;e.dead=!0,e.row.near=!0;let r=0;n&&(this.stats.smashes++,this.odSmash++,r=this.addScore(ui.smash*(this.odTier>=4?2:1)),this.od>0&&this.extend(Ri.smashExtend),this.addCombo(this.odTier>=1?2:1,!0)),this.emit("smash",{o:e,x:t,pts:r,n:this.odSmash,blast:i})}hit(e,t){let i=this.mode;if(e.dead=!0,e.row.hit=!0,e.row.phrase&&(e.row.phrase.hit=!0),this.stats.nearStreak=0,i.zen){this.invuln=.5,this.slow=.18,this.emit("ghost",{o:e,x:t,zen:!0});return}if(this.bubble){this.bubble=!1,this.invuln=1.2,this.emit("bubble",{o:e,x:t});return}this.stats.hits++,this.lastHit=this.dist;let n=this.combo;if(this.setCombo(0),i.lethal&&this.shield<=0){this.alive=!1,this.stats.bestSmash=Math.max(this.stats.bestSmash,this.odSmash),this.emit("death",{o:e,x:t,lost:n});return}i.lethal&&(this.shield--,this.shieldT=0),i.hitPenalty&&(this.timeLeft=Math.max(.01,this.timeLeft-i.hitPenalty)),this.invuln=1.6,this.slow=.5,this.emit("hit",{o:e,x:t,lost:n,penalty:i.hitPenalty})}addScore(e){let t=Math.round(e*this.multTotal);return this.score+=t,t}addEnergy(e){this.od>0||(this.energy=Math.min(100,this.energy+e*(this.mode.energyMul||1)),this.energy>=100&&!this.ready&&(this.ready=!0,this.emit("ready")))}addCombo(e,t){t&&(this.comboT=this.comboTime),this.setCombo(this.combo+e)}setCombo(e){let t=this.mult,i=0;for(;i+1<Kn.length&&e>=Kn[i+1];)i++;this.combo=e,this.mult=i+1,this.stats.maxCombo=Math.max(this.stats.maxCombo,e),this.stats.maxMult=Math.max(this.stats.maxMult,this.mult),this.mult!==t&&this.emit("mult",{up:this.mult>t,mult:this.mult})}fadeCombo(){this.comboT=1.3,this.setCombo(this.mult>1?Kn[this.mult-1]-1:0),this.emit("fade")}};var Cn=class{constructor({useOD:e=!1,err:t=0,rand:i=Math.random}={}){Object.assign(this,{useOD:e,err:t,rand:i,done:null,seen:null,miss:!1})}update(e){let t=e.dist,i=e.speed;this.useOD&&e.energy>=100&&e.overdrive();let n=e.gen.path.find(o=>o.end+dt.halfLen+.1>t);if(!n||(this.seen!==n&&(this.seen=n,this.miss=this.rand()<this.err),this.miss)||(n.lane!==e.p.lane&&e.move(Math.sign(n.lane-e.p.lane)),this.done===n))return;let r=(n.s+n.end)/2-t,a=Math.abs(e.p.x-yt(n.lane))<1.6;n.action===Ui&&r<i*dt.jumpTime*.5&&a&&(e.jump(),this.done=n),n.action===Jn&&r<i*.2+.5&&(e.slide(),e.slideEnd(),this.done=n)}};var Ci=Math.PI*2,Ei=()=>Math.random()*2-1;function Ut(s,e,t,i=1){let n=s.sampleRate,r=Math.floor(n*e),a=s.createBuffer(i,r,n);for(let o=0;o<i;o++){let l=a.getChannelData(o),c=t(n,o),h=0;for(let d=0;d<r;d++)l[d]=c(d/n,d),h=Math.max(h,Math.abs(l[d]));let u=Math.min(r,200);for(let d=0;d<u;d++)l[r-1-d]*=d/u;if(h>0)for(let d=0;d<r;d++)l[d]/=h}return a}function sn(s){let e=0,t=0;return(i,n,r)=>{let a=2*Math.sin(Math.PI*Math.min(n,s/6.5)/s);e+=a*t;let o=i-e-r*t;return t+=a*o,{l:e,b:t,h:o}}}function Gu(s){let e={};e.kick=Ut(s,.42,()=>{let r=0;return a=>{let o=46+190*Math.exp(-a*42)+60*Math.exp(-a*12);return r+=Ci*o/s.sampleRate,Math.tanh((Math.sin(r)*Math.exp(-a*7.5)+Ei()*Math.exp(-a*420)*.5)*2.6)}}),e.softkick=Ut(s,.4,()=>{let r=0;return a=>(r+=Ci*(44+80*Math.exp(-a*30))/s.sampleRate,Math.sin(r)*Math.exp(-a*9))}),e.clap=Ut(s,.36,r=>{let a=sn(r);return o=>{let l=0;for(let h of[0,.011,.023])o>=h&&(l=Math.max(l,Math.exp(-(o-h)*130)));l=Math.max(l,o>.032?Math.exp(-(o-.032)*17)*.75:0);let c=a(Ei(),1500,.55);return Math.tanh((c.b+c.h*.25)*l*2.4)}},2),e.snare=Ut(s,.28,r=>{let a=sn(r),o=0;return l=>(o+=Ci*(185+120*Math.exp(-l*50))/r,Math.tanh(Math.sin(o)*Math.exp(-l*24)*.9+a(Ei(),3800,.8).h*Math.exp(-l*19)*.8))});let t=(r,a)=>{let o=sn(r),l=[3120,4170,5320,6410,7730,8890];return c=>{let h=0;for(let u of l)h+=Math.sign(Math.sin(Ci*u*c));return o(h*.12+Ei()*.75,7200,.7).h*Math.exp(-c*a)}};e.hat=Ut(s,.09,r=>t(r,62)),e.openhat=Ut(s,.3,r=>t(r,13)),e.crash=Ut(s,1.9,r=>t(r,2.3),2),e.bell=Ut(s,.42,r=>{let a=sn(r),o=sn(r);return l=>{let c=Math.sign(Math.sin(Ci*554.4*l))+Math.sign(Math.sin(Ci*831.6*1.003*l))*.8,h=a(c,1650,.5),u=o(c,900,.8);return Math.tanh((h.b*.9+u.b*.55)*(Math.exp(-l*40)*1.1+Math.exp(-l*9)*.75)*1.7)}}),e.impact=Ut(s,1.7,r=>{let a=sn(r),o=0;return l=>(o+=Ci*(28+95*Math.exp(-l*7))/r,Math.tanh(Math.sin(o)*Math.exp(-l*2.4)*2.2+a(Ei(),300+5200*Math.exp(-l*9),.9).l*Math.exp(-l*5)*1.6))},2),e.crunch=Ut(s,.5,r=>{let a=sn(r),o=0;return(l,c)=>(c%Math.floor(3+l*70)===0&&(o=Ei()),Math.tanh(a(o,900+4200*Math.exp(-l*14),.7).l*Math.exp(-l*9)*3.2))},2),e.glass=Ut(s,.55,r=>{let a=sn(r),o=Array.from({length:11},()=>[1900+Math.random()*6200,Math.random()*.07,14+Math.random()*26]);return l=>{let c=0;for(let[h,u,d]of o)l>u&&(c+=Math.sin(Ci*h*(l-u))*Math.exp(-(l-u)*d)*.22);return c+a(Ei(),4600,.9).h*Math.exp(-l*34)*.55}},2),e.whoosh=Ut(s,.42,r=>{let a=sn(r);return o=>{let l=o/.42,c=Math.sin(Math.PI*Math.pow(l,.55))**2;return a(Ei(),380+3400*Math.sin(Math.PI*Math.pow(l,.6)),.42).b*c}}),e.riser=Ut(s,1.1,r=>{let a=sn(r);return o=>a(Ei(),300+7e3*(o/1.1)**2,.35).b*(o/1.1)**2},2),e.tom=Ut(s,.36,()=>{let r=0;return a=>(r+=Ci*(118+95*Math.exp(-a*26))/s.sampleRate,Math.tanh(Math.sin(r)*Math.exp(-a*12)*1.5+Ei()*Math.exp(-a*260)*.5))}),e.rim=Ut(s,.09,()=>r=>(Math.sin(Ci*1720*r)+Math.sin(Ci*2310*r)*.6)*Math.exp(-r*85)+Ei()*Math.exp(-r*500)*.4);let i=r=>()=>{let a=0;return(o,l)=>(l%r===0&&(a=Ei()>0?1:-1),a)};e.chipnoise=Ut(s,.2,()=>{let r=i(5)();return(a,o)=>r(a,o)*Math.exp(-a*20)}),e.chiphat=Ut(s,.05,()=>{let r=i(2)();return(a,o)=>r(a,o)*Math.exp(-a*75)}),e.marimba=Ut(s,.8,()=>r=>Math.sin(Ci*440*r)*Math.exp(-r*7)+Math.sin(Ci*1760*r)*Math.exp(-r*26)*.4+Math.sin(Ci*4350*r)*Math.exp(-r*70)*.16);let n=(r,a,o,l)=>{let c=Math.round(r/a),h=new Float32Array(c),u=0;for(let f=0;f<c;f++)u+=(Ei()-u)*l,h[f]=u;let d=0;return()=>{let f=h[d],p=h[(d+1)%c];return h[d]=(f+p)*.5*o,d=(d+1)%c,f}};return e.oud=Ut(s,1.1,r=>{let a=n(r,220,.994,.55),o=n(r,220.9,.994,.45);return l=>Math.tanh((a()+o())*1.5)*Math.exp(-l*1.6)}),e.chug=Ut(s,.3,r=>{let a=n(r,82.41,.975,.8),o=n(r,123.6,.975,.8),l=n(r,164.8,.97,.7),c=sn(r);return h=>c(Math.tanh((a()+o()+l()*.7)*9),2700,.9).l*Math.exp(-h*7)}),e.noise=Ut(s,2,()=>()=>Ei()),e}function Vu(s,e=1.9){let t=Math.floor(s.sampleRate*e),i=s.createBuffer(2,t,s.sampleRate);for(let n=0;n<2;n++){let r=i.getChannelData(n),a=0;for(let o=0;o<t;o++){let l=o/t;a+=(Ei()-a)*(.75-.55*l),r[o]=a*(1-l)**2.6*(o<600?o/600:1)}}return i}function Cc(s,e){let t=s.createWaveShaper(),i=new Float32Array(1025);for(let n=0;n<1025;n++){let r=n/512-1;i[n]=Math.tanh(r*e+.08*r*r*e)}return t.curve=i,t.oversample="2x",t}var jn=s=>440*2**((s-69)/12);var Qn="9...9...9...9...",gn="....9.......9...",Wu={coast:{name:"GOLDEN HOUR LOOP",key:33,bpm:122,lead:2.1,gain:1,scale:[0,3,5,7,10],drums:{k:Qn,s:gn,h:"5.7.5.7.5.7.5.75",o:"..6...6...6...6.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,null,0,0,12,null,0,null,0,null,0,0,12,null,0,10,0,null,0,0,12,null,0,null,0,null,0,0,12,null,7,10],hookVoice:"supersaw",hooks:{A:[12,null,null,null,null,null,10,null,7,null,null,null,3,null,5,null,7,null,null,null,null,null,5,null,3,null,null,null,2,null,3,null],B:[15,null,null,14,null,null,12,null,null,null,10,null,12,null,null,null,7,null,null,10,null,null,12,null,null,null,14,null,10,null,null,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:.9,arpVoice:"pluck",arp:[0,1,2,3,2,1,0,2]},reef:{name:"BLUE HOUR ROLLERS",key:29,bpm:172,push:.4,lead:.95,gain:1,scale:[0,3,5,7,10],drums:{k:"9.........8.....",s:gn,h:"7.5.6.5.7.5.6.57",p:".......3.2.....3",od:{k:"9.....7...8....."}},snare:"snare",perc:"rim",bassVoice:"reese",bassLen:5,bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,3,null,0,null,null,null,null,null,0,null,null,null,-5,null,null,null,-2,null],hookVoice:"keys",hooks:{A:[14,null,null,null,12,null,null,10,null,null,7,null,null,null,null,null,10,null,null,null,7,null,null,5,null,null,3,null,null,null,null,null],B:[7,null,null,10,null,null,14,null,null,null,null,null,15,null,14,null,10,null,null,7,null,null,12,null,null,null,null,null,null,null,10,null]},chords:[[0,"m9"],[-4,"M9"],[-2,"M"],[-5,"m9"]],pad:1.2,arpVoice:"soft",arp:[2,0,3,1]},dune:{name:"SERPENT ROAD",key:30,bpm:144,lead:1.75,gain:1,scale:[0,1,4,5,7],drums:{k:"9.....7...8.....",s:"........9.......",h:"7.5.7.5.7.5575.5",p:"8..55.6.8.5.6.55",od:{k:"9..9..7...8..9.."}},snare:"clap",perc:"tom",bassVoice:"808",bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,null,null,0,null,null,null,null,null,1,null,null,null,0,null,null,null,4,null],hookVoice:"oud",hooks:{A:[12,null,13,12,null,null,10,null,8,null,7,null,5,4,null,null,5,null,7,null,8,7,5,null,4,null,1,null,0,null,null,null],B:[0,null,4,null,5,null,7,null,8,7,8,null,10,null,8,null,7,null,null,8,7,5,4,null,5,4,1,null,0,null,null,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[0,"5"]],pad:.7,arpVoice:"oud",arp:[0,1,2,1]},frost:{name:"NORTHERN ENGINE",key:30,bpm:138,lead:2.4,gain:1,scale:[0,3,5,7,10],drums:{k:Qn,s:gn,h:"3.5.3.5.3.5.3.5.",o:"..8...8...8...8."},snare:"clap",bassVoice:"saw",bass:[null,null,0,0,null,null,0,0,null,null,0,0,null,null,0,12,null,null,0,0,null,null,0,0,null,null,0,0,null,null,12,0],hookVoice:"supersaw",hooks:{A:[7,null,null,7,null,null,10,null,null,12,null,null,10,null,7,null,8,null,null,8,null,null,7,null,null,5,null,null,3,null,5,null],B:[12,null,null,12,null,null,14,null,null,15,null,null,14,null,12,null,10,null,null,10,null,null,12,null,null,7,null,null,8,null,10,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:1.1,arpVoice:"pluck",arp:[0,2,3,1,2,3,0,3]},candy:{name:"LEVEL SUGAR",key:36,bpm:156,lead:2.7,gain:.9,scale:[0,2,4,7,9],drums:{k:"9...9...9...9.7.",s:gn,h:"6.4.6.4.6.4.6.44",od:{k:"9.9.9.9.9.9.9.9."}},snare:"chipnoise",hat:"chiphat",bassVoice:"pulse",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,7,0,null,12,null,0,null,12,null,0,null,12,null,7,null,12,null],hookVoice:"chip",hooks:{A:[12,null,16,null,19,null,16,null,21,null,19,null,16,14,12,null,14,null,17,null,21,null,17,null,19,null,17,16,14,null,null,null],B:[24,null,23,null,19,null,16,null,21,null,null,19,null,null,16,null,17,null,21,null,24,null,21,null,23,null,21,19,17,null,14,null]},chords:[[0,"M"],[-5,"M"],[-3,"m"],[5,"M"]],arpVoice:"chip",arp:[0,1,2,3],arpMin:0},haunt:{name:"MIDNIGHT MANSION",key:31,bpm:124,swing:.34,lead:1.8,gain:1,scale:[0,3,5,7,11],drums:{k:Qn,s:"....8.......8..4",h:"7.457.457.457.45",p:"..5...5...5...5.",od:{s:"....9..5....9.55"}},snare:"snare",perc:"rim",bassVoice:"upright",bass:[0,null,null,null,7,null,null,null,3,null,null,null,7,null,null,null,0,null,null,null,7,null,null,6,5,null,null,null,7,null,10,null],hookVoice:"brass",hooks:{A:[7,null,null,6,7,null,3,null,null,null,0,null,2,3,null,null,5,null,null,4,5,null,2,null,null,null,-1,null,0,null,null,null],B:[12,null,11,12,null,null,7,null,8,null,7,8,null,null,3,null,5,null,3,5,null,null,2,null,3,null,2,-1,0,null,null,null]},chords:[[0,"m"],[5,"m"],[-5,"7"],[0,"m"]],compVoice:"organ",comp:"..7...7...7..57.",arpVoice:"organ",arp:[3,2,1,2],arpMin:.6},caldera:{name:"MOLTEN THRONE",key:28,bpm:160,lead:1.9,gain:.72,scale:[0,3,5,7,10],drums:{k:"9.7.9.779.7.9.77",s:gn,h:"8...8...8...8...",o:"....3.......3...",od:{k:"9797979797979797"}},snare:"snare",bassVoice:"pick",bass:[0,null,0,0,null,0,null,0,0,null,0,null,0,0,null,0,0,null,0,0,null,0,null,0,0,null,0,null,3,null,1,null],hookVoice:"guitar",hooks:{A:[12,null,null,null,15,null,14,null,12,null,null,null,7,null,null,null,8,null,null,null,10,null,8,null,7,null,null,null,3,null,1,null],B:[0,7,12,7,15,7,12,7,0,7,12,7,14,7,12,7,1,8,13,8,15,8,13,8,3,10,15,10,17,15,14,10]},chords:[[0,"5"],[0,"5"],[-4,"5"],[1,"5"]],compVoice:"chug",comp:"9.69.6.69.6.96.6",arpVoice:null},canopy:{name:"ROOTS OF THE SUN",key:33,bpm:126,lead:1.6,gain:1,scale:[0,3,5,7,10],drums:{k:Qn,s:"............7...",h:"4564456445644564",p:"8..6..7...6.7.5.",o:"..5...5...5...5.",od:{s:gn}},snare:"clap",perc:"tom",perc2:["rim","7..7...7..7.7..."],bassVoice:"round",bass:[0,null,null,0,null,null,0,null,null,null,7,null,null,10,null,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,3,null,null],hookVoice:"marimba",hooks:{A:[12,null,null,10,null,7,null,null,10,null,12,null,null,7,null,null,12,null,null,10,null,14,null,null,12,null,10,null,7,null,5,null],B:[0,null,7,null,12,7,null,10,null,7,null,5,7,null,3,null,0,null,7,null,12,7,null,15,null,14,null,12,10,null,7,null]},chords:[[0,"m"],[0,"m"],[5,"M"],[3,"M"]],pad:.7,arpVoice:"marimba",arp:[0,2,1,3,2]},cloud:{name:"SKY HIGH DRIFT",key:33,bpm:156,lead:2.2,gain:.95,scale:[0,3,5,7,10],drums:{k:Qn,s:gn,h:"..7...7...7...7.",o:"..5...5...5...5.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,10,12],hookVoice:"supersaw",hooks:{A:[12,null,12,null,14,null,15,null,null,null,14,null,12,null,10,null,12,null,null,null,7,null,null,null,10,null,12,null,14,null,15,null],B:[19,null,17,null,15,null,14,null,15,null,17,null,19,null,null,null,22,null,19,null,17,null,15,null,14,null,12,null,14,null,null,null]},chords:[[0,"m"],[-4,"M"],[-2,"M"],[3,"M"]],pad:.8,arpVoice:"pluck",arp:[0,1,2,3,2,1,2,3]},lunar:{name:"LOW ORBIT BOOGIE",key:29,bpm:118,lead:1.9,gain:1,scale:[0,3,5,7,10],drums:{k:Qn,s:gn,h:"5.7.5.7.5.7.5.7.",o:"..8...8...8...8.",p:"...5.....5..5...",od:{k:"9...9...9...9.9."}},snare:"clap",perc:"rim",bassVoice:"round",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,10,0,null,12,null,0,null,12,null,3,null,15,null,5,null,17,null],hookVoice:"keys",hooks:{A:[12,null,null,10,12,null,15,null,null,null,12,null,10,null,7,null,10,null,null,7,null,5,null,3,null,null,5,null,7,null,null,null],B:[15,null,15,null,17,null,15,null,12,null,null,null,10,null,12,null,15,null,15,null,19,null,17,null,15,null,12,null,10,null,null,null]},chords:[[0,"m9"],[5,"M9"],[3,"M9"],[-2,"M"]],compVoice:"stab",comp:"..7..7....7..7..",arpVoice:"soft",arp:[0,2,1,3],arpMin:.3},sakura:{name:"PETAL FREEWAY",key:34,bpm:112,lead:1.8,gain:1,scale:[0,2,4,7,9],drums:{k:"9.....7.9.......",s:gn,h:"6.5.6.5.6.5.6.56",o:"..............6.",od:{k:"9.....7.9.7....."}},snare:"snare",bassVoice:"round",bass:[0,null,null,0,null,null,7,null,12,null,null,7,null,null,5,null,0,null,null,0,null,null,7,null,9,null,null,7,null,5,4,null],hookVoice:"keys",hooks:{A:[16,null,null,14,null,null,12,null,14,null,16,null,19,null,null,null,21,null,null,19,null,null,16,null,14,null,12,null,14,null,null,null],B:[12,null,14,null,16,null,null,19,null,null,16,null,14,null,12,null,9,null,12,null,14,null,null,16,null,null,14,null,12,null,null,null]},chords:[[0,"M9"],[-3,"m9"],[5,"M9"],[7,"7"]],pad:.9,arpVoice:"pluck",arp:[0,2,1,3,2,1],arpMin:.25},rust:{name:"IRON LUNG",key:28,bpm:136,push:.3,lead:1.5,gain:.9,scale:[0,1,3,7,10],drums:{k:"9.....9.9.....7.",s:"....9..5....9...",h:"7.5.7.5.7.5.7.57",p:"...6.......6..6.",od:{k:"9..9..9.9..9..7.",s:"....9..5.5..9.55"}},snare:"snare",perc:"tom",bassVoice:"reese",bassLen:3,bass:[0,null,null,0,null,null,0,null,null,null,1,null,null,null,3,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,null,-5,null],hookVoice:"stab",hooks:{A:[12,null,null,12,null,null,13,null,null,null,12,null,10,null,null,null,7,null,null,7,null,null,8,null,null,null,7,null,3,null,null,null],B:[0,null,12,null,0,null,13,null,0,null,15,null,13,null,12,null,0,null,12,null,0,null,10,null,0,null,8,null,7,null,3,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[-2,"5"]],compVoice:"chug",comp:"9..9..9...9..9..",arpVoice:null},hexcore:{name:"REACTOR HYMN",key:28,bpm:140,lead:1.35,gain:1,scale:[0,3,5,7,10],drums:{k:Qn,s:"....6.......6...",h:"4.4.4.4.4.4.4.44",o:"..9...9...9...9.",p:"...5..5....5..5."},snare:"clap",perc:"rim",bassVoice:"rumble",bass:[null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,1,0],hookVoice:"acid",hooks:{A:[0,null,0,12,null,0,3,null,0,0,null,12,0,null,1,null,0,null,0,12,null,0,3,null,0,7,null,12,10,null,1,null],B:[12,0,null,0,15,null,0,12,null,0,0,null,13,null,0,null,12,0,null,0,15,null,0,18,null,12,0,null,13,null,1,0]},chords:[[0,"m"],[0,"m"],[1,"M"],[0,"m"]],pad:.5,arpVoice:null,compVoice:"stab",comp:"...6..6.....6..."},storm:{name:"EYE OF THE STORM",key:29,bpm:140,lead:1.5,gain:1.05,scale:[0,1,3,7,8],drums:{k:"9.........9.....",s:"........9.......",h:"6.4.6.4.6.4.6.46",p:"......5.......5.",od:{k:"9.....9...9.9...",s:"........9.....5."}},snare:"snare",perc:"rim",bassVoice:"reese",bassLen:2,bass:[0,null,0,0,null,0,null,0,0,null,null,0,12,null,0,null,0,null,0,0,null,1,null,1,0,null,null,0,13,null,12,null],hookVoice:"acid",hooks:{A:[12,null,null,null,13,null,12,null,null,null,8,null,7,null,null,null,12,null,null,null,15,null,13,null,null,null,12,null,8,null,7,null],B:[0,null,12,null,0,12,null,13,0,null,15,null,13,null,12,null,0,null,12,null,0,12,null,8,0,null,7,null,8,null,1,null]},chords:[[0,"m"],[0,"m"],[1,"M"],[-4,"M"]],pad:.6,compVoice:"stab",comp:"9.....9...9.....",arpVoice:null},savanna:{name:"RED SUN STRUT",key:31,bpm:108,swing:.2,lead:1.7,gain:1,scale:[0,3,5,7,10],drums:{k:"9.....9...9.....",s:"....8.......8...",h:"7.5.7557.5.7557.",p:"..6..6.6..6..6.6",o:"......5.......5.",od:{k:"9..9..9...9..9.."}},snare:"clap",perc:"tom",perc2:["rim","7.7..7.7.7..7..."],bassVoice:"round",bass:[0,null,null,0,null,null,7,null,10,null,12,null,10,null,7,null,0,null,null,0,null,null,5,null,7,null,10,null,7,null,3,null],hookVoice:"brass",hooks:{A:[12,null,12,null,15,null,12,null,10,null,7,null,10,null,null,null,12,null,12,null,17,null,15,null,12,null,10,null,12,null,null,null],B:[7,null,10,12,null,10,null,7,null,5,7,null,3,null,0,null,7,null,10,12,null,15,null,17,null,15,12,null,10,null,7,null]},chords:[[0,"m"],[5,"M"],[0,"m"],[-2,"M"]],compVoice:"stab",comp:"..7..7.7..7..7..",arpVoice:"marimba",arp:[0,2,1,3,2,1],arpMin:.2},vapor:{name:"FOOD COURT FOREVER",key:34,bpm:118,lead:1.8,gain:1,scale:[0,2,4,7,9],drums:{k:Qn,s:gn,h:"..7...7...7...7.",o:"..6...6...6...6.",p:"...5......5.....",od:{k:"9...9...9...9.9."}},snare:"clap",perc:"rim",bassVoice:"round",bass:[0,null,12,null,null,12,0,null,10,null,12,null,null,7,9,null,0,null,12,null,null,12,0,null,5,null,7,null,9,null,12,null],hookVoice:"keys",hooks:{A:[16,null,null,14,16,null,19,null,null,null,16,null,14,null,12,null,14,null,null,12,14,null,16,null,null,null,12,null,9,null,null,null],B:[19,null,21,null,19,null,16,null,14,null,16,null,19,null,null,null,21,null,23,null,21,null,19,null,16,null,14,null,12,null,null,null]},chords:[[0,"M9"],[-3,"m9"],[2,"m9"],[7,"7"]],compVoice:"stab",comp:"..7...7..7..7...",pad:.8,arpVoice:"pluck",arp:[0,1,2,3,2,1],arpMin:.3},swamp:{name:"GATOR GAS",key:28,bpm:104,swing:.32,lead:1.6,gain:.95,scale:[0,3,5,7,10],drums:{k:"9.....9.9.......",s:"....9.......9..5",h:"7.57.57.57.57.57",p:"..........6.....",od:{k:"9..9..9.9..9...."}},snare:"snare",perc:"tom",bassVoice:"upright",bass:[0,null,null,0,3,null,5,null,6,null,7,null,null,null,5,null,0,null,null,0,3,null,5,null,7,null,10,null,7,null,5,null],hookVoice:"guitar",hooks:{A:[12,null,null,10,12,null,15,null,12,null,10,null,7,null,null,null,10,null,null,7,10,null,12,null,10,null,7,null,5,null,3,null],B:[0,null,3,null,5,6,7,null,null,null,10,null,7,null,5,null,3,null,5,null,3,null,0,null,-2,null,0,null,null,null,null,null]},chords:[[0,"7"],[5,"7"],[0,"7"],[7,"7"]],compVoice:"chug",comp:"9..9..9.9..9..9.",arpVoice:"organ",arp:[0,1,2,3],arpMin:.6}};var B=null,Ys={meridian:{name:"DEAD STAR DRIFT",key:30,bpm:144,riffs:{A:[0,B,B,0,B,B,3,B,0,B,-2,B,0,B,B,7,0,B,B,0,B,B,5,B,3,B,2,B,-2,B,B,B],B:[7,B,7,B,B,5,B,3,B,B,5,B,3,B,2,B,0,B,0,B,B,3,B,2,B,B,-2,B,0,B,B,B],C:[12,B,B,10,B,B,7,B,8,B,7,B,5,B,3,B,5,B,B,3,B,B,2,B,3,B,2,B,0,B,-2,B]},chords:{A:[0,0,-4,-2],B:[0,3,-4,-2],C:[-4,-2,0,0]}},prism:{name:"AURORA SLIP",key:33,bpm:140,riffs:{A:[7,B,B,3,B,B,5,B,B,7,B,B,10,B,7,B,5,B,B,3,B,B,0,B,B,2,B,B,3,B,B,B],B:[0,B,B,7,B,B,12,B,B,10,B,B,7,B,5,B,3,B,B,7,B,B,10,B,B,7,B,B,5,B,2,B],C:[15,B,14,B,12,B,B,7,B,B,10,B,12,B,B,B,14,B,12,B,10,B,B,5,B,B,7,B,3,B,B,B]},chords:{A:[0,-4,3,-2],B:[-4,-2,0,3],C:[5,0,-4,-2]}},blackline:{name:"ZERO LIGHT",key:29,bpm:152,riffs:{A:[0,B,B,B,0,B,0,B,B,B,6,B,5,B,B,B,0,B,B,B,0,B,0,B,B,B,3,B,-1,B,B,B],B:[12,B,0,B,11,B,0,B,7,B,0,B,6,B,5,B,12,B,0,B,11,B,0,B,7,B,0,B,3,B,2,B],C:[0,3,B,0,B,5,B,0,B,6,B,5,B,3,B,B,0,3,B,0,B,7,B,0,B,6,B,5,B,3,2,B]},chords:{A:[0,0,0,-1],B:[0,0,-4,-5],C:[5,5,0,-1]}},...Wu},$u=[0,3,5,7,10],qp={m:[0,3,7,12],M:[0,4,7,12],5:[0,7,12,19],7:[0,4,7,10],m9:[0,3,10,14],M9:[0,4,11,14]},Ga=Object.fromEntries(Object.entries(Ys).map(([s,e])=>[s,e.name])),Xp="AABACCBADUCCBACA",Yp="AABACCBADUBBCCAB",ys=4,Kp={A:"x...x...x...x...",B:"x...x..x..x.x...",C:"x..x..x...x.x..x"},Zp=(s,e)=>s.map(t=>{if(t===null)return null;let i=Math.floor(t/12),n=(t%12+12)%12,r=e.findIndex(a=>a>=n);return r<0&&(r=e.length),r+1<e.length?i*12+e[r+1]:(i+1)*12+e[(r+1)%e.length]}),Jp={A:[0,3,6,10,14],B:[0,2,6,8,11,14],C:[0,3,6,8,10,13]},Va=1024,Ha=class{constructor(e,t,i,n){Object.assign(this,{ctx:e,S:t,intensity:0,od:0,style:"menu",on:!1,beats:[],step:0,nextT:0,tempo:144,speed:0}),this.song=Ys.meridian;let r=(d,f)=>{let p=e.createGain();return p.gain.value=d,p.connect(f),p};this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=900,this.filter.Q.value=.6,this.out=r(1,i),this.trim=r(1,this.out),this.filter.connect(this.trim),this.duck=r(1,this.filter),this.L={drums:r(.9,this.filter),perc:r(0,this.filter),bass:r(.6,this.duck),bell:r(0,this.duck),pad:r(.2,this.duck),arp:r(0,this.duck),lead:r(0,this.duck)},this.rev=r(.5,n);for(let d of["bell","pad","lead","arp"])this.L[d].connect(this.rev);this.clap=r(.22,n),this.L.perc.connect(this.clap),this.sub=e.createOscillator(),this.sub.type="sine",this.sub.frequency.value=46,this.saw=e.createOscillator(),this.saw.type="sawtooth",this.saw.frequency.value=46;let a=r(.22,this.bassEnv=r(0,this.drive=Cc(e,3.4)));this.sub.connect(this.bassEnv),this.saw.connect(a),this.bassLP=e.createBiquadFilter(),this.bassLP.type="lowpass",this.bassLP.frequency.value=420,this.drive.connect(this.bassLP),this.bassLP.connect(this.L.bass),this.sub.start(),this.saw.start();let o=Cc(e,7),l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=3600,this.amp=e.createGain(),this.amp.connect(o),o.connect(l),l.connect(r(.3,this.L.bell));let c=new Float32Array(24),h=new Float32Array(24);for(let d=1;d<24;d++)c[d]=2/(d*Math.PI)*Math.sin(d*Math.PI*.25);this.thin=e.createPeriodicWave(h,c);let u=new Float32Array(9);for(let[d,f]of[[1,1],[2,.7],[3,.45],[4,.35],[6,.2],[8,.16]])u[d]=f;this.organ=e.createPeriodicWave(new Float32Array(9),u)}setSong(e){this.song=Ys[e]||Ys.meridian}secOf(e,t){return this.boss?Math.floor(e/ys)%2?"B":"C":t[Math.floor(e/ys)%t.length]}hookC(e){return e._c||=[...Zp(e.hooks.A.slice(0,16),e.scale||$u),...e.hooks.B.slice(16)]}get key(){return this.song.key}get scale(){return this.song.scale||$u}travel(e){let t=this.ctx.currentTime;this.setSong(e),this.step=0,this.nextT=t+.06,this.beats.length=0,this.arrived=!0,this.bassEnv.gain.cancelScheduledValues(t),this.bassEnv.gain.setTargetAtTime(0,t,.02)}start(e,{restart:t=!0}={}){let i=this.ctx.currentTime;this.style=e,(t||!this.on)&&(this.step=0,this.nextT=i+.04,this.beats.length=0,this.arrived=!1),this.on=!0,this.out.gain.cancelScheduledValues(i),this.out.gain.setTargetAtTime(1,i,.02),this.mix(.05)}stop(e=.5){let t=this.ctx.currentTime;this.on=!1,this.filter.frequency.cancelScheduledValues(t),this.filter.frequency.setTargetAtTime(90,t,e*.35),this.out.gain.setTargetAtTime(0,t+e*.5,e*.3),this.bassEnv.gain.cancelScheduledValues(t),this.bassEnv.gain.setTargetAtTime(0,t,.08),this.sub.frequency.setTargetAtTime(20,t,.2)}muffle(e){this.muffled=e,this.mix(.08)}dip(){let e=this.ctx.currentTime,t=60/(this.tempo||120);this.dipUntil=e+t,this.filter.frequency.cancelScheduledValues(e),this.filter.frequency.setTargetAtTime(240,e,.015),setTimeout(()=>this.mix(.15),t*1e3+20)}set(e,t,i){this.intensity=e,this.od=t,this.speed=i}mix(e=.25){let t=this.ctx.currentTime,i=this.intensity,n=this.od,r=this.L,a=(h,u)=>h.gain.setTargetAtTime(u,t,e),o=this.style,l=(h,u)=>Math.min(1,Math.max(0,(i-h)/(u-h))),c=18e3;o==="menu"?(a(r.drums,.45),a(r.perc,.5),a(r.bass,.22),a(r.bell,.42),a(r.pad,.3),a(r.arp,.1),a(r.lead,0),c=2100):o==="zen"?(a(r.drums,.4),a(r.perc,.26),a(r.bass,.2),a(r.bell,.16),a(r.pad,.75),a(r.arp,.62),a(r.lead,n*.22),c=3800+n*9e3):this.song.drums?(a(r.drums,.62),a(r.perc,.72+.2*l(0,.5)),a(r.bass,.34+n*.04),a(r.bell,.6+.1*l(0,.5)),a(r.pad,.34+.12*l(.2,.8)),a(r.arp,.3+.3*l(.1,.6)),a(r.lead,.25*l(.5,1)+n*.4),c=11e3+7e3*Math.max(l(0,.4),n)):(a(r.drums,.58+.1*l(0,.4)),a(r.perc,.55+.55*l(.03,.4)+n*.1),a(r.bass,.25+.08*l(.1,.8)+n*.04),a(r.bell,.46+.3*l(0,.35)),a(r.pad,.16+.34*l(.25,.8)+n*.14),a(r.arp,.5*l(.25,.6)+n*.16),a(r.lead,.42*l(.65,1)+n*.5),c=5200+12e3*Math.max(l(0,.3),n)),o!=="menu"&&o!=="zen"&&(c*=.42+.58*Math.min(1,Math.max(0,this.speed||0))),t<(this.dipUntil||0)&&(c=240),this.trim.gain.setTargetAtTime(this.song.gain||1,t,.03),this.muffled&&(c=420),a(this.rev,this.muffled?.04:.5),a(this.clap,this.muffled?.02:.22),this.filter.frequency.setTargetAtTime(c,t,e),this.bassLP.frequency.setTargetAtTime(380+500*i+900*n,t,e)}tick(e=.14){if(!this.on)return;let t=this.ctx.currentTime;for(this.nextT<t-.3&&(this.nextT=t+.02),t-(this.lastMix||0)>.1&&(this.lastMix=t,this.mix());this.nextT<t+e;)this.tempo=this.style==="zen"?this.song.drums?this.song.bpm*.86:118:this.song.bpm+(this.style==="menu"?-8:(this.speed*20+this.od*5)*(this.song.push??1)+(this.boss?6:0)+(this.boss&&this.rage?8:0)),this.song.drums?this.playGenre(this.step,this.nextT):this.play(this.step,this.nextT),this.step++,this.nextT+=15/this.tempo}one(e,t,i,n,{rate:r=1,pan:a=0}={}){let o=this.ctx.createBufferSource(),l=this.ctx.createGain();if(o.buffer=e,o.playbackRate.value=r,l.gain.value=i,o.connect(l),a){let c=this.ctx.createStereoPanner();c.pan.value=a,l.connect(c),c.connect(n)}else l.connect(n);o.start(t)}tone(e,t,i,n,r,a,{cut:o=3e3,q:l=1,det:c=0,att:h=.004,sweep:u=1}={}){let d=this.ctx,f=d.createOscillator(),p=d.createGain(),y=d.createBiquadFilter();typeof e=="string"?f.type=e:f.setPeriodicWave(e),f.frequency.value=jn(t),f.detune.value=c,y.type="lowpass",y.Q.value=l,y.frequency.setValueAtTime(o*u,i),y.frequency.exponentialRampToValueAtTime(Math.max(80,o),i+n*.6),p.gain.setValueAtTime(0,i),p.gain.linearRampToValueAtTime(r,i+h),p.gain.setTargetAtTime(0,i+n*.55,n*.2),f.connect(y),y.connect(p),p.connect(a),f.start(i),f.stop(i+n*1.6)}play(e,t){let{S:i,L:n,song:r}=this,a=this.intensity,o=this.od>.5||this.boss,l=this.style==="menu",c=this.style==="zen",h=e%16,u=Math.floor(e/16),d=l||c?"A":this.secOf(u,Xp),f=u%ys,p=15/this.tempo,y=d==="D",g=d==="U",m=y||g?"A":d;if(g){this.build(e,t,f,h,p);return}let v=r.riffs[m],S=r.chords[m][u%4],_=r.key,E=f===ys-1&&h>=8&&!l&&!c&&!o&&!y,T=u%4===3;if(y||c?h%8===0:o?h%4===0||h===14&&u%2:Kp[m][h]==="x"&&!E){this.one(c||l||y?i.softkick:i.kick,t,c?.8:.95,n.drums);let C=this.duck.gain;C.cancelScheduledValues(t),C.setValueAtTime(c?.75:.34,t),C.linearRampToValueAtTime(1,t+p*3.1),this.beats.push(t)}f===0&&h===0&&(u>0||this.arrived)&&!c&&this.one(i.crash,t,l?.15:.34,n.drums),(h===4||h===12)&&!y&&this.one(i.clap,t,c?.3:.85,n.perc),E&&this.one(i.snare,t,.3+(h-8)*.07,n.perc,{rate:1+(h-8)*.035}),u%8===7&&h===0&&!l&&!c&&this.one(i.riser,t,.2,n.drums,{rate:1.1*this.tempo/240});let b=h%2?p*.08:0;if((y?h%2===0:h%2===0||a>.25&&(h*7+u)%5<2||o)&&this.one(i.hat,t+b,(h%4===2?.34:.18)*(.85+Math.random()*.3),n.perc,{pan:h%4===1?-.3:.18,rate:.96+Math.random()*.08}),h%4===2&&(a>.15||l)&&this.one(i.openhat,t,c?.08:.22,n.perc,{rate:1.05}),a>.5&&T&&h>=12&&this.one(i.hat,t+p/2,.2,n.perc,{rate:1.1,pan:.35}),!E&&(c||y?h===0||h===10&&!y:Jp[m].includes(h)||o&&h%4===2)){let C=h===14&&u%2?12:h===10&&a>.3&&u%4===1?7:0,L=_+S+C,N=jn(L),q=this.bassEnv.gain,A=p*(c?7:2.6);for(let U of[this.sub,this.saw])U.frequency.cancelScheduledValues(t),U.frequency.setTargetAtTime(N,t,h===0?.004:.018);q.cancelScheduledValues(t),q.setTargetAtTime(c?.5:.92,t,.004),q.setTargetAtTime(0,t+A*.6,A*.3)}let P=v[e%32];if(P!==B&&!(l&&u%4===3&&h>8)){let C=2**((_+24+P+12-73)/12);if(n.bell.gain.value>.01&&(this.one(i.bell,t,.62,n.bell,{rate:C,pan:-.06}),this.one(i.bell,t+p*3,.13,n.bell,{rate:C,pan:.5}),a>.45&&f>=ys/2&&this.one(i.bell,t,.2,n.bell,{rate:C*2,pan:.2})),o||a>.7&&!c)for(let L of[-13,0,12])this.tone("sawtooth",_+36+P,t,p*2.4,.15,n.lead,{det:L,cut:2600+a*2500,sweep:2.2,q:3})}if(h===0){let C=[0,5,-5].includes(S)?3:4,L=p*15;for(let[N,q]of[0,C,7,12].entries())for(let A of[-9,8])this.tone("sawtooth",_+24+S+q,t,L,y?.19:.085,n.pad,{det:A+N,cut:c?1300:900+a*900,att:L*.2,q:1.5})}if(a>.28||c||o||l){let C=[0,5,-5].includes(S)?3:4,L=[0,7,12,C+12,7,12,C,19][(e*3+u%2*2)%8];(c?h%2===0:(h*5+u)%8!==3)&&this.tone(c?"triangle":"square",_+36+S+L+(c?12:0),t+b,p*(c?3:1.2),c?.34:.13,n.arp,{cut:900+2600*a+(c?900:0),sweep:2,q:4})}}voice(e,t,i,n,r,a){let o=15/this.tempo,l=n*o,c=this.intensity,h=(u,d,f)=>this.one(this.S[u],i,r*f,a,{rate:2**((t-d)/12)});switch(e){case"supersaw":for(let u of[-16,-6,7,15])this.tone("sawtooth",t,i,l*1.1,r*.2,a,{det:u,cut:2600+c*3500,sweep:1.5,q:.8,att:.01});break;case"pluck":this.tone("sawtooth",t,i,o*1.5,r*.42,a,{cut:700+c*900,sweep:4.5,q:3});break;case"soft":this.tone("triangle",t,i,o*3,r*.5,a,{cut:2600});break;case"keys":this.tone("sine",t,i,o*5,r*.62,a,{cut:6e3}),this.tone("triangle",t+12,i,o*2,r*.2,a,{cut:5e3}),this.tone("sine",t+24,i,o,r*.12,a,{cut:9e3});break;case"chip":this.tone(this.thin,t,i,Math.min(l,o*1.5),r*.5,a,{cut:9e3,q:.3,att:.001});break;case"brass":for(let u of[-8,7])this.tone("sawtooth",t,i,l*.9,r*.36,a,{det:u,cut:1900,sweep:.5,q:1.4,att:.022});this.tone("square",t,i,l*.8,r*.1,a,{cut:1400,att:.02});break;case"organ":this.tone(this.organ,t,i,Math.min(l,o*2),r*.34,a,{cut:4200,q:.4});break;case"stab":for(let u of[-10,9])this.tone("sawtooth",t,i,o*1.4,r*.24,a,{det:u,cut:900,sweep:3,q:3});break;case"acid":this.tone("sawtooth",t,i,o*1.7,r*.42,a,{cut:260+c*700+420*(1+Math.sin(this.step*.11)),sweep:4.2,q:13});break;case"guitar":for(let u of[-5,4])this.tone("sawtooth",t,i,l*1.2,r*.5,this.amp,{det:u,cut:5200,q:.5});break;case"chug":h("chug",40,.5);break;case"oud":h("oud",57,.75);break;case"marimba":h("marimba",69,.85);break}}bassNote(e,t,i,n,r){let a=15/this.tempo,o=this.L.bass,l=n*a;if(e==="808"){let c=jn(t),h=this.bassEnv.gain;for(let u of[this.sub,this.saw])u.frequency.cancelScheduledValues(i),u.frequency.setTargetAtTime(c,i,.012);h.cancelScheduledValues(i),h.setTargetAtTime(r,i,.004),h.setTargetAtTime(0,i+a*2.4,a*1.4);return}if(e==="saw")this.tone("sawtooth",t,i,a*1.1,r*.95,o,{cut:420+this.intensity*500,sweep:3,q:2}),this.tone("sine",t,i,a*1.2,r*.8,o);else if(e==="reese"){for(let c of[-18,17])this.tone("sawtooth",t+12,i,l,r*.5,o,{det:c,cut:360+this.intensity*300,q:1});this.tone("sine",t,i,l,r*1.1,o)}else e==="pulse"?this.tone("triangle",t,i,a*1.6,r*1.5,o,{cut:5e3}):e==="upright"?(this.tone("triangle",t,i,a*3.2,r*1.3,o,{cut:700,sweep:2.5}),this.tone("sine",t,i,a*3,r*.8,o)):e==="pick"?(this.tone("sawtooth",t,i,a*1.1,r*.9,o,{cut:900,sweep:2}),this.tone("sine",t,i,a*1.2,r*.6,o)):e==="round"?(this.tone("sine",t,i,a*2.6,r*1.5,o,{cut:900}),this.tone("triangle",t+12,i,a*1.2,r*.35,o,{cut:800})):e==="rumble"&&(this.tone("sine",t,i,a,r*1.2,o,{cut:300}),this.tone("sawtooth",t,i,a*.9,r*.4,o,{cut:240,q:2}))}playGenre(e,t){let{S:i,L:n,song:r}=this,a=this.intensity,o=this.od>.5||this.boss,l=this.style==="menu",c=this.style==="zen",h=e%16,u=Math.floor(e/16),d=15/this.tempo,f=t+(h%2?d*(r.swing||0):0),p=r.key,y=l||c?"A":this.secOf(u,Yp),g=y==="D";if(y==="U"){this.build(e,t,u%ys,h,d,r);return}let m=o&&r.drums.od?{...r.drums,...r.drums.od}:r.drums,v=A=>A&&A[h]!=="."?+A[h]/9:0,S=(A,U)=>{let G=1;for(;G<8&&A[(U+G)%32]===null;)G++;return G},_=u%4===3&&h>=12&&!l&&!c,E=g?0:v(m.k);if(E&&!(c&&h%8)&&(this.one(c||l?i.softkick:i.kick,f,.95*E,n.drums),h%4===0&&this.beats.push(f),E>.8)){let A=this.duck.gain;A.cancelScheduledValues(f),A.setValueAtTime(c?.8:.45,f),A.linearRampToValueAtTime(1,f+d*2.8)}h===0&&u%8===0&&(u||this.arrived)&&!c&&this.one(i.crash,f,l?.12:.32,n.drums);let T=g?0:v(m.s);_&&!g&&(T=Math.max(T,.4+(h-12)*.12)),T&&this.one(i[r.snare],f,T*(c?.35:.85),n.perc),(T=v(m.h)*(g?h%4===2?.7:0:1))&&this.one(i[r.hat||"hat"],f,T*.42*(.88+Math.random()*.24),n.perc,{pan:h%4===1?-.3:.2,rate:.96+Math.random()*.08}),(T=v(m.o))&&!g&&this.one(i.openhat,f,T*.3,n.perc,{rate:1.05}),(T=v(m.p))&&r.perc&&!g&&this.one(i[r.perc],f,T*.62,n.perc,{rate:[1,1.34,.89,1.12][(h*5+u)%4],pan:Math.sin(h*2.1)*.5}),r.perc2&&!g&&(T=v(r.perc2[1]))&&this.one(i[r.perc2[0]],f,T*.36,n.perc,{pan:.35});let[x,b]=r.chords[y==="C"?(u+2)%4:u%4],P=qp[b],C=e%32,L=y==="B"?r.hooks.B:y==="C"?this.hookC(r):r.hooks.A,N=g?h===0?0:null:r.bass[C];if(N!==null&&!(c&&h%4)&&this.bassNote(r.bassVoice,p+x+N,f,r.bassLen||S(r.bass,C),.6),h===0&&(r.pad||c||g))for(let[A,U]of P.entries())for(let G of[-9,8])this.tone("sawtooth",p+24+x+U,f,d*15,.14*(r.pad||.8)*(g?1.6:1),n.pad,{det:G+A,cut:1e3+a*1200,att:d*2.5,q:.9});if(r.comp&&!g&&(T=v(r.comp))&&!(c&&h%4))if(r.compVoice==="chug")this.voice("chug",p+12+x,f,1,T*(l?.5:1),n.pad);else for(let A of P.slice(0,3))this.voice(r.compVoice,p+24+x+A,f,1,T*.62,n.pad);let q=L[C];if(q!==null){let A=p+24+q+(r.key<33?12:0)+(g?12:0),U=S(L,C);if(g){this.voice("soft",A,f,U,.5*r.lead,n.bell),this.voice("soft",A,f+d*6,U,.16*r.lead,n.bell);return}if(this.voice(r.hookVoice,A,f,U,.62*r.lead,n.bell),r.hookVoice!=="guitar"&&this.voice(r.hookVoice,A,f+d*3,Math.min(U,2),.13*r.lead,n.bell),o||a>.7)for(let G of[-12,11])this.tone("sawtooth",A+12,f,d*Math.min(U,3),.11,n.lead,{det:G,cut:2600+a*2500,sweep:2,q:2})}if(r.arpVoice&&(a>(r.arpMin??.08)||c||l)&&!(c&&h%2)){let A=P[r.arp[e%r.arp.length]];this.voice(r.arpVoice,p+36+x+A,f,1,h%4===0?.85:.62,n.arp)}}build(e,t,i,n,r,a=null){let{S:o,L:l}=this,c=this.song.key,h=a?a.chords[0][0]:this.song.chords.A[0];if(i===ys-1&&n>=14)return;i===0&&n===0&&this.one(o.riser,t,.3,l.drums,{rate:.95*this.tempo/240}),n%(i<2?4:2)===0&&(this.one(o.kick,t,.8,l.drums),this.beats.push(t));let u=[4,2,1,1][i],d=i*16+n;if(n%u===0&&this.one(o[a?.snare||"snare"],t,.22+d/64*.6,l.perc,{rate:1+d/64*.25}),n%2===0&&this.tone("sawtooth",c+12+h,t,r*1.2,.2+i*.05,l.bass,{cut:300+d*30,q:3}),n===0)for(let f of[0,7,12])this.tone("sawtooth",c+24+h+f,t,r*15,.06,l.pad,{cut:600+i*900,att:r*6,q:2})}pulse(){let e=this.ctx.currentTime;for(;this.beats.length>1&&this.beats[1]<=e;)this.beats.shift();let t=this.beats[0];return t!==void 0&&t<=e?Math.exp(-(e-t)*7.5):0}};var Be=(s,e,t,i,n,r=null,a=!1)=>({id:s,name:e,desc:t,goal:i,value:n,reward:r,secret:a}),_s=[Be("ignition","IGNITION","Activate OVERDRIVE",1,s=>s.overdrives,["trail","helix"]),Be("warm","WARMED UP","Reach a x3 multiplier",3,s=>s.maxMult,["orb","shard"]),Be("close","TOO CLOSE","5 near misses in one run",5,s=>s.near,["fx","shards"]),Be("escape","ESCAPE VELOCITY","Travel 1,500 m in one run",1500,s=>s.dist,["env","hexcore"]),Be("clean","CLEAN LINE","4 perfect sequences in one run",4,s=>s.perfect,["orb","halo"]),Be("wreck","WRECKING LIGHT","Smash 12 hazards in one OVERDRIVE",12,s=>s.bestSmash,["od","fracture"]),Be("overclock","OVERCLOCKED","Reach a x6 multiplier",6,s=>s.maxMult,["trail","ribbon"]),Be("horizon","EVENT HORIZON","Travel 4,000 m in one run",4e3,s=>s.dist,["env","prism"]),Be("razor","RAZOR","15 near misses in one run",15,s=>s.near,["trail","pulse"]),Be("wish","DEATH WISH","4 near misses back to back",4,s=>s.bestNearStreak,["fx","rings"]),Be("chain","CHAIN REACTION","4 OVERDRIVES in one run",4,s=>s.overdrives,["od","singularity"]),Be("untouched","UNTOUCHED","3,000 m without taking a hit",3e3,s=>s.mode==="zen"?0:s.cleanDist,["trail","spectrum"]),Be("seven","SEVEN FIGURES","Score 1,000,000 in Classic",1e6,s=>s.mode==="classic"?s.score:0,["env","blackline"]),Be("clock","AGAINST THE CLOCK","Score 750,000 in Time Attack",75e4,s=>s.mode==="time"?s.score:0,["fx","pixels"]),Be("flow","FLOW STATE","Collect 300 orbs in one Zen run",300,s=>s.mode==="zen"?s.orbs:0,["orb","cube"]),Be("driver","DAILY DRIVER","Finish a Daily Challenge run",1,s=>s.mode==="daily"&&s.finished?1:0,["orb","delta"]),Be("again","ONE MORE TIME","Beat your own Daily best on the same day",1,s=>s.mode==="daily"&&s.finished&&s.prevDaily>0&&s.score>s.prevDaily?1:0,["trail","comet"]),Be("terminal","TERMINAL VELOCITY","Travel 8,000 m in one run",8e3,s=>s.dist,["od","whiteout"]),Be("barrier","SOUND BARRIER","Hit 1,235 km/h",1235,s=>s.maxSpeed,["paint","chrome"]),Be("cold","COLD RUN","Travel 2,500 m without OVERDRIVE",2500,s=>s.overdrives||s.mode==="zen"?0:s.dist,["paint","frost"]),Be("redline","REDLINE","Reach the maximum x8 multiplier",8,s=>s.maxMult,["paint","inferno"]),Be("jumper","WORLD HOPPER","Visit 4 worlds in one run",4,s=>s.worlds,["trail","prismatic"]),Be("voyager","VOYAGER","Visit 8 worlds in one run",8,s=>s.worlds,["orb","star"]),Be("campaign","CAMPAIGN",`Finish all ${xt.length} levels`,xt.length,(s,e)=>xt.filter((t,i)=>pn.some(n=>e.levels[i]?.[n]?.stars?.[0])).length,["paint","gold"]),Be("ace","ACE","Earn all three stars on a Hard level",1,(s,e)=>Object.values(e.levels).some(t=>t.hard?.stars?.every(Boolean))?1:0,["paint","carbon"]),Be("tourist","GRAND TOUR",`Race in all ${Object.keys(st).length} worlds`,Object.keys(st).length,(s,e)=>e.envs.length,["od","solar"]),Be("slayer","GIANT SLAYER","Bring down a boss",1,s=>s.bosses||0,["paint","tiger"]),Be("titan","TITAN FALL","Bring down two bosses in one run",2,s=>s.bosses||0,["paint","royal"]),Be("showtime","SHOWTIME","Clear 6 events in one run",6,s=>s.events||0,["paint","sunset"]),Be("powertrip","POWER TRIP","Collect 6 power-ups in one run",6,s=>s.powers||0,["paint","circuit"]),Be("hunter","MONSTER HUNTER","Bring down six different bosses",6,(s,e)=>new Set([...e.bossKinds||[],...s.bossKinds||[]]).size,["paint","holo"]),Be("pilot","TEST PILOT","Finish 5 levels",5,(s,e)=>xt.filter((t,i)=>pn.some(n=>e.levels[i]?.[n]?.stars?.[0])).length,["craft","dart"]),Be("collector","COLLECTOR","Collect 2,000 energy in total",2e3,(s,e)=>e.totals.orbs+(s.orbs||0),["craft","manta"]),Be("ironclad","IRONCLAD","Finish a level on Hard",1,(s,e)=>Object.values(e.levels).some(t=>t.hard?.stars?.[0])?1:0,["craft","bulwark"]),Be("rival","RIVAL","Beat a ghost to the finish line",1,s=>s.ghostBeat?1:0,["craft","phantom"]),Be("remixer","REMIXER","Clear 5 Remix levels in a row",5,(s,e)=>Math.max(e.remix?.best||0,s.remixStreak||0),["craft","comet"]),Be("ironweek","IRON WEEK","Earn gold in a Weekly Gauntlet",1,(s,e)=>e.weeklyGold||s.mode==="weekly"&&s.medals>=3?1:0,["paint","aurora"]),Be("combo","COMBO BREAKER","Clear a named hazard combo without a hit",1,s=>s.combos||0,["kit","fins"]),Be("clutch","CLUTCH PLAYER","Land a clutch moment: a perfect at full combo",1,s=>s.clutch||0,["kit","wing"]),Be("roller","HIGH ROLLER","Collect 25 triple orbs in one run",25,s=>s.triples||0,["kit","boosters"]),Be("tightrope","TIGHTROPE","Cross a narrow bridge without a hit",1,s=>s.cleared?.bridge||0,["kit","canards"]),Be("medic","FIELD REPAIR","Pick up a shield repair",1,s=>s.repairs||0),Be("lightsout","LIGHTS OUT","Clear a blackout without a hit",1,s=>s.cleared?.blackout||0,null,!0),Be("ducking","NO DUCKING","Finish a level without sliding once",1,s=>s.mode==="level"&&s.finished&&!s.slides?1:0,["kit","blades"],!0),Be("pacifist","PACIFIST","Finish a level without using OVERDRIVE",1,s=>s.mode==="level"&&s.finished&&!s.overdrives?1:0,null,!0),Be("owl","NIGHT OWL","Race through a whole night on an endless run (10,000 m)",1e4,s=>s.mode==="level"||s.mode==="remix"?0:s.dist,null,!0),Be("upside","UPSIDE DOWN","Clear a gravity flip and a mirror world in one run",2,s=>Math.min(1,s.cleared?.flip||0)+Math.min(1,s.cleared?.mirror||0),null,!0)],Pn={stock:["STOCK","Dark hull, lit in your world's colours","#10131c","#19e3ff","#ff2f9a",-1],crimson:["CRIMSON","Race red with white stripes","#d1122f","#ffffff","#2a0309",1],cobalt:["COBALT","Deep blue, ice-blue stripes","#1c4fe6","#4ff3ff","#070d26",1],volt:["VOLT","Hazard yellow, hot pink lines","#ffd21a","#ff2a7a","#1a1404",1],toxic:["TOXIC","Acid green and violet","#4dff3a","#b000ff","#06160a",1],pearl:["PEARL","Gloss white, magenta trim","#eef1f8","#ff3fa8","#9aa3b8",0],ember:["EMBER","Burnt orange over gunmetal","#ff6a14","#ffe08a","#22252c",1],chrome:["CHROME","Polished mirror finish","#cfd8e6","#19e3ff","#2b3240",4],frost:["FROST","Glacier fade, nose to tail","#e9fbff","#7fe6ff","#2a7dff",2],inferno:["INFERNO","Yellow-hot nose, red-hot tail","#ffd23a","#ffffff","#ff1a1a",2],gold:["GOLD","Solid gold, no compromise","#ffb81f","#ffffff","#5a3a00",4],carbon:["CARBON","Woven carbon, red pinstripe","#16181d","#ff2a2a","#0a0b0e",7],tiger:["TIGER","Orange and black stripes","#ff7a12","#ffe36a","#0d0806",5],royal:["ROYAL","Purple with gold trim","#6a1cff","#ffc93a","#1a0640",1],sunset:["SUNSET","Pink to orange fade","#ff3fa8","#fff1a8","#ff9a1a",2],circuit:["CIRCUIT","Black, with live circuitry","#0b0d13","#2bff9a","#0b0d13",6],holo:["HOLO","Shifts through every colour","#ffffff","#ffffff","#ffffff",3],aurora:["AURORA","Northern lights, green to violet","#2bff9a","#ffffff","#7a35ff",2]},Pi={paint:{name:"PAINT",items:Object.fromEntries(Object.entries(Pn).map(([s,e])=>[s,[e[0],e[1]]]))},craft:{name:"CRAFT",items:Object.fromEntries(Object.entries(_c).map(([s,e])=>[s,[e.name,e.desc]]))},kit:{name:"BODY KIT",items:{stock:["STOCK","The craft as it was built"],fins:["TALL FINS","Twin tail fins, raked back"],wing:["SPOILER","A rear wing on twin struts"],boosters:["BOOSTERS","Two outboard engines, burning"],canards:["CANARDS","Glowing foreplanes at the nose"],blades:["BLADES","Wingtip fins edged in light"]}},env:{name:"WORLD",items:Object.fromEntries(Object.values(st).map(s=>[s.id,[s.name,s.desc]]))},trail:{name:"TRAIL",items:{ion:["ION","Twin engine wash"],helix:["HELIX","Two strands, one path"],ribbon:["RIBBON","A wide sheet of light"],pulse:["PULSE","Chevrons off each wingtip"],spectrum:["SPECTRUM","Four-line light staff"],comet:["COMET","Burning triple plume"],prismatic:["PRISMATIC","Every colour at once"]}},fx:{name:"IMPACT FX",items:{sparks:["SPARKS","Hot streaks"],shards:["SHARDS","Broken glass"],rings:["RINGS","Sonic ripples"],pixels:["PIXELS","Voxel scatter"]}},orb:{name:"ENERGY",items:{orb:["ORB","Standard issue"],shard:["SHARD","Cut crystal"],halo:["HALO","Hex rings"],cube:["CUBE","Perfect solids"],delta:["DELTA","Tetrahedra"],star:["STAR","Spiked sparks"]}},od:{name:"OVERDRIVE",items:{hyperlight:["HYPERLIGHT","Everything turns to light"],fracture:["FRACTURE","Reality splinters at the edges"],singularity:["SINGULARITY","Space bends around you"],whiteout:["WHITEOUT","Colour itself burns away"],solar:["SOLAR","Ride the flare"]}}},qu={};for(let s of _s)s.reward&&(qu[s.reward.join(":")]=s);var Fr=(s,e)=>qu[`${s}:${e}`]||null,Wa=class{constructor(e){this.save=e}get d(){return this.save.data}viaPortal(e,t){return e==="env"&&t!=="meridian"&&!Fr(e,t)}has(e,t){if(this.viaPortal(e,t))return this.d.envs.includes(t);let i=Fr(e,t);return!i||!!this.d.ach[i.id]}isNew(e,t){return(!!Fr(e,t)||this.viaPortal(e,t))&&this.has(e,t)&&!this.d.seen.includes(`${e}:${t}`)}get newCount(){let e=0;for(let t in Pi)for(let i in Pi[t].items)this.isNew(t,i)&&e++;return e}markSeen(e){for(let t in Pi[e].items)this.isNew(e,t)&&this.d.seen.push(`${e}:${t}`)}snapshot(e,t,i=!1){let n=e.stats,r=this.d.daily[Rn()];return{...n,medals:e.mode.id==="weekly"?yc(e.dist):0,bestSmash:Math.max(n.bestSmash,e.odSmash),score:Math.floor(e.score),dist:e.dist,time:e.time,mode:e.mode.id,diff:e.mode.diff,env:t,route:e.visited,finished:i,prevDaily:r?r.score:0}}check(e){let t=[];for(let i of _s)!this.d.ach[i.id]&&i.value(e,this.d)>=i.goal&&(this.d.ach[i.id]=new Date().toISOString(),t.push(i));return t.length&&this.save.write(),t}next(e){let t=null;for(let i of _s){if(this.d.ach[i.id])continue;let n=Math.min(1,i.value(e,this.d)/i.goal);(!t||n>t.pct)&&(t={a:i,pct:n,value:Math.min(i.goal,i.value(e,this.d))})}return t}commit(e){let t=this.d,i=t.totals,n=gs(e.mode,e.diff),r=t.best[n]||{score:0,dist:0,time:0,combo:0,speed:0};i.runs++,i.time+=e.time;for(let h of["dist","orbs","prisms","near","perfect","smashes","overdrives","hits","score"])i[h]+=e[h];for(let h of["maxCombo","maxMult","maxSpeed","bestSmash","bestNearStreak"])i[h]=Math.max(i[h],e[h]);let a=e.score>r.score,o=r.score;if(e.mode==="daily"){let h=Rn(),u=t.daily[h]||{score:0,dist:0,runs:0};o=u.score,a=e.score>u.score,t.daily[h]={score:Math.max(u.score,e.score),dist:Math.max(u.dist,e.dist),runs:u.runs+1};let d=Object.keys(t.daily).sort();for(;d.length>60;)delete t.daily[d.shift()]}let l=0,c=0;if(e.mode==="weekly"){let h=Zn(),u=t.weekly[h]||{score:0,dist:0,runs:0,medals:0};l=yc(e.dist),o=u.score,a=e.score>u.score,c=Hs.slice(u.medals,l).reduce((f,p)=>f+p,0),t.weekly[h]={score:Math.max(u.score,e.score),dist:Math.max(u.dist,e.dist),runs:u.runs+1,medals:Math.max(u.medals,l)},l>=3&&(t.weeklyGold=!0);let d=Object.keys(t.weekly).sort();for(;d.length>26;)delete t.weekly[d.shift()]}return e.mode==="level"||e.mode==="remix"?(this.save.write(),{isBest:!1,previous:0}):(t.best[n]={score:Math.max(r.score,e.score),dist:Math.max(r.dist,e.dist),time:Math.max(r.time,e.time),combo:Math.max(r.combo,e.maxCombo),speed:Math.max(r.speed,e.maxSpeed)},this.save.write(),{isBest:a,previous:o,medals:l,medalFlux:c})}commitLevel(e,{i:t,diff:i},n){this.commit(e);let r=this.d.levels[t]||={},a=r[i]||{stars:[!1,!1,!1],score:0},o=n.finished,l=[o,o&&n.stats.orbs>=n.gen.orbTotal*Lu,o&&n.stats.hits===0],c=a.stars.map((u,d)=>u||l[d]),h=c.filter(Boolean).length-a.stars.filter(Boolean).length;return r[i]={stars:c,score:o?Math.max(a.score,e.score):a.score},this.save.write(),{i:t,diff:i,got:l,stars:c,isBest:o&&e.score>a.score,previous:a.score,bonus:h*150*(1+pn.indexOf(i)),next:o&&t+1<xt.length?t+1:null}}levelBest(e,t){return{score:this.d.levels[e]?.[t]?.score||0,dist:0}}levelOpen(e){return e===0||pn.some(t=>this.d.levels[e-1]?.[t]?.stars?.[0])}nextLevel(e){let t=xt.findIndex((i,n)=>this.levelOpen(n)&&!this.d.levels[n]?.[e]?.stars?.[0]);return t>=0?t:xt.length-1}levelsDone(){return xt.filter((e,t)=>pn.some(i=>this.d.levels[t]?.[i]?.stars?.[0])).length}starCount(){let e=0;for(let t in this.d.levels)for(let i in this.d.levels[t])e+=this.d.levels[t][i].stars.filter(Boolean).length;return e}bestFor(e){return e==="daily"?this.d.daily[Rn()]||{score:0,dist:0,runs:0}:e==="weekly"?this.d.weekly[Zn()]||{score:0,dist:0,runs:0,medals:0}:this.d.best[e]||{score:0,dist:0}}};var pd=0,nh=1,md=2;var aa=1,gd=2,gr=3,Ni=0,Yt=1,pt=2,Is=0,vr=1,Bn=2,sh=3,rh=4,vd=5;var Ls=100,xd=101,yd=102,_d=103,bd=104,Md=200,Sd=201,wd=202,Ed=203,ah=204,oh=205,Td=206,Ad=207,Rd=208,Cd=209,Pd=210,Id=211,Ld=212,Dd=213,Nd=214,po=0,mo=1,go=2,cr=3,vo=4,xo=5,yo=6,_o=7,lh=0,Od=1,Ud=2,bn=0,ch=1,hh=2,uh=3,dh=4,fh=5,ph=6,mh=7;var gh=300,Ds=301,xr=302,Xo=303,Yo=304,bo=1e3,xn=1001,Mo=1002,ii=1003,kd=1004;var oa=1005;var ni=1006,Ko=1007;var zn=1008;var Hi=1009,vh=1010,xh=1011,yr=1012,Zo=1013,cn=1014,hn=1015,Gi=1016,Jo=1017,jo=1018,Ns=1020,yh=35902,_h=35899,bh=1021,Mh=1022,un=1023,kn=1026,Hn=1027,Sh=1028,Qo=1029,hs=1030,el=1031;var tl=1033,la=33776,ca=33777,ha=33778,ua=33779,il=35840,nl=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37488,hl=37489,da=37490,ul=37491,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,vl=37813,xl=37814,yl=37815,_l=37816,bl=37817,Ml=37818,Sl=37819,wl=37820,El=37821,Tl=36492,Al=36494,Rl=36495,Cl=36283,Pl=36284,fa=36285,Il=36286;var Wr=2300,So=2301,uo=2302,Jc=2303,jc=2400,Qc=2401,eh=2402;var Fd=3200;var wh=0,Bd=1,Gn="",Bi="srgb",Es="srgb-linear",$r="linear",ft="srgb";var fo=7680;var zd=519,Hd=512,Gd=513,Vd=514,Eh=515,Wd=516,$d=517,Th=518,Ah=519,qd=35044,Os=35048;var Rh="300 es",ji=2e3,qr=2001;function jp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Qp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Xr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xd(){let s=Xr("canvas");return s.style.display="block",s}var Xu={},hr=null;function Ch(...s){let e="THREE."+s.shift();hr?hr("log",e,...s):console.log(e,...s)}function Yd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ke(...s){s=Yd(s);let e="THREE."+s.shift();if(hr)hr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ze(...s){s=Yd(s);let e="THREE."+s.shift();if(hr)hr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Vr(...s){let e=s.join(" ");e in Xu||(Xu[e]=!0,ke(...s))}function Kd(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Zd={[po]:po,[go]:yo,[vo]:vo,[cr]:xo,[mo]:mo,[yo]:go,[_o]:_o,[xo]:cr},yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pc=Math.PI/180,wo=180/Math.PI;function pa(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[s&255]+pi[s>>8&255]+pi[s>>16&255]+pi[s>>24&255]+"-"+pi[e&255]+pi[e>>8&255]+"-"+pi[e>>16&15|64]+pi[e>>24&255]+"-"+pi[t&63|128]+pi[t>>8&255]+"-"+pi[t>>16&255]+pi[t>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function rt(s,e,t){return Math.max(e,Math.min(t,s))}function e0(s,e){return(s%e+e)%e}function Ic(s,e,t){return(1-t)*s+t*e}function Jd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ph(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function t0(s,e){if(e.constructor===Float32Array)return s;let t=Ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function i0(s,e){if(e.constructor===Float32Array)return s;let t=Ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var He=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*y;g<0&&(d=-d,f=-f,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new k,Yu=new en,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],y=n[0],g=n[3],m=n[6],v=n[1],S=n[4],_=n[7],E=n[2],T=n[5],x=n[8];return r[0]=a*y+o*v+l*E,r[3]=a*g+o*S+l*T,r[6]=a*m+o*_+l*x,r[1]=c*y+h*v+u*E,r[4]=c*g+h*S+u*T,r[7]=c*m+h*_+u*x,r[2]=d*y+f*v+p*E,r[5]=d*g+f*S+p*T,r[8]=d*m+f*_+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(n*c-h*i)*y,e[2]=(o*i-n*a)*y,e[3]=d*y,e[4]=(h*t-n*l)*y,e[5]=(n*r-o*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return Vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return Vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new Ge,Ku=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n0(){let s={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(n.r=Un(n.r),n.g=Un(n.g),n.b=Un(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(n.r=lr(n.r),n.g=lr(n.g),n.b=lr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gn?$r:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Es]:{primaries:e,whitePoint:i,transfer:$r,toXYZ:Ku,fromXYZ:Zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bi},outputColorSpaceConfig:{drawingBufferColorSpace:Bi}},[Bi]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Ku,fromXYZ:Zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bi}}}),s}var nt=n0();function Un(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ks,Eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ks===void 0&&(Ks=Xr("canvas")),Ks.width=e.width,Ks.height=e.height;let n=Ks.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Un(t[i]/255)*255):t[i]=Un(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s0=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=pa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Nc(n[a].image)):r.push(Nc(n[a]))}else r=Nc(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Nc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Eo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var r0=0,Oc=new k,Ii=class s extends yn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=xn,n=xn,r=ni,a=zn,o=un,l=Hi,c=s.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=pa(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bo:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bo:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ii.DEFAULT_IMAGE=null;Ii.DEFAULT_MAPPING=gh;Ii.DEFAULT_ANISOTROPY=1;var lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(f+1)/2,E=(m+1)/2,T=(h+d)/4,x=(u+y)/4,b=(p+g)/4;return S>_&&S>E?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=T/i,r=x/i):_>E?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=T/n,r=b/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=x/r,n=b/r),this.set(i,n,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},To=class extends yn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ii({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends To{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Yr=class extends Ii{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ii,this.minFilter=ii,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends Ii{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ii,this.minFilter=ii,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var At=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,r,a,o,l,c,h,u,d,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,u,d,f,p,y,g)}set(e,t,i,n,r,a,o,l,c,h,u,d,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),a=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a0,e,o0)}lookAt(e,t,i){let n=this.elements;return ki.subVectors(e,t),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),es.crossVectors(i,ki),es.lengthSq()===0&&(Math.abs(i.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),es.crossVectors(i,ki)),es.normalize(),$a.crossVectors(ki,es),n[0]=es.x,n[4]=$a.x,n[8]=ki.x,n[1]=es.y,n[5]=$a.y,n[9]=ki.y,n[2]=es.z,n[6]=$a.z,n[10]=ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],y=i[6],g=i[10],m=i[14],v=i[3],S=i[7],_=i[11],E=i[15],T=n[0],x=n[4],b=n[8],P=n[12],C=n[1],L=n[5],N=n[9],q=n[13],A=n[2],U=n[6],G=n[10],V=n[14],ie=n[3],$=n[7],K=n[11],ne=n[15];return r[0]=a*T+o*C+l*A+c*ie,r[4]=a*x+o*L+l*U+c*$,r[8]=a*b+o*N+l*G+c*K,r[12]=a*P+o*q+l*V+c*ne,r[1]=h*T+u*C+d*A+f*ie,r[5]=h*x+u*L+d*U+f*$,r[9]=h*b+u*N+d*G+f*K,r[13]=h*P+u*q+d*V+f*ne,r[2]=p*T+y*C+g*A+m*ie,r[6]=p*x+y*L+g*U+m*$,r[10]=p*b+y*N+g*G+m*K,r[14]=p*P+y*q+g*V+m*ne,r[3]=v*T+S*C+_*A+E*ie,r[7]=v*x+S*L+_*U+E*$,r[11]=v*b+S*N+_*G+E*K,r[15]=v*P+S*q+_*V+E*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15],v=l*f-c*d,S=o*f-c*u,_=o*d-l*u,E=a*f-c*h,T=a*d-l*h,x=a*u-o*h;return t*(y*v-g*S+m*_)-i*(p*v-g*E+m*T)+n*(p*S-y*E+m*x)-r*(p*_-y*T+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],v=t*o-i*a,S=t*l-n*a,_=t*c-r*a,E=i*l-n*o,T=i*c-r*o,x=n*c-r*l,b=h*y-u*p,P=h*g-d*p,C=h*m-f*p,L=u*g-d*y,N=u*m-f*y,q=d*m-f*g,A=v*q-S*N+_*L+E*C-T*P+x*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/A;return e[0]=(o*q-l*N+c*L)*U,e[1]=(n*N-i*q-r*L)*U,e[2]=(y*x-g*T+m*E)*U,e[3]=(d*T-u*x-f*E)*U,e[4]=(l*C-a*q-c*P)*U,e[5]=(t*q-n*C+r*P)*U,e[6]=(g*_-p*x-m*S)*U,e[7]=(h*x-d*_+f*S)*U,e[8]=(a*N-o*C+c*b)*U,e[9]=(i*C-t*N-r*b)*U,e[10]=(p*T-y*_+m*v)*U,e[11]=(u*_-h*T-f*v)*U,e[12]=(o*P-a*L-l*b)*U,e[13]=(t*L-i*P+n*b)*U,e[14]=(y*S-p*E-g*v)*U,e[15]=(h*E-u*S+d*v)*U,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,g=a*u,m=o*u,v=l*c,S=l*h,_=l*u,E=i.x,T=i.y,x=i.z;return n[0]=(1-(y+m))*E,n[1]=(f+_)*E,n[2]=(p-S)*E,n[3]=0,n[4]=(f-_)*T,n[5]=(1-(d+m))*T,n[6]=(g+v)*T,n[7]=0,n[8]=(p+S)*x,n[9]=(g-v)*x,n[10]=(1-(d+y))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Zs.set(n[0],n[1],n[2]).length(),o=Zs.set(n[4],n[5],n[6]).length(),l=Zs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),rn.copy(this);let c=1/a,h=1/o,u=1/l;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,t.setFromRotationMatrix(rn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,r,a,o=ji,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===ji)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===qr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=ji,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===ji)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===qr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Zs=new k,rn=new At,a0=new k(0,0,0),o0=new k(1,1,1),es=new k,$a=new k,ki=new k,Ju=new At,ju=new en,_n=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ju,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ju.setFromEuler(this),this.setFromQuaternion(ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},l0=0,Qu=new k,Js=new en,In=new At,qa=new k,Br=new k,c0=new k,h0=new en,ed=new k(1,0,0),td=new k(0,1,0),id=new k(0,0,1),nd={type:"added"},u0={type:"removed"},js={type:"childadded",child:null},Uc={type:"childremoved",child:null},tn=class s extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new _n,i=new en,n=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new At},normalMatrix:{value:new Ge}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qa.copy(e):qa.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Br,qa,this.up):In.lookAt(qa,Br,this.up),this.quaternion.setFromRotationMatrix(In),n&&(In.extractRotation(n.matrixWorld),Js.setFromRotationMatrix(In),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nd),js.child=e,this.dispatchEvent(js),js.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u0),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nd),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,c0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,h0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new k(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qi=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},d0={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(d0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function kc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=nt.workingColorSpace){if(e=e0(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=kc(a,r,e+1/3),this.g=kc(a,r,e),this.b=kc(a,r,e-1/3)}return nt.colorSpaceToWorking(this,n),this}setStyle(e,t=Bi){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bi){let i=jd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bi){return nt.workingToColorSpace(mi.copy(this),e),Math.round(rt(mi.r*255,0,255))*65536+Math.round(rt(mi.g*255,0,255))*256+Math.round(rt(mi.b*255,0,255))}getHexString(e=Bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(mi.copy(this),t);let i=mi.r,n=mi.g,r=mi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=Bi){nt.workingToColorSpace(mi.copy(this),e);let t=mi.r,i=mi.g,n=mi.b;return e!==Bi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(Xa);let i=Ic(ts.h,Xa.h,t),n=Ic(ts.s,Xa.s,t),r=Ic(ts.l,Xa.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new pe;pe.NAMES=jd;var Ts=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},an=new k,Ln=new k,Fc=new k,Dn=new k,Qs=new k,er=new k,sd=new k,Bc=new k,zc=new k,Hc=new k,Gc=new lt,Vc=new lt,Wc=new lt,rs=class s{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),an.subVectors(e,t),n.cross(an);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){an.subVectors(n,t),Ln.subVectors(i,t),Fc.subVectors(e,t);let a=an.dot(an),o=an.dot(Ln),l=an.dot(Fc),c=Ln.dot(Ln),h=Ln.dot(Fc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return Gc.setScalar(0),Vc.setScalar(0),Wc.setScalar(0),Gc.fromBufferAttribute(e,t),Vc.fromBufferAttribute(e,i),Wc.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Gc,r.x),a.addScaledVector(Vc,r.y),a.addScaledVector(Wc,r.z),a}static isFrontFacing(e,t,i,n){return an.subVectors(i,t),Ln.subVectors(e,t),an.cross(Ln).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),an.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;Qs.subVectors(n,i),er.subVectors(r,i),Bc.subVectors(e,i);let l=Qs.dot(Bc),c=er.dot(Bc);if(l<=0&&c<=0)return t.copy(i);zc.subVectors(e,n);let h=Qs.dot(zc),u=er.dot(zc);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Qs,a);Hc.subVectors(e,r);let f=Qs.dot(Hc),p=er.dot(Hc);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(er,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return sd.subVectors(r,n),o=(u-h)/(u-h+(f-p)),t.copy(n).addScaledVector(sd,o);let m=1/(g+y+d);return a=y*m,o=d*m,t.copy(i).addScaledVector(Qs,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},as=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ya.copy(i.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),Ka.subVectors(this.max,zr),tr.subVectors(e.a,zr),ir.subVectors(e.b,zr),nr.subVectors(e.c,zr),is.subVectors(ir,tr),ns.subVectors(nr,ir),bs.subVectors(tr,nr);let t=[0,-is.z,is.y,0,-ns.z,ns.y,0,-bs.z,bs.y,is.z,0,-is.x,ns.z,0,-ns.x,bs.z,0,-bs.x,-is.y,is.x,0,-ns.y,ns.x,0,-bs.y,bs.x,0];return!$c(t,tr,ir,nr,Ka)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,tr,ir,nr,Ka))?!1:(Za.crossVectors(is,ns),t=[Za.x,Za.y,Za.z],$c(t,tr,ir,nr,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nn=[new k,new k,new k,new k,new k,new k,new k,new k],on=new k,Ya=new as,tr=new k,ir=new k,nr=new k,is=new k,ns=new k,bs=new k,zr=new k,Ka=new k,Za=new k,Ms=new k;function $c(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Ms.fromArray(s,r);let o=n.x*Math.abs(Ms.x)+n.y*Math.abs(Ms.y)+n.z*Math.abs(Ms.z),l=e.dot(Ms),c=t.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ht=new k,Ja=new He,f0=0,kt=class extends yn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qd,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e!==void 0?Ph(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):t0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):i0(e,this.array)}};var Zr=class extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Jr=class extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ke=class extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},p0=new as,Hr=new k,qc=new k,fr=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):p0.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Hr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(qc)),this.expandByPoint(Hr.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},m0=0,Ji=new At,Xc=new tn,sr=new k,Fi=new as,Gr=new as,ti=new k,_t=class s extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jp(e)?Jr:Zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ji.makeRotationFromQuaternion(e),this.applyMatrix4(Ji),this}rotateX(e){return Ji.makeRotationX(e),this.applyMatrix4(Ji),this}rotateY(e){return Ji.makeRotationY(e),this.applyMatrix4(Ji),this}rotateZ(e){return Ji.makeRotationZ(e),this.applyMatrix4(Ji),this}translate(e,t,i){return Ji.makeTranslation(e,t,i),this.applyMatrix4(Ji),this}scale(e,t,i){return Ji.makeScale(e,t,i),this.applyMatrix4(Ji),this}lookAt(e){return Xc.lookAt(e),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(ti.addVectors(Fi.min,Gr.min),Fi.expandByPoint(ti),ti.addVectors(Fi.max,Gr.max),Fi.expandByPoint(ti)):(Fi.expandByPoint(Gr.min),Fi.expandByPoint(Gr.max))}Fi.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)ti.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(ti));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ti.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(e,c),ti.add(sr)),n=Math.max(n,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new k,l[P]=new k;let h=new k,u=new k,d=new k,f=new He,p=new He,y=new He,g=new k,m=new k;function v(P,C,L){c[P]=c[C]=c[L]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,L),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),y.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let N=1/(p.x*y.y-y.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(N),o[P].add(g),o[C].add(g),o[L].add(g),l[P].add(m),l[C].add(m),l[L].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,C=S.length;P<C;++P){let L=S[P],N=L.start,q=L.count;for(let A=N,U=N+q;A<U;A+=3)v(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let _=new k,E=new k,T=new k,x=new k;function b(P){T.fromBufferAttribute(n,P),x.copy(T);let C=o[P];_.copy(C),_.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(x,C);let N=E.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,N)}for(let P=0,C=i.count;P<C;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);n.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new kt(d,h,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yc=new k,g0=new k,v0=new Ge,ln=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Yc.subVectors(i,t).cross(g0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Yc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||v0.getNormalMatrix(e),n=this.coplanarPoint(Yc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},x0=0,As=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=pa(),this.name="",this.type="Material",this.blending=vr,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=oh,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ln().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var On=new k,Kc=new k,ja=new k,Qa=new k,Ro=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Kc.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),Qa.copy(this.origin).sub(Kc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ja),o=Qa.dot(this.direction),l=-Qa.dot(ja),c=Qa.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Kc).addScaledVector(ja,d),f}intersectSphere(e,t){if(e.radius<0)return null;On.subVectors(e.center,this.origin);let i=On.dot(this.direction),n=On.dot(On)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=i.x-a.x,v=i.y-a.y,S=i.z-a.z,_=Math.abs(l),E=Math.abs(c),T=Math.abs(h),x,b,P,C,L,N,q,A,U,G,V,ie;if(_>=E&&_>=T?(P=l,N=u,U=p,ie=m,l>=0?(x=c,b=h,C=d,L=f,q=y,A=g,G=v,V=S):(x=h,b=c,C=f,L=d,q=g,A=y,G=S,V=v)):E>=T?(P=c,N=d,U=y,ie=v,c>=0?(x=h,b=l,C=f,L=u,q=g,A=p,G=S,V=m):(x=l,b=h,C=u,L=f,q=p,A=g,G=m,V=S)):(P=h,N=f,U=g,ie=S,h>=0?(x=l,b=c,C=u,L=d,q=p,A=y,G=m,V=v):(x=c,b=l,C=d,L=u,q=y,A=p,G=v,V=m)),P===0)return null;let $=x/P,K=b/P,ne=1/P,Me=C-$*N,$e=L-K*N,j=q-$*U,xe=A-K*U,Ee=G-$*ie,De=V-K*ie,ye=Ee*xe-De*j,Xe=Me*De-$e*Ee,Ft=j*$e-xe*Me;if(n){if(ye<0||Xe<0||Ft<0)return null}else if((ye<0||Xe<0||Ft<0)&&(ye>0||Xe>0||Ft>0))return null;let Ue=ye+Xe+Ft;if(Ue===0)return null;let gt=ne*(ye*N+Xe*U+Ft*ie);return(Ue>0?gt<0:gt>0)?null:this.at(gt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Co=class extends As{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rd=new At,Ss=new Ro,eo=new fr,ad=new k,to=new k,io=new k,no=new k,Zc=new k,so=new k,od=new k,ro=new k,oi=class extends tn{constructor(e=new _t,t=new Co){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){so.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Zc.fromBufferAttribute(u,e),a?so.addScaledVector(Zc,h):so.addScaledVector(Zc.sub(t),h))}t.add(so)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(eo.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(eo,ad)===null||Ss.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(rd.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(rd),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,E=S;_<E;_+=3){let T=o.getX(_),x=o.getX(_+1),b=o.getX(_+2);n=ao(this,m,e,i,c,h,u,T,x,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=o.getX(g),S=o.getX(g+1),_=o.getX(g+2);n=ao(this,a,e,i,c,h,u,v,S,_),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,E=S;_<E;_+=3){let T=_,x=_+1,b=_+2;n=ao(this,m,e,i,c,h,u,T,x,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=g,S=g+1,_=g+2;n=ao(this,a,e,i,c,h,u,v,S,_),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}};function y0(s,e,t,i,n,r,a,o){let l;if(e.side===Yt?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===Ni,o),l===null)return null;ro.copy(o),ro.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ro);return c<t.near||c>t.far?null:{distance:c,point:ro.clone(),object:s}}function ao(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,to),s.getVertexPosition(l,io),s.getVertexPosition(c,no);let h=y0(s,e,t,i,to,io,no,od);if(h){let u=new k;rs.getBarycoord(od,to,io,no,u),n&&(h.uv=rs.getInterpolatedAttribute(n,o,l,c,u,new He)),r&&(h.uv1=rs.getInterpolatedAttribute(r,o,l,c,u,new He)),a&&(h.normal=rs.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};rs.getNormal(to,io,no,d.normal),h.face=d,h.barycoord=u}return h}var Po=class extends Ii{constructor(e=null,t=1,i=1,n,r,a,o,l,c=ii,h=ii,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class extends kt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ws=new fr,_0=new He(.5,.5),oo=new k,Rs=class{constructor(e=new ln,t=new ln,i=new ln,n=new ln,r=new ln,a=new ln){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ji,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],v=r[12],S=r[13],_=r[14],E=r[15];if(n[0].setComponents(c-a,f-h,m-p,E-v).normalize(),n[1].setComponents(c+a,f+h,m+p,E+v).normalize(),n[2].setComponents(c+o,f+u,m+y,E+S).normalize(),n[3].setComponents(c-o,f-u,m-y,E-S).normalize(),i)n[4].setComponents(l,d,g,_).normalize(),n[5].setComponents(c-l,f-d,m-g,E-_).normalize();else if(n[4].setComponents(c-l,f-d,m-g,E-_).normalize(),t===ji)n[5].setComponents(c+l,f+d,m+g,E+_).normalize();else if(t===qr)n[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=_0.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(oo.x=n.normal.x>0?e.max.x:e.min.x,oo.y=n.normal.y>0?e.max.y:e.min.y,oo.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ld=new At,Io=class s{constructor(){this.coordinateSystem=ji,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Rs),i[n].setFromProjectionMatrix(ld,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Rs),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new s().copy(this)}};var jr=class extends Ii{constructor(e=[],t=Ds,i,n,r,a,o,l,c,h){super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Fn=class extends Ii{constructor(e,t,i=cn,n,r,a,o=ii,l=ii,c,h=kn,u=1){if(h!==kn&&h!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qr=class extends Fn{constructor(e,t=cn,i=Ds,n,r,a=ii,o=ii,l,c=kn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ea=class extends Ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$t=class s extends _t{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,r,4),p("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function p(y,g,m,v,S,_,E,T,x,b,P){let C=_/x,L=E/b,N=_/2,q=E/2,A=T/2,U=x+1,G=b+1,V=0,ie=0,$=new k;for(let K=0;K<G;K++){let ne=K*L-q;for(let Me=0;Me<U;Me++){let $e=Me*C-N;$[y]=$e*v,$[g]=ne*S,$[m]=A,c.push($.x,$.y,$.z),$[y]=0,$[g]=0,$[m]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(Me/x),u.push(1-K/b),V+=1}}for(let K=0;K<b;K++)for(let ne=0;ne<x;ne++){let Me=d+ne+U*K,$e=d+ne+U*(K+1),j=d+(ne+1)+U*(K+1),xe=d+(ne+1)+U*K;l.push(Me,$e,xe),l.push($e,j,xe),ie+=6}o.addGroup(f,ie,P),f+=ie,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ta=class s extends _t{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new k,h=new He;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vi=class s extends _t{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=i/2,m=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function v(){let _=new k,E=new k,T=0,x=(t-e)/i;for(let b=0;b<=r;b++){let P=[],C=b/r,L=C*(t-e)+e;for(let N=0;N<=n;N++){let q=N/n,A=q*l+o,U=Math.sin(A),G=Math.cos(A);E.x=L*U,E.y=-C*i+g,E.z=L*G,u.push(E.x,E.y,E.z),_.set(U,x,G).normalize(),d.push(_.x,_.y,_.z),f.push(q,1-C),P.push(p++)}y.push(P)}for(let b=0;b<n;b++)for(let P=0;P<r;P++){let C=y[P][b],L=y[P+1][b],N=y[P+1][b+1],q=y[P][b+1];(e>0||P!==0)&&(h.push(C,L,q),T+=3),(t>0||P!==r-1)&&(h.push(L,N,q),T+=3)}c.addGroup(m,T,0),m+=T}function S(_){let E=p,T=new He,x=new k,b=0,P=_===!0?e:t,C=_===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),p++;let L=p;for(let N=0;N<=n;N++){let A=N/n*l+o,U=Math.cos(A),G=Math.sin(A);x.x=P*G,x.y=g*C,x.z=P*U,u.push(x.x,x.y,x.z),d.push(0,C,0),T.x=U*.5+.5,T.y=G*.5*C+.5,f.push(T.x,T.y),p++}for(let N=0;N<n;N++){let q=E+N,A=L+N;_===!0?h.push(A,A+1,q):h.push(A+1,A,q),b+=3}c.addGroup(m,b,_===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xi=class s extends vi{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class s extends _t{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new k,_=new k,E=new k;for(let T=0;T<t.length;T+=3)f(t[T+0],S),f(t[T+1],_),f(t[T+2],E),l(S,_,E,v)}function l(v,S,_,E){let T=E+1,x=[];for(let b=0;b<=T;b++){x[b]=[];let P=v.clone().lerp(_,b/T),C=S.clone().lerp(_,b/T),L=T-b;for(let N=0;N<=L;N++)N===0&&b===T?x[b][N]=P:x[b][N]=P.clone().lerp(C,N/L)}for(let b=0;b<T;b++)for(let P=0;P<2*(T-b)-1;P++){let C=Math.floor(P/2);P%2===0?(d(x[b][C+1]),d(x[b+1][C]),d(x[b][C])):(d(x[b][C+1]),d(x[b+1][C+1]),d(x[b+1][C]))}}function c(v){let S=new k;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(v),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let v=new k;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let _=g(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(_,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let S=a[v+0],_=a[v+2],E=a[v+4],T=Math.max(S,_,E),x=Math.min(S,_,E);T>.9&&x<.1&&(S<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,S){let _=v*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function p(){let v=new k,S=new k,_=new k,E=new k,T=new He,x=new He,b=new He;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),T.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),E.copy(v).add(S).add(_).divideScalar(3);let L=g(E);y(T,C+0,v,L),y(x,C+2,S,L),y(b,C+4,_,L)}}function y(v,S,_,E){E<0&&v.x===1&&(a[S]=v.x-1),_.x===0&&_.z===0&&(a[S]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},ia=class s extends Cs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Li=class s extends Cs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var qt=class s extends Cs{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Xt=class s extends _t{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let S=0;S<c;S++){let _=S*u-r;p.push(_,-v,0),y.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let S=v+c*m,_=v+c*(m+1),E=v+1+c*(m+1),T=v+1+c*m;f.push(S,_,T),f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Di=class s extends _t{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,d=new k,f=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let v=[],S=m/i,_=a+S*o,E=e*Math.cos(_),T=Math.sqrt(e*e-E*E),x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let P=b/t,C=n+P*r;u.x=-T*Math.cos(C),u.y=E,u.z=T*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(P+x,1-S),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let S=h[m][v+1],_=h[m][v],E=h[m+1][v],T=h[m+1][v+1];(m!==0||a>0)&&f.push(S,_,T),(m!==i-1||l<Math.PI)&&f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},na=class s extends Cs{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Et=class s extends _t{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new k,f=new k,p=new k;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let m=0;m<=n;m++){let v=m/n*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/n),u.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=n;g++){let m=(n+1)*y+g-1,v=(n+1)*(y-1)+g-1,S=(n+1)*(y-1)+g,_=(n+1)*y+g;l.push(m,v,_),l.push(v,S,_)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Us(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(cd(n))n.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(cd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function _i(s){let e={};for(let t=0;t<s.length;t++){let i=Us(s[t]);for(let n in i)e[n]=i[n]}return e}function cd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function b0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ih(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Qd={clone:Us,merge:_i},M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yi=class extends As{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=S0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=b0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new pe().setHex(n.value);break;case"v2":this.uniforms[i].value=new He().fromArray(n.value);break;case"v3":this.uniforms[i].value=new k().fromArray(n.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(n.value);break;case"m4":this.uniforms[i].value=new At().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lo=class extends yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Do=class extends As{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},No=class extends As{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function lo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var os=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends os{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qc:r=e,o=2*t-i;break;case eh:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:a=e,l=2*i-t;break;case eh:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(n-t),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*y+.5*p,_=f*g-f*y;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+v*a[c+E]+S*a[l+E]+_*a[u+E];return r}},Uo=class extends os{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ko=class extends os{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Fo=class extends os{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(n-t),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=f*d+p*2,v=u[m],S=u[m+1],_=e*d+p*2,E=h[_],T=h[_+1],x=E0(i,t,v,E,n);r[p]=ef(x,y,S,T,g)}return r}};function ef(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function w0(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function E0(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){let o=ef(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;let l=w0(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),lo(e.settings)&&(i.settings={inTangents:rr(e.settings.inTangents,Array),outTangents:rr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wr:t=this.InterpolantFactoryMethodDiscrete;break;case So:t=this.InterpolantFactoryMethodLinear;break;case uo:t=this.InterpolantFactoryMethodSmooth;break;case Jc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;lo(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;lo(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Qp(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===uo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,lo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hd(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function ud(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=So;var ls=class extends zi{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Wr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends zi{constructor(e,t,i,n){super(e,t,i,n)}};Bo.prototype.ValueTypeName="color";var zo=class extends zi{constructor(e,t,i,n){super(e,t,i,n)}};zo.prototype.ValueTypeName="number";var Ho=class extends os{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},sa=class extends zi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends zi{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Wr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends zi{constructor(e,t,i,n){super(e,t,i,n)}};Go.prototype.ValueTypeName="vector";var Vo=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tf=new Vo,Wo=class{constructor(e){this.manager=e!==void 0?e:tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=new k,ho=new en,vn=new k,Ps=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(co,ho,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(co,ho,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ss=new k,dd=new He,fd=new He,Ti=class extends Ps{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,dd,fd),t.subVectors(fd,dd)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pc*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var $o=class extends Ps{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ra=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ar=-90,or=1,mr=class extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ti(ar,or,e,t);n.layers=this.layers,this.add(n);let r=new Ti(ar,or,e,t);r.layers=this.layers,this.add(r);let a=new Ti(ar,or,e,t);a.layers=this.layers,this.add(a);let o=new Ti(ar,or,e,t);o.layers=this.layers,this.add(o);let l=new Ti(ar,or,e,t);l.layers=this.layers,this.add(l);let c=new Ti(ar,or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},qo=class extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",T0=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",A0="[^"+Lh.replace("\\.","")+"]",R0=/((?:WC+[\/:])*)/.source.replace("WC",Dh),C0=/(WCOD+)?/.source.replace("WCOD",A0),P0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),L0=new RegExp("^"+R0+C0+P0+I0+"$"),D0=["material","materials","bones","map"],th=class{constructor(e,t,i){let n=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(e){let t=L0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);D0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=th;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wy=new Float32Array(1);var ih=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};function Nh(s,e,t,i){let n=N0(i);switch(t){case bh:return s*e;case Sh:return s*e/n.components*n.byteLength;case Qo:return s*e/n.components*n.byteLength;case hs:return s*e*2/n.components*n.byteLength;case el:return s*e*2/n.components*n.byteLength;case Mh:return s*e*3/n.components*n.byteLength;case un:return s*e*4/n.components*n.byteLength;case tl:return s*e*4/n.components*n.byteLength;case la:case ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nl:case rl:return Math.max(s,16)*Math.max(e,8)/4;case il:case sl:return Math.max(s,8)*Math.max(e,8)/2;case al:case ol:case cl:case hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ll:case da:case ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ml:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case gl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Al:case Rl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Cl:case Pl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case fa:case Il:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N0(s){switch(s){case Hi:case vh:return{byteLength:1,components:1};case yr:case xh:case Gi:return{byteLength:2,components:1};case Jo:case jo:return{byteLength:2,components:4};case cn:case Zo:case hn:return{byteLength:4,components:1};case yh:case _h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wf(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function G0(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],y=u[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let y=u[f];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,im=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,nm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Nm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ug=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ag=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Kg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,nv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ov=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_v=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:V0,alphahash_pars_fragment:W0,alphamap_fragment:$0,alphamap_pars_fragment:q0,alphatest_fragment:X0,alphatest_pars_fragment:Y0,aomap_fragment:K0,aomap_pars_fragment:Z0,batching_pars_vertex:J0,batching_vertex:j0,begin_vertex:Q0,beginnormal_vertex:em,bsdfs:tm,iridescence_fragment:im,bumpmap_pars_fragment:nm,clipping_planes_fragment:sm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:am,clipping_planes_vertex:om,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:hm,color_vertex:um,common:dm,defaultnormal_vertex:fm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:vm,colorspace_fragment:xm,colorspace_pars_fragment:ym,envmap_fragment:_m,envmap_common_pars_fragment:bm,envmap_pars_fragment:Mm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Nm,envmap_vertex:wm,fog_vertex:Em,fog_pars_vertex:Tm,fog_fragment:Am,fog_pars_fragment:Rm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Lm,lights_pars_begin:Dm,lights_toon_fragment:Om,lights_toon_pars_fragment:Um,lights_phong_fragment:km,lights_phong_pars_fragment:Fm,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:Hm,lights_fragment_maps:Gm,lights_fragment_end:Vm,lightprobes_pars_fragment:Wm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:Ym,map_fragment:Km,map_pars_fragment:Zm,map_particle_fragment:Jm,map_particle_pars_fragment:jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:eg,morphinstance_vertex:tg,morphcolor_vertex:ig,morphnormal_vertex:ng,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:ag,normal_fragment_maps:og,normal_pars_fragment:lg,normal_pars_vertex:cg,normal_vertex:hg,normalmap_pars_fragment:ug,clearcoat_normal_fragment_begin:dg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:vg,premultiplied_alpha_fragment:xg,project_vertex:yg,dithering_fragment:_g,dithering_pars_fragment:bg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Eg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Ag,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Pg,skinnormal_vertex:Ig,specularmap_fragment:Lg,specularmap_pars_fragment:Dg,tonemapping_fragment:Ng,tonemapping_pars_fragment:Og,transmission_fragment:Ug,transmission_pars_fragment:kg,uv_pars_fragment:Fg,uv_pars_vertex:Bg,uv_vertex:zg,worldpos_vertex:Hg,background_vert:Gg,background_frag:Vg,backgroundCube_vert:Wg,backgroundCube_frag:$g,cube_vert:qg,cube_frag:Xg,depth_vert:Yg,depth_frag:Kg,distance_vert:Zg,distance_frag:Jg,equirect_vert:jg,equirect_frag:Qg,linedashed_vert:ev,linedashed_frag:tv,meshbasic_vert:iv,meshbasic_frag:nv,meshlambert_vert:sv,meshlambert_frag:rv,meshmatcap_vert:av,meshmatcap_frag:ov,meshnormal_vert:lv,meshnormal_frag:cv,meshphong_vert:hv,meshphong_frag:uv,meshphysical_vert:dv,meshphysical_frag:fv,meshtoon_vert:pv,meshtoon_frag:mv,points_vert:gv,points_frag:vv,shadow_vert:xv,shadow_frag:yv,sprite_vert:_v,sprite_frag:bv},ve={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Sn={basic:{uniforms:_i([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:_i([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:_i([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:_i([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:_i([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new pe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:_i([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:_i([ve.points,ve.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:_i([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:_i([ve.common,ve.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:_i([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:_i([ve.sprite,ve.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:_i([ve.common,ve.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:_i([ve.lights,ve.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Sn.physical={uniforms:_i([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Ll={r:0,b:0,g:0},Mv=new At,Ef=new Ge;Ef.set(-1,0,0,0,1,0,0,0,1);function Sv(s,e,t,i,n,r){let a=new pe(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let _=v.backgroundBlurriness>0;S=e.get(S,_)}return S}function p(v){let S=!1,_=f(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),S=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(v,S){let _=f(S);_&&_.isCubeTexture?(c===void 0&&(c=new oi(new $t(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Us(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ef),c.material.toneMapped=nt.getTransfer(_.colorSpace)!==ft,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new oi(new Xt(2,2),new yi({name:"BackgroundMaterial",uniforms:Us(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=nt.getTransfer(_.colorSpace)!==ft,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(Ll,Ih(s)),t.buffers.color.setClear(Ll.r,Ll.g,Ll.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:y,dispose:m}}function wv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(L,N,q,A,U){let G=!1,V=u(L,A,q,N);r!==V&&(r=V,c(r.object)),G=f(L,A,q,U),G&&p(L,A,q,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(L,N,q,A),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,N,q,A){let U=A.wireframe===!0,G=i[N.id];G===void 0&&(G={},i[N.id]=G);let V=L.isInstancedMesh===!0?L.id:0,ie=G[V];ie===void 0&&(ie={},G[V]=ie);let $=ie[q.id];$===void 0&&($={},ie[q.id]=$);let K=$[U];return K===void 0&&(K=d(l()),$[U]=K),K}function d(L){let N=[],q=[],A=[];for(let U=0;U<t;U++)N[U]=0,q[U]=0,A[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:q,attributeDivisors:A,object:L,attributes:{},index:null}}function f(L,N,q,A){let U=r.attributes,G=N.attributes,V=0,ie=q.getAttributes();for(let $ in ie)if(ie[$].location>=0){let ne=U[$],Me=G[$];if(Me===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Me=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Me=L.instanceColor)),ne===void 0||ne.attribute!==Me||Me&&ne.data!==Me.data)return!0;V++}return r.attributesNum!==V||r.index!==A}function p(L,N,q,A){let U={},G=N.attributes,V=0,ie=q.getAttributes();for(let $ in ie)if(ie[$].location>=0){let ne=G[$];ne===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor));let Me={};Me.attribute=ne,ne&&ne.data&&(Me.data=ne.data),U[$]=Me,V++}r.attributes=U,r.attributesNum=V,r.index=A}function y(){let L=r.newAttributes;for(let N=0,q=L.length;N<q;N++)L[N]=0}function g(L){m(L,0)}function m(L,N){let q=r.newAttributes,A=r.enabledAttributes,U=r.attributeDivisors;q[L]=1,A[L]===0&&(s.enableVertexAttribArray(L),A[L]=1),U[L]!==N&&(s.vertexAttribDivisor(L,N),U[L]=N)}function v(){let L=r.newAttributes,N=r.enabledAttributes;for(let q=0,A=N.length;q<A;q++)N[q]!==L[q]&&(s.disableVertexAttribArray(q),N[q]=0)}function S(L,N,q,A,U,G,V){V===!0?s.vertexAttribIPointer(L,N,q,U,G):s.vertexAttribPointer(L,N,q,A,U,G)}function _(L,N,q,A){y();let U=A.attributes,G=q.getAttributes(),V=N.defaultAttributeValues;for(let ie in G){let $=G[ie];if($.location>=0){let K=U[ie];if(K===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let ne=K.normalized,Me=K.itemSize,$e=e.get(K);if($e===void 0)continue;let j=$e.buffer,xe=$e.type,Ee=$e.bytesPerElement,De=xe===s.INT||xe===s.UNSIGNED_INT||K.gpuType===Zo;if(K.isInterleavedBufferAttribute){let ye=K.data,Xe=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Ft=K.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ue=0;Ue<$.locationSize;Ue++)m($.location+Ue,ye.meshPerAttribute);L.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ue=0;Ue<$.locationSize;Ue++)g($.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Ue=0;Ue<$.locationSize;Ue++)S($.location+Ue,Me/$.locationSize,xe,ne,Xe*Ee,(Ft+Me/$.locationSize*Ue)*Ee,De)}else{if(K.isInstancedBufferAttribute){for(let ye=0;ye<$.locationSize;ye++)m($.location+ye,K.meshPerAttribute);L.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ye=0;ye<$.locationSize;ye++)g($.location+ye);s.bindBuffer(s.ARRAY_BUFFER,j);for(let ye=0;ye<$.locationSize;ye++)S($.location+ye,Me/$.locationSize,xe,ne,Me*Ee,Me/$.locationSize*ye*Ee,De)}}else if(V!==void 0){let ne=V[ie];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv($.location,ne);break;case 3:s.vertexAttrib3fv($.location,ne);break;case 4:s.vertexAttrib4fv($.location,ne);break;default:s.vertexAttrib1fv($.location,ne)}}}}v()}function E(){P();for(let L in i){let N=i[L];for(let q in N){let A=N[q];for(let U in A){let G=A[U];for(let V in G)h(G[V].object),delete G[V];delete A[U]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let q in N){let A=N[q];for(let U in A){let G=A[U];for(let V in G)h(G[V].object),delete G[V];delete A[U]}}delete i[L.id]}function x(L){for(let N in i){let q=i[N];for(let A in q){let U=q[A];if(U[L.id]===void 0)continue;let G=U[L.id];for(let V in G)h(G[V].object),delete G[V];delete U[L.id]}}}function b(L){for(let N in i){let q=i[N],A=L.isInstancedMesh===!0?L.id:0,U=q[A];if(U!==void 0){for(let G in U){let V=U[G];for(let ie in V)h(V[ie].object),delete V[ie];delete U[G]}delete q[A],Object.keys(q).length===0&&delete i[N]}}}function P(){C(),a=!0,r!==n&&(r=n,c(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function Ev(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tv(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==un&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Hi&&x!==hn&&!b&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:E,samples:T}}function Av(s){let e=this,t=null,i=0,n=!1,r=!1,a=new ln,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,S=v*4,_=m.clippingState||null;l.value=_,_=h(p,d,S,f);for(let E=0;E!==S;++E)_[E]=t[E];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,_=f;S!==y;++S,_+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var va=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new jr(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new $t(5,5,5),r=new yi({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Is});r.uniforms.tEquirect.value=t;let a=new oi(n,r),o=t.minFilter;return t.minFilter===zn&&(t.minFilter=ni),new mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},nf=256,Rv=3,Cv=20,Tf=256,Af=16,Pv=3,Iv=new k,Lv=new pe,Nl=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mr(1,10,null),this._boxMesh=new oi(new $t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=Iv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Lv));let g=new mr(i,n,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nf,Jd(e))}_fromTexture(e,t){e.mapping===Ds||e.mapping===xr?this._setSize(e.image.length===0?nf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=sf(e,!1,!1),i=Math.log2(e)-Rv;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ds||e.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dv(),this._integrationMaterial=Nv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Af);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Pv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Tf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ov());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(r,0,i)}};function sf(s,e,t){return new va(s,{minFilter:zn,generateMipmaps:e,type:Gi,colorSpace:Es,depthBuffer:t})}function xa(s,e,t){return new yi({name:s,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Yt,blending:Is,depthTest:!1,depthWrite:!1})}function Dv(){return xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nv(){return xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ov(){return xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function rf(){return xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function af(){return xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Uv(s){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Xo||f===Yo)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new va(p.height);return y.fromEquirectangularTexture(s,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Xo||f===Yo,y=f===Ds||f===xr;if(p||y){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Nl(s)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Nl(s)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Xo?d.mapping=Ds:f===Yo&&(d.mapping=xr),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function kv(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Vr("WebGLRenderer: "+i+" extension not supported."),n}}}function Fv(s,e,t,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return n[y.id]!==void 0||(y.addEventListener("dispose",o),n[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)e.update(y[g],s.ARRAY_BUFFER)}function u(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=y!==null?y.array.length:g.array.length/3-1,S=g.count>=65535?Jr:Zr,_=new S(Math.ceil(v/3)*6,1),E=_.array;if(y!==null){let x=y.array;m=y.version;for(let b=0,P=0;b<v;b+=3){let C=x[b+0],L=x[b+1],N=x[b+2];E[P++]=C,E[P++]=L,E[P++]=L,E[P++]=N,E[P++]=N,E[P++]=C}}else{m=g.version;for(let x=0,b=0;x<v;x+=3){let P=x+0,C=x+1,L=x+2;E[b++]=P,E[b++]=C,E[b++]=C,E[b++]=L,E[b++]=L,E[b++]=P}}_.version=m;let T=r.get(p);T&&e.remove(T),r.set(p,_)}function d(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let y=n[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Bv(s,e,t){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Hv(s,e,t){let i=new WeakMap,n=new lt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),y===!0&&(S=3);let _=o.attributes.position.count*S,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*E*4*u),x=new Yr(T,_,E,u);x.type=hn,x.needsUpdate=!0;let b=S*4;for(let C=0;C<u;C++){let L=g[C],N=m[C],q=v[C],A=_*E*4*C;for(let U=0;U<L.count;U++){let G=U*b;f===!0&&(n.fromBufferAttribute(L,U),T[A+G+0]=n.x,T[A+G+1]=n.y,T[A+G+2]=n.z,T[A+G+3]=0),p===!0&&(n.fromBufferAttribute(N,U),T[A+G+4]=n.x,T[A+G+5]=n.y,T[A+G+6]=n.z,T[A+G+7]=0),y===!0&&(n.fromBufferAttribute(q,U),T[A+G+8]=n.x,T[A+G+9]=n.y,T[A+G+10]=n.z,T[A+G+11]=q.itemSize===4?n.w:1)}}d={count:u,texture:x,size:new He(_,E)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Gv(s,e,t,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Vv={[ch]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[dh]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function Wv(s,e,t,i,n,r){let a=new gi(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _t;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let u=new Lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new oi(h,u),f=new $o(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,v=null,S=[],_=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let x=0;x<S.length;x++){let b=S[x];b.setSize&&b.setSize(E,T)}},this.setEffects=function(E){S=E,_=S.length>0&&S[0].isRenderPass===!0;let T=a.width,x=a.height;S.length>0&&o===null&&(o=new gi(T,x,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),l=new gi(T,x,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));let b=n===!0&&S.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Fn(T,x),r===!0&&(c.format=Hn,c.type=Ns)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<S.length;P++){let C=S[P];C.setSize&&C.setSize(T,x),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,T){if(g||E.toneMapping===bn&&S.length===0)return!1;if(v=T,T!==null){let x=T.width,b=T.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return _===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=bn,!0},this.hasRenderPass=function(){return _},this.end=function(E,T){E.toneMapping=m,g=!0;let x=a,b=o;for(let P=0;P<S.length;P++){let C=S[P];C.enabled!==!1&&(C.render(E,b,x,T),C.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(p!==E.outputColorSpace||y!==E.toneMapping){p=E.outputColorSpace,y=E.toneMapping,u.defines={},nt.getTransfer(p)===ft&&(u.defines.SRGB_TRANSFER="");let P=Vv[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Rf=new Ii,Cf=new Fn(1,1),Pf=new Qr(1),If=new Yr,Lf=new Ao,Df=new jr,of=[],lf=[],cf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function br(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=of[n];if(r===void 0&&(r=new Float32Array(n),of[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Kt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Zt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Ul(s,e){let t=lf[e];t===void 0&&(t=new Int32Array(e),lf[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function $v(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function qv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2fv(this.addr,e),Zt(t,e)}}function Xv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;s.uniform3fv(this.addr,e),Zt(t,e)}}function Yv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4fv(this.addr,e),Zt(t,e)}}function Kv(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;uf.set(i),s.uniformMatrix2fv(this.addr,!1,uf),Zt(t,i)}}function Zv(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;hf.set(i),s.uniformMatrix3fv(this.addr,!1,hf),Zt(t,i)}}function Jv(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;cf.set(i),s.uniformMatrix4fv(this.addr,!1,cf),Zt(t,i)}}function jv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Qv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2iv(this.addr,e),Zt(t,e)}}function e1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3iv(this.addr,e),Zt(t,e)}}function t1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4iv(this.addr,e),Zt(t,e)}}function i1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function n1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2uiv(this.addr,e),Zt(t,e)}}function s1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3uiv(this.addr,e),Zt(t,e)}}function r1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4uiv(this.addr,e),Zt(t,e)}}function kl(s){return s.version===0&&(s.compareFunction=Ah,s.needsUpdate=!0),s}function a1(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=kl(Cf):r=Rf,t.setTexture2D(e||r,n)}function o1(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Lf,n)}function l1(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=kl(Pf):r=Df,t.setTextureCube(e||r,n)}function c1(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||If,n)}function h1(s){switch(s){case 5126:return $v;case 35664:return qv;case 35665:return Xv;case 35666:return Yv;case 35674:return Kv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return jv;case 35667:case 35671:return Qv;case 35668:case 35672:return e1;case 35669:case 35673:return t1;case 5125:return i1;case 36294:return n1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return c1}}function u1(s,e){s.uniform1fv(this.addr,e)}function d1(s,e){let t=br(e,this.size,2);s.uniform2fv(this.addr,t)}function f1(s,e){let t=br(e,this.size,3);s.uniform3fv(this.addr,t)}function p1(s,e){let t=br(e,this.size,4);s.uniform4fv(this.addr,t)}function m1(s,e){let t=br(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function g1(s,e){let t=br(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function v1(s,e){let t=br(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function x1(s,e){s.uniform1iv(this.addr,e)}function y1(s,e){s.uniform2iv(this.addr,e)}function _1(s,e){s.uniform3iv(this.addr,e)}function b1(s,e){s.uniform4iv(this.addr,e)}function M1(s,e){s.uniform1uiv(this.addr,e)}function S1(s,e){s.uniform2uiv(this.addr,e)}function w1(s,e){s.uniform3uiv(this.addr,e)}function E1(s,e){s.uniform4uiv(this.addr,e)}function T1(s,e,t){let i=this.cache,n=e.length,r=Ul(t,n);Kt(i,r)||(s.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=kl(Cf):a=Rf;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function A1(s,e,t){let i=this.cache,n=e.length,r=Ul(t,n);Kt(i,r)||(s.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Lf,r[a])}function R1(s,e,t){let i=this.cache,n=e.length,r=Ul(t,n);Kt(i,r)||(s.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=kl(Pf):a=Df;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,r[o])}function C1(s,e,t){let i=this.cache,n=e.length,r=Ul(t,n);Kt(i,r)||(s.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||If,r[a])}function P1(s){switch(s){case 5126:return u1;case 35664:return d1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return v1;case 5124:case 35670:return x1;case 35667:case 35671:return y1;case 35668:case 35672:return _1;case 35669:case 35673:return b1;case 5125:return M1;case 36294:return S1;case 36295:return w1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}var kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h1(t.type)}},Fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P1(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function df(s,e){s.seq.push(e),s.map[e.id]=e}function I1(s,e,t){let i=s.name,n=i.length;for(Oh.lastIndex=0;;){let r=Oh.exec(i),a=Oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){df(t,c===void 0?new kh(o,s,e):new Fh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Bh(o),df(t,u)),t=u}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);I1(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function ff(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var L1=37297,D1=0;function N1(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var pf=new Ge;function O1(s){nt._getMatrix(pf,nt.workingColorSpace,s);let e=`mat3( ${pf.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(s)){case $r:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function mf(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+N1(s.getShaderSource(e),o)}else return r}function U1(s,e){let t=O1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k1={[ch]:"Linear",[hh]:"Reinhard",[uh]:"Cineon",[dh]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[fh]:"Custom"};function F1(s,e){let t=k1[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new k;function B1(){nt.getLuminanceCoefficients(Dl);let s=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function H1(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G1(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ga(s){return s!==""}function gf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V1=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(s){return s.replace(V1,W1)}function W1(s,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zh(t)}var $1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(s){return s.replace($1,q1)}function q1(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function yf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var X1={[aa]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function Y1(s){return X1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K1={[xr]:"ENVMAP_MODE_REFRACTION"};function Z1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":K1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J1={[lh]:"ENVMAP_BLENDING_MULTIPLY",[Od]:"ENVMAP_BLENDING_MIX",[Ud]:"ENVMAP_BLENDING_ADD"};function j1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":J1[s.combine]||"ENVMAP_BLENDING_NONE"}function Q1(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Y1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Z1(t),u=j1(t),d=z1(t),f=H1(r),p=n.createProgram(),y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ga).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ga).join(`
`),g.length>0&&(g+=`
`)):(y=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),g=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bn?"#define TONE_MAPPING":"",t.toneMapping!==bn?je.tonemapping_pars_fragment:"",t.toneMapping!==bn?F1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,U1("linearToOutputTexel",t.outputColorSpace),B1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),a=zh(a),a=gf(a,t),a=vf(a,t),o=zh(o),o=gf(o,t),o=vf(o,t),a=xf(a),o=xf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+y+a,S=m+g+o,_=ff(n,n.VERTEX_SHADER,v),E=ff(n,n.FRAGMENT_SHADER,S);n.attachShader(p,_),n.attachShader(p,E),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function T(C){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(_)||"",q=n.getShaderInfoLog(E)||"",A=L.trim(),U=N.trim(),G=q.trim(),V=!0,ie=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,_,E);else{let $=mf(n,_,"vertex"),K=mf(n,E,"fragment");ze("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+A+`
`+$+`
`+K)}else A!==""?ke("WebGLProgram: Program Info Log:",A):(U===""||G==="")&&(ie=!1);ie&&(C.diagnostics={runnable:V,programLog:A,vertexShader:{log:U,prefix:y},fragmentShader:{log:G,prefix:g}})}n.deleteShader(_),n.deleteShader(E),x=new _r(n,p),b=G1(n,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(p,L1)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var ex=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gh(e),t.set(e,i)),i}},Gh=class{constructor(e){this.id=ex++,this.code=e,this.usedTimes=0}};function tx(s){return s===hs||s===da||s===fa}function ix(s,e,t,i,n,r){let a=new Kr,o=new Hh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,P,C,L,N){let q=C.fog,A=L.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||U,G),ie=d[x.type],$=i.precision;x.precision!==null&&($=i.getMaxPrecision(x.precision),$!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let K=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ne=K!==void 0?K.length:0,Me=0;A.morphAttributes.position!==void 0&&(Me=1),A.morphAttributes.normal!==void 0&&(Me=2),A.morphAttributes.color!==void 0&&(Me=3);let $e,j,xe,Ee;if(ie){let ge=Sn[ie];$e=ge.vertexShader,j=ge.fragmentShader}else{$e=x.vertexShader,j=x.fragmentShader;let ge=o.getVertexShaderStage(x),vt=o.getFragmentShaderStage(x);o.update(x,ge,vt),xe=ge.id,Ee=vt.id}let De=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),Xe=L.isInstancedMesh===!0,Ft=L.isBatchedMesh===!0,Ue=!!x.map,gt=!!x.matcap,bt=!!V,et=bt&&V.isPMREMTexture===!0,ri=!!x.aoMap,Gt=!!x.lightMap,Ai=!!x.bumpMap&&x.wireframe===!1,Lt=!!x.normalMap,fn=!!x.displacementMap,jt=!!x.emissiveMap,Xi=!!x.metalnessMap,Yi=!!x.roughnessMap,Ki=x.anisotropy>0,F=x.clearcoat>0,Zi=x.diffuseRoughness>0,Pt=x.dispersion>0,It=x.retroreflectivity>0,me=x.iridescence>0,Vt=x.sheen>0,Ne=x.transmission>0,We=Ki&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,M=F&&!!x.clearcoatNormalMap,H=F&&!!x.clearcoatRoughnessMap,se=Zi&&!!x.diffuseRoughnessMap,ee=me&&!!x.iridescenceMap,oe=me&&!!x.iridescenceThicknessMap,de=Vt&&!!x.sheenColorMap,Z=Vt&&!!x.sheenRoughnessMap,J=!!x.specularMap,ce=!!x.specularColorMap,I=!!x.specularIntensityMap,Q=Ne&&!!x.transmissionMap,Y=Ne&&!!x.thicknessMap,he=!!x.gradientMap,ae=!!x.alphaMap,le=x.alphaTest>0,Ie=!!x.alphaHash,Je=!!x.extensions,re=bn;x.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(re=s.toneMapping);let Le=et?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ze={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:$e,fragmentShader:j,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Ft,batchingColor:Ft&&L._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&L.instanceColor!==null,instancingMorph:Xe&&L.morphTexture!==null,outputColorSpace:De===null?s.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:gt,envMap:bt,envMapMode:bt&&V.mapping,envMapPMREM:et,envMapMaxLod:et?Le.length-1:null,envMapSize:et?Le[0].width:null,aoMap:ri,lightMap:Gt,bumpMap:Ai,normalMap:Lt,displacementMap:fn,emissiveMap:jt,normalMapObjectSpace:Lt&&x.normalMapType===Bd,normalMapTangentSpace:Lt&&x.normalMapType===wh,packedNormalMap:Lt&&x.normalMapType===wh&&tx(x.normalMap.format),metalnessMap:Xi,roughnessMap:Yi,anisotropy:Ki,anisotropyMap:We,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:Zi,diffuseRoughnessMap:se,dispersion:Pt,retroreflection:It,iridescence:me,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Vt,sheenColorMap:de,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ce,specularIntensityMap:I,transmission:Ne,transmissionMap:Q,thicknessMap:Y,gradientMap:he,opaque:x.transparent===!1&&x.blending===vr&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:le,alphaHash:Ie,combine:x.combine,mapUv:Ue&&f(x.map.channel),aoMapUv:ri&&f(x.aoMap.channel),lightMapUv:Gt&&f(x.lightMap.channel),bumpMapUv:Ai&&f(x.bumpMap.channel),normalMapUv:Lt&&f(x.normalMap.channel),displacementMapUv:fn&&f(x.displacementMap.channel),emissiveMapUv:jt&&f(x.emissiveMap.channel),metalnessMapUv:Xi&&f(x.metalnessMap.channel),roughnessMapUv:Yi&&f(x.roughnessMap.channel),anisotropyMapUv:We&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ce&&f(x.specularColorMap.channel),specularIntensityMapUv:I&&f(x.specularIntensityMap.channel),transmissionMapUv:Q&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:ae&&f(x.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Lt||Ki),vertexNormals:!!A.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!A.attributes.uv&&(Ue||ae),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||A.attributes.normal===void 0&&Lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===ft,decodeVideoTextureEmissive:jt&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pt,flipSided:x.side===Yt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=d[x.type],P;if(b){let C=Sn[b];P=Qd.clone(C.uniforms)}else P=x.uniforms;return P}function S(x,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new Q1(s,b,x,n),c.push(P),h.set(b,P)),P}function _(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:T}}function nx(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function sx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function _f(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function bf(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,g,m){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,f,p,y,g,m,v){v.reversedDepth===!0&&(g=-g);let S=o(d,f,p,y,g,m);p.transmission>0?i.push(S):p.transparent===!0?n.push(S):t.push(S)}function c(d,f,p,y,g,m){let v=o(d,f,p,y,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||sx),i.length>1&&i.sort(f||_f),n.length>1&&n.sort(f||_f)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function rx(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new bf,s.set(i,[a])):n>=r.length?(a=new bf,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function ax(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new pe};break;case"SpotLight":t={position:new k,direction:new k,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function ox(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var lx=0;function cx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function hx(s){let e=new ax,t=ox(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let n=new k,r=new At,a=new At;function o(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,p=0,y=0,g=0,m=0,v=0,S=0,_=0,E=0,T=0,x=0,b=0,P=0,C=0;c.sort(cx);for(let N=0,q=c.length;N<q;N++){let A=c[N],U=A.color,G=A.intensity,V=A.distance,ie=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===hs?ie=A.shadow.map.texture:ie=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=U.r*G,u+=U.g*G,d+=U.b*G;else if(A.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(A.sh.coefficients[$],G);C++}else if(A.isSunLight){let $=e.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let K=A.shadow,ne=t.get(A);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[p]=ne,i.sunShadowMap[p]=ie;let Me=K.getViewportCount();for(let $e=0;$e<Me;$e++)i.sunShadowMatrix[y+$e]=K.getMatrix($e),i.sunShadowCascade[y+$e]=K._cascadeData[$e];y+=Me,p++}i.sun[f]=$,f++}else if(A.isDirectionalLight){let $=e.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let K=A.shadow,ne=t.get(A);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=ie,i.directionalShadowMatrix[g]=A.shadow.matrix,E++}i.directional[g]=$,g++}else if(A.isSpotLight){let $=e.get(A);$.position.setFromMatrixPosition(A.matrixWorld),$.color.copy(U).multiplyScalar(G),$.distance=V,$.coneCos=Math.cos(A.angle),$.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),$.decay=A.decay,i.spot[v]=$;let K=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,K.updateMatrices(A),A.castShadow&&P++),i.spotLightMatrix[v]=K.matrix,A.castShadow){let ne=t.get(A);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,i.spotShadow[v]=ne,i.spotShadowMap[v]=ie,x++}v++}else if(A.isRectAreaLight){let $=e.get(A);$.color.copy(U).multiplyScalar(G),$.halfWidth.set(A.width*.5,0,0),$.halfHeight.set(0,A.height*.5,0),i.rectArea[S]=$,S++}else if(A.isPointLight){let $=e.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),$.distance=A.distance,$.decay=A.decay,A.castShadow){let K=A.shadow,ne=t.get(A);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,ne.shadowCameraNear=K.camera.near,ne.shadowCameraFar=K.camera.far,i.pointShadow[m]=ne,i.pointShadowMap[m]=ie,i.pointShadowMatrix[m]=A.shadow.matrix,T++}i.point[m]=$,m++}else if(A.isHemisphereLight){let $=e.get(A);$.skyColor.copy(A.color).multiplyScalar(G),$.groundColor.copy(A.groundColor).multiplyScalar(G),i.hemi[_]=$,_++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==S||L.hemiLength!==_||L.numSunShadows!==p||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==x||L.numSpotMaps!==b||L.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=g,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=v,L.rectAreaLength=S,L.hemiLength=_,L.numSunShadows=p,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=x,L.numSpotMaps=b,L.numLightProbes=C,i.version=lx++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let _=c[v];if(_.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),d++}else if(_.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Mf(s){let e=new hx(s),t=[],i=[],n=[];function r(u){h.camera=u,t.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ux(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new Mf(s),e.set(n,[o])):r>=a.length?(o=new Mf(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,px=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],mx=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Sf=new At,ma=new k,Uh=new k;function gx(s,e,t){let i=new Rs,n=new He,r=new He,a=new lt,o=new Do,l=new No,c={},h=t.maxTextureSize,u={[Ni]:Yt,[Yt]:Ni,[pt]:pt},d=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:dx,fragmentShader:fx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new _t;p.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new oi(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let m=this.type;this.render=function(T,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===gd&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let P=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Is),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let q=m!==this.type;q&&x.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(U=>U.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,U=T.length;A<U;A++){let G=T[A],V=G.shadow;if(V===void 0){ke("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let ie=V.getFrameExtents();n.multiply(ie),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ie.x),n.x=r.x*ie.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ie.y),n.y=r.y*ie.y,V.mapSize.y=r.y));let $=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=$,V.map===null||q===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===gr){if(G.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new gi(n.x,n.y,{format:hs,type:Gi,minFilter:ni,magFilter:ni,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new Fn(n.x,n.y,hn),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=kn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ii,V.map.depthTexture.magFilter=ii}else G.isPointLight?(V.map=new va(n.x),V.map.depthTexture=new Qr(n.x,cn)):(V.map=new gi(n.x,n.y),V.map.depthTexture=new Fn(n.x,n.y,cn)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=kn,this.type===aa?(V.map.depthTexture.compareFunction=$?Th:Eh,V.map.depthTexture.minFilter=ni,V.map.depthTexture.magFilter=ni):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ii,V.map.depthTexture.magFilter=ii);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let K=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();G.isPointLight!==!0&&V.updateMatrices(G,b);let ne=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Me=0;Me<K;Me++){let $e=V.getCamera(Me);if(G.isPointLight){let j=V.camera,xe=V.matrix,Ee=G.distance||j.far;Ee!==j.far&&(j.far=Ee,j.updateProjectionMatrix()),ma.setFromMatrixPosition(G.matrixWorld),j.position.copy(ma),Uh.copy(j.position),Uh.add(px[Me]),j.up.copy(mx[Me]),j.lookAt(Uh),j.updateMatrixWorld(),xe.makeTranslation(-ma.x,-ma.y,-ma.z),Sf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Sf,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,Me),s.clear();else{Me===0&&(s.setRenderTarget(V.map),s.clear());let j=V.getViewport(Me);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),N.viewport(a)}i=V.getFrustum(Me),_(x,b,$e,G,ne,this.type)}V.isPointLightShadow!==!0&&this.type===gr&&v(V,b),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(P,C,L)};function v(T,x){let b=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new gi(n.x,n.y,{format:hs,type:Gi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(x,null,b,d,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(x,null,b,f,y,null)}function S(T,x,b,P){let C=null,L=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=C.uuid,q=x.uuid,A=c[N];A===void 0&&(A={},c[N]=A);let U=A[q];U===void 0&&(U=C.clone(),A[q]=U,x.addEventListener("dispose",E)),C=U}if(C.visible=x.visible,C.wireframe=x.wireframe,P===gr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=s.properties.get(C);N.light=b}return C}function _(T,x,b,P,C,L){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===gr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let A=e.update(T),U=T.material;if(Array.isArray(U)){let G=A.groups;for(let V=0,ie=G.length;V<ie;V++){let $=G[V],K=U[$.materialIndex];if(K&&K.visible){let ne=S(T,K,P,L);T.onBeforeShadow(s,T,x,b,A,ne,$),s.renderBufferDirect(b,null,A,ne,T,$),T.onAfterShadow(s,T,x,b,A,ne,$)}}}else if(U.visible){let G=S(T,U,P,L);T.onBeforeShadow(s,T,x,b,A,G,null),s.renderBufferDirect(b,null,A,G,T,null),T.onAfterShadow(s,T,x,b,A,G,null)}}let q=T.children;for(let A=0,U=q.length;A<U;A++)_(q[A],x,b,P,C,L)}function E(T){T.target.removeEventListener("dispose",E);for(let b in c){let P=c[b],C=T.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function vx(s,e){function t(){let I=!1,Q=new lt,Y=null,he=new lt(0,0,0,0);return{setMask:function(ae){Y!==ae&&!I&&(s.colorMask(ae,ae,ae,ae),Y=ae)},setLocked:function(ae){I=ae},setClear:function(ae,le,Ie,Je,re){re===!0&&(ae*=Je,le*=Je,Ie*=Je),Q.set(ae,le,Ie,Je),he.equals(Q)===!1&&(s.clearColor(ae,le,Ie,Je),he.copy(Q))},reset:function(){I=!1,Y=null,he.set(-1,0,0,0)}}}function i(){let I=!1,Q=!1,Y=null,he=null,ae=null;return{setReversed:function(le){if(Q!==le){let Ie=e.get("EXT_clip_control");le?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Q=le;let Je=ae;ae=null,this.setClear(Je)}},getReversed:function(){return Q},setTest:function(le){le?ye(s.DEPTH_TEST):Xe(s.DEPTH_TEST)},setMask:function(le){Y!==le&&!I&&(s.depthMask(le),Y=le)},setFunc:function(le){if(Q&&(le=Zd[le]),he!==le){switch(le){case po:s.depthFunc(s.NEVER);break;case mo:s.depthFunc(s.ALWAYS);break;case go:s.depthFunc(s.LESS);break;case cr:s.depthFunc(s.LEQUAL);break;case vo:s.depthFunc(s.EQUAL);break;case xo:s.depthFunc(s.GEQUAL);break;case yo:s.depthFunc(s.GREATER);break;case _o:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=le}},setLocked:function(le){I=le},setClear:function(le){ae!==le&&(ae=le,Q&&(le=1-le),s.clearDepth(le))},reset:function(){I=!1,Y=null,he=null,ae=null,Q=!1}}}function n(){let I=!1,Q=null,Y=null,he=null,ae=null,le=null,Ie=null,Je=null,re=null;return{setTest:function(Le){I||(Le?ye(s.STENCIL_TEST):Xe(s.STENCIL_TEST))},setMask:function(Le){Q!==Le&&!I&&(s.stencilMask(Le),Q=Le)},setFunc:function(Le,Ze,ge){(Y!==Le||he!==Ze||ae!==ge)&&(s.stencilFunc(Le,Ze,ge),Y=Le,he=Ze,ae=ge)},setOp:function(Le,Ze,ge){(le!==Le||Ie!==Ze||Je!==ge)&&(s.stencilOp(Le,Ze,ge),le=Le,Ie=Ze,Je=ge)},setLocked:function(Le){I=Le},setClear:function(Le){re!==Le&&(s.clearStencil(Le),re=Le)},reset:function(){I=!1,Q=null,Y=null,he=null,ae=null,le=null,Ie=null,Je=null,re=null}}}let r=new t,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,g=!1,m=null,v=null,S=null,_=null,E=null,T=null,x=null,b=new pe(0,0,0),P=0,C=!1,L=null,N=null,q=null,A=null,U=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ie=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec($)[1]),V=ie>=1):$.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),V=ie>=2);let K=null,ne={},Me=s.getParameter(s.SCISSOR_BOX),$e=s.getParameter(s.VIEWPORT),j=new lt().fromArray(Me),xe=new lt().fromArray($e);function Ee(I,Q,Y,he){let ae=new Uint8Array(4),le=s.createTexture();s.bindTexture(I,le),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ie=0;Ie<Y;Ie++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,ae):s.texImage2D(Q+Ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ae);return le}let De={};De[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),De[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),De[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(s.DEPTH_TEST),a.setFunc(cr),Ai(!1),Lt(nh),ye(s.CULL_FACE),ri(Is);function ye(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Xe(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Ft(I,Q){return d[I]!==Q?(s.bindFramebuffer(I,Q),d[I]=Q,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Q),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ue(I,Q){let Y=p,he=!1;if(I){Y=f.get(Q),Y===void 0&&(Y=[],f.set(Q,Y));let ae=I.textures;if(Y.length!==ae.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let le=0,Ie=ae.length;le<Ie;le++)Y[le]=s.COLOR_ATTACHMENT0+le;Y.length=ae.length,he=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,he=!0);he&&s.drawBuffers(Y)}function gt(I){return y!==I?(s.useProgram(I),y=I,!0):!1}let bt={[Ls]:s.FUNC_ADD,[xd]:s.FUNC_SUBTRACT,[yd]:s.FUNC_REVERSE_SUBTRACT};bt[_d]=s.MIN,bt[bd]=s.MAX;let et={[Md]:s.ZERO,[Sd]:s.ONE,[wd]:s.SRC_COLOR,[ah]:s.SRC_ALPHA,[Pd]:s.SRC_ALPHA_SATURATE,[Rd]:s.DST_COLOR,[Td]:s.DST_ALPHA,[Ed]:s.ONE_MINUS_SRC_COLOR,[oh]:s.ONE_MINUS_SRC_ALPHA,[Cd]:s.ONE_MINUS_DST_COLOR,[Ad]:s.ONE_MINUS_DST_ALPHA,[Id]:s.CONSTANT_COLOR,[Ld]:s.ONE_MINUS_CONSTANT_COLOR,[Dd]:s.CONSTANT_ALPHA,[Nd]:s.ONE_MINUS_CONSTANT_ALPHA};function ri(I,Q,Y,he,ae,le,Ie,Je,re,Le){if(I===Is){g===!0&&(Xe(s.BLEND),g=!1);return}if(g===!1&&(ye(s.BLEND),g=!0),I!==vd){if(I!==m||Le!==C){if((v!==Ls||E!==Ls)&&(s.blendEquation(s.FUNC_ADD),v=Ls,E=Ls),Le)switch(I){case vr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bn:s.blendFunc(s.ONE,s.ONE);break;case sh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ze("WebGLState: Invalid blending: ",I);break}else switch(I){case vr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",I);break}S=null,_=null,T=null,x=null,b.set(0,0,0),P=0,m=I,C=Le}return}ae=ae||Q,le=le||Y,Ie=Ie||he,(Q!==v||ae!==E)&&(s.blendEquationSeparate(bt[Q],bt[ae]),v=Q,E=ae),(Y!==S||he!==_||le!==T||Ie!==x)&&(s.blendFuncSeparate(et[Y],et[he],et[le],et[Ie]),S=Y,_=he,T=le,x=Ie),(Je.equals(b)===!1||re!==P)&&(s.blendColor(Je.r,Je.g,Je.b,re),b.copy(Je),P=re),m=I,C=!1}function Gt(I,Q){I.side===pt?Xe(s.CULL_FACE):ye(s.CULL_FACE);let Y=I.side===Yt;Q&&(Y=!Y),Ai(Y),I.blending===vr&&I.transparent===!1?ri(Is):ri(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let he=I.stencilWrite;o.setTest(he),he&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),jt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ye(s.SAMPLE_ALPHA_TO_COVERAGE):Xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ai(I){L!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),L=I)}function Lt(I){I!==pd?(ye(s.CULL_FACE),I!==N&&(I===nh?s.cullFace(s.BACK):I===md?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Xe(s.CULL_FACE),N=I}function fn(I){I!==q&&(V&&s.lineWidth(I),q=I)}function jt(I,Q,Y){I?(ye(s.POLYGON_OFFSET_FILL),(A!==Q||U!==Y)&&(A=Q,U=Y,a.getReversed()&&(Q=-Q,Y=-Y),s.polygonOffset(Q,Y))):Xe(s.POLYGON_OFFSET_FILL)}function Xi(I){I?ye(s.SCISSOR_TEST):Xe(s.SCISSOR_TEST)}function Yi(I){I===void 0&&(I=s.TEXTURE0+G-1),K!==I&&(s.activeTexture(I),K=I)}function Ki(I,Q,Y){Y===void 0&&(K===null?Y=s.TEXTURE0+G-1:Y=K);let he=ne[Y];he===void 0&&(he={type:void 0,texture:void 0},ne[Y]=he),(he.type!==I||he.texture!==Q)&&(K!==Y&&(s.activeTexture(Y),K=Y),s.bindTexture(I,Q||De[I]),he.type=I,he.texture=Q)}function F(){let I=ne[K];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Zi(){try{s.compressedTexImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function Pt(){try{s.compressedTexImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function It(){try{s.texSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function me(){try{s.texSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function Vt(){try{s.compressedTexSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function Ne(){try{s.compressedTexSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function We(){try{s.texStorage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function R(){try{s.texStorage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function M(){try{s.texImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function H(){try{s.texImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function se(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function ee(I,Q){u[I]!==Q&&(s.pixelStorei(I,Q),u[I]=Q)}function oe(I){j.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function de(I){xe.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),xe.copy(I))}function Z(I,Q){let Y=c.get(Q);Y===void 0&&(Y=new WeakMap,c.set(Q,Y));let he=Y.get(I);he===void 0&&(he=s.getUniformBlockIndex(Q,I.name),s.uniformBlockBinding(Q,he,he),Y.set(I,he))}function J(I,Q,Y){let ae=c.get(Q).get(I);l[ae]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,ae,Y),l[ae]=Y)}function ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,ne={},d={},l={},f=new WeakMap,p=[],y=null,g=!1,m=null,v=null,S=null,_=null,E=null,T=null,x=null,b=new pe(0,0,0),P=0,C=!1,L=null,N=null,q=null,A=null,U=null,j.set(0,0,s.canvas.width,s.canvas.height),xe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:Xe,bindFramebuffer:Ft,drawBuffers:Ue,useProgram:gt,setBlending:ri,setMaterial:Gt,setFlipSided:Ai,setCullFace:Lt,setLineWidth:fn,setPolygonOffset:jt,setScissorTest:Xi,activeTexture:Yi,bindTexture:Ki,unbindTexture:F,compressedTexImage2D:Zi,compressedTexImage3D:Pt,texImage2D:M,texImage3D:H,pixelStorei:ee,getParameter:se,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:We,texStorage3D:R,texSubImage2D:It,texSubImage3D:me,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Ne,scissor:oe,viewport:de,reset:ce}}function xx(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return g?new OffscreenCanvas(R,M):Xr("canvas")}function v(R,M,H){let se=1,ee=We(R);if((ee.width>H||ee.height>H)&&(se=H/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let oe=Math.floor(se*ee.width),de=Math.floor(se*ee.height);d===void 0&&(d=m(oe,de));let Z=M?m(oe,de):d;return Z.width=oe,Z.height=de,Z.getContext("2d").drawImage(R,0,0,oe,de),ke("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+de+")."),Z}else return"data"in R&&ke("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function S(R){return R.generateMipmaps}function _(R){s.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(R,M,H,se,ee,oe=!1){if(R!==null){if(s[R]!==void 0)return s[R];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let de;se&&(de=e.get("EXT_texture_norm16"),de||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8),H===s.UNSIGNED_SHORT&&de&&(Z=de.R16_EXT),H===s.SHORT&&de&&(Z=de.R16_SNORM_EXT)),M===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),M===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8),H===s.UNSIGNED_SHORT&&de&&(Z=de.RG16_EXT),H===s.SHORT&&de&&(Z=de.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),M===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),M===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),M===s.RGB&&(H===s.UNSIGNED_SHORT&&de&&(Z=de.RGB16_EXT),H===s.SHORT&&de&&(Z=de.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),M===s.RGBA){let J=oe?$r:nt.getTransfer(ee);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=J===ft?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&de&&(Z=de.RGBA16_EXT),H===s.SHORT&&de&&(Z=de.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(R,M){let H;return R?M===null||M===cn||M===Ns?H=s.DEPTH24_STENCIL8:M===hn?H=s.DEPTH32F_STENCIL8:M===yr&&(H=s.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===cn||M===Ns?H=s.DEPTH_COMPONENT24:M===hn?H=s.DEPTH_COMPONENT32F:M===yr&&(H=s.DEPTH_COMPONENT16),H}function b(R,M){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==ii&&R.minFilter!==ni?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function P(R){let M=new WeakRef(R);i.get(R).__ref=M,p.add(M),y.register(R,M,M)}function C(R){let M=i.get(R).__ref;M!==void 0&&(p.delete(M),y.unregister(M))}function L(R){q(R.target)}function N(R){A(R.target)}function q(R){R.removeEventListener("dispose",L),C(R),G(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function A(R){R.removeEventListener("dispose",N),C(R),ie(R)}function U(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?A(M):q(M))}p.clear(),u.clear()}function G(R){let M=i.get(R);if(M.__webglInit===void 0)return;let H=R.source,se=f.get(H);if(se){let ee=se[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&V(R),Object.keys(se).length===0&&f.delete(H)}i.remove(R)}function V(R){let M=i.get(R);s.deleteTexture(M.__webglTexture);let H=R.source,se=f.get(H);delete se[M.__cacheKey],a.memory.textures--}function ie(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&q(H),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let oe=0;oe<M.__webglFramebuffer[ee].length;oe++)s.deleteFramebuffer(M.__webglFramebuffer[ee][oe]);else s.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)s.deleteFramebuffer(M.__webglFramebuffer[ee]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let se=R.textures;for(let ee=0,oe=se.length;ee<oe;ee++){let de=i.get(se[ee]);de.__webglTexture&&(s.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(se[ee])}i.remove(R)}let $=0;function K(){$=0}function ne(){return $}function Me(R){$=R}function $e(){let R=$;return R>=n.maxTextures&&ke("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),$+=1,R}function j(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function xe(R,M){let H=i.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let se=R.image;if(se===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(H,R,M);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+M)}function Ee(R,M){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Gt(H,R,M);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+M)}function De(R,M){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Gt(H,R,M);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+M)}function ye(R,M){let H=i.get(R);if(R.version>0&&H.__version!==R.version){Ai(H,R,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+M)}let Xe={[bo]:s.REPEAT,[xn]:s.CLAMP_TO_EDGE,[Mo]:s.MIRRORED_REPEAT},Ft={[ii]:s.NEAREST,[kd]:s.NEAREST_MIPMAP_NEAREST,[oa]:s.NEAREST_MIPMAP_LINEAR,[ni]:s.LINEAR,[Ko]:s.LINEAR_MIPMAP_NEAREST,[zn]:s.LINEAR_MIPMAP_LINEAR},Ue={[Hd]:s.NEVER,[Ah]:s.ALWAYS,[Gd]:s.LESS,[Eh]:s.LEQUAL,[Vd]:s.EQUAL,[Th]:s.GEQUAL,[Wd]:s.GREATER,[$d]:s.NOTEQUAL};function gt(R,M){if(M.type===hn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===ni||M.magFilter===Ko||M.magFilter===oa||M.magFilter===zn||M.minFilter===ni||M.minFilter===Ko||M.minFilter===oa||M.minFilter===zn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Xe[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Xe[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Xe[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Ft[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Ft[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ii||M.minFilter!==oa&&M.minFilter!==zn||M.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function bt(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",L),P(M));let se=M.source,ee=f.get(se);ee===void 0&&(ee={},f.set(se,ee));let oe=j(M);if(oe!==R.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[oe].usedTimes++;let de=ee[R.__cacheKey];de!==void 0&&(ee[R.__cacheKey].usedTimes--,de.usedTimes===0&&V(M)),R.__cacheKey=oe,R.__webglTexture=ee[oe].texture}return H}function et(R,M,H){return Math.floor(Math.floor(R/H)/M)}function ri(R,M,H,se){let oe=R.updateRanges;if(oe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,H,se,M.data);else{oe.sort((I,Q)=>I.start-Q.start);let de=0;for(let I=1;I<oe.length;I++){let Q=oe[de],Y=oe[I],he=Q.start+Q.count,ae=et(Y.start,M.width,4),le=et(Q.start,M.width,4);Y.start<=he+1&&ae===le&&et(Y.start+Y.count-1,M.width,4)===ae?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++de,oe[de]=Y)}oe.length=de+1;let Z=t.getParameter(s.UNPACK_ROW_LENGTH),J=t.getParameter(s.UNPACK_SKIP_PIXELS),ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let I=0,Q=oe.length;I<Q;I++){let Y=oe[I],he=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),le=he%M.width,Ie=Math.floor(he/M.width),Je=ae,re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,le),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(s.TEXTURE_2D,0,le,Ie,Je,re,H,se,M.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Z),t.pixelStorei(s.UNPACK_SKIP_PIXELS,J),t.pixelStorei(s.UNPACK_SKIP_ROWS,ce)}}function Gt(R,M,H){let se=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=s.TEXTURE_3D);let ee=bt(R,M),oe=M.source;t.bindTexture(se,R.__webglTexture,s.TEXTURE0+H);let de=i.get(oe);if(oe.version!==de.__version||ee===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let re=nt.getPrimaries(nt.workingColorSpace),Le=M.colorSpace===Gn?null:nt.getPrimaries(M.colorSpace),Ze=M.colorSpace===Gn||re===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let J=v(M.image,!1,n.maxTextureSize);J=Ne(M,J);let ce=r.convert(M.format,M.colorSpace),I=r.convert(M.type),Q=T(M.internalFormat,ce,I,M.normalized,M.colorSpace,M.isVideoTexture);gt(se,M);let Y,he=M.mipmaps,ae=M.isVideoTexture!==!0,le=de.__version===void 0||ee===!0,Ie=oe.dataReady,Je=b(M,J);if(M.isDepthTexture)Q=x(M.format===Hn,M.type),le&&(ae?t.texStorage2D(s.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(s.TEXTURE_2D,0,Q,J.width,J.height,0,ce,I,null));else if(M.isDataTexture)if(he.length>0){ae&&le&&t.texStorage2D(s.TEXTURE_2D,Je,Q,he[0].width,he[0].height);for(let re=0,Le=he.length;re<Le;re++)Y=he[re],ae?Ie&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Y.width,Y.height,ce,I,Y.data):t.texImage2D(s.TEXTURE_2D,re,Q,Y.width,Y.height,0,ce,I,Y.data);M.generateMipmaps=!1}else ae?(le&&t.texStorage2D(s.TEXTURE_2D,Je,Q,J.width,J.height),Ie&&ri(M,J,ce,I)):t.texImage2D(s.TEXTURE_2D,0,Q,J.width,J.height,0,ce,I,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ae&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,Q,he[0].width,he[0].height,J.depth);for(let re=0,Le=he.length;re<Le;re++)if(Y=he[re],M.format!==un)if(ce!==null)if(ae){if(Ie)if(M.layerUpdates.size>0){let Ze=Nh(Y.width,Y.height,M.format,M.type);for(let ge of M.layerUpdates){let vt=Y.data.subarray(ge*Ze/Y.data.BYTES_PER_ELEMENT,(ge+1)*Ze/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,ge,Y.width,Y.height,1,ce,vt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,J.depth,ce,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,Q,Y.width,Y.height,J.depth,0,Y.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,J.depth,ce,I,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,Q,Y.width,Y.height,J.depth,0,ce,I,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ae&&le&&t.texStorage2D(s.TEXTURE_2D,Je,Q,he[0].width,he[0].height);for(let re=0,Le=he.length;re<Le;re++)Y=he[re],M.format!==un?ce!==null?ae?Ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,Y.width,Y.height,ce,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,re,Q,Y.width,Y.height,0,Y.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ie&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Y.width,Y.height,ce,I,Y.data):t.texImage2D(s.TEXTURE_2D,re,Q,Y.width,Y.height,0,ce,I,Y.data)}else if(M.isDataArrayTexture)if(ae){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,Q,J.width,J.height,J.depth),Ie)if(M.layerUpdates.size>0){let re=Nh(J.width,J.height,M.format,M.type);for(let Le of M.layerUpdates){let Ze=J.data.subarray(Le*re/J.data.BYTES_PER_ELEMENT,(Le+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Le,J.width,J.height,1,ce,I,Ze)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,I,J.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,ce,I,J.data);else if(M.isData3DTexture)ae?(le&&t.texStorage3D(s.TEXTURE_3D,Je,Q,J.width,J.height,J.depth),Ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,I,J.data)):t.texImage3D(s.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,ce,I,J.data);else if(M.isFramebufferTexture){if(le)if(ae)t.texStorage2D(s.TEXTURE_2D,Je,Q,J.width,J.height);else{let re=J.width,Le=J.height;for(let Ze=0;Ze<Je;Ze++)t.texImage2D(s.TEXTURE_2D,Ze,Q,re,Le,0,ce,I,null),re>>=1,Le>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let re=s.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),J.parentNode!==re){re.appendChild(J),u.add(M),re.onpaint=Le=>{let Ze=Le.changedElements;for(let ge of u)Ze.includes(ge.image)&&(ge.needsUpdate=!0)},re.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{let Ze=s.RGBA,ge=s.RGBA,vt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ze,ge,vt,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(ae&&le){let re=We(he[0]);t.texStorage2D(s.TEXTURE_2D,Je,Q,re.width,re.height)}for(let re=0,Le=he.length;re<Le;re++)Y=he[re],ae?Ie&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,ce,I,Y):t.texImage2D(s.TEXTURE_2D,re,Q,ce,I,Y);M.generateMipmaps=!1}else if(ae){if(le){let re=We(J);t.texStorage2D(s.TEXTURE_2D,Je,Q,re.width,re.height)}Ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce,I,J)}else t.texImage2D(s.TEXTURE_2D,0,Q,ce,I,J);S(M)&&M.mipmapsAutoUpdate===!0&&_(se),de.__version=oe.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Ai(R,M,H){if(M.image.length!==6)return;let se=bt(R,M),ee=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+H);let oe=i.get(ee);if(ee.version!==oe.__version||se===!0){t.activeTexture(s.TEXTURE0+H);let de=nt.getPrimaries(nt.workingColorSpace),Z=M.colorSpace===Gn?null:nt.getPrimaries(M.colorSpace),J=M.colorSpace===Gn||de===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,I=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let ge=0;ge<6;ge++)!ce&&!I?Q[ge]=v(M.image[ge],!0,n.maxCubemapSize):Q[ge]=I?M.image[ge].image:M.image[ge],Q[ge]=Ne(M,Q[ge]);let Y=Q[0],he=r.convert(M.format,M.colorSpace),ae=r.convert(M.type),le=T(M.internalFormat,he,ae,M.normalized,M.colorSpace),Ie=M.isVideoTexture!==!0,Je=oe.__version===void 0||se===!0,re=ee.dataReady,Le=b(M,Y);gt(s.TEXTURE_CUBE_MAP,M);let Ze;if(M.isDepthTexture){if(le=x(M.format===Hn,M.type),Je)if(Ie)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,le,Y.width,Y.height);else for(let ge=0;ge<6;ge++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,Y.width,Y.height,0,he,ae,null)}else if(ce){Ie&&Je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,le,Y.width,Y.height);for(let ge=0;ge<6;ge++){Ze=Q[ge].mipmaps;for(let vt=0;vt<Ze.length;vt++){let Qt=Ze[vt];M.format!==un?he!==null?Ie?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,vt,0,0,Qt.width,Qt.height,he,Qt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,vt,le,Qt.width,Qt.height,0,Qt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,vt,0,0,Qt.width,Qt.height,he,ae,Qt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,vt,le,Qt.width,Qt.height,0,he,ae,Qt.data)}}}else{if(Ze=M.mipmaps,Ie&&Je){Ze.length>0&&Le++;let ge=We(Q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,le,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(I){Ie?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Q[ge].width,Q[ge].height,he,ae,Q[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,Q[ge].width,Q[ge].height,0,he,ae,Q[ge].data);for(let vt=0;vt<Ze.length;vt++){let $n=Ze[vt].image[ge].image;Ie?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,vt+1,0,0,$n.width,$n.height,he,ae,$n.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,vt+1,le,$n.width,$n.height,0,he,ae,$n.data)}}else{Ie?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,he,ae,Q[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,he,ae,Q[ge]);for(let vt=0;vt<Ze.length;vt++){let Qt=Ze[vt];Ie?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,vt+1,0,0,he,ae,Qt.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,vt+1,le,he,ae,Qt.image[ge])}}}S(M)&&M.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),oe.__version=ee.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Lt(R,M,H,se,ee,oe){let de=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),J=T(H.internalFormat,de,Z,H.normalized,H.colorSpace),ce=i.get(M),I=i.get(H);if(I.__renderTarget=M,!ce.__hasExternalTextures){let Q=Math.max(1,M.width>>oe),Y=Math.max(1,M.height>>oe);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,J,Q,Y,M.depth,0,de,Z,null):t.texImage2D(ee,oe,J,Q,Y,0,de,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),me(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,ee,I.__webglTexture,0,It(M)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,ee,I.__webglTexture,oe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function fn(R,M,H){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){let se=M.depthTexture,ee=se&&se.isDepthTexture?se.type:null,oe=x(M.stencilBuffer,ee),de=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;me(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It(M),oe,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,It(M),oe,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,oe,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,R)}else{let se=M.textures;for(let ee=0;ee<se.length;ee++){let oe=se[ee],de=r.convert(oe.format,oe.colorSpace),Z=r.convert(oe.type),J=T(oe.internalFormat,de,Z,oe.normalized,oe.colorSpace);me(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It(M),J,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,It(M),J,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,J,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function jt(R,M,H){let se=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(M.depthTexture);ee.__renderTarget=M;let oe=se?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||oe.width!==M.width||oe.height!==M.height)&&(oe.width=M.width,oe.height=M.height,M.depthTexture.needsUpdate=!0),se?ye(M.depthTexture,0):xe(M.depthTexture,0);let de=ee.__webglTexture,Z=It(M),J=se?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,ce=M.depthTexture.format===Hn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===kn)me(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,J,de,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ce,J,de,0);else if(M.depthTexture.format===Hn)me(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,J,de,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ce,J,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xi(R){let M=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=se}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)jt(M.__webglFramebuffer[se],R,se);else R.texture.mipmaps.length>0?jt(M.__webglFramebuffer[0],R,0):jt(M.__webglFramebuffer,R,0);else if(H){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=s.createRenderbuffer(),fn(M.__webglDepthbuffer[se],R,!1);else{let ee=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,oe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),fn(M.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Yi(R,M,H){let se=i.get(R);M!==void 0&&Lt(se.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Xi(R)}function Ki(R){let M=R.texture,H=i.get(R),se=i.get(M);R.addEventListener("dispose",N),P(R);let ee=R.textures,oe=R.isWebGLCubeRenderTarget===!0,de=ee.length>1;if(de||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=M.version,a.memory.textures++),oe){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let J=0;J<M.mipmaps.length;J++)H.__webglFramebuffer[Z][J]=s.createFramebuffer()}else H.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)H.__webglFramebuffer[Z]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(de)for(let Z=0,J=ee.length;Z<J;Z++){let ce=i.get(ee[Z]);ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&me(R)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){let J=ee[Z];H.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let ce=r.convert(J.format,J.colorSpace),I=r.convert(J.type),Q=T(J.internalFormat,ce,I,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),Y=It(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,Q,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),fn(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(oe){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),gt(s.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Lt(H.__webglFramebuffer[Z][J],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Lt(H.__webglFramebuffer[Z],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(M)?_(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Z=0,J=ee.length;Z<J;Z++){let ce=ee[Z],I=i.get(ce),Q=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,I.__webglTexture),gt(Q,ce),Lt(H.__webglFramebuffer,R,ce,s.COLOR_ATTACHMENT0+Z,Q,0),S(ce)&&_(Q)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),gt(Z,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Lt(H.__webglFramebuffer[J],R,M,s.COLOR_ATTACHMENT0,Z,J);else Lt(H.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,Z,0);S(M)?_(Z):M.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Xi(R)}function F(R){let M=R.textures;for(let H=0,se=M.length;H<se;H++){let ee=M[H];if(S(ee)&&ee.mipmapsAutoUpdate===!0){let oe=E(R),de=i.get(ee).__webglTexture;t.bindTexture(oe,de),_(oe),t.unbindTexture()}}}let Zi=[];function Pt(R){if(R.samples>0){if(me(R)===!1){let M=R.textures,H=R.width,se=R.height,ee=s.COLOR_BUFFER_BIT,oe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=i.get(R),Z=M.length>1;if(Z)for(let ce=0;ce<M.length;ce++)t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let I=i.get(M[ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,H,se,0,0,H,se,ee,s.NEAREST),l===!0&&(Zi.length=0,Zi.push(s.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Zi.push(oe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Zi))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ce=0;ce<M.length;ce++){t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let I=i.get(M[ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,I,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function It(R){return Math.min(n.maxSamples,R.samples)}function me(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Vt(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ne(R,M){let H=R.colorSpace,se=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Es&&H!==Gn&&(nt.getTransfer(H)===ft?(se!==un||ee!==Hi)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",H)),M}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=K,this.getTextureUnits=ne,this.setTextureUnits=Me,this.setTexture2D=xe,this.setTexture2DArray=Ee,this.setTexture3D=De,this.setTextureCube=ye,this.rebindTextures=Yi,this.setupRenderTarget=Ki,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Xi,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=me,this.dispose=U}function yx(s,e){function t(i,n=Gn){let r,a=nt.getTransfer(n);if(i===Hi)return s.UNSIGNED_BYTE;if(i===Jo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===jo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===yh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===_h)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===vh)return s.BYTE;if(i===xh)return s.SHORT;if(i===yr)return s.UNSIGNED_SHORT;if(i===Zo)return s.INT;if(i===cn)return s.UNSIGNED_INT;if(i===hn)return s.FLOAT;if(i===Gi)return s.HALF_FLOAT;if(i===bh)return s.ALPHA;if(i===Mh)return s.RGB;if(i===un)return s.RGBA;if(i===kn)return s.DEPTH_COMPONENT;if(i===Hn)return s.DEPTH_STENCIL;if(i===Sh)return s.RED;if(i===Qo)return s.RED_INTEGER;if(i===hs)return s.RG;if(i===el)return s.RG_INTEGER;if(i===tl)return s.RGBA_INTEGER;if(i===la||i===ca||i===ha||i===ua)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===nl||i===sl||i===rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===ol||i===ll||i===cl||i===hl||i===da||i===ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===al||i===ol)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ll)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cl)return r.COMPRESSED_R11_EAC;if(i===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===da)return r.COMPRESSED_RG11_EAC;if(i===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dl||i===fl||i===pl||i===ml||i===gl||i===vl||i===xl||i===yl||i===_l||i===bl||i===Ml||i===Sl||i===wl||i===El)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ml)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===Al||i===Rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Tl)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===Pl||i===fa||i===Il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yi({vertexShader:_x,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oi(new Xt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends yn{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new Vh,m={},v=t.getContextAttributes(),S=null,_=null,E=[],T=[],x=new He,b=null,P=null,C=new Ti;C.viewport=new lt;let L=new Ti;L.viewport=new lt;let N=[C,L],q=new qo,A=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let xe=E[j];return xe===void 0&&(xe=new dr,E[j]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(j){let xe=E[j];return xe===void 0&&(xe=new dr,E[j]=xe),xe.getGripSpace()},this.getHand=function(j){let xe=E[j];return xe===void 0&&(xe=new dr,E[j]=xe),xe.getHandSpace()};function G(j){let xe=T.indexOf(j.inputSource);if(xe===-1)return;let Ee=E[xe];Ee!==void 0&&(Ee.update(j.inputSource,j.frame,c||a),Ee.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",ie);for(let j=0;j<E.length;j++){let xe=T[j];xe!==null&&(T[j]=null,E[j].disconnect(xe))}A=null,U=null,g.reset();for(let j in m)delete m[j];if(e.setRenderTarget(S),f=null,d=null,u=null,n=null,_=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(S=e.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",V),n.addEventListener("inputsourceschange",ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,De=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Hn:kn,De=v.stencil?Ns:cn);let Xe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Xe),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new gi(d.textureWidth,d.textureHeight,{format:un,type:Hi,depthTexture:new Fn(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,Ee),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new gi(f.framebufferWidth,f.framebufferHeight,{format:un,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),$e.setContext(n),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(j){for(let xe=0;xe<j.removed.length;xe++){let Ee=j.removed[xe],De=T.indexOf(Ee);De>=0&&(T[De]=null,E[De].disconnect(Ee))}for(let xe=0;xe<j.added.length;xe++){let Ee=j.added[xe],De=T.indexOf(Ee);if(De===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=T.length){T.push(Ee),De=Xe;break}else if(T[Xe]===null){T[Xe]=Ee,De=Xe;break}if(De===-1)break}let ye=E[De];ye&&ye.connect(Ee)}}function $(j,xe){xe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(xe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let xe=j.near,Ee=j.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(Ee=g.depthFar)),q.near=L.near=C.near=xe,q.far=L.far=C.far=Ee,(A!==q.near||U!==q.far)&&(n.updateRenderState({depthNear:q.near,depthFar:q.far}),A=q.near,U=q.far),q.layers.mask=j.layers.mask|6,C.layers.mask=q.layers.mask&-5,L.layers.mask=q.layers.mask&-3;let De=j.parent,ye=q.cameras;$(q,De);for(let Xe=0;Xe<ye.length;Xe++)$(ye[Xe],De);q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),K(j,q,De)};function K(j,xe,Ee){Ee===null?j.matrix.copy(xe.matrixWorld):(j.matrix.copy(Ee.matrixWorld),j.matrix.invert(),j.matrix.multiply(xe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(xe.projectionMatrix),j.projectionMatrixInverse.copy(xe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=wo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(j){return m[j]};let ne=null;function Me(j,xe){if(h=xe.getViewerPose(c||a),p=xe,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let De=!1;Ee.length!==q.cameras.length&&(q.cameras.length=0,De=!0);for(let Ue=0;Ue<Ee.length;Ue++){let gt=Ee[Ue],bt=null;if(f!==null)bt=f.getViewport(gt);else{let ri=u.getViewSubImage(d,gt);bt=ri.viewport,Ue===0&&(e.setRenderTargetTextures(_,ri.colorTexture,ri.depthStencilTexture),e.setRenderTarget(_))}let et=N[Ue];et===void 0&&(et=new Ti,et.layers.enable(Ue),et.viewport=new lt,N[Ue]=et),et.matrix.fromArray(gt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(gt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(bt.x,bt.y,bt.width,bt.height),Ue===0&&(q.matrix.copy(et.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),De===!0&&q.cameras.push(et)}let ye=n.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Ue=u.getDepthInformation(Ee[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,n.renderState)}if(ye&&ye.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let Ue=0;Ue<Ee.length;Ue++){let gt=Ee[Ue].camera;if(gt){let bt=m[gt];bt||(bt=new ea,m[gt]=bt);let et=u.getCameraImage(gt);bt.sourceTexture=et}}}}for(let Ee=0;Ee<E.length;Ee++){let De=T[Ee],ye=E[Ee];De!==null&&ye!==void 0&&ye.update(De,xe,c||a)}ne&&ne(j,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let $e=new wf;$e.setAnimationLoop(Me),this.setAnimationLoop=function(j){ne=j},this.dispose=function(){}}},Mx=new At,Nf=new Ge;Nf.set(-1,0,0,0,1,0,0,0,1);function Sx(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Ih(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,v,S,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Yt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Yt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,_=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Nf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function wx(s,e,t,i){let n={},r={};function a(v,S){let _=S.program;i.uniformBlockBinding(v,_,n[v.id])}function o(v,S){let _=n[v.id];_===void 0&&(p(v),_=l(v),n[v.id]=_,v.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(v,E);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let S=s.createBuffer(),_=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,_,E),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=n[v.id],_=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let T=0,x=_.length;T<x;T++){let b=_[T];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)h(b[P],T,P,E);else h(b,T,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,S,_,E){if(d(v,S,_,E)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let P=0;P<x.length;P++){let C=x[P],L=y(C,!0);u(C,v.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function u(v,S,_){typeof v=="number"||typeof v=="boolean"?S[_]=v:v.isMatrix3?(S[_]=v.elements[0],S[_+1]=v.elements[1],S[_+2]=v.elements[2],S[_+3]=0,S[_+4]=v.elements[3],S[_+5]=v.elements[4],S[_+6]=v.elements[5],S[_+7]=0,S[_+8]=v.elements[6],S[_+9]=v.elements[7],S[_+10]=v.elements[8],S[_+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-_),_):v.toArray(S,_)}function d(v,S,_,E){let T=v.value,x=S+"_"+_;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let b=E[x],P=!1;for(let C=0;C<T.length;C++)f(T[C],b,C)===!0&&(P=!0);return P}return f(T,E,x)}function f(v,S,_){if(S[_]===void 0)return typeof v=="number"||typeof v=="boolean"?S[_]=v:ArrayBuffer.isView(v)?S[_]=v.slice():S[_]=v.clone(),!0;{let E=S[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let S=v.uniforms,_=0,E=16;for(let x=0,b=S.length;x<b;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,L=P.length;C<L;C++){let N=P[C],q=Array.isArray(N.value)?N.value:[N.value],A=Array.isArray(S[x])||Array.isArray(N.value),U=_;for(let V=0,ie=q.length;V<ie;V++){let $=q[V],K=y($,A),ne=_%E,Me=ne%K.boundary,$e=ne+Me;_+=Me,$e!==0&&E-$e<K.storage&&(_+=E-$e),V===0&&(U=_),_+=K.storage}let G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((_-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let T=_%E;return T>0&&(_+=E-T),v.__size=_,v.__cache={},this}function y(v,S){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let S=v.target;S.removeEventListener("dispose",g),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function m(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:m}}var Ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mn=null;function Tx(){return Mn===null&&(Mn=new Po(Ex,16,16,hs,Gi),Mn.name="DFG_LUT",Mn.minFilter=ni,Mn.magFilter=ni,Mn.wrapS=xn,Mn.wrapT=xn,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}var Ol=class{constructor(e={}){let{canvas:t=Xd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Hi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=f,g=new Set([tl,el,Qo]),m=new Set([Hi,cn,yr,Ns,Jo,jo]),v=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,T=null,x=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,N=null,q=null,A=null,U=null;this._outputColorSpace=Bi;let G=0,V=0,ie=null,$=-1,K=null,ne=new lt,Me=new lt,$e=null,j=new pe(0),xe=0,Ee=t.width,De=t.height,ye=1,Xe=null,Ft=null,Ue=new lt(0,0,Ee,De),gt=new lt(0,0,Ee,De),bt=!1,et=new Rs,ri=new Io,Gt=!1,Ai=!1,Lt=new At,fn=new k,jt=new lt,Xi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yi=!1;function Ki(){return ie===null?ye:1}let F=i;function Zi(w,D){return t.getContext(w,D)}let Pt,It,me,Vt,Ne,We,R,M,H,se,ee,oe,de,Z,J,ce,I,Q,Y,he,ae,le,Ie;try{let w={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",ge,!1),F===null){let D="webgl2";if(F=Zi(D,w),F===null)throw Zi(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(w){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ze("WebGLRenderer: "+w.message),w}function Je(){Pt=new kv(F),Pt.init(),ae=new yx(F,Pt),It=new Tv(F,Pt,e,ae),me=new vx(F,Pt),It.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),q=F.createFramebuffer(),A=F.createFramebuffer(),U=F.createFramebuffer(),Vt=new zv(F),Ne=new nx,We=new xx(F,Pt,me,Ne,It,ae,Vt),R=new Uv(C),M=new G0(F),le=new wv(F,M),H=new Fv(F,M,Vt,le),se=new Gv(F,H,M,le,Vt),Q=new Hv(F,It,We),J=new Av(Ne),ee=new ix(C,R,Pt,It,le,J),oe=new Sx(C,Ne),de=new rx,Z=new ux(Pt),I=new Sv(C,R,me,se,p,l),ce=new gx(C,se,It),Ie=new wx(F,Vt,It,me),Y=new Ev(F,Pt,Vt),he=new Bv(F,Pt,Vt),Vt.programs=ee.programs,C.capabilities=It,C.extensions=Pt,C.properties=Ne,C.renderLists=de,C.shadowMap=ce,C.state=me,C.info=Vt}y!==Hi&&(P=new Wv(y,t.width,t.height,o,n,r));let re=new Wh(C,F);this.xr=re,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(w){w!==void 0&&(ye=w,this.setSize(Ee,De,!1))},this.getSize=function(w){return w.set(Ee,De)},this.setSize=function(w,D,X=!0){if(re.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=w,De=D,t.width=Math.floor(w*ye),t.height=Math.floor(D*ye),X===!0&&(t.style.width=w+"px",t.style.height=D+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(Ee*ye,De*ye).floor()},this.setDrawingBufferSize=function(w,D,X){Ee=w,De=D,ye=X,t.width=Math.floor(w*X),t.height=Math.floor(D*X),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(y===Hi){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ne)},this.getViewport=function(w){return w.copy(Ue)},this.setViewport=function(w,D,X,z){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,D,X,z),me.viewport(ne.copy(Ue).multiplyScalar(Ki()).round())},this.getScissor=function(w){return w.copy(gt)},this.setScissor=function(w,D,X,z){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,D,X,z),me.scissor(Me.copy(gt).multiplyScalar(Ki()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(w){me.setScissorTest(bt=w)},this.setOpaqueSort=function(w){Xe=w},this.setTransparentSort=function(w){Ft=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,X=!0){let z=0;if(w){let W=!1;if(ie!==null){let fe=ie.texture.format;W=g.has(fe)}if(W){let fe=ie.texture.type,we=m.has(fe),ue=I.getClearColor(),_e=I.getClearAlpha(),Pe=ue.r,qe=ue.g,tt=ue.b;we?(v[0]=Pe,v[1]=qe,v[2]=tt,v[3]=_e,F.clearBufferuiv(F.COLOR,0,v)):(S[0]=Pe,S[1]=qe,S[2]=tt,S[3]=_e,F.clearBufferiv(F.COLOR,0,S))}else z|=F.COLOR_BUFFER_BIT}D&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),I.dispose(),de.dispose(),Z.dispose(),We.dispose(),Ne.dispose(),R.dispose(),se.dispose(),H.dispose(),le.dispose(),Ie.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",xu),re.removeEventListener("sessionend",yu),ds.stop()};function Le(w){w.preventDefault(),Ch("WebGLRenderer: Context Lost."),L=!0}function Ze(){Ch("WebGLRenderer: Context Restored."),L=!1;let w=Vt.autoReset,D=ce.enabled,X=ce.autoUpdate,z=ce.needsUpdate,W=ce.type;Je(),Vt.autoReset=w,ce.enabled=D,ce.autoUpdate=X,ce.needsUpdate=z,ce.type=W}function ge(w){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function vt(w){let D=w.target;D.removeEventListener("dispose",vt),Qt(D)}function Qt(w){$n(w),Ne.remove(w)}function $n(w){let D=Ne.get(w).programs;D!==void 0&&(D.forEach(function(X){ee.releaseProgram(X)}),w.isShaderMaterial&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,X,z,W,fe){D===null&&(D=Xi);let we=W.isMesh&&W.matrixWorld.determinantAffine()<0,ue=Ip(w,D,X,z,W);me.setMaterial(z,we);let _e=X.index,Pe=1;if(z.wireframe===!0){if(_e=H.getWireframeAttribute(X),_e===void 0)return;Pe=2}let qe=X.drawRange,tt=X.attributes.position,Te=qe.start*Pe,it=(qe.start+qe.count)*Pe;fe!==null&&(Te=Math.max(Te,fe.start*Pe),it=Math.min(it,(fe.start+fe.count)*Pe)),_e!==null?(Te=Math.max(Te,0),it=Math.min(it,_e.count)):tt!=null&&(Te=Math.max(Te,0),it=Math.min(it,tt.count));let Bt=it-Te;if(Bt<0||Bt===1/0)return;le.setup(W,z,ue,X,_e);let wt,Mt=Y;if(_e!==null&&(wt=M.get(_e),Mt=he,Mt.setIndex(wt)),W.isMesh)z.wireframe===!0?(me.setLineWidth(z.wireframeLinewidth*Ki()),Mt.setMode(F.LINES)):Mt.setMode(F.TRIANGLES);else if(W.isLine){let ci=z.linewidth;ci===void 0&&(ci=1),me.setLineWidth(ci*Ki()),W.isLineSegments?Mt.setMode(F.LINES):W.isLineLoop?Mt.setMode(F.LINE_LOOP):Mt.setMode(F.LINE_STRIP)}else W.isPoints?Mt.setMode(F.POINTS):W.isSprite&&Mt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ci=W._multiDrawStarts,Ae=W._multiDrawCounts,wi=W._multiDrawCount,ht=_e?M.get(_e).bytesPerElement:1,fs=Ne.get(z).currentProgram.getUniforms();for(let hi=0;hi<wi;hi++)fs.setValue(F,"_gl_DrawID",hi),Mt.render(ci[hi]/ht,Ae[hi])}else if(W.isInstancedMesh)Mt.renderInstances(Te,Bt,W.count);else if(X.isInstancedBufferGeometry){let ci=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ae=Math.min(X.instanceCount,ci);Mt.renderInstances(Te,Bt,Ae)}else Mt.render(Te,Bt)};function vu(w,D,X,z){N!==null&&w.isNodeMaterial&&N.setObject(z,w),Gt===!0&&J.setState(w,X,!1),w.transparent===!0&&w.side===pt&&w.forceSinglePass===!1?(w.side=Yt,w.needsUpdate=!0,Cr(w,D,z),w.side=Ni,w.needsUpdate=!0,Cr(w,D,z),w.side=pt):Cr(w,D,z)}this.compile=function(w,D,X=null){X===null&&(X=w),N!==null&&N.renderStart(w,D,X),T=Z.get(X),T.init(D),b.push(T),X.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),w!==X&&w.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Ai=this.localClippingEnabled,Gt=J.init(this.clippingPlanes,Ai),Gt===!0&&J.setGlobalState(this.clippingPlanes,D),N!==null&&ce.render(T.state.shadowsArray,X,D);let z=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let fe=W.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){let ue=fe[we];vu(ue,X,D,W),z.add(ue)}else vu(fe,X,D,W),z.add(fe)}),T=b.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(w,D,X=null){let z=this.compile(w,D,X);return new Promise(W=>{function fe(){if(z.forEach(function(we){let _e=Ne.get(we).currentProgram;(_e===void 0||_e.isReady())&&z.delete(we)}),z.size===0){W(w);return}setTimeout(fe,10)}Pt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let mc=null;function Cp(w){mc&&mc(w)}function xu(){ds.stop()}function yu(){ds.start()}let ds=new wf;ds.setAnimationLoop(Cp),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(w){mc=w,re.setAnimationLoop(w),w===null?ds.stop():ds.start()},re.addEventListener("sessionstart",xu),re.addEventListener("sessionend",yu),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(w,D);let X=re.enabled===!0&&re.isPresenting===!0,z=P!==null&&(ie===null||X)&&P.begin(C,ie);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(D),D=re.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,D,ie),T=Z.get(w,b.length),T.init(D),T.state.textureUnits=We.getTextureUnits(),b.push(T),Lt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ri.setFromArrayCamera(D):et.setFromProjectionMatrix(Lt,ji,D.reversedDepth),Ai=this.localClippingEnabled,Gt=J.init(this.clippingPlanes,Ai),E=de.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let we=C.xr.getDepthSensingMesh();we!==null&&gc(we,D,-1/0,C.sortObjects)}gc(w,D,0,C.sortObjects),E.finish(),N!==null&&N.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(Xe,Ft),Yi=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Yi&&I.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&J.beginShadows();let W=T.state.shadowsArray;if(ce.render(W,w,D),Gt===!0&&J.endShadows(),(z&&P.hasRenderPass())===!1){let we=E.opaque,ue=E.transmissive;if(T.setupLights(),D.isArrayCamera){let _e=D.cameras;if(ue.length>0)for(let Pe=0,qe=_e.length;Pe<qe;Pe++){let tt=_e[Pe];bu(we,ue,w,tt)}Yi&&I.render(w);for(let Pe=0,qe=_e.length;Pe<qe;Pe++){let tt=_e[Pe];_u(E,w,tt,tt.viewport)}}else ue.length>0&&bu(we,ue,w,D),Yi&&I.render(w),_u(E,w,D)}ie!==null&&V===0&&(We.updateMultisampleRenderTarget(ie),We.updateRenderTargetMipmap(ie)),z&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,D),le.resetDefaultState(),$=-1,K=null,b.pop(),b.length>0?(T=b[b.length-1],We.setTextureUnits(T.state.textureUnits),Gt===!0&&J.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,N!==null&&N.renderEnd()};function gc(w,D,X,z){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let we=D.isArrayCamera?ri:et;if(!w.frustumCulled||w.intersectsFrustum(we)){z&&jt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Lt);let ue=se.update(w),_e=w.material;_e.visible&&E.push(w,ue,_e,X,jt.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let we=D.isArrayCamera?ri:et;if(!w.frustumCulled||w.intersectsFrustum(we)){let ue=se.update(w),_e=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),jt.copy(w.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),jt.copy(ue.boundingSphere.center)),jt.applyMatrix4(w.matrixWorld).applyMatrix4(Lt)),Array.isArray(_e)){let Pe=ue.groups;for(let qe=0,tt=Pe.length;qe<tt;qe++){let Te=Pe[qe],it=_e[Te.materialIndex];it&&it.visible&&E.push(w,ue,it,X,jt.z,Te,D)}}else _e.visible&&E.push(w,ue,_e,X,jt.z,null,D)}}}let fe=w.children;for(let we=0,ue=fe.length;we<ue;we++)gc(fe[we],D,X,z)}function _u(w,D,X,z){let{opaque:W,transmissive:fe,transparent:we}=w;T.setupLightsView(X),Gt===!0&&J.setGlobalState(C.clippingPlanes,X),z&&me.viewport(ne.copy(z)),W.length>0&&Ca(W,D,X),fe.length>0&&Ca(fe,D,X),we.length>0&&Ca(we,D,X),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function bu(w,D,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Te=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new gi(1,1,{generateMipmaps:!0,type:Te?Gi:Hi,minFilter:zn,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let fe=T.state.transmissionRenderTarget[z.id],we=z.viewport||ne;fe.setSize(we.z*C.transmissionResolutionScale,we.w*C.transmissionResolutionScale);let ue=C.getRenderTarget(),_e=C.getActiveCubeFace(),Pe=C.getActiveMipmapLevel();C.setRenderTarget(fe),C.getClearColor(j),xe=C.getClearAlpha(),xe<1&&C.setClearColor(16777215,.5),C.clear(),Yi&&I.render(X);let qe=C.toneMapping;C.toneMapping=bn;let tt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),Gt===!0&&J.setGlobalState(C.clippingPlanes,z),Ca(w,X,z),We.updateMultisampleRenderTarget(fe),We.updateRenderTargetMipmap(fe),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let it=0,Bt=D.length;it<Bt;it++){let wt=D[it],{object:Mt,geometry:ci,material:Ae,group:wi}=wt;if(Ae.side===pt&&Mt.layers.test(z.layers)){let ht=Ae.side;Ae.side=Yt,Ae.needsUpdate=!0,Mu(Mt,X,z,ci,Ae,wi),Ae.side=ht,Ae.needsUpdate=!0,Te=!0}}Te===!0&&(We.updateMultisampleRenderTarget(fe),We.updateRenderTargetMipmap(fe))}C.setRenderTarget(ue,_e,Pe),C.setClearColor(j,xe),tt!==void 0&&(z.viewport=tt),C.toneMapping=qe}function Ca(w,D,X){let z=D.isScene===!0?D.overrideMaterial:null;for(let W=0,fe=w.length;W<fe;W++){let we=w[W],{object:ue,geometry:_e,group:Pe}=we,qe=we.material;qe.allowOverride===!0&&z!==null&&(qe=z),ue.layers.test(X.layers)&&Mu(ue,D,X,_e,qe,Pe)}}function Mu(w,D,X,z,W,fe){N!==null&&W.isNodeMaterial&&N.setObject(w,W),w.onBeforeRender(C,D,X,z,W,fe),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(C,D,X,z,w,fe),W.transparent===!0&&W.side===pt&&W.forceSinglePass===!1?(W.side=Yt,W.needsUpdate=!0,C.renderBufferDirect(X,D,z,W,w,fe),W.side=Ni,W.needsUpdate=!0,C.renderBufferDirect(X,D,z,W,w,fe),W.side=pt):C.renderBufferDirect(X,D,z,W,w,fe),w.onAfterRender(C,D,X,z,W,fe)}function Su(w){let D=0;for(let X of w)X.texture!==null&&D++;return D}function Cr(w,D,X){D.isScene!==!0&&(D=Xi);let z=Ne.get(w),W=T.state.lights,fe=T.state.shadowsArray,we=W.state.version,ue=ee.getParameters(w,W.state,fe,D,X,T.state.lightProbeGridArray),_e=ee.getProgramCacheKey(ue),Pe=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=R.get(w.envMap||z.environment,qe),z.envMapRotation=z.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Pe===void 0&&(w.addEventListener("dispose",vt),Pe=new Map,z.programs=Pe,z.programVariants=new Map);let tt=Pe.get(_e);if(tt!==void 0){if(z.currentProgram===tt&&z.lightsStateVersion===we)return Eu(w,ue),tt}else ue.uniforms=ee.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,X,ue),w.onBeforeCompile(ue,C),tt=ee.acquireProgram(ue,_e),Pe.set(_e,tt),z.uniforms=ue.uniforms;let Te=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Te.clippingPlanes=J.uniform),Eu(w,ue),z.needsLights=Dp(w),z.lightsStateVersion=we,z.needsLights&&(Te.ambientLightColor.value=W.state.ambient,Te.lightProbe.value=W.state.probe,Te.sunLights.value=W.state.sun,Te.sunLightShadows.value=W.state.sunShadow,Te.directionalLights.value=W.state.directional,Te.directionalLightShadows.value=W.state.directionalShadow,Te.spotLights.value=W.state.spot,Te.spotLightShadows.value=W.state.spotShadow,Te.rectAreaLights.value=W.state.rectArea,Te.ltc_1.value=W.state.rectAreaLTC1,Te.ltc_2.value=W.state.rectAreaLTC2,Te.pointLights.value=W.state.point,Te.pointLightShadows.value=W.state.pointShadow,Te.hemisphereLights.value=W.state.hemi,Te.sunShadowMatrix.value=W.state.sunShadowMatrix,Te.sunShadowCascade.value=W.state.sunShadowCascade,Te.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Te.spotLightMatrix.value=W.state.spotLightMatrix,Te.spotLightMap.value=W.state.spotLightMap,Te.pointShadowMatrix.value=W.state.pointShadowMatrix),z.numLightProbeGrids=Su(T.state.lightProbeGridArray),z.currentProgram=tt,z.uniformsList=null,tt}function Pp(w,D,X,z,W){let fe=Ne.get(w),we=fe.currentProgram.id+","+z+","+W,ue=fe.programVariants.get(we);return ue===void 0?(ue=Cr(w,D,X),fe.programVariants.set(we,ue)):(fe.currentProgram=ue,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=W),ue}function wu(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=_r.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Eu(w,D){let X=Ne.get(w);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function Ip(w,D,X,z,W){D.isScene!==!0&&(D=Xi),We.resetTextureUnits();let fe=D.fog,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,ue=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:nt.workingColorSpace,_e=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Pe=R.get(z.envMap||we,_e),qe=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Te=!!X.morphAttributes.position,it=!!X.morphAttributes.normal,Bt=!!X.morphAttributes.color,wt=bn;z.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(wt=C.toneMapping);let Mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ci=Mt!==void 0?Mt.length:0,Ae=Ne.get(z),wi=T.state.lights;if(Gt===!0&&(Ai===!0||w!==K)){let Dt=w===K&&z.id===$;J.setState(z,w,Dt)}let ht=!1,fs=!1;z.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==wi.state.version||W.isBatchedMesh&&Ae.batching===!1||!W.isBatchedMesh&&Ae.batching===!0||W.isBatchedMesh&&Ae.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ae.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ae.instancing===!1||!W.isInstancedMesh&&Ae.instancing===!0||W.isSkinnedMesh&&Ae.skinning===!1||!W.isSkinnedMesh&&Ae.skinning===!0||W.isInstancedMesh&&Ae.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ae.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ae.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ae.instancingMorph===!1&&W.morphTexture!==null||Ae.envMap!==Pe||z.fog===!0&&Ae.fog!==fe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==J.numPlanes||Ae.numIntersection!==J.numIntersection)||Ae.vertexAlphas!==qe||Ae.vertexTangents!==tt||Ae.morphTargets!==Te||Ae.morphNormals!==it||Ae.morphColors!==Bt||Ae.morphTargetsCount!==ci||Ae.numLightProbeGrids!==Su(T.state.lightProbeGridArray)?ht=!0:(Ae.outputColorSpace!==ue||Ae.toneMapping!==wt)&&(fs=!0):(ht=!0,Ae.__version=z.version);let hi=Ae.currentProgram;(ht===!0||fs===!0)&&(hi=fs===!0?Pp(z,D,W,ue,wt):Cr(z,D,W),N&&z.isNodeMaterial&&N.onUpdateProgram(z,hi,Ae));let Pa=!1,qn=!1,ps=!1,at=hi.getUniforms(),ai=Ae.uniforms;if(me.useProgram(hi.program)&&(Pa=!0,qn=!0,ps=!0),z.id!==$&&($=z.id,qn=!0),Pa||K!==w){me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),at.setValue(F,"projectionMatrix",w.projectionMatrix),at.setValue(F,"viewMatrix",w.matrixWorldInverse);let ei=at.map.cameraPosition;ei!==void 0&&ei.setValue(F,fn.setFromMatrixPosition(w.matrixWorld)),It.logarithmicDepthBuffer&&at.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&at.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,qn=!0,ps=!0)}if(Ae.needsLights&&(wi.state.sunShadowMap.length>0&&at.setValue(F,"sunShadowMap",wi.state.sunShadowMap,We),wi.state.directionalShadowMap.length>0&&at.setValue(F,"directionalShadowMap",wi.state.directionalShadowMap,We),wi.state.spotShadowMap.length>0&&at.setValue(F,"spotShadowMap",wi.state.spotShadowMap,We),wi.state.pointShadowMap.length>0&&at.setValue(F,"pointShadowMap",wi.state.pointShadowMap,We)),W.isSkinnedMesh){at.setOptional(F,W,"bindMatrix"),at.setOptional(F,W,"bindMatrixInverse");let Dt=W.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),at.setValue(F,"boneTexture",Dt.boneTexture,We))}W.isBatchedMesh&&(at.setOptional(F,W,"batchingTexture"),at.setValue(F,"batchingTexture",W._matricesTexture,We),at.setOptional(F,W,"batchingIdTexture"),at.setValue(F,"batchingIdTexture",W._indirectTexture,We),at.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&at.setValue(F,"batchingColorTexture",W._colorsTexture,We));let nn=X.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&Q.update(W,X,hi),(qn||Ae.receiveShadow!==W.receiveShadow)&&(Ae.receiveShadow=W.receiveShadow,at.setValue(F,"receiveShadow",W.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(ai.envMapIntensity.value=D.environmentIntensity),ai.dfgLUT!==void 0&&(ai.dfgLUT.value=Tx()),qn){if(at.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&Lp(ai,ps),fe&&z.fog===!0&&oe.refreshFogUniforms(ai,fe),oe.refreshMaterialUniforms(ai,z,ye,De,T.state.transmissionRenderTarget[w.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Dt=_,ei=0;for(let Tn of T.state.lightProbeGridArray)Tn.texture!==null&&(Dt.textures[ei]=Tn.texture,Dt.min[ei]=Tn.boundingBox.min,Dt.max[ei]=Tn.boundingBox.max,Dt.resolution[ei]=Tn.resolution,ei++);for(let Tn in Dt)Dt[Tn].length=ei;ai.probesSH.value=Dt.textures,ai.probesMin.value=Dt.min,ai.probesMax.value=Dt.max,ai.probesResolution.value=Dt.resolution}_r.upload(F,wu(Ae),ai,We)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(_r.upload(F,wu(Ae),ai,We),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&at.setValue(F,"center",W.center),at.setValue(F,"modelViewMatrix",W.modelViewMatrix),at.setValue(F,"normalMatrix",W.normalMatrix),at.setValue(F,"modelMatrix",W.matrixWorld),z.uniformsGroups!==void 0){let Dt=z.uniformsGroups;for(let ei=0,Tn=Dt.length;ei<Tn;ei++){let Au=Dt[ei];Ie.update(Au,hi),Ie.bind(Au,hi)}}return hi}function Lp(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Dp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(w,D,X){let z=Ne.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ne.get(w.texture).__webglTexture=D,Ne.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let X=Ne.get(w);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,X=0){ie=w,G=D,V=X;let z=null,W=!1,fe=!1;if(w){let ue=Ne.get(w);if(ue.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(F.FRAMEBUFFER,ue.__webglFramebuffer),ne.copy(w.viewport),Me.copy(w.scissor),$e=w.scissorTest,me.viewport(ne),me.scissor(Me),me.setScissorTest($e),$=-1;return}else if(ue.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(ue.__hasExternalTextures)We.rebindTextures(w,Ne.get(w.texture).__webglTexture,Ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let qe=w.depthTexture;if(ue.__boundDepthTexture!==qe){if(qe!==null&&Ne.has(qe)&&(w.width!==qe.image.width||w.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}let _e=w.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(fe=!0);let Pe=Ne.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pe[D])?z=Pe[D][X]:z=Pe[D],W=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?z=Ne.get(w).__webglMultisampledFramebuffer:Array.isArray(Pe)?z=Pe[X]:z=Pe,ne.copy(w.viewport),Me.copy(w.scissor),$e=w.scissorTest}else ne.copy(Ue).multiplyScalar(ye).floor(),Me.copy(gt).multiplyScalar(ye).floor(),$e=bt;if(X!==0&&(z=q),me.bindFramebuffer(F.FRAMEBUFFER,z)&&me.drawBuffers(w,z),me.viewport(ne),me.scissor(Me),me.setScissorTest($e),W){let ue=Ne.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ue.__webglTexture,X)}else if(fe){let ue=D;for(let _e=0;_e<w.textures.length;_e++){let Pe=Ne.get(w.textures[_e]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_e,Pe.__webglTexture,X,ue)}}else if(w!==null&&X!==0){let ue=Ne.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ue.__webglTexture,X)}$=-1};function Tu(w){let D=Ne.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=It.textureFormatReadable(w.format),D.__typeReadable=It.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,X,z,W,fe,we,ue=0){if(!(w&&w.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(_e=_e[we],Array.isArray(_e)&&(_e=_e[0])),_e){me.bindFramebuffer(F.FRAMEBUFFER,_e);try{let Pe=w.textures[ue],qe=Pe.format,tt=Pe.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ue);let Te=Tu(Pe);if(Te.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-z&&X>=0&&X<=w.height-W&&F.readPixels(D,X,z,W,ae.convert(qe),ae.convert(tt),fe)}finally{let Pe=ie!==null?Ne.get(ie).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(w,D,X,z,W,fe,we,ue=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(_e=_e[we],Array.isArray(_e)&&(_e=_e[0])),_e)if(D>=0&&D<=w.width-z&&X>=0&&X<=w.height-W){me.bindFramebuffer(F.FRAMEBUFFER,_e);let Pe=w.textures[ue],qe=Pe.format,tt=Pe.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ue);let Te=Tu(Pe);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.bufferData(F.PIXEL_PACK_BUFFER,fe.byteLength,F.STREAM_READ),F.readPixels(D,X,z,W,ae.convert(qe),ae.convert(tt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Bt=ie!==null?Ne.get(ie).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,Bt);let wt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Kd(F,wt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,fe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(it),F.deleteSync(wt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,X=0){let z=Math.pow(2,-X),W=Math.floor(w.image.width*z),fe=Math.floor(w.image.height*z),we=D!==null?D.x:0,ue=D!==null?D.y:0;We.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,we,ue,W,fe),me.unbindTexture()},this.copyTextureToTexture=function(w,D,X=null,z=null,W=0,fe=0){let we,ue,_e,Pe,qe,tt,Te,it,Bt,wt=w.isCompressedTexture?w.mipmaps[fe]:w.image;if(X!==null)we=X.max.x-X.min.x,ue=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,Pe=X.min.x,qe=X.min.y,tt=X.isBox3?X.min.z:0;else{let at=Math.pow(2,-W);we=Math.floor(wt.width*at),ue=Math.floor(wt.height*at),w.isDataArrayTexture?_e=wt.depth:w.isData3DTexture?_e=Math.floor(wt.depth*at):_e=1,Pe=0,qe=0,tt=0}z!==null?(Te=z.x,it=z.y,Bt=z.z):(Te=0,it=0,Bt=0);let Mt=ae.convert(D.format),ci=ae.convert(D.type),Ae;D.isData3DTexture?(We.setTexture3D(D,0),Ae=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(We.setTexture2DArray(D,0),Ae=F.TEXTURE_2D_ARRAY):(We.setTexture2D(D,0),Ae=F.TEXTURE_2D),me.activeTexture(F.TEXTURE0),me.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),me.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),me.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let wi=me.getParameter(F.UNPACK_ROW_LENGTH),ht=me.getParameter(F.UNPACK_IMAGE_HEIGHT),fs=me.getParameter(F.UNPACK_SKIP_PIXELS),hi=me.getParameter(F.UNPACK_SKIP_ROWS),Pa=me.getParameter(F.UNPACK_SKIP_IMAGES);me.pixelStorei(F.UNPACK_ROW_LENGTH,wt.width),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt.height),me.pixelStorei(F.UNPACK_SKIP_PIXELS,Pe),me.pixelStorei(F.UNPACK_SKIP_ROWS,qe),me.pixelStorei(F.UNPACK_SKIP_IMAGES,tt);let qn=w.isDataArrayTexture||w.isData3DTexture,ps=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let at=Ne.get(w),ai=Ne.get(D),nn=Ne.get(at.__renderTarget),Dt=Ne.get(ai.__renderTarget);me.bindFramebuffer(F.READ_FRAMEBUFFER,nn.__webglFramebuffer),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let ei=0;ei<_e;ei++)qn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(w).__webglTexture,W,tt+ei),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(D).__webglTexture,fe,Bt+ei)),F.blitFramebuffer(Pe,qe,Pe+we,qe+ue,Te,it,Te+we,it+ue,F.DEPTH_BUFFER_BIT,F.NEAREST);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Ne.has(w)){let at=Ne.get(w),ai=Ne.get(D);me.bindFramebuffer(F.READ_FRAMEBUFFER,A),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let nn=0;nn<_e;nn++)qn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.__webglTexture,W,tt+nn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,at.__webglTexture,W),ps?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ai.__webglTexture,fe,Bt+nn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ai.__webglTexture,fe),W!==0?F.blitFramebuffer(Pe,qe,Pe+we,qe+ue,Te,it,Te+we,it+ue,F.COLOR_BUFFER_BIT,F.NEAREST):ps?F.copyTexSubImage3D(Ae,fe,Te,it,Bt+nn,Pe,qe,we,ue):F.copyTexSubImage2D(Ae,fe,Te,it,Pe,qe,we,ue);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ps?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ae,fe,Te,it,Bt,we,ue,_e,Mt,ci,wt.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,fe,Te,it,Bt,we,ue,_e,Mt,wt.data):F.texSubImage3D(Ae,fe,Te,it,Bt,we,ue,_e,Mt,ci,wt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,fe,Te,it,we,ue,Mt,ci,wt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,fe,Te,it,wt.width,wt.height,Mt,wt.data):F.texSubImage2D(F.TEXTURE_2D,fe,Te,it,we,ue,Mt,ci,wt);me.pixelStorei(F.UNPACK_ROW_LENGTH,wi),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht),me.pixelStorei(F.UNPACK_SKIP_PIXELS,fs),me.pixelStorei(F.UNPACK_SKIP_ROWS,hi),me.pixelStorei(F.UNPACK_SKIP_IMAGES,Pa),fe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(Ae),me.unbindTexture()},this.initRenderTarget=function(w){Ne.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){G=0,V=0,ie=null,me.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Oe={uTime:{value:0},uDist:{value:0},uCurve:{value:new He},uA:{value:new pe},uB:{value:new pe},uC:{value:new pe},uFog:{value:new pe},uOD:{value:0},uSpeed:{value:0},uTwist:{value:new lt(0,1,0,0)},uHill:{value:0},uFlip:{value:0},uDark:{value:0},uGloom:{value:0},uGrade:{value:new k(1,1,1)},uBridge:{value:new He(-1,-1)},uLevel:{value:0},uBeat:{value:0},uWarn:{value:0},uCalm:{value:0},uCB:{value:0},uSun:{value:new k(0,1,0)},uSunC:{value:new pe},uAmb:{value:new pe}},Fl=`
  uniform float uTime, uDist, uOD, uSpeed, uBeat, uWarn, uLevel, uCalm, uCB;
  uniform vec3 uA, uB, uC, uFog;
  float hash(float n){ return fract(sin(n*127.1)*43758.5453); }
  float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x), mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x), f.y); }
`,Ax=`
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
`,Rx=`
  uniform float uMirror, uDark, uLit, uGloom; uniform vec3 uGrade; varying float vDepth;
  // Fine detail becomes flicker once it is smaller than a pixel, so patterns settle to a flat tone with distance.
  float near(float a, float b){ return smoothstep(b, a, vDepth); }
  // New hazards and orbs melt in out of the haze instead of popping.
  float arrive(){ return smoothstep(332., 270., vDepth); }
  vec3 fog(vec3 c, float range){
    float q = vDepth/range, f = exp(-q*q);
    if(uMirror < 0.) c *= .42;
    float dk = (1. - uDark*(1. - uLit)*.94)*(1. - uGloom*(.62 - uLit*.3)); // BLACKOUT: the world goes dark; hazards, orbs and craft keep their light. A storm dims it all
    vec3 g = mix(uGrade, vec3(1.), uLit*.6); // time of day
    return mix(uFog*g*(1. - uDark*.9)*(1. - uGloom*.6), c*dk*g, f);
  }
`,$h=0;function Uf(s){$h=1;try{return s()}finally{$h=0}}function Of({vs:s,fs:e,uniforms:t={},mirror:i=!1,...n}){return new yi({uniforms:{...Oe,uMirror:{value:i?-1:1},uLit:{value:$h},...t},vertexShader:Fl+Ax+s,fragmentShader:Fl+Rx+e,side:i?pt:Ni,...n})}var Ot={transparent:!0,depthWrite:!1,blending:Bn},qh=new Set;function Ye(s,e,t,{reflect:i=!0,order:n=2}={}){let r=new oi(e,Of(t));if(r.frustumCulled=!1,r.renderOrder=n,s.add(r),i){let a=new oi(e,Of({...t,mirror:!0}));a.frustumCulled=!1,a.renderOrder=n-10,s.add(a),r.userData.mirror=a,qh.add(a)}return r}var Nt=class{constructor(e,t,i,n=!0){let r=this.geo=new ra;r.index=e.index;for(let a in e.attributes)r.setAttribute(a,e.attributes[a]);this.max=i,this.n=0,this.a={};for(let[a,o]of Object.entries(t)){let l=new pr(new Float32Array(i*o),o);n&&l.setUsage(Os),r.setAttribute(a,l),this.a[a]=l}r.instanceCount=0}reset(){this.n=0}set(e,t,i,n,r,a){let o=this.a[e],l=t*o.itemSize,c=o.array;c[l]=i,o.itemSize>1&&(c[l+1]=n),o.itemSize>2&&(c[l+2]=r),o.itemSize>3&&(c[l+3]=a)}next(){return this.n<this.max?this.n++:-1}commit(){this.geo.instanceCount=this.n;for(let e in this.a){let t=this.a[e];t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}}};function Vi(s){let e=s.index?s.toNonIndexed():s;e.computeVertexNormals();let t=e.attributes.position.count,i=new Float32Array(t*3);for(let n=0;n<t;n++)i[n*3+n%3]=1;return e.setAttribute("bary",new kt(i,3)),e}var Qe=(s,e,t,i)=>s+(e-s)*(1-Math.exp(-t*i));var Cx="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Xh=(s,e,t={})=>new yi({vertexShader:Cx,fragmentShader:s,uniforms:e,depthTest:!1,depthWrite:!1,...t}),Bl=class{constructor(e){this.r=e,this.scene=new Ts,this.cam=new Ps,this.quad=new oi(new Xt(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let t=()=>({value:null});this.down=Xh(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c = min(max(texture2D(tex, vUv + o*px).rgb, vec3(0.)), vec3(24.)); return first > .5 ? c/(1. + .6*max(c.r, max(c.g, c.b))) : c; } // tame lone bright pixels, or the glow twinkles
      void main(){
        vec3 c = s(vec2(0))*.25 + (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125
               + (s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;
        if(first > .5){ float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.35, 1.1, l); }
        gl_FragColor = vec4(c, 1.);
      }`,{tex:t(),px:{value:new He},first:{value:0}}),this.up=Xh(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float gain;
      vec3 s(vec2 o){ return texture2D(tex, vUv + o*px).rgb; }
      void main(){
        vec3 c = s(vec2(0))*4. + (s(vec2(-1,0))+s(vec2(1,0))+s(vec2(0,-1))+s(vec2(0,1)))*2.
               + s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1));
        gl_FragColor = vec4(c/16.*gain, 1.);
      }`,{tex:t(),px:{value:new He},gain:{value:1}},{blending:Bn,transparent:!0}),this.u={uCRT:{value:1},tex:t(),bloom:t(),uBloom:{value:.9},uBlur:{value:0},uChroma:{value:0},uCenter:{value:new He(.5,.55)},uFlash:{value:new lt(1,1,1,0)},uVig:{value:1},uHurt:{value:0},uTime:{value:0},uAspect:{value:1.7},uShock:{value:new lt(.5,.4,0,0)},uOD:{value:0},uStyle:{value:0},uTint:{value:new pe},uSat:{value:1},uFade:{value:1},uWarp:{value:0},uRain:{value:0},uDmg:{value:0},uWet:{value:0},uDark:{value:0},uMirX:{value:0},uNova:{value:0},uCalm:{value:0},uFilter:{value:0}},this.comp=Xh(`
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
      }`,this.u,{defines:{SAMPLES:8}}),this.mips=[],this.bloomOn=!0}configure({samples:e,msaa:t,bloom:i}){this.comp.defines.SAMPLES=e,this.comp.needsUpdate=!0,this.msaa=t,this.bloomOn=i,this.w&&this.resize(this.w,this.h,!0)}resize(e,t,i){if(e=Math.max(2,Math.round(e)),t=Math.max(2,Math.round(t)),!i&&e===this.w&&t===this.h)return;this.w=e,this.h=t,this.rt?.dispose(),this.mips.forEach(o=>o.dispose()),this.mips=[];let n={type:Gi,minFilter:ni,magFilter:ni};this.rt=new gi(e,t,{...n,samples:this.msaa,depthBuffer:!0});let r=e,a=t;for(let o=0;o<6;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.mips.push(new gi(r,a,{...n,depthBuffer:!1}));this.u.uAspect.value=e/t}draw(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}render(e,t){let i=this.r;if(i.autoClear=!0,i.setRenderTarget(this.rt),i.render(e,t),this.bloomOn){let r=this.rt,a=this.down.uniforms,o=this.up.uniforms;this.mips.forEach((l,c)=>{a.tex.value=r.texture,a.px.value.set(1/r.width,1/r.height),a.first.value=c?0:1,this.draw(this.down,l),r=l}),i.autoClear=!1;for(let l=this.mips.length-1;l>0;l--){let c=this.mips[l];o.tex.value=c.texture,o.px.value.set(1/c.width,1/c.height),o.gain.value=.82,this.draw(this.up,this.mips[l-1])}i.autoClear=!0}this.u.tex.value=this.rt.texture,this.u.bloom.value=this.mips[0].texture;let n=this.u.uBloom.value;this.bloomOn||(this.u.uBloom.value=0),this.draw(this.comp,null),this.u.uBloom.value=n}};var zl=`
  float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*noise(p); p=p*2.1+3.7; a*=.5; } return s; }
  float stars(vec2 p, float th){ vec2 i=floor(p), f=fract(p)-.5; float h=hash2(i); vec2 o=(vec2(hash2(i+3.),hash2(i+9.))-.5)*.6;
    return step(th,h)*smoothstep(.09,.0,length(f-o))*(.8+.2*sin(uTime*.8+h*90.)); }
  float ridge(float x, float f, float s){ return abs(noise(vec2(x*f, s)) - .5)*2.*.65 + noise(vec2(x*f*2.7, s+5.))*.35; }
  // d: view direction, K: world number, A-C: its lights, F: its haze
  vec3 sky(vec3 d, float K, vec3 A, vec3 B, vec3 C, vec3 F){
    float y = d.y, h = max(y, 0.); vec2 p = d.xy/max(.05,-d.z), sp = vec2(atan(d.x,-d.z), asin(clamp(y,-1.,1.)));
    float front = smoothstep(0.,.3,-d.z); vec3 c = F;
    if(K < 3.5){
      c = mix(F*1.15, vec3(.004,.004,.014), smoothstep(-.02,.55,y));
      c += (C*.9+B*.35)*exp(-h*9.)*.16*(1.+uBeat*.12);
      if(K < .5){                                                 // MERIDIAN: eclipsed star with a tilted orbital ring
        float haze = fbm(sp*vec2(3.,7.)+vec2(uTime*.01,0.));
        vec2 q = p - vec2(0.,.34); float r = length(q), R = .225, disc = smoothstep(R+.004,R-.004,r);
        float cor = exp(-max(r-R,0.)*8.)*(.65+.5*fbm(vec2(atan(q.y,q.x)*3.,r*6.-uTime*.15)));
        c += (B*.46+C*.62)*cor*front*(1.-disc);
        c *= 1. - disc*.97*front;
        c += vec3(1.,.95,1.)*smoothstep(.007,0.,abs(r-R))*front*1.8*(.6+.4*dot(normalize(q+1e-5),vec2(.4,.9)));
        vec2 o = mat2(.96,-.28,.28,.96)*q; o.y *= 5.2; float rr = length(o), back = step(0., o.y)*disc;
        c += A*smoothstep(.33,.35,rr)*smoothstep(.56,.5,rr)*(.35+.65*step(.4,fract(rr*34.)))*.55*front*(1.-back);
        c += C*haze*.09 + vec3(.8,.9,1.)*(stars(sp*46.,.95)+stars(sp*90.,.965)*.5)*smoothstep(.03,.25,y)*(1.-disc);
      } else if(K < 1.5){                                         // HEXCORE: blinding throat at the end of the shaft
        float a = atan(p.y-.06,p.x), r = length(p-vec2(0.,.06)), hx = cos(floor(.5+a/1.0472)*1.0472-a)*r;
        c = F*.5 + (A*.8+vec3(.4))*exp(-hx*13.)*1.2*front + C*exp(-hx*3.2)*.5*front;
        c += B*smoothstep(.06,.0,abs(fract(log(hx+.001)*2.2+uTime*.3)-.5))*.16*front*smoothstep(.02,.2,hx);
      } else if(K < 2.5){                                         // PRISM VOID: aurora curtains
        float w = sp.x*2.2 + fbm(vec2(sp.x*2.,uTime*.05))*1.6;
        for(int i=0;i<3;i++){ float fi=float(i), base=.16+.13*fi+.07*sin(w*1.7+fi*2.+uTime*.12);
          float band = smoothstep(base-.015,base+.02,y)*exp(-(y-base)*7.), ray = .45+.55*noise(vec2(w*13.+fi*9.,uTime*.4));
          c += (i==0?A:(i==1?C:B))*band*ray*.55; }
        c += vec3(.9,.9,1.)*(stars(sp*40.,.9)+stars(sp*85.,.93)*.6)*smoothstep(.0,.2,y);
      } else {                                                    // BLACKLINE: drafted arcs on pure dark
        c = mix(F, vec3(.002), smoothstep(0.,.35,y)) + A*exp(-h*26.)*.3;
        vec2 q = p - vec2(0.,.02); float r = length(q);
        for(int i=1;i<6;i++){ float R=.16*float(i); c += A*smoothstep(.0028,0.,abs(r-R))*front*.75/float(i)*step(0.,q.y)
            * step(.18, fract(atan(q.y,q.x)*(2.+float(i))+uTime*.05*(mod(float(i),2.)*2.-1.))); }
        c += B*smoothstep(.045,.043,length(p-vec2(.0,.33)))*front*1.3;
      }
      c *= mix(.5, .85, uOD);
    } else if(K < 4.5){                                                  // SOL COAST: banded sunset
      c = mix(F, vec3(.20,.045,.20), smoothstep(0.,.24,h)); c = mix(c, vec3(.025,.018,.11), smoothstep(.16,.7,h));
      vec2 q = p - vec2(0.,.235); float r = length(q), R = .25, u = (q.y+R)/(2.*R);
      float slot = abs(fract(u*9.)-.5), cut = max(0.,.62-u)*.62, disc = smoothstep(R+.003,R-.003,r)*(1.-smoothstep(.5-cut,.53-cut,slot)*step(.001,cut))*front;
      c += vec3(.55,.16,.06)*exp(-max(r-R,0.)*6.)*.55*front;
      c = mix(c, mix(vec3(.95,.12,.16), vec3(1.,.62,.16), smoothstep(.1,.95,u))*1.05, disc);
      float cl = smoothstep(.52,.75,fbm(vec2(sp.x*3.+uTime*.006, y*24.)))*smoothstep(.02,.1,h)*smoothstep(.55,.2,h);
      c = mix(c, vec3(.55,.16,.18), cl*.5); c += vec3(.8,.8,1.)*stars(sp*60.,.955)*smoothstep(.35,.6,y)*.6;
    } else if(K < 5.5){                                           // CORAL DEEP: light falling from the surface
      c = mix(F, vec3(.03,.26,.34), smoothstep(0.,.9,h));
      float a = p.x/(1.6 - min(p.y,1.4)*.5), ray = noise(vec2(a*7.,uTime*.12))*noise(vec2(a*15.+4.,uTime*.16));
      c += vec3(.10,.50,.52)*ray*smoothstep(.05,.8,h)*1.1*front + vec3(.3,.7,.7)*pow(h,5.)*.6;
    } else if(K < 6.5){                                           // RED SANDS: twin suns over the dunes
      c = mix(F, vec3(.09,.12,.17), smoothstep(0.,.5,h));
      float r = length(p-vec2(-.22,.40)), r2 = length(p-vec2(.16,.24));
      c += vec3(.5,.28,.10)*exp(-r*4.)*.6*front + vec3(.5,.2,.07)*exp(-r2*9.)*.5*front;
      c = mix(c, vec3(1.,.80,.46), smoothstep(.105,.101,r)*front); c = mix(c, vec3(.95,.42,.18), smoothstep(.047,.044,r2)*front);
      c = mix(c, vec3(.34,.17,.075), smoothstep(.5,.8,fbm(vec2(sp.x*4.-uTime*.03,y*16.)))*smoothstep(.3,.05,h)*.55);
      float d1 = .035+.06*noise(vec2(sp.x*3.,2.)), d2 = .01+.045*noise(vec2(sp.x*5.,9.));
      c = mix(c, vec3(.22,.10,.045), smoothstep(.003,-.003,y-d1)); c = mix(c, vec3(.15,.065,.03), smoothstep(.003,-.003,y-d2));
    } else if(K < 7.5){                                           // FROSTLINE: dawn behind the peaks
      c = mix(F*1.1, vec3(.035,.075,.21), smoothstep(0.,.55,h)); c += vec3(.40,.22,.20)*exp(-h*7.)*.35*front;
      float w = sp.x*2. + fbm(vec2(sp.x*2.,uTime*.04))*1.4, b = .42+.08*sin(w*1.6);
      c += vec3(.05,.42,.30)*smoothstep(b-.03,b+.03,y)*exp(-max(y-b,0.)*6.)*(.5+.5*noise(vec2(w*11.,uTime*.3)))*.7;
      for(int i=0;i<2;i++){ float fi=float(i), m=(.20-.08*fi)*(.45+ridge(sp.x+fi*3.,2.2+fi*1.6,3.+fi)), e = m-y;
        vec3 rock = mix(vec3(.10,.15,.25),vec3(.07,.11,.19),fi), snow = mix(vec3(.50,.60,.74),vec3(.36,.46,.62),fi);
        float s = smoothstep(.02,.0,e - .03 - .05*noise(vec2(sp.x*24.,y*30.+fi)));
        c = mix(c, mix(mix(rock,snow,s), F, .30), smoothstep(-.002,.003,e)); }
    } else if(K < 8.5){                                           // SUGAR RUSH: cotton clouds and a rainbow
      c = mix(F, vec3(.13,.09,.34), smoothstep(0.,.65,h));
      float r = length(p-vec2(0.,-.12)), t = (r-.50)/.13; vec3 bow = .5+.5*cos(6.283*(t*.8+vec3(.0,.67,.33)));
      c = mix(c, bow*.62, smoothstep(0.,.08,t)*smoothstep(1.,.92,t)*.55*front);
      float n = fbm(vec2(sp.x*3.5+uTime*.012, y*8.)), k = smoothstep(.50,.58,n)*smoothstep(.0,.07,h)*smoothstep(.6,.25,h);
      c = mix(c, mix(vec3(.40,.42,.60), vec3(.74,.72,.80), smoothstep(.5,.72,n)), k*.75);
      c += vec3(1.,.95,.8)*stars(sp*34.,.955)*smoothstep(.4,.6,y);
    } else if(K < 9.5){                                           // GRAVE SHIFT: swollen moon, running cloud
      c = mix(F, vec3(.006,.010,.030), smoothstep(0.,.5,h));
      vec2 q = p - vec2(.17,.36); float r = length(q), R = .165, disc = smoothstep(R+.003,R-.003,r)*front;
      c += vec3(.16,.26,.09)*exp(-max(r-R,0.)*5.)*.75*front;
      c = mix(c, vec3(.80,.82,.52)*(.62+.45*fbm(q*9.+3.)), disc);
      float n = fbm(vec2(sp.x*3.+uTime*.03, y*11.)); c = mix(c, vec3(.018,.035,.035), smoothstep(.46,.66,n)*smoothstep(.02,.12,h)*.85);
      float m = .03+.07*noise(vec2(sp.x*6.,1.))+.02*noise(vec2(sp.x*60.,4.)); c = mix(c, vec3(.008,.018,.016), smoothstep(.002,-.002,y-m));
    } else if(K < 10.5){                                          // CALDERA: the mountain itself
      c = mix(F, vec3(.016,.010,.014), smoothstep(0.,.45,h));
      float sm = fbm(vec2(p.x*3.+sin(p.y*3.)*.2, p.y*3.-uTime*.10)), w = .10+max(p.y-.34,0.)*.75;
      c += vec3(.75,.17,.03)*smoothstep(w,0.,abs(p.x+.05*sin(p.y*5.)))*smoothstep(.30,.42,p.y)*exp(-max(p.y-.34,0.)*2.4)*(.35+sm)*front;
      c = mix(c, vec3(.05,.022,.022), smoothstep(.5,.75,sm)*smoothstep(.1,.4,h)*.7);
      float v = min(.37-.02*noise(vec2(p.x*30.,1.)), .52 - abs(p.x)*.95 + .05*noise(vec2(p.x*9.,2.))), inside = smoothstep(.003,-.003,p.y-v)*front;
      float ch = abs(p.x - .07*sin(p.y*13.) - .03), c2 = abs(p.x + .10 + (.37-p.y)*.42 + .03*sin(p.y*19.));
      vec3 rock = vec3(.030,.014,.014) + vec3(1.,.26,.03)*(smoothstep(.016,.004,ch) + smoothstep(.012,.003,c2)*.8 + smoothstep(.03,.0,v-p.y)*.5*step(abs(p.x),.17));
      c = mix(c, rock, inside);
    } else if(K < 11.5){                                          // LOST CANOPY: sun through the mist
      c = mix(F, vec3(.025,.085,.065), smoothstep(0.,.6,h));
      float r = length(p-vec2(.10,.42)); c += vec3(.55,.48,.16)*exp(-r*3.4)*.75*front;
      float s = (p.x-.10)/(1.2-min(p.y,1.4)*.6); c += vec3(.36,.36,.12)*noise(vec2(s*9.,uTime*.06))*noise(vec2(s*21.,3.))*smoothstep(.0,.3,h)*.5*front;
      for(int i=0;i<3;i++){ float fi=float(i), m=(.23-.065*fi)*(.55+.6*noise(vec2(sp.x*(7.+fi*4.),fi*7.)))+.018*noise(vec2(sp.x*70.,fi));
        c = mix(c, mix(vec3(.12,.19,.075), vec3(.020,.055,.030), fi*.5), smoothstep(.004,-.004,y-m)*.9); }
    } else if(K < 12.5){                                          // CLOUDREACH: high noon over a sea of cloud
      c = mix(vec3(.30,.44,.68), vec3(.05,.15,.42), smoothstep(0.,.7,h));
      float r = length(p-vec2(.28,.42)); c += vec3(1.,.9,.7)*(exp(-r*5.)*.5 + smoothstep(.07,.065,r)*1.2)*front;
      float n = fbm(vec2(sp.x*2.6+uTime*.01, y*6.)); c = mix(c, vec3(.68,.72,.82), smoothstep(.48,.62,n)*smoothstep(.45,.08,h)*.8);
      float n2 = fbm(vec2(sp.x*1.4-uTime*.004, y*3.+4.)); c = mix(c, vec3(.75,.80,.92), smoothstep(.55,.7,n2)*smoothstep(.15,.4,h)*smoothstep(.8,.45,h)*.5);
      c = mix(c, vec3(.42,.48,.60), smoothstep(.01,-.02,y));
    } else if(K < 13.5){                                          // TRANQUILITY: a full Earth in a black sky
      c = vec3(.004,.004,.009) + vec3(.9,.92,1.)*(stars(sp*50.,.93)+stars(sp*110.,.95)*.6)*smoothstep(.0,.1,y);
      vec2 q = p - vec2(-.30,.25); float r = length(q), R = .13, disc = smoothstep(R+.003,R-.003,r)*front;
      float land = smoothstep(.52,.6,fbm(q*9.+vec2(uTime*.01,0.))), cl = smoothstep(.55,.75,fbm(q*14.-vec2(uTime*.02,3.)));
      vec3 e = mix(vec3(.05,.20,.55), vec3(.15,.38,.12), land); e = mix(e, vec3(.9), cl*.8); e *= .25 + .75*smoothstep(-.5,.3,dot(normalize(q+1e-5),vec2(.75,-.3)));
      c = mix(c, e, disc); c += vec3(.25,.45,1.)*exp(-max(r-R,0.)*40.)*.35*front*(1.-disc);
      float m = .02+.05*ridge(sp.x,3.,7.); c = mix(c, vec3(.05,.05,.06), smoothstep(.002,-.002,y-m));
    } else if(K < 14.5){                                          // PETAL PASS: dusk, a pale sun and layered hills
      c = mix(F*1.1, vec3(.22,.10,.26), smoothstep(0.,.35,h)); c = mix(c, vec3(.05,.04,.14), smoothstep(.3,.8,h));
      float r = length(p-vec2(-.12,.26)); c += vec3(1.,.55,.45)*exp(-r*5.)*.35*front; c = mix(c, vec3(1.,.82,.70), smoothstep(.09,.086,r)*front);
      c = mix(c, vec3(.55,.25,.35), smoothstep(.5,.75,fbm(vec2(sp.x*3.+uTime*.01,y*20.)))*smoothstep(.04,.12,h)*smoothstep(.4,.15,h)*.5);
      float pk = .28 - abs(sp.x-.35)*.9; c = mix(c, vec3(.20,.12,.22), smoothstep(.003,-.003,y-max(pk,.0))*front*.9);
      c = mix(c, vec3(.75,.72,.80), smoothstep(.003,-.003,y-max(pk,.0))*smoothstep(.2,.26,y)*front);
      for(int i=0;i<2;i++){ float fi=float(i), m=(.12-.05*fi)*(.4+ridge(sp.x+fi*5.,1.8+fi*1.3,11.+fi));
        c = mix(c, mix(vec3(.18,.09,.17), vec3(.11,.05,.10), fi), smoothstep(.003,-.003,y-m)); }
    } else if(K < 15.5){                                          // RUSTWORKS: smog, sodium glow and chimneys
      c = mix(F*1.2, vec3(.05,.03,.03), smoothstep(0.,.6,h));
      c += vec3(.6,.25,.06)*exp(-h*6.)*.35*(1.+.2*sin(uTime*2.));
      float sm = fbm(vec2(sp.x*3.-uTime*.03, y*7.)); c = mix(c, vec3(.12,.07,.05), smoothstep(.45,.7,sm)*smoothstep(.02,.2,h)*.8);
      float cx = fract(sp.x*5.), id = floor(sp.x*5.), hh = .08+.12*hash2(vec2(id,3.)), stack = step(abs(cx-.5),.04+.02*hash2(vec2(id,5.)))*smoothstep(.003,-.003,y-hh);
      float sky2 = .04+.04*noise(vec2(sp.x*14.,2.)); c = mix(c, vec3(.03,.02,.02), max(stack, smoothstep(.003,-.003,y-sky2)));
      c += vec3(1.,.3,.05)*step(abs(cx-.5),.03)*smoothstep(.012,.0,abs(y-hh))*(.6+.4*sin(uTime*3.+id));
    } else if(K < 16.5){                                          // THUNDERHEAD: churning cloud, lightning forks
      c = mix(F*1.3, vec3(.03,.035,.06), smoothstep(0.,.5,h));
      float n = fbm(vec2(sp.x*2.5+uTime*.04, y*5.-uTime*.02)); c = mix(c, vec3(.14,.15,.20), smoothstep(.4,.75,n)*smoothstep(.02,.15,h));
      float t = floor(uTime*1.3), fl = step(.82, hash(t))*smoothstep(.25,0.,fract(uTime*1.3))*(1. - uCalm*.8), bx = hash(t+7.)*1.6-.8;
      float bolt = abs(p.x - bx - .06*sin(p.y*23.+t) - .03*sin(p.y*61.+t*3.)) ; float br = abs(p.x - bx - .2*(p.y-.3) - .05*sin(p.y*40.+t));
      c += vec3(.9,.9,1.)*(smoothstep(.006,0.,bolt) + smoothstep(.004,0.,br)*step(.18,p.y)*step(p.y,.32))*step(.02,p.y)*fl*front*2.;
      c += vec3(.35,.38,.55)*fl*smoothstep(.4,.8,n)*front*.8 + vec3(.5,.5,.6)*fl*.08;
      float m = .02+.04*noise(vec2(sp.x*4.,3.)); c = mix(c, vec3(.02,.03,.02), smoothstep(.002,-.002,y-m));
    } else if(K < 17.5){                                          // SUNSET PLAINS: a huge red sun on a flat horizon
      c = mix(F*1.1, vec3(.32,.10,.06), smoothstep(0.,.18,h)); c = mix(c, vec3(.08,.03,.10), smoothstep(.15,.7,h));
      float r = length(p-vec2(-.05,.13)); c += vec3(.9,.25,.06)*exp(-r*3.)*.5*front; c = mix(c, vec3(1.,.42,.12), smoothstep(.215,.21,r)*front);
      c = mix(c, vec3(.45,.12,.08), smoothstep(.55,.75,fbm(vec2(sp.x*2.5+uTime*.006, y*30.)))*smoothstep(.02,.08,h)*smoothstep(.3,.1,h)*.6);
      float m = .006+.012*noise(vec2(sp.x*3.,6.)); float tree = step(abs(fract(sp.x*1.3)-.5),.05)*step(.35,hash2(vec2(floor(sp.x*1.3),2.)));
      m = max(m, tree*(.035 - abs(fract(sp.x*1.3)-.5)*.2)); c = mix(c, vec3(.06,.02,.02), smoothstep(.002,-.002,y-m));
    } else if(K < 18.5){                                          // VAPOR MALL: a striped grid sun over pastel haze
      c = mix(F*1.1, vec3(.20,.10,.32), smoothstep(0.,.4,h)); c = mix(c, vec3(.05,.03,.14), smoothstep(.3,.9,h));
      vec2 q = p - vec2(0.,.22); float r = length(q), R = .21, u = (q.y+R)/(2.*R), cut = max(0.,.55-u)*.7, slot = abs(fract(u*10.)-.5);
      float disc = smoothstep(R+.003,R-.003,r)*(1.-smoothstep(.5-cut,.53-cut,slot)*step(.001,cut))*front;
      c = mix(c, mix(vec3(1.,.35,.75), vec3(1.,.85,.45), smoothstep(.1,.9,u)), disc); c += vec3(.8,.3,.7)*exp(-max(r-R,0.)*7.)*.35*front;
      c += vec3(.9,.8,1.)*stars(sp*50.,.96)*smoothstep(.3,.6,y)*.7;
      float gx = smoothstep(.04,0.,abs(fract(sp.x*14.)-.5))*smoothstep(.0,-.3,y);
      c += vec3(.8,.3,.8)*gx*.2;
    } else {                                                      // TOXIC BAYOU: green murk and a sick moon
      c = mix(F*1.2, vec3(.01,.02,.012), smoothstep(0.,.5,h));
      float r = length(p-vec2(-.2,.38)); c += vec3(.35,.6,.12)*exp(-r*4.)*.45*front; c = mix(c, vec3(.75,.95,.45), smoothstep(.08,.076,r)*front);
      c = mix(c, vec3(.06,.12,.04), smoothstep(.45,.7,fbm(vec2(sp.x*3.+uTime*.02,y*9.)))*smoothstep(.0,.25,h)*.8);
      for(int i=0;i<2;i++){ float fi=float(i), m=(.13-.05*fi)*(.4+.7*noise(vec2(sp.x*(9.+fi*5.),fi*3.)))+.02*noise(vec2(sp.x*80.,fi));
        c = mix(c, mix(vec3(.025,.05,.025), vec3(.01,.02,.01), fi), smoothstep(.003,-.003,y-m)); }
    }
    return c;
  }
`;var Sr=s=>{let e=s.index?s.toNonIndexed():s;return e.computeVertexNormals(),e},Mr=s=>Sr(s.translate(0,.5,0)),kf=(s,e=12)=>new Et(.42,.08,6,e,s);function Px(){let s=[],t=n=>[n,.34*Math.sin(n*2.3)-.62*n*n*n,.17*Math.sin(Math.PI*Math.min(1,n*.92+.08))];for(let n=0;n<5;n++){let[r,a,o]=t(n/5),[l,c,h]=t((n+1)/5);for(let u of[-1,1])s.push(r,a,0,l,c,0,l,c-h*.5,u*h,r,a,0,l,c-h*.5,u*h,r,a-o*.5,u*o)}let i=new _t;return i.setAttribute("position",new Ke(s,3)),i.computeVertexNormals(),i}var Ix={box:()=>Mr(new $t(1,1,1)),cyl:()=>Mr(new vi(.42,.5,1,7)),rod:()=>Mr(new vi(.5,.5,1,10)),hex:()=>Mr(new vi(.5,.5,1,6)),cone:()=>Mr(new xi(.5,1,8)),pyr:()=>Mr(new xi(.7071,1,4).rotateY(Math.PI/4)),dome:()=>Sr(new Di(.5,12,5,0,Math.PI*2,0,Math.PI/2).scale(1,2,1)),ball:()=>Sr(new Li(.5,2)),gem:()=>Sr(new qt(.5)),ring:()=>Sr(kf(Math.PI*2,18)),arch:()=>Sr(kf(Math.PI)),frond:Px},Jt=class{constructor(){this.lists={}}add(e,t,i,n,r,a,{yaw:o=0,tilt:l=0,sway:c=0,spin:h=0,bob:u=0,glow:d=0,stripe:f=0,ph:p=t*1.7+n*.37}={}){(this.lists[e]||=[]).push([t,i,n,o,r,a,d,c,h,u,l,f,p])}build(e,t){for(let i in this.lists){let n=this.lists[i],r=new Nt(Ix[i](),{iPos:4,iSize:4,iCol:4,iMove:4,iPh:1},n.length,!1);n.forEach(([a,o,l,c,h,u,d,f,p,y,g,m,v],S)=>{r.set("iPh",S,v),r.set("iPos",S,a,o,l,c),r.set("iSize",S,h[0],h[1],h[2],m),r.set("iCol",S,u[0],u[1],u[2],d),r.set("iMove",S,f,p,y,g)}),r.n=n.length,r.commit(),Ye(e,r.geo,{uniforms:{uLoop:{value:t},uSun:Oe.uSun,uSunC:Oe.uSunC,uAmb:Oe.uAmb},side:i==="frond"?pt:Ni,vs:Lx,fs:Dx},{reflect:!1,order:1})}}},Lx=`
  attribute vec4 iPos, iSize, iCol, iMove; attribute float iPh; uniform float uLoop; varying vec3 vN, vL; varying vec4 vC; varying float vSt;
  void main(){
    float z = mod(iPos.z + uDist, uLoop) - uLoop + 40., ph = iPh;
    vec3 q = position*iSize.xyz, n = normal/iSize.xyz; float c = cos(iMove.w), s = sin(iMove.w); mat2 t = mat2(c,s,-s,c); q.xy = t*q.xy; n.xy = t*n.xy;
    float a = iPos.w + uTime*iMove.y; c = cos(a); s = sin(a); mat2 y = mat2(c,s,-s,c); q.xz = y*q.xz; n.xz = y*n.xz;
    float lift = q.y*q.y/max(iSize.y*iSize.y, 1.); q.x += sin(uTime*1.3 + ph)*iMove.x*min(lift, 1.5); q.y += sin(uTime*.9 + ph)*iMove.z;
    vN = n; vL = position; vC = iCol; vSt = iSize.w; gl_Position = place(vec3(iPos.xy, z) + q);
  }`,Dx=`
  varying vec3 vN, vL; varying vec4 vC; varying float vSt; uniform vec3 uSun, uSunC, uAmb;
  void main(){
    vec3 n = normalize(vN), col = vC.rgb; if(!gl_FrontFacing) n = -n;
    if(vSt > .5){ float k = fract(vL.y*vSt + atan(vL.z, vL.x)*.159); col = mix(col, vec3(.80,.80,.76), mix(.5, smoothstep(.46,.52,k)*smoothstep(1.,.94,k), near(50., 140.))); }
    float l = max(0., dot(n, uSun)*.6 + .4);
    vec3 c = col*(uAmb*(.75 + .25*n.y) + uSunC*l*l) + vC.rgb*vC.w;
    gl_FragColor = vec4(fog(c, 235.), 1.);
  }`;var O=(s,e,t)=>[s,e,t],Ve=(s,e,t=.2)=>{let i=s.range(1-t,1+t);return[e[0]*i,e[1]*i,e[2]*i]},zf={coast:{sky:4,a:"#4fe3ff",b:"#ff8a3c",c:"#ffc46b",fog:[.42,.13,.085],sun:[[.15,.45,-.9],[.95,.5,.28],[.24,.17,.26]],air:{color:[1,.7,.4],size:.07,fall:-.2,drift:.8,alpha:.35}},reef:{sky:5,a:"#4ff0ff",b:"#3ad6b8",c:"#ffd27a",fog:[.012,.135,.185],sun:[[.2,1,.1],[.42,.75,.72],[.1,.23,.28]],air:{color:[.6,.95,1],size:.16,fall:-2.4,drift:.7,alpha:.35,ring:1}},dune:{sky:6,a:"#6fe9ff",b:"#ffb35c",c:"#ff8f4a",fog:[.4,.205,.09],sun:[[-.45,.6,-.5],[.95,.62,.34],[.24,.17,.15]],air:{color:[.9,.62,.35],size:.07,fall:.2,drift:7,alpha:.4}},frost:{sky:7,a:"#7fe8ff",b:"#8fb8ff",c:"#d8ecff",fog:[.27,.36,.49],sun:[[.4,.6,-.5],[.52,.52,.58],[.22,.28,.4]],air:{color:[.92,.96,1],size:.13,fall:3.2,drift:1.8,alpha:.75}},candy:{sky:8,a:"#5ff5ff",b:"#8dffb0",c:"#ffe27a",fog:[.17,.35,.36],sun:[[-.3,.8,.5],[.62,.6,.55],[.26,.26,.34]],air:{color:[1,.95,.7],size:.12,fall:.8,drift:1.2,alpha:.5}},haunt:{sky:9,a:"#8dffcf",b:"#8ae05a",c:"#ffae4a",fog:[.034,.072,.052],sun:[[.35,.7,-.6],[.26,.36,.26],[.05,.075,.1]],air:{color:[.75,1,.45],size:.1,fall:-.3,drift:1,alpha:.7}},caldera:{sky:10,a:"#ffc48a",b:"#ff7a2a",c:"#ffb04a",fog:[.155,.036,.014],sun:[[0,.25,-1],[.75,.25,.1],[.11,.07,.08]],air:{color:[1,.45,.1],size:.1,fall:-3.2,drift:1.6,alpha:.9}},cloud:{sky:12,a:"#5fe8ff",b:"#7fb8ff",c:"#ffd88a",fog:[.085,.15,.3],sun:[[.35,.75,-.5],[.8,.74,.62],[.22,.27,.4]],air:{color:[1,1,1],size:.22,fall:.3,drift:3.2,alpha:.22}},lunar:{sky:13,a:"#8fe9ff",b:"#a6b4ff",c:"#ffd27a",fog:[.016,.018,.03],sun:[[-.6,.45,-.4],[.95,.95,.9],[.07,.08,.12]],air:{color:[.8,.85,1],size:.06,fall:-.15,drift:.4,alpha:.3}},sakura:{sky:14,a:"#7ff0ff",b:"#ff8fc0",c:"#ffc27a",fog:[.36,.17,.2],sun:[[.1,.3,-.95],[.95,.62,.55],[.22,.16,.24]],air:{color:[1,.62,.78],size:.14,fall:1.1,drift:2.4,alpha:.8}},rust:{sky:15,a:"#6fe6ff",b:"#ff9a3c",c:"#ffcf6a",fog:[.17,.085,.04],sun:[[.3,.5,-.8],[.8,.46,.22],[.12,.09,.08]],air:{color:[1,.55,.2],size:.08,fall:-1.2,drift:1.4,alpha:.75}},storm:{sky:16,a:"#7fe8ff",b:"#ffe14a",c:"#d8e2ff",fog:[.06,.07,.1],sun:[[-.2,.7,-.6],[.42,.46,.58],[.1,.11,.15]],air:{color:[.75,.82,1],size:.06,fall:9,drift:3,alpha:.55}},savanna:{sky:17,a:"#6fe9ff",b:"#ff8a3a",c:"#ffd06a",fog:[.38,.14,.05],sun:[[0,.22,-1],[1,.52,.22],[.22,.13,.11]],air:{color:[1,.7,.35],size:.06,fall:-.1,drift:2.2,alpha:.3}},vapor:{sky:18,a:"#5ff0ff",b:"#ff8ee0",c:"#b89cff",fog:[.34,.2,.42],sun:[[.3,.6,-.7],[.8,.62,.78],[.3,.24,.38]],air:{color:[1,.8,1],size:.1,fall:-.15,drift:.6,alpha:.35}},swamp:{sky:19,a:"#7fffc8",b:"#9dff3a",c:"#ffcf5a",fog:[.035,.075,.035],sun:[[.3,.5,-.7],[.3,.42,.22],[.06,.1,.06]],air:{color:[.7,1,.3],size:.09,fall:-.6,drift:.7,alpha:.8}},canopy:{sky:11,a:"#7dffd8",b:"#b6e04a",c:"#ffe08a",fog:[.13,.19,.065],sun:[[.3,.8,-.45],[.6,.56,.28],[.1,.16,.1]],air:{color:[.9,1,.5],size:.09,fall:-.2,drift:.8,alpha:.65}}};function Ff(s,e,t,i,n){let r=e.range(-.22,.22),a=[t-Math.sin(r)*n,Math.cos(r)*n];s.add("cyl",t,0,i,[.55,n,.55],Ve(e,O(.17,.085,.05)),{tilt:r});for(let o=0,l=e.next()*6;o<8;o++){let c=e.range(3.4,4.6);s.add("frond",a[0],a[1]-.1,i,[c,c*.8,c],Ve(e,O(.045,.16,.085),.35),{yaw:l+o*.785,sway:.25})}}function Nx(s,e,t,i,n){let r=Ve(e,O(.035,.115,.095),.3);s.add("cyl",t,0,i,[n*.08,n*.3,n*.08],O(.07,.04,.03));for(let a=0;a<3;a++){let o=n*(.48-a*.12),l=n*(.14+a*.24);s.add("cone",t,l,i,[o,n*.42,o],r,{yaw:a}),s.add("cone",t,l+n*.2,i,[o*.56,n*.235,o*.56],O(.55,.63,.72),{yaw:a})}}function Ox(s,e,t,i,n){let r=O(.03,.034,.036),a=e.range(-.12,.12);s.add("cyl",t,0,i,[.8,n*.62,.8],r,{tilt:a});for(let o=0;o<6;o++){let l=n*e.range(.28,.6),c=n*e.range(.25,.5);s.add("cyl",t-Math.sin(a)*l,l,i,[.3,c,.3],r,{tilt:e.range(.5,1.15)*(o%2?1:-1),yaw:e.range(-1,1)})}}function Ux(s,e,t,i,n){s.add("cyl",t,0,i,[n*.11,n,n*.11],Ve(e,O(.085,.062,.036)));for(let r=0;r<4;r++)s.add("ball",t+e.range(-.2,.2)*n,n*e.range(.78,1.08),i+e.range(-.2,.2)*n,[n*e.range(.45,.7),n*e.range(.22,.34),n*e.range(.45,.7)],Ve(e,O(.045,.13,.035),.4));for(let r=0;r<2;r++)s.add("rod",t+e.range(-.25,.25)*n,n*.35,i,[.12,n*.5,.12],O(.05,.12,.03),{sway:.5})}function Yh(s,e,t,i,n){let r=O(.085,.125,.075),a=O(.13,.16,.09),o={ph:e+t,sway:0},l=Math.PI/2;s.add("ball",e,7*i,t,[5.2*i,5.6*i,11*i],r,o),s.add("ball",e,6.2*i,t+.5*i,[4.6*i,4.4*i,9.4*i],a,o);for(let[c,h]of[[-1.6,-3.2],[1.6,-3.2],[-1.6,3.4],[1.6,3.4]])s.add("cyl",e+c*i,0,t+h*i,[1.9*i,6.4*i,1.9*i],r,o);s.add("cyl",e,8*i,t+3.6*i,[1.7*i,11.5*i,1.7*i],r,{...o,tilt:-.55,yaw:l,sway:.06}),s.add("ball",e,17.4*i,t+10.4*i,[1.9*i,1.7*i,3.6*i],r,{...o,sway:.06}),s.add("ball",e+.55*i,17.9*i,t+11.6*i,[.35*i,.35*i,.35*i],O(.9,.8,.3),{...o,glow:.4,sway:.06}),s.add("ball",e-.55*i,17.9*i,t+11.6*i,[.35*i,.35*i,.35*i],O(.9,.8,.3),{...o,glow:.4,sway:.06}),s.add("cone",e,6.6*i,t-4.6*i,[2.8*i,14*i,2.8*i],r,{...o,tilt:1.42,yaw:l});for(let c=0;c<5;c++)s.add("pyr",e,9.1*i-Math.abs(c-2)*.4*i,t+(c-2)*2.2*i,[.9*i,1.3*i,.9*i],O(.35,.16,.06),o)}function Bf(s,e,t,i,n){let r=O(.035,.085,.13),a={bob:1.2,ph:e+i};s.add("ball",e,t,i,[7*n,6*n,22*n],r,a),s.add("ball",e,t-.9*n,i+2*n,[6*n,5*n,17*n],O(.16,.24,.27),a),s.add("ball",e,t+.4*n,i-11*n,[2.4*n,2.2*n,9*n],r,a);for(let o of[-1,1])s.add("ball",e+o*2.4*n,t+.5*n,i-15*n,[5*n,.6*n,2.4*n],r,a),s.add("ball",e+o*4.4*n,t-1.6*n,i+4*n,[5*n,.6*n,2.2*n],r,a)}var Se=(s,e)=>{for(let t=0;t<s;t++)e(t%2?1:-1,t/s,t)},Hf={coast(s){let e=new ct(101),t=640,i=new Jt;Se(46,(n,r)=>Ff(i,e,n*e.range(9.5,13),r*t+e.range(-3,3),e.range(8,13))),Se(30,(n,r)=>{if(n>0)Ff(i,e,e.range(18,60),r*t,e.range(8,15));else{let a=e.range(6,22);i.add("dome",-e.range(55,150),-.5,r*t,[a*1.5,a*e.range(.3,.9),a],Ve(e,O(.13,.07,.1)))}});for(let n=0;n<7;n++){let r=e.range(30,60);i.add("dome",e.range(95,150),-1,n*92,[r,r*e.range(.35,.6),r*1.4],Ve(e,O(.12,.085,.075)))}for(let n=0;n<6;n++){let r=e.range(34,52),a=n*106+40,o=e.range(9,14),l=e.range(12,26);i.add("box",r,0,a,[o,l,o],O(.36,.22,.2));for(let c=2.4;c<l;c+=3)i.add("box",r,c,a,[o*1.06,.8,o*1.06],O(.9,.46,.16),{glow:.25})}for(let n=0;n<6;n++){let r=-e.range(26,70),a=n*107+20,o={bob:.25};i.add("ball",r,.3,a,[2.4,1.6,7],O(.5,.45,.42),o),i.add("rod",r,.5,a,[.15,8,.15],O(.4,.3,.2),o),i.add("pyr",r,1.8,a+1.2,[.2,6,4.4],O(.85,.65,.5),o)}Se(32,(n,r,a)=>{a%4<2&&(i.add("rod",n*8,0,r*t,[.12,2.2,.12],O(.4,.3,.25)),i.add("cone",n*8,1.9,r*t,[2.6,.9,2.6],a%8<4?O(.75,.32,.08):O(.06,.42,.5)))}),i.build(s,t)},reef(s){let e=new ct(103),t=600,i=new Jt,n=[O(.62,.2,.1),O(.55,.38,.08),O(.1,.42,.34),O(.2,.22,.52)];Se(150,(r,a)=>{let o=r*e.range(8.6,34),l=a*t+e.range(-4,4),c=e.pick(n),h=e.range(1,4.6),u=e.int(0,3);if(u===0)for(let d=0;d<5;d++)i.add("cone",o,0,l,[h*.22,h*e.range(.7,1.2),h*.22],Ve(e,c),{tilt:e.range(-.7,.7),yaw:e.next()*6});else if(u===1)i.add("dome",o,0,l,[h,h*.55,h],Ve(e,c));else if(u===2)i.add("cyl",o,0,l,[h*.2,h*.6,h*.2],Ve(e,c)),i.add("ball",o,h*.65,l,[h*1.2,h*.25,h*1.2],Ve(e,c));else for(let d=0;d<3;d++)i.add("cyl",o+d*.5,0,l+d%2*.6,[.5,h*e.range(.5,1),.5],Ve(e,c))}),Se(70,(r,a)=>{let o=r*e.range(9.5,46),l=e.range(6,19);for(let c=0;c<2;c++)i.add("cone",o+c*.8,0,a*t+c,[.6,l*(1-c*.2),.25],Ve(e,O(.05,.22,.1)),{sway:2.2})}),Se(44,(r,a)=>{let o=e.range(6,20);i.add("dome",r*e.range(34,110),-1,a*t,[o,o*e.range(.6,1.8),o],Ve(e,O(.06,.12,.15)))}),Se(26,(r,a)=>{let o=r*e.range(8,34),l=e.range(7,20),c=a*t,h=e.range(1.4,3.6),u=e.chance(.5)?O(.3,.75,.85):O(.75,.55,.85),d=o+c;i.add("dome",o,l,c,[h,h*.7,h],u,{glow:.35,bob:1.4,ph:d});for(let f=0;f<5;f++)i.add("cone",o+Math.cos(f*1.26)*h*.28,l+.05,c+Math.sin(f*1.26)*h*.28,[.16,h*1.4,.16],u,{tilt:Math.PI,glow:.2,bob:1.4,ph:d})});for(let r=0;r<8;r++){let a=(r%2?1:-1)*e.range(10,24),o=e.range(5,13),l=r*75,c=e.pick([O(.9,.55,.1),O(.75,.8,.85)]);for(let h=0;h<12;h++)i.add("gem",a+e.range(-4,4),o+e.range(-1.6,1.6),l+e.range(-5,5),[.22,.5,1.1],c,{bob:.8})}for(let r=0;r<2;r++)i.add("arch",0,-1,r*300+90,[38,36,30],O(.085,.15,.16));Bf(i,-34,24,220,1.5),Bf(i,46,30,500,1.9),i.build(s,t)},dune(s){let e=new ct(107),t=640,i=new Jt,n=O(.42,.24,.11);for(let[r,a,o]of[[-78,60,70],[92,190,92],[-110,330,110],[70,470,60],[-64,560,44]])i.add("pyr",r,-1,a,[o,o*.64,o],O(.4,.22,.1)),i.add("pyr",r,o*.5-1,a,[o*.222,o*.145,o*.222],O(.85,.6,.2),{glow:.2});Se(56,(r,a,o)=>{let l=r*e.range(10.5,15),c=a*t,h=e.chance(.35)?e.range(2,5):9;i.add("box",l,0,c,[2.2,.8,2.2],Ve(e,n)),i.add("rod",l,.8,c,[1.5,h,1.5],Ve(e,n,.1)),h===9&&(i.add("box",l,9.8,c,[2.3,.9,2.3],Ve(e,n)),o%4<2&&i.add("box",l,10.7,c+t/56,[2,1.1,t/28+2],Ve(e,n)))}),Se(14,(r,a)=>{let o=r*e.range(18,26),l=a*t+12;i.add("box",o,0,l,[2,15,2],O(.34,.19,.09)),i.add("pyr",o,15,l,[2,2.2,2],O(.9,.62,.2),{glow:.3})}),Se(40,(r,a)=>{let o=e.range(18,50);i.add("dome",r*e.range(40,120),-2,a*t,[o,e.range(4,12),o*.8],Ve(e,O(.36,.19,.085),.1),{yaw:e.next()*3})}),Se(34,(r,a)=>{let o=r*e.range(8.4,30),l=a*t+5,c=e.range(2,4),h=Ve(e,O(.09,.16,.07));i.add("cyl",o,0,l,[.7,c,.7],h);for(let u of[-1,1])i.add("cyl",o,c*.45,l,[.4,1,.4],h,{tilt:u*1.5}),i.add("cyl",o+u*.95,c*.45,l,[.4,c*.4,.4],h)});for(let r of[0,320]){for(let a of[-1,1])i.add("box",a*14,0,r,[6,19,7],O(.38,.21,.1)),i.add("box",a*14,19,r,[7,1.6,8],n),i.add("box",a*14,4,r+3.6,[2.4,9,.5],O(.95,.55,.15),{glow:.25});i.add("box",0,17,r,[24,4,5],O(.38,.21,.1)),i.add("ball",0,23,r,[4,4,1],O(1,.65,.2),{glow:.5})}i.build(s,t)},frost(s){let e=new ct(109),t=640,i=new Jt,n=O(.46,.55,.66),r=O(1,.62,.22);Se(110,(a,o)=>Nx(i,e,a*(e.chance(.5)?e.range(10.5,22):e.range(24,75)),o*t+e.range(-3,3),e.range(7,19))),Se(60,(a,o)=>{let l=e.range(3,20);i.add("dome",a*(6.6+l/2+e.range(0,60)),-.4,o*t,[l,l*e.range(.12,.3),l*1.2],Ve(e,n,.1))}),Se(34,(a,o)=>{let l=a*e.range(8.5,14),c=e.range(2,6);for(let h=0;h<3;h++)i.add("cone",l+h*.6,0,o*t+4,[c*.22,c*(1-h*.28),c*.22],O(.22,.48,.66),{tilt:(h-1)*.3,glow:.15})});for(let a=0;a<10;a++){let o=a%2?1:-1,l=o*e.range(19,30),c=a*64+20;i.add("box",l,0,c,[7,4,8],O(.16,.085,.05)),i.add("pyr",l,4,c,[9.6,4.4,10.6],O(.6,.68,.78)),i.add("box",l+2,6,c,[1,3,1],O(.2,.14,.12));for(let h of[-2,2])i.add("box",l-o*3.55,1.3,c+h,[.2,1.4,1.4],r,{glow:.8}),i.add("box",l+h,1.3,c+4.05,[1.3,1.4,.2],r,{glow:.8})}Se(40,(a,o)=>{i.add("rod",a*7.6,0,o*t,[.16,2.4,.16],O(.12,.08,.06)),i.add("ball",a*7.6,2.5,o*t,[.5,.5,.5],O(1,.7,.3),{glow:.9})});for(let a=0;a<5;a++)i.add("cone",(a%2?1:-1)*e.range(80,130),-3,a*128,[80,e.range(45,75),80],O(.2,.26,.36));i.build(s,t)},candy(s){let e=new ct(113),t=600,i=new Jt,n=[O(.1,.5,.3),O(.68,.46,.08),O(.1,.34,.62),O(.62,.22,.1),O(.5,.5,.52)],r=O(.75,.75,.7);Se(60,(a,o)=>{let l=a*e.range(9,26),c=o*t,h=e.range(4,12),u=e.range(2.4,5.4),d=h+u*.4;i.add("rod",l,0,c,[.3,h,.3],r),i.add("ball",l,d,c,[u,u,u*.34],e.pick(n)),i.add("ring",l,d,c,[u*.72,u*.72,u*.95],r),i.add("ball",l,d,c,[u*.24,u*.24,u*.42],r)}),Se(40,(a,o,l)=>{let c=a*8.6,h=o*t+6,u=4.4,d=l%4<2?n[3]:n[0];i.add("rod",c,0,h,[.5,u,.5],d,{stripe:5}),i.add("arch",c+a*.85,u,h,[2.02,2.3,1.6],d,{stripe:3})}),Se(70,(a,o)=>{let l=e.range(2,7);i.add("dome",a*e.range(13,60),0,o*t+3,[l,l*.85,l],Ve(e,e.pick(n),.15))}),Se(22,(a,o)=>{let l=a*e.range(24,46),c=o*t,h=e.range(7,13);i.add("ring",l,h*.46,c,[h,h,h*1.1],O(.48,.27,.11)),i.add("ring",l,h*.46,c+.3,[h*1.01,h*1.01,h*.95],e.pick(n))}),Se(16,(a,o)=>{let l=a*e.range(42,85),c=o*t,h=e.range(12,22);i.add("cone",l,h*1.5,c,[h,h*1.5,h],O(.46,.27,.11),{tilt:Math.PI}),i.add("ball",l,h*1.6,c,[h*1.1,h,h*1.1],O(.62,.6,.5)),i.add("ball",l,h*2.15,c,[h*.85,h*.8,h*.85],e.pick(n)),i.add("ball",l,h*2.65,c,[h*.2,h*.2,h*.2],O(.7,.12,.08))});for(let a of[80,380])i.add("arch",0,0,a,[30,34,20],n[3],{stripe:4});i.build(s,t)},haunt(s){let e=new ct(127),t=640,i=new Jt,n=O(.03,.034,.045),r=O(.022,.024,.036),a=O(1,.62,.12);Se(64,(o,l)=>Ox(i,e,o*e.range(10,34),l*t+e.range(-3,3),e.range(8,17))),Se(90,(o,l)=>{let c=o*e.range(7.6,20),h=l*t+2,u=e.range(1,2.2),d=Ve(e,O(.11,.13,.13)),f=e.range(-.18,.18);e.chance(.6)?i.add("box",c,0,h,[1.2,u,.35],d,{tilt:f}):(i.add("box",c,0,h,[.35,u*1.4,.3],d,{tilt:f}),i.add("box",c-Math.sin(f)*u,u*.85,h,[1.3,.35,.3],d,{tilt:f}))}),Se(40,(o,l)=>{let c=o*e.range(7.8,16),h=l*t+7,u=e.range(.9,1.9);i.add("ball",c,u*.4,h,[u,u*.8,u],O(.7,.24,.03),{glow:.2}),i.add("cyl",c,u*.72,h,[u*.16,u*.3,u*.16],O(.06,.12,.04));for(let d of[-.2,.2])i.add("gem",c+d*u,u*.48,h+u*.45,[u*.2,u*.2,u*.16],a,{glow:1});i.add("box",c,u*.18,h+u*.43,[u*.5,u*.1,u*.12],a,{glow:1})});for(let[o,l,c]of[[-46,110,1],[50,300,1.25],[-58,470,1.4],[42,600,.9]]){i.add("box",o,0,l,[22*c,15*c,14*c],n),i.add("pyr",o,15*c,l,[25*c,9*c,17*c],r);for(let h of[-1,1]){let u=o+h*12*c;i.add("box",u,0,l,[6*c,23*c,6*c],n),i.add("pyr",u,23*c,l,[7.4*c,12*c,7.4*c],r);for(let d=0;d<3;d++)i.add("box",u,(4+d*6.5)*c,l+3.05*c,[1.5*c,2.8*c,.2],a,{glow:.55})}for(let h=0;h<8;h++)e.chance(.7)&&i.add("box",o+(h%4-1.5)*4.4*c,(3+(h>>2)*6)*c,l+7.05*c,[1.8*c,3*c,.2],a,{glow:.5})}Se(20,(o,l)=>{let c=o*e.range(9,24),h=e.range(3.5,8.5),u=l*t+12,d=e.range(1.6,2.8),f=O(.5,.7,.62),p={bob:1.1,glow:.2,ph:c+u};i.add("ball",c,h,u,[d,d,d],f,p),i.add("rod",c,h-d*.85,u,[d*.98,d*.85,d*.98],f,p);for(let y=0;y<4;y++){let g=y/4*Math.PI*2+.4;i.add("cone",c+Math.cos(g)*d*.3,h-d*.85,u+Math.sin(g)*d*.3,[d*.42,d*.38,d*.42],f,{...p,tilt:Math.PI})}for(let y of[-.2,.2])i.add("ball",c+y*d,h+d*.08,u+d*.44,[d*.17,d*.26,d*.12],O(.01,.01,.02),{bob:1.1,ph:c+u});i.add("ball",c,h-d*.22,u+d*.45,[d*.14,d*.18,d*.1],O(.01,.01,.02),{bob:1.1,ph:c+u})});for(let o of[-1,1]){for(let l=0;l<t;l+=5)i.add("rod",o*6.9,0,l,[.1,1.5,.1],n),i.add("cone",o*6.9,1.5,l,[.24,.4,.24],n);for(let l=0;l<t;l+=40)i.add("box",o*6.9,1.1,l,[.08,.08,40],n)}i.build(s,t)},caldera(s){let e=new ct(131),t=600,i=new Jt,n=O(.075,.055,.058),r=O(1,.3,.03),a=O(.05,.034,.036);Se(120,(o,l)=>{let c=o*e.range(9,20),h=l*t+e.range(-2,2),u=e.range(2,11);for(let d=0;d<3;d++)i.add("hex",c+o*d*1.6,0,h+d%2*1.5,[1.9,u*e.range(.6,1.3),1.9],Ve(e,n,.35))}),Se(46,(o,l)=>{let c=e.range(14,44),h=e.range(8,18);i.add("cone",o*e.range(26,62),-1,l*t,[h,c,h],Ve(e,O(.06,.042,.045),.3),{tilt:e.range(-.15,.15),yaw:e.next()*6})});for(let[o,l,c]of[[-105,80,90],[120,250,110],[-120,430,105]])i.add("cone",o,-2,l,[c,c*.6,c],a),i.add("cone",o,c*.4,l,[c*.33,c*.205,c*.33],r,{glow:.4});Se(26,(o,l)=>{let c=o*e.range(12,30),h=l*t,u=e.range(8,20);i.add("box",c,0,h,[5,u,3],Ve(e,n)),i.add("box",c,0,h+1.4,[1.4,u*.98,.5],r,{glow:.75}),i.add("dome",c,-.1,h+2.5,[5,.5,5],r,{glow:.6})}),Se(50,(o,l)=>{let c=e.range(.8,3.2);i.add("gem",o*e.range(8,30),c*.2,l*t+5,[c,c*1.2,c],Ve(e,n,.3),{yaw:e.next()*6,tilt:e.next()})});for(let o of[50,250,450])for(let l of[-1,1])i.add("cone",l*13,-1,o,[7,26,7],n,{tilt:l*.32}),i.add("cone",l*15,-1,o+8,[5,17,5],n,{tilt:l*.3});i.build(s,t)},canopy(s){let e=new ct(137),t=640,i=new Jt,n=O(.2,.19,.13);Se(60,(r,a)=>Ux(i,e,r*e.range(15,46),a*t+e.range(-3,3),e.range(14,30))),Se(110,(r,a)=>{let o=r*e.range(8.4,15),l=a*t,c=e.range(1.4,2.6),h=e.next()*6;for(let u=0;u<5;u++)i.add("frond",o,.2,l,[c,c*1.1,c],Ve(e,O(.055,.19,.045),.35),{yaw:h+u*1.26,sway:.2})}),Se(44,(r,a)=>{let o=r*e.range(9.5,26),l=a*t+6,c=e.range(1.4,6.5);i.add("cyl",o,0,l,[c*.2,c,c*.2],O(.42,.4,.28)),i.add("dome",o,c*.9,l,[c*1.05,c*.45,c*1.05],e.pick([O(.6,.32,.06),O(.12,.5,.44),O(.55,.16,.07)]),{glow:.12})});for(let[r,a,o]of[[-50,130,1],[58,330,1.3],[-62,520,1.5]]){for(let l=0;l<6;l++)i.add("box",r,l*4*o,a,[(34-l*5)*o,4*o,(34-l*5)*o],Ve(e,n,.12));i.add("box",r,24*o,a,[7*o,5*o,7*o],n),i.add("box",r,25*o,a+3.55*o,[2*o,3.4*o,.2],O(.9,.75,.2),{glow:.6});for(let l=0;l<12;l++)i.add("box",r,l*2*o,a+(18.4-l*1.28)*o,[5*o,2*o,1.3*o],O(.27,.25,.17))}for(let r of[20,340]){for(let a of[-1,1])i.add("box",a*10.5,0,r,[3.4,11,3.4],n),i.add("box",a*10.5,5.5,r+1.75,[1.4,2.4,.2],O(.15,.8,.6),{glow:.4});i.add("box",0,11,r,[26,2.6,4],n),i.add("box",0,13.6,r,[12,2,3.4],n);for(let a=0;a<9;a++){let o=2+a%3*.6;i.add("rod",(a-4)*2.6,11-o,r+1.6,[.12,o,.12],O(.05,.14,.035))}}Yh(i,-27,240,1.15,-1),Yh(i,31,440,1.35,1),Yh(i,25,70,.75,1),i.build(s,t)},cloud(s){let e=new ct(139),t=640,i=new Jt,n=O(.13,.15,.21),r=O(.16,.42,.14),a=O(.3,.24,.22);Se(70,(o,l)=>{let c=e.range(4,12);i.add("ball",o*e.range(9,40),e.range(-2.5,.5),l*t+e.range(-4,4),[c*1.6,c*.5,c],Ve(e,n,.08))}),Se(18,(o,l,c)=>{let h=o*e.range(26,70),u=e.range(10,30),d=l*t,f=e.range(8,18),p={bob:1.4,ph:h+d};i.add("cone",h,u-f*1.3,d,[f,f*1.3,f],Ve(e,a),{...p,tilt:Math.PI}),i.add("dome",h,u-.2,d,[f*1.04,f*.12,f*1.04],r,p);for(let y=0;y<3;y++){let g=e.next()*6,m=e.range(0,f*.3);i.add("cyl",h+Math.cos(g)*m,u,d+Math.sin(g)*m,[.5,f*.35,.5],O(.2,.12,.07),p),i.add("ball",h+Math.cos(g)*m,u+f*.4,d+Math.sin(g)*m,[f*.3,f*.24,f*.3],Ve(e,O(.12,.36,.1),.2),p)}c%3===0&&(i.add("box",h,u,d,[f*.3,f*.25,f*.3],O(.75,.7,.62),p),i.add("pyr",h,u+f*.25,d,[f*.42,f*.2,f*.42],O(.55,.16,.1),p))}),Se(14,(o,l)=>{let c=o*e.range(16,44),h=e.range(12,26),u=l*t+20,d=e.range(4,6),f=e.pick([O(.8,.2,.12),O(.95,.6,.1),O(.15,.45,.8),O(.6,.2,.6)]),p={bob:1.6,ph:c*3+u};i.add("ball",c,h,u,[d,d*1.15,d],f,{...p,stripe:6}),i.add("cone",c,h-d*.95,u,[d*.5,d*.4,d*.5],f,{...p,tilt:Math.PI}),i.add("box",c,h-d*1.45,u,[1,.9,1],O(.35,.22,.12),p)});for(let o=0;o<9;o++){let l=e.range(40,90);i.add("ball",(o%2?1:-1)*e.range(90,160),e.range(-8,4),o*72,[l*1.4,l*.4,l],O(.17,.2,.27))}for(let o of[60,380])i.add("ring",0,12,o,[34,34,18],O(.85,.75,.45),{glow:.15}),i.add("ring",0,12,o,[30,30,10],O(.3,.7,.95),{glow:.35});Se(30,(o,l)=>{i.add("rod",o*7.8,-1,l*t,[.18,2.8,.18],O(.85,.82,.75)),i.add("ball",o*7.8,1.9,l*t,[.6,.6,.6],O(1,.85,.5),{glow:.8,bob:.2})}),i.build(s,t)},lunar(s){let e=new ct(149),t=640,i=new Jt,n=O(.18,.18,.2),r=O(.07,.07,.085),a=O(.5,.85,1);Se(60,(o,l)=>{let c=o*e.range(10,60),h=l*t,u=e.range(4,16);i.add("dome",c,-.1,h,[u,u*.07,u],Ve(e,n,.1)),i.add("dome",c,-.05,h,[u*.78,u*.072,u*.78],r)}),Se(60,(o,l)=>{let c=e.range(.8,3);i.add("gem",o*e.range(8,30),c*.25,l*t+3,[c,c*.8,c],Ve(e,n,.25),{yaw:e.next()*6,tilt:e.next()})});for(let o=0;o<6;o++){let l=o%2?1:-1,c=l*e.range(20,34),h=o*106+30,u=e.range(8,13);i.add("dome",c,0,h,[u,u*.45,u],O(.55,.58,.62)),i.add("dome",c,0,h,[u*.7,u*.62,u*.7],O(.25,.45,.6),{glow:.35}),i.add("rod",c-l*u*.5,1,h,[1.4,1.4,14],O(.6,.6,.64),{tilt:Math.PI/2});for(let d=0;d<6;d++){let f=d/6*6.28;i.add("box",c+Math.cos(f)*u*.5,1,h+Math.sin(f)*u*.5,[1.2,.6,1.2],a,{glow:.9})}i.add("rod",c+l*6,0,h+8,[.25,9,.25],O(.6,.6,.62)),i.add("dome",c+l*6,9,h+8,[3.5,.8,3.5],O(.8,.8,.82),{tilt:.6,spin:.4})}for(let[o,l]of[[-48,200],[54,520]]){i.add("box",o,0,l,[14,1,14],O(.22,.22,.24)),i.add("rod",o,1,l,[3.4,26,3.4],O(.82,.82,.85)),i.add("cone",o,27,l,[3.4,7,3.4],O(.8,.22,.12));for(let c=0;c<4;c++)i.add("pyr",o+Math.cos(c*1.57)*2.2,1,l+Math.sin(c*1.57)*2.2,[1.4,6,.3],O(.8,.22,.12),{yaw:c*1.57});for(let c=0;c<5;c++)i.add("box",o+4,c*5.5+1,l,[.4,.5,.4],O(1,.2,.15),{glow:1});i.add("box",o+4,0,l,[1.2,28,1.2],O(.35,.35,.38))}Se(40,(o,l,c)=>{i.add("rod",o*7.6,0,l*t,[.14,1.6,.14],O(.5,.5,.55)),i.add("box",o*7.6,1.6,l*t,[.4,.4,.4],c%4?a:O(1,.3,.2),{glow:1})});for(let o=0;o<6;o++){let l=e.range(60,120);i.add("dome",(o%2?1:-1)*e.range(110,170),-2,o*110,[l,l*e.range(.25,.45),l*1.3],O(.17,.17,.19))}Se(6,(o,l)=>{let c=o*e.range(14,30),h=l*t+50;i.add("box",c,.8,h,[2.6,1,3.6],O(.75,.74,.7)),i.add("dome",c,1.8,h+.6,[1.6,.6,1.4],O(.3,.55,.7),{glow:.3});for(let u of[-1,1])for(let d of[-1,1])i.add("ring",c+u*1.5,.55,h+d*1.3,[1.1,1.1,.8],O(.15,.15,.16),{yaw:Math.PI/2})}),i.build(s,t)},sakura(s){let e=new ct(151),t=640,i=new Jt,n=O(.62,.08,.05),r=O(.16,.08,.07),a=[O(.95,.52,.66),O(.85,.4,.58),O(.98,.7,.78)],o=(l,c,h)=>{let u=e.range(-.2,.2);i.add("cyl",l,0,c,[h*.09,h*.75,h*.09],r,{tilt:u});for(let d=0;d<6;d++)i.add("ball",l-Math.sin(u)*h*.7+e.range(-.35,.35)*h,h*e.range(.65,.95),c+e.range(-.3,.3)*h,[h*e.range(.3,.5),h*e.range(.22,.32),h*e.range(.3,.5)],Ve(e,e.pick(a),.1),{sway:.15})};Se(64,(l,c)=>o(l*e.range(10,40),c*t+e.range(-3,3),e.range(6,11))),Se(70,(l,c)=>{let h=l*e.range(8.6,30),u=c*t;for(let d=0;d<4;d++)i.add("rod",h+d*.45,0,u+d%2*.4,[.22,e.range(5,11),.22],Ve(e,O(.16,.36,.1)),{sway:.4})});for(let l of[20,180,340,500]){for(let c of[-1,1])i.add("cyl",c*9.5,0,l,[1.1,11,1.1],n),i.add("box",c*9.5,0,l,[1.6,.8,1.6],O(.1,.08,.08));i.add("box",0,8,l,[21,.8,.8],n),i.add("box",0,10.6,l,[25,1,1.4],O(.08,.06,.06)),i.add("box",0,10,l,[23,.7,1.1],n),i.add("box",0,8.8,l+.5,[2.4,1.6,.2],O(.9,.75,.3),{glow:.3})}for(let[l,c,h]of[[-46,110,1],[52,300,1.2],[-58,470,1.4],[44,610,1]]){for(let u=0;u<5;u++){let d=(12-u*1.6)*h,f=u*5.6*h;i.add("box",l,f,c,[d*.7,4*h,d*.7],O(.55,.42,.32)),i.add("pyr",l,f+3.6*h,c,[d*1.25,2.2*h,d*1.25],O(.12,.1,.12)),i.add("box",l,f+1.2*h,c+d*.36,[d*.4,1.4*h,.2],O(1,.7,.35),{glow:.55})}i.add("rod",l,28*h,c,[.3,6*h,.3],O(.7,.55,.2))}Se(36,(l,c)=>{let h=l*8,u=c*t+9;i.add("box",h,0,u,[.9,.6,.9],O(.4,.4,.42)),i.add("rod",h,.6,u,[.4,1,.4],O(.4,.4,.42)),i.add("box",h,1.6,u,[.8,.7,.8],O(1,.66,.3),{glow:.9}),i.add("pyr",h,2.3,u,[1.3,.6,1.3],O(.35,.35,.38))}),Se(16,(l,c)=>{let h=l*e.range(14,30),u=e.range(5,9),d=c*t+30;i.add("rod",h,u,d,[.02,3,.02],O(.1,.1,.1)),i.add("ball",h,u-.6,d,[1.1,1.5,1.1],O(1,.42,.2),{glow:.8,bob:.3})});for(let l=0;l<5;l++){let c=e.range(70,110);i.add("cone",(l%2?1:-1)*e.range(100,160),-2,l*128,[c,c*.45,c],O(.3,.16,.24))}i.build(s,t)},rust(s){let e=new ct(157),t=640,i=new Jt,n=O(.16,.1,.08),r=O(.22,.2,.21),a=O(1,.42,.08),o=O(.85,.6,.05);for(let l=0;l<10;l++){let c=l%2?1:-1,h=c*e.range(30,70),u=l*64+10,d=e.range(30,55);i.add("cyl",h,0,u,[5,d,5],Ve(e,n)),i.add("cyl",h,d,u,[4.4,.8,4.4],a,{glow:.8});for(let f=1;f<4;f++)i.add("rod",h,d*f/4,u,[5.4,.6,5.4],o);i.add("box",h,d+.5,u,[.5,.5,.5],O(1,.15,.1),{glow:1})}Se(36,(l,c)=>{let h=l*e.range(12,30),u=c*t,d=e.int(1,3);for(let f=0;f<d;f++)i.add("box",h+e.range(-.4,.4),f*2.6,u,[2.4,2.6,6],e.pick([O(.45,.1,.06),O(.08,.2,.35),O(.5,.32,.06),O(.12,.28,.14)]),{stripe:3})}),Se(60,(l,c)=>{let h=e.range(1,3.5);i.add(e.pick(["gem","box","cyl"]),l*e.range(8.5,22),0,c*t+4,[h,h*.8,h*1.3],Ve(e,e.pick([n,r]),.3),{yaw:e.next()*6,tilt:e.range(-.5,.5)})});for(let[l,c]of[[-26,90],[30,300],[-30,500]]){let h=Math.sign(l);i.add("box",l,0,c,[3,34,3],o,{stripe:2}),i.add("box",l-h*12,34,c,[36,2.4,2.4],o),i.add("box",l+h*6,32,c,[6,4,4],r),i.add("rod",l-h*22,18,c,[.15,16,.15],O(.1,.1,.1)),i.add("box",l-h*22,15,c,[3.5,3,3.5],O(.3,.3,.32),{bob:.6})}for(let l of[40,250,460]){for(let c of[-1,1])i.add("box",c*10,0,l,[1.4,9,1.4],r);i.add("rod",0,9.6,l,[1.6,22,1.6],n,{tilt:Math.PI/2}),i.add("rod",0,8.4,l+2,[1,22,1],O(.3,.32,.2),{tilt:Math.PI/2});for(let c of[-6,0,6])i.add("box",c,8.8,l-1,[.5,.5,.5],a,{glow:1})}Se(10,(l,c)=>{let h=l*e.range(24,40),u=c*t+32;i.add("box",h,0,u,[12,7,10],n),i.add("box",h-l*6.05,.5,u,[.2,5,6],a,{glow:.9})}),Se(40,(l,c,h)=>{i.add("rod",l*7.4,0,c*t,[.3,1.4,.3],h%2?o:O(.1,.1,.1))}),i.build(s,t)},storm(s){let e=new ct(163),t=640,i=new Jt,n=O(.035,.06,.04),r=O(.3,.32,.36),a=O(1,.85,.2);Se(26,(o,l)=>{let c=o*e.range(16,46),h=l*t+e.range(-6,6),u=e.range(14,24),d={spin:e.range(2.5,4)*(e.chance(.5)?1:-1)};i.add("rod",c,0,h,[.5,u,.5],r),i.add("ring",c,u*.72,h,[5,u*.45,5],O(.75,.78,.82),d),i.add("ring",c,u*.72,h,[5,u*.45,5],O(.62,.66,.72),{...d,yaw:1.57}),i.add("ball",c,u,h,[.6,.6,.6],O(1,.12,.08),{glow:1})});for(let o=0;o<6;o++){let l=o%2?1:-1,c=l*24,h=o*107+30;for(let u of[-1.6,1.6])i.add("box",c+u,0,h,[.35,22,.35],r,{tilt:-u*.05});for(let u of[13,18])i.add("box",c,u,h,[9,.4,.4],r);for(let u of[-4,4])i.add("gem",c+u,12.4,h,[.5,1.2,.5],a,{glow:.8})}Se(48,(o,l)=>{let c=e.range(8,30);i.add("dome",o*e.range(14,120),-.6,l*t,[c,c*e.range(.08,.22),c*1.3],Ve(e,n,.3))}),Se(60,(o,l)=>{let c=o*e.range(8,16),h=e.range(.5,1.4);for(let u=0;u<3;u++)i.add("cone",c+u*.3,0,l*t,[.18,h,.18],O(.1,.13,.06),{sway:1.6,tilt:(u-1)*.25})});for(let[o,l]of[[-60,150],[70,420]])i.add("cyl",o,0,l,[6,30,6],O(.18,.18,.22)),i.add("ball",o,31,l,[8,5,8],r),i.add("ring",o,31,l,[12,12,2],a,{glow:.9,spin:1.2});Se(24,(o,l,c)=>{i.add("rod",o*7.6,0,l*t,[.2,3.4,.2],r),i.add("box",o*7.6,3.4,l*t,[.3,.3,.3],c%3?a:O(1,.15,.1),{glow:1})}),i.build(s,t)},savanna(s){let e=new ct(167),t=640,i=new Jt,n=O(.1,.06,.035),r=O(.1,.14,.035),a=O(.42,.24,.08),o=O(.2,.17,.16);Se(40,(h,u)=>{let d=h*(e.chance(.6)?e.range(10,24):e.range(30,90)),f=u*t+e.range(-4,4),p=e.range(5,10),y=e.range(-.25,.25);i.add("cyl",d,0,f,[.6,p,.6],n,{tilt:y});let g=d-Math.sin(y)*p;i.add("ball",g,p,f,[p*1.3,p*.22,p*1.1],Ve(e,r,.3)),i.add("ball",g+p*.3,p*1.06,f+1,[p*.8,p*.16,p*.7],Ve(e,r,.3))});let l=(h,u,d)=>{let f={ph:h+u},p=O(.55,.32,.08);for(let[y,g]of[[-.5,-1],[.5,-1],[-.5,1],[.5,1]])i.add("rod",h+y*d,0,u+g*d,[.35*d,3.6*d,.35*d],p,f);i.add("ball",h,4.1*d,u,[1.6*d,1.5*d,3*d],p,{...f,stripe:0}),i.add("rod",h,4.2*d,u+1.2*d,[.45*d,4.6*d,.45*d],p,{...f,tilt:0,yaw:0}),i.add("ball",h,8.9*d,u+1.6*d,[.7*d,.7*d,1.5*d],p,f);for(let y=0;y<5;y++)i.add("ball",h+(y%2-.5)*.7*d,(3.6+y*.25)*d,u+(y-2)*.55*d,[.45*d,.4*d,.45*d],O(.2,.1,.03),f)},c=(h,u,d)=>{let f={ph:h+u,bob:.08};i.add("ball",h,3.4*d,u,[3.4*d,3*d,4.6*d],o,f);for(let[p,y]of[[-.9,-1.3],[.9,-1.3],[-.9,1.3],[.9,1.3]])i.add("cyl",h+p*d,0,u+y*d,[1*d,2.6*d,1*d],o,f);i.add("ball",h,4.2*d,u+2.6*d,[1.8*d,1.8*d,1.6*d],o,f);for(let p of[-1,1])i.add("ball",h+p*1.2*d,4.2*d,u+2.3*d,[1.6*d,2*d,.3*d],o,f);i.add("cone",h,1.2*d,u+3.2*d,[.6*d,2.8*d,.6*d],o,{...f,sway:.15});for(let p of[-.5,.5])i.add("cone",h+p*d,3.4*d,u+3.3*d,[.2*d,1.2*d,.2*d],O(.8,.75,.6),{...f,tilt:Math.PI*.7})};l(-18,60,1.2),l(-21,66,1),l(24,300,1.3),l(-30,470,1.1),c(28,150,1.4),c(-34,380,1.6),c(36,560,1.2),Se(36,(h,u)=>{let d=h*e.range(9,40),f=e.range(2,6);i.add("cone",d,0,u*t+9,[f*.6,f,f*.6],Ve(e,O(.36,.17,.07),.15))}),Se(120,(h,u)=>{let d=h*e.range(7.6,30),f=e.range(.5,1.3);i.add("cone",d,0,u*t,[.6,f,.6],Ve(e,O(.42,.3,.08),.25),{sway:.4})});for(let h=0;h<6;h++){let u=h%2?1:-1,d=u*e.range(20,34),f=h*106+50;i.add("cyl",d,0,f,[5,2.6,5],a),i.add("cone",d,2.6,f,[6.4,3.4,6.4],O(.48,.34,.12)),i.add("box",d-u*2.4,0,f,[.3,1.6,1.1],O(1,.5,.15),{glow:.6})}Se(10,(h,u)=>{let d=e.range(20,40);i.add("dome",h*e.range(70,130),-1,u*t,[d,d*.5,d],O(.3,.13,.06))}),i.build(s,t)},vapor(s){let e=new ct(173),t=600,i=new Jt,n=O(.72,.66,.74),r=O(.85,.42,.68),a=O(.25,.62,.66),o=O(.52,.42,.85);Se(40,(l,c,h)=>{let u=l*10.5,d=c*t;i.add("box",u,0,d,[1.8,.6,1.8],n),i.add("rod",u,.6,d,[1.2,8,1.2],n,{stripe:0}),i.add("box",u,8.6,d,[1.9,.6,1.9],n),h%2&&i.add("box",u,9.2,d+t/40,[1.4,.8,t/20+1.4],h%4<2?r:a)});for(let[l,c,h]of[[-30,80,1],[34,260,1.3],[-38,430,1.5],[30,560,.9]]){i.add("box",l,0,c,[9*h,6*h,9*h],n),i.add("cyl",l,6*h,c,[3.2*h,4*h,3.2*h],n),i.add("ball",l,13*h,c,[7.5*h,9*h,8*h],n),i.add("ball",l,16.5*h,c-.6*h,[8*h,5*h,8.5*h],O(.64,.58,.68)),i.add("cone",l,11.6*h,c+4.1*h,[1.2*h,2.6*h,1.4*h],n,{tilt:.2});for(let u of[-1.4,1.4])i.add("box",l+u*h,13.6*h,c+3.6*h,[2*h,.5*h,.4],O(.02,.02,.04));i.add("box",l,13.6*h,c+3.7*h,[5.2*h,.25*h,.4],O(.02,.02,.04))}Se(30,(l,c)=>{let h=l*e.range(13,30),u=c*t+7,d=e.range(7,11);i.add("cyl",h,0,u,[.5,d,.5],O(.62,.45,.6));for(let f=0;f<7;f++)i.add("frond",h,d-.1,u,[3.6,3,3.6],f%2?a:O(.35,.7,.62),{yaw:f*.9,sway:.2})}),Se(36,(l,c)=>{let h=e.range(1.4,3.6);i.add(e.pick(["gem","ring","box","pyr"]),l*e.range(12,40),e.range(6,22),c*t,[h,h,h],e.pick([r,a,o]),{glow:.35,spin:e.range(-1,1),bob:1.2})}),Se(20,(l,c)=>{let h=l*e.range(40,90),u=e.range(10,40);i.add("box",h,0,c*t,[12,u,12],e.pick([r,o,a,n]),{stripe:0});for(let d=3;d<u;d+=4)i.add("box",h,d,c*t,[12.2,.4,12.2],O(1,.8,1),{glow:.5})}),Se(40,(l,c,h)=>i.add("ball",l*7.6,.3,c*t,[.6,.6,.6],h%2?r:a,{glow:.8})),i.build(s,t)},swamp(s){let e=new ct(179),t=640,i=new Jt,n=O(.06,.045,.03),r=O(.12,.16,.08),a=O(.55,1,.15),o=O(.3,.16,.06);Se(60,(l,c)=>{let h=l*e.range(10,40),u=c*t+e.range(-4,4),d=e.range(8,16);i.add("cone",h,0,u,[d*.28,d*.3,d*.28],n),i.add("cyl",h,0,u,[d*.12,d,d*.12],n),i.add("ball",h,d,u,[d*.8,d*.3,d*.8],Ve(e,O(.05,.1,.04),.3));for(let f=0;f<4;f++)i.add("cone",h+e.range(-.3,.3)*d,d*.92,u+e.range(-.3,.3)*d,[.6,d*.4,.6],r,{tilt:Math.PI,sway:.6})}),Se(50,(l,c,h)=>{let u=l*e.range(8,20),d=c*t+3,f=e.range(-.4,.4);i.add("cyl",u,0,d,[1.1,1.5,1.1],h%3?o:O(.6,.45,.05),{tilt:f}),i.add("dome",u+.8,0,d+.8,[2.4,.2,2.4],a,{glow:.9})});for(let l=0;l<8;l++){let c=l%2?1:-1,h=c*e.range(20,36),u=l*80+20;for(let[d,f]of[[-2,-2],[2,-2],[-2,2],[2,2]])i.add("rod",h+d,0,u+f,[.3,3,.3],n);i.add("box",h,3,u,[6,4,6],Ve(e,O(.11,.08,.05))),i.add("pyr",h,7,u,[7.5,2.4,7.5],O(.16,.1,.06)),i.add("box",h-c*3.05,4.4,u,[.2,1.2,1.2],O(1,.7,.2),{glow:.8})}Se(46,(l,c)=>i.add("ball",l*e.range(8,30),e.range(1,5),c*t+e.range(0,10),[.22,.22,.22],a,{glow:1,bob:.8})),Se(70,(l,c)=>{let h=e.range(1,3);i.add("dome",l*e.range(8,26),-.05,c*t,[h,.15,h],Ve(e,O(.08,.2,.05),.3))});for(let l of[100,420]){for(let c of[-1,1])i.add("box",c*12,0,l,[1.6,10,1.6],o);i.add("rod",0,10.4,l,[2.2,26,2.2],o,{tilt:Math.PI/2}),i.add("cone",3,7.2,l,[.6,3,.6],a,{glow:1,tilt:Math.PI})}Se(40,(l,c)=>{i.add("rod",l*7.4,0,c*t,[.25,1.6,.25],n)}),i.build(s,t)}};var kx=new $t(1,1,1),Hl=s=>new pe(s),Kh={meridian:{sky:0,a:"#19e3ff",b:"#ff2fa8",c:"#7b3cff",fog:"#0a0620"},hexcore:{sky:1,a:"#7d6bff",b:"#18d8ff",c:"#ff2fa8",fog:"#07051c"},prism:{sky:2,a:"#a56bff",b:"#ff46b8",c:"#22dcff",fog:"#0b0824"},blackline:{sky:3,a:"#dfe9ff",b:"#ff2f9a",c:"#8f9cc8",fog:"#06070d"},...zf},Wf={};for(let s in Kh){let e=Kh[s];Wf[s]={sky:e.sky,tint:st[s].tint,a:Hl(e.a),b:Hl(e.b),c:Hl(e.c),fog:Array.isArray(e.fog)?new pe().setRGB(...e.fog):Hl(e.fog)}}var Vl=s=>Wf[s],$f=`
  uniform float uLoop;
  float scroll(float z){ return mod(z + uDist, uLoop) - uLoop + 40.; }   // recycled once behind the camera
`;function Fx(s){let e={value:0},t=new oi(new Di(900,32,20),new yi({uniforms:{...Oe,uSky:e},side:Yt,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position = p.xyww; }",fragmentShader:`${Fl} varying vec3 vD; uniform float uSky, uFlip, uDark, uGloom; uniform vec3 uGrade; ${zl}
      void main(){ vec3 d = normalize(vD); d.y = mix(d.y, -d.y, uFlip); d = normalize(d + vec3(0., 1e-3, 0.)); vec3 c = sky(d, uSky, uA, uB, uC, uFog)*(1. - uDark*.93)*(1. - uGloom*.68)*uGrade;
        c += (uA*.5+vec3(.3))*exp(-abs(d.y)*22.)*uOD*.4*smoothstep(0.,.3,-d.z); gl_FragColor = vec4(c, 1.); }`}));return t.frustumCulled=!1,t.renderOrder=-100,s.add(t),e}function Bx(s){let e=new Xt(1,1,40,110);e.rotateX(-Math.PI/2);let t={uStyle:{value:0},uPlayer:{value:0},uGloss:{value:1},uPB:{value:-1}};return{mesh:Ye(s,e,{uniforms:t,transparent:!0,vs:"varying vec3 vW; void main(){ float s = .5 - position.z; s = s*s; vec3 w = vec3(position.x*420., 0., 24. - s*480.); w.x *= mix(.4,1.,s); vW = w; gl_Position = place(w); }",fs:`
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
        float dk = (1. - uDark*.9)*(1. - uGloom*.5); c *= mix(dk, 1., br)*uGrade; // in a blackout only the rails still glow
        c += uDark*(mix(uA,vec3(1.),.35)*line(ax - 5.75, .06)*.8);
        gl_FragColor = vec4(mix(uFog*dk*uGrade, c, f), mix(1., alpha, f));
      }`},{reflect:!1,order:0}),u:t}}function zx(s,e){let t=new Xt(1,1),i=new Nt(t,{i0:4},e,!1),n=new ct(4);for(let o=0;o<e;o++){let l=n.range(-.25,Math.PI+.25),c=n.range(6.5,26);i.set("i0",o,Math.cos(l)*c,Math.max(.3,Math.sin(l)*c*.7+.6),n.range(0,260),n.next())}i.n=e,i.commit();let r={value:4},a={value:0};return Ye(s,i.geo,{uniforms:{uLen:r,uAmt:a},...Ot,side:pt,vs:`attribute vec4 i0; uniform float uLen; varying vec2 vU; varying float vS;
      void main(){ vU = uv; vS = i0.w; float z = mod(i0.z + uDist*(1.15 + i0.w*.5), 260.) - 240.;
        vec2 side = normalize(vec2(-i0.y + 1.5, i0.x)); vec3 w = vec3(i0.xy + side*position.x*(.025 + .03*i0.w), z + position.y*uLen*(.5 + i0.w));
        gl_Position = place(w); }`,fs:`varying vec2 vU; varying float vS; uniform float uAmt;
      void main(){ float a = smoothstep(0.,.5,vU.y)*smoothstep(1.,.5,vU.y)*smoothstep(200.,60.,vDepth);
        vec3 c = vS < .55 ? uA : (vS < .85 ? vec3(.9,.95,1.) : uB); gl_FragColor = vec4(c*a*uAmt*(.35+uOD*1.1), 1.); }`},{reflect:!1,order:6}),{len:r,amt:a}}function Hx(s,e){let t=new Nt(new Xt(1,1),{i0:4},e,!1),i=new ct(8);for(let a=0;a<e;a++)t.set("i0",a,i.next(),i.next(),i.next(),i.next());t.n=e,t.commit();let n={uTint:{value:new pe},uAir:{value:new lt},uRing:{value:0}};return{mesh:Ye(s,t.geo,{uniforms:n,transparent:!0,depthWrite:!1,side:pt,vs:`attribute vec4 i0; uniform vec4 uAir; varying vec2 vU; varying float vA;
      void main(){ vU = uv*2.-1.; float z = mod(i0.z*130. + uDist*.85, 130.) - 122., k = .6 + i0.w*.8;
        vec3 w = vec3(mod(i0.x*90. + uTime*uAir.z*k, 90.) - 45. + sin(uTime*1.1 + i0.w*40.)*.6, mod(i0.y*26. - uTime*uAir.y*k, 26.), z);
        w.x += (w.x < 0. ? -6.2 : 6.2)*smoothstep(8.,0.,abs(w.x));           // keep the racing line clear
        vA = smoothstep(122.,70.,-z)*smoothstep(-2.,10.,-z)*smoothstep(0.,2.,w.y)*smoothstep(26.,20.,w.y);
        vec3 e = normalize(cross(vec3(0.,1.,0.), cameraPosition - w)); float sz = max(uAir.x*k, -z*.0022);
        gl_Position = place(w + e*position.x*sz*2. + vec3(0.,position.y*sz*2.,0.)); }`,fs:`varying vec2 vU; varying float vA; uniform vec3 uTint; uniform vec4 uAir; uniform float uRing;
      void main(){ float r = length(vU), a = mix(smoothstep(1.,.2,r), smoothstep(.3,.1,abs(r-.7)) + .15*step(r,.7), uRing); gl_FragColor = vec4(uTint, a*vA*uAir.w*(1.-uOD*.5)); }`},{reflect:!1,order:6}),u:n}}var Gx=`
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
  }`,Vx=$f+`
  attribute vec4 iPos, iInfo; attribute vec3 iSize; varying vec3 vP, vS, vN; varying vec4 vI;
  void main(){ float sz = scroll(iPos.z), thin = iInfo.x > .5 && iInfo.x < 1.5 ? max(0., -sz)*.0034 : 0.;
    vec3 size = max(iSize, vec3(thin)); vI = iInfo; vI.z = min(1., (min(iSize.x, iSize.y) + .02)/max(min(size.x, size.y), .01)); // thin lights keep at least a pixel of width, dimmed to match
    vP = position; vS = size; vN = normal; float a = iPos.w, c = cos(a), s = sin(a);
    vec3 q = position*size; q.xy = mat2(c,s,-s,c)*q.xy;
    gl_Position = place(vec3(iPos.xy, 0.) + vec3(q.xy, q.z + sz)); }`;function Gl(s,e,t){let i=new Nt(kx,{iPos:4,iSize:3,iInfo:4},t.length,!1);t.forEach((n,r)=>{i.set("iPos",r,n[0],n[1],n[2],n[3]),i.set("iSize",r,n[4],n[5],n[6]),i.set("iInfo",r,n[7],n[8],0,0)}),i.n=t.length,i.commit(),Ye(s,i.geo,{uniforms:{uLoop:{value:e}},vs:Vx,fs:Gx},{order:1})}var Wx={vs:$f+`attribute vec4 iPos, iInfo; attribute vec3 iSize, bary; varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vB = bary; vSeed = iInfo.y; vH = position.y; float t = iPos.w + uTime*iInfo.z, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
      vec3 q = position*iSize; q.xz = m*q.xz; float k = iInfo.w, ck = cos(k), sk = sin(k); q.xy = mat2(ck,sk,-sk,ck)*q.xy;
      vN = normal; vN.xz = m*vN.xz; gl_Position = place(vec3(iPos.x, iPos.y + sin(uTime*.7 + iInfo.y*30.)*.6, scroll(iPos.z)) + q); }`,fs:`varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vec3 tint = vSeed < .4 ? uA : (vSeed < .75 ? uB : uC); vec3 w = fwidth(vB); vec3 l = smoothstep(vec3(0.), w*1.6 + .012, vB);
      float e = mix(.3, 1. - min(l.x, min(l.y, l.z)), near(40., 130.)); float li = .5 + .5*dot(normalize(vN), normalize(vec3(.5,.7,.6)));
      vec3 c = tint*(.05 + .42*li*li*li) + uC*.07*(1.-li) + mix(tint,vec3(1.),.35)*e*1.2 + tint*smoothstep(.5,0.,abs(vH))*.12*(1.+uBeat*.3);
      c = mix(vec3(dot(c, vec3(.3,.5,.2))), c, .65)*.45; gl_FragColor = vec4(fog(c, 255.), 1.); }`},Gf={meridian(s){let e=new ct(11),t=640,i=[];for(let n=0;n<210;n++){let r=n%2?1:-1,a=e.weighted([[0,3],[1,3],[2,2]]),o=e.range(6,13),l=e.range(8,20),c=[e.range(8,26),e.range(22,58),e.range(50,125)][a],h=r*([e.range(17,24),e.range(34,52),e.range(66,120)][a]+o/2),u=n/210*t+e.range(-6,6),d=e.next();i.push([h,c/2,u,0,o,c,l,0,d]),a&&e.chance(.35)&&i.push([h,c+3.5,u,0,.35,7,.35,1,d]),a<2&&e.chance(.4)&&i.push([h-r*(o/2+.5),c*e.range(.4,.75),u,0,.7,c*.3,2.6,2,e.next()])}for(let n=0;n<t;n+=160)for(let[r,a,o,l,c]of[[-10.5,5.5,.16,.45,12],[10.5,5.5,-.16,.45,12],[0,11.6,0,18.4,.45],[0,12.6,0,13,.16]])i.push([r,a,n,o,l,c,.5,1,n%320?.1:.6]);for(let n=0;n<t;n+=16)for(let r of[-1,1])i.push([r*8.2,.9,n,0,.12,1.8,.12,1,n%64?.1:.6]);Gl(s,t,i)},hexcore(s){let e=new ct(23),t=480,i=[],n=15;for(let r=0;r<t;r+=24){let a=r%96===0;for(let o=0;o<6;o++){let l=o*Math.PI/3+Math.PI/2,c=Math.cos(l)*n,h=5.5+Math.sin(l)*n;if(i.push([c,h,r,l+Math.PI/2,n*1.16,a?.34:.16,a?.6:.2,1,a?.6:.1]),o!==3){for(let u=-1;u<=1;u++)if(e.chance(.8)){let d=l+Math.PI/2;i.push([c*1.1+Math.cos(d)*u*5.6,h+Math.sin(l)*1.5+Math.sin(d)*u*5.6,r+12,d,5.2,e.range(.5,2),21,3,e.next()])}}}}for(let r=0;r<t;r+=12)for(let a of[-1,1])i.push([a*8.4,.35,r,0,.3,.7,5,1,r%48?.9:.6]);Gl(s,t,i)},prism(s){let e=new ct(31),t=600,i=190,n=new Nt(Vi(new qt(1)),{iPos:4,iSize:3,iInfo:4},i,!1);for(let a=0;a<i;a++){let o=a%2?1:-1,l=e.chance(.3),c=l?e.range(4,10):e.range(.7,2.6),h=c*e.range(1.8,4.2),u=!l&&e.chance(.35);n.set("iPos",a,o*(l?e.range(26,95):e.range(11,40)),u?e.range(9,30):h*e.range(.25,.8),a/i*t,e.next()*6),n.set("iSize",a,c,h,c),n.set("iInfo",a,0,e.next(),u?e.range(-.8,.8):0,e.range(-.35,.35))}n.n=i,n.commit(),Ye(s,n.geo,{uniforms:{uLoop:{value:t}},...Wx},{order:1});let r=[];for(let a=0;a<t;a+=150)for(let o of[-1,1])r.push([o*6.3,8.2,a,o*.65,.3,19,.3,1,.1],[o*4.6,14,a+3,o*.65,.14,12,.14,1,.6]);for(let a=0;a<t;a+=15)for(let o of[-1,1])r.push([o*7.6,.5,a,.78,.42,.42,.42,1,.9]);Gl(s,t,r)},blackline(s){let e=new ct(47),t=600,i=[];for(let n=0;n<150;n++){let r=n%2?1:-1,a=e.range(10,80),o=e.range(1.2,3);i.push([r*e.range(13,80),a/2-2,n/150*t,e.chance(.2)?r*.3:0,o,a,e.range(8,26),3,e.chance(.07)?.6:.1])}for(let n=0;n<t;n+=50){let r=n%200===0,a=r?12:10,o=r?.6:.1;i.push([-a,7,n,0,.14,14,.14,1,o],[a,7,n,0,.14,14,.14,1,o],[0,14,n,0,a*2,.14,.14,1,o])}Gl(s,t,i)},...Hf},Wl=class{constructor(e){this.scene=e,this.sky=Fx(e),this.floor=Bx(e),this.streaks=zx(e,160),this.air=Hx(e,420),this.groups={},this.id=null,this.target=Vl("meridian"),this.curveT=0;for(let t in Gf){let i=this.groups[t]=new Qi;Gf[t](i),i.visible=!1,e.add(i)}}set(e){if(this.id===e)return;this.id&&(this.groups[this.id].visible=!1),this.id=e,this.groups[e].visible=!0,this.target=Vl(e);let t=Kh[e],i=t.air;this.sky.value=t.sky,this.floor.u.uStyle.value=t.sky,t.sun&&(Oe.uSun.value.set(...t.sun[0]).normalize(),Oe.uSunC.value.setRGB(...t.sun[1]),Oe.uAmb.value.setRGB(...t.sun[2])),this.air.mesh.visible=!!i,i&&(this.air.u.uTint.value.setRGB(...i.color),this.air.u.uAir.value.set(i.size,i.fall,i.drift,i.alpha),this.air.u.uRing.value=i.ring||0),this.snap()}snap(){for(let[e,t]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]])Oe[e].value.copy(this.target[t])}update(e,{od:t,odPal:i,speed:n,playerX:r,curve:a,bend:o=1}){for(let[h,u]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]]){let d=Oe[h].value,f=this.target[u],p=1-Math.exp(-e*(t>.5?9:2.5));i&&t>.02?(Vf.copy(f).lerp(i[u],Math.min(1,t*1.1)),d.lerp(Vf,p)):d.lerp(f,p)}this.curveT+=e*.12*a*(.7+o*.3);let l=Oe.uCurve.value,c=this.curveT;l.x=Qe(l.x,(Math.sin(c*2.1)+Math.sin(c*1.27+1))*22e-5*a*o,2,e),l.y=Qe(l.y,(-16e-5+Math.sin(c*1.7)*13e-5*o)*a,2,e),this.floor.u.uPlayer.value=r,this.streaks.len.value=2+n*9+t*12,this.streaks.amt.value=Math.max(0,n*.8-.15)+t*.7}},Vf=new pe;var $x=2.72,qx=5.6,Xx=5.3,Yx=2.85,Zh=330,Jh=(s="")=>`varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow, uX;
  void main(){ vU = position.xy; vec3 w = vec3(uX, ${Xx.toFixed(2)}, uZ) + (position*vec3(${$x}, ${qx}, 1.)${s})*uGrow; vW = w; gl_Position = place(w); }`,$l=class{constructor(e){let t=()=>({value:new pe});this.sides=[-1,1].map(n=>{let r={uZ:{value:0},uGrow:{value:0},uOn:{value:0},uX:{value:n*Yx},uK:{value:0},uPA:t(),uPB:t(),uPC:t(),uPF:t(),uTint:t()},a=Ye(e,new ta(1,48),{uniforms:r,depthWrite:!1,vs:Jh(),fs:`varying vec2 vU; varying vec3 vW; uniform float uK, uOn; uniform vec3 uPA, uPB, uPC, uPF, uTint; ${zl}
          void main(){ float r = length(vU); vec3 d = normalize(vec3(vU.x*.55, vU.y*.42 + .22, -1.)); d.xy += vU*.04*sin(r*9. - uTime*2.)*smoothstep(.35,1.,r);
            vec3 c = sky(normalize(d), uK, uPA, uPB, uPC, uPF)*1.2 + uTint*(pow(r,5.)*.6 + .04);
            gl_FragColor = vec4(c*(.72 + .28*uOn), 1.); }`},{reflect:!1,order:1.5}),o=Ye(e,new Et(1,.07,8,72),{uniforms:r,vs:Jh(),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float a = atan(vU.y, vU.x), s = smoothstep(.1,.2,abs(fract(a*1.9099 + uTime*.35) - .5)); gl_FragColor = vec4(mix(uTint, vec3(1.), .35)*(.7 + s*.6 + uOn*.7), 1.); }`}),l=Ye(e,new Xt(2,2),{uniforms:r,...Ot,vs:Jh(" + vec3(position.xy*vec2(1.7, 2.2), 0.)"),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float r = length(vU*vec2(1.62,1.54)), a = exp(-abs(r-1.)*5.)*step(1.,r)*smoothstep(1.55,1.1,r); gl_FragColor = vec4(uTint*a*(.22+.3*uOn)*arrive(), 1.); }`},{reflect:!1,order:5});return{u:r,meshes:[a,o,l]}});let i=this.frame={uZ:{value:0},uGrow:{value:0},uX:{value:0},uTint:t(),uTint2:t()};this.sides.push({u:null,meshes:[Ye(e,new Et(1,.035,6,96),{uniforms:i,vs:"varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow; void main(){ vU = position.xy; vec3 w = vec3(0., 5., uZ) + position*vec3(9.6, 10.4, 12.)*uGrow; vW = w; gl_Position = place(w); }",fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint, uTint2;
        void main(){ gl_FragColor = vec4(mix(uFog, mix(mix(uTint, uTint2, smoothstep(-.35,.35,vU.x)), vec3(1.), .12)*.95, arrive()), 1.); }`},{reflect:!1})]}),this.show(!1)}show(e){for(let t of this.sides)for(let i of t.meshes)i.visible=e,i.userData.mirror&&(i.userData.mirror.visible=e&&this.reflect!==!1)}update(e,t,i,n){let r=e?e.s-t:1e9,a=r>-2&&r<Zh;if(this.show(a),!a)return;let o=this.frame;o.uZ.value=-r,o.uGrow.value=Math.min(1,(Zh-r)/60),o.uTint.value.set(i(e.worlds[0]).tint),o.uTint2.value.set(i(e.worlds[1]).tint),this.sides.forEach(({u:l},c)=>{if(!l)return;let h=i(e.worlds[c]);l.uZ.value=-r,l.uGrow.value=Math.min(1,(Zh-r)/60),l.uK.value=h.sky,l.uTint.value.set(h.tint),l.uOn.value+=((n===c?1:0)-l.uOn.value)*.18,l.uPA.value.copy(h.a),l.uPB.value.copy(h.b),l.uPC.value.copy(h.c),l.uPF.value.copy(h.fog)})}};function Vn(s,e=!1){let t=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new _t;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=qf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let p=qf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function qf(s){let e,t,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new kt(a,t,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let y=h.getComponent(d,p);o.setComponent(d+u,p,y)}}else a.set(h.array,l);l+=h.count*t}return n!==void 0&&(o.gpuType=n),o}var Kx={magnet:()=>new Et(.46,.17,5,12,Math.PI*1.2).rotateZ(-Math.PI*.1+Math.PI),double:()=>Vn([new qt(.36).translate(-.3,0,0),new qt(.36).translate(.3,0,0)]),warp:()=>Vn([new xi(.42,.5,6).translate(0,.25,0).rotateX(Math.PI),new xi(.42,.5,6).translate(0,.25,0)].map(s=>s.toNonIndexed())).translate(0,0,0),barrier:()=>new ia(.5),charge:()=>new qt(.4).scale(.6,1.5,.6),repair:()=>Vn([new $t(.75,.24,.24),new $t(.24,.75,.24)].map(s=>s.toNonIndexed()))},Xf={meridian:[0,"#3a2a6a","#ffd28a"],coast:[1,"#b0703c","#ffb35a"],reef:[2,"#e0607a","#ffd6a8"],dune:[3,"#b98a50","#4a2e14"],frost:[4,"#86bde6","#e4f6ff"],candy:[5,"#fff0f6","#ff3b7a"],haunt:[6,"#9aa0aa","#78d850"],caldera:[7,"#2a1410","#ff6a1a"],canopy:[8,"#9a9870","#5fb02a"],cloud:[9,"#e6ecf6","#ffc94a"],lunar:[10,"#c0c6d4","#ffcf6a"],sakura:[11,"#8e1c26","#ffcc55"],rust:[12,"#7a3a1a","#ffcc22"],hexcore:[13,"#2a2050","#ffd45c"],prism:[14,"#7a5ad0","#ff8ad8"],blackline:[15,"#c8cfe0","#ffffff"],storm:[16,"#3a4258","#ffe14a"],savanna:[17,"#a8642a","#f0c060"],vapor:[18,"#d8c8e8","#ff8ee0"],swamp:[19,"#3c4a22","#9dff3a"]},te=(s,e,t=0,i=0,n=0,r=0,a=0)=>{s=s.index?s.toNonIndexed():s,s.rotateX(r),s.rotateZ(a),s.translate(t,i,n),s.setAttribute("tone",new Ke(new Float32Array(s.attributes.position.count).fill(e),1));for(let o of Object.keys(s.attributes))["position","normal","tone"].includes(o)||s.deleteAttribute(o);return s},mt=(s,e,t)=>new $t(s,e,t),bi=(s,e,t,i=10)=>new vi(s,e,t,i),Mi=(s,e,t=10)=>new xi(s,e,t),li=(s,e=1)=>new Li(s,e),ql={meridian:()=>[te(mt(.7,.3,.7),0,0,.15),te(mt(.07,1.5,.07),0,.15,1.05),te(li(.12),2,.15,1.85),te(mt(.5,.2,.05),2,-.1,.5,.36)],coast:()=>[te(bi(.04,.04,1.2),3,0,.6),te(Mi(.8,.4,12),1,0,1.3),te(Mi(.81,.36,12),3,0,1.27)],reef:()=>[te(Mi(.16,1.1,6),1,0,.5,0,0,.35),te(Mi(.14,.9,6),1,.25,.4,.15,0,-.4),te(Mi(.12,.7,6),1,-.3,.3,-.1,.3,.6),te(li(.1,0),2,.1,1.02)],dune:()=>[te(new xi(.75,.9,4).rotateY(Math.PI/4),0,0,.45),te(new xi(.18,.22,4).rotateY(Math.PI/4),2,0,.82)],frost:()=>[te(mt(1.06,.22,1.06),3,0,.05),te(li(.45,1).scale(1.1,.5,1),3,.1,.15),...[-.35,-.05,.3].map((s,e)=>te(Mi(.07,.4+e*.12,5),3,s,-.2-e*.06,.52,Math.PI))],candy:()=>[te(new Di(.42,12,6,0,Math.PI*2,0,Math.PI/2).scale(1,1.3,1),1),te(li(.13),2,0,.62),te(bi(.015,.015,.3,4),4,.05,.85,0,0,-.3)],haunt:()=>[te(new vi(.42,.42,.22,14,1,!1,-Math.PI/2,Math.PI),0,0,0,0,Math.PI/2,0),te(mt(.84,.3,.22),0,0,0),te(mt(.07,.6,.07),1,0,.75),te(mt(.34,.07,.07),1,0,.88)],caldera:()=>[te(Mi(.22,1,5),0,-.25,.5,0,0,.25),te(Mi(.26,1.3,5),0,.15,.62,.1,0,-.15),te(Mi(.18,.7,5),0,.35,.35,-.2,.2,-.5),te(li(.1,0),2,.02,1.25),te(li(.08,0),2,-.38,.96)],canopy:()=>[te(li(.45,0),1,-.15,.3),te(li(.35,0),1,.25,.42,.1),te(li(.3,0),1,0,.7,-.1),te(Mi(.04,.9,4),1,.4,-.2,.52,Math.PI)],cloud:()=>[te(new Di(.45,14,6,0,Math.PI*2,0,Math.PI/2),1),te(bi(.02,.02,.5,4),1,0,.6),te(li(.07),2,0,.88)],lunar:()=>[te(bi(.05,.05,.6),0,0,.3),te(Mi(.5,.22,14),0,0,.72,0,Math.PI+.5),te(bi(.02,.02,.4,4),4,0,.8,.05,.5),te(li(.06),2,0,.95,.15)],sakura:()=>[te(new xi(.8,.32,4).rotateY(Math.PI/4),4,0,.16),te(mt(.5,.25,.5),0,0,.42),te(new xi(.6,.26,4).rotateY(Math.PI/4),4,0,.66),te(bi(.03,.03,.4,4),1,0,.95),te(li(.07),2,0,1.17)],rust:()=>[te(bi(.22,.26,.18),4,0,.09),te(bi(.18,.18,.3,10),2,0,.33),te(new Di(.18,10,5,0,Math.PI*2,0,Math.PI/2),2,0,.48),te(mt(.06,.06,.06),4,0,.66)],hexcore:()=>[te(bi(.34,.4,.3,6),0,0,.15),te(new Et(.28,.04,4,6),2,0,.45,0,Math.PI/2),te(bi(.12,.12,.5,6),2,0,.55)],prism:()=>[te(new qt(.3).scale(.8,2.4,.8),2,0,.6),te(new qt(.2).scale(.8,2,.8),1,.3,.3,.1,0,-.5),te(new qt(.18).scale(.8,2,.8),1,-.3,.25,-.1,0,.5)],blackline:()=>[te(mt(1.02,.06,1.02),3,0,.03),te(mt(.04,.5,.04),3,0,.3)],storm:()=>[te(bi(.04,.06,1.3,6),0,0,.65),te(li(.16,1),2,0,1.4),te(new Et(.22,.025,4,12),2,0,1,0,Math.PI/2)],savanna:()=>[te(bi(.38,.38,.25,12),0,0,.12),te(Mi(.7,.7,12),1,0,.6),te(bi(.02,.02,.3,4),4,0,1.05)],vapor:()=>[te(mt(.45,.2,.45),0,0,.1),te(bi(.12,.14,.25,8),0,0,.32),te(li(.3,2).scale(.9,1.1,1),0,0,.7),te(mt(.5,.08,.06),4,0,.72,.28),te(new Di(.31,10,5,0,Math.PI*2,0,Math.PI/2.4),1,0,.75,-.03)],swamp:()=>[te(bi(.32,.32,.7,12),0,0,.35),te(new Et(.32,.03,4,14),1,0,.2,0,Math.PI/2),te(new Et(.32,.03,4,14),1,0,.55,0,Math.PI/2),te(new Di(.3,12,4,0,Math.PI*2,0,Math.PI/2).scale(1,.35,1),2,0,.7),te(Mi(.07,.45,6),2,.2,.35,.3,Math.PI)]},us=(s,e)=>new Di(s,12,4,0,Math.PI*2,0,Math.PI/2).scale(1,e/s,1),jh=s=>new vi(s,s,.02,16),Wi=(s,e)=>Array.from({length:s},(t,i)=>e(i,i/s*Math.PI*2)),Yf={meridian:()=>[te(mt(1.08,.02,.06),2,0,.01,.52),te(mt(1.08,.02,.06),2,0,.01,-.52)],coast:()=>Wi(7,(s,e)=>te(us(.16+s%3*.05,.07),3,Math.cos(e)*.55,0,Math.sin(e)*.55)),reef:()=>[...Wi(5,(s,e)=>te(Mi(.07,.35+s%2*.2,5),1,Math.cos(e)*.58,.15,Math.sin(e)*.58)),...Wi(4,(s,e)=>te(li(.05,0),2,Math.cos(e+.5)*.5,.5+s*.25,Math.sin(e+.5)*.5))],dune:()=>[te(us(.62,.32).scale(1,1,.6),0,-.3,0,.15),te(us(.5,.22).scale(1,1,.7),0,.35,0,-.2)],frost:()=>[te(us(.6,.35).scale(1,1,.7),3,-.2,0,.3),te(us(.45,.25),3,.4,0,-.25),te(us(.3,.18),3,-.45,0,-.4)],candy:()=>Wi(14,(s,e)=>te(mt(.12,.04,.04),s%2?1:2,Math.cos(e*3.1)*(.35+s%4*.08),.02,Math.sin(e*2.3)*.6,0,e)),haunt:()=>[te(new Et(.62,.05,4,18),2,0,.03,0,Math.PI/2),...Wi(5,(s,e)=>te(mt(.16,.1+s%2*.08,.14),0,Math.cos(e)*.62,.05,Math.sin(e)*.62,e,0))],caldera:()=>[te(jh(.7).scale(1,1,.75),2,0,.01),...Wi(6,(s,e)=>te(Mi(.1,.22,5),0,Math.cos(e)*.68,.1,Math.sin(e)*.52))],canopy:()=>Wi(5,(s,e)=>te(new Et(.3,.035,4,8,Math.PI),1,Math.cos(e)*.5,0,Math.sin(e)*.5,0,0).rotateY(e)),cloud:()=>Wi(6,(s,e)=>te(li(.2+s%2*.08,1),3,Math.cos(e)*.55,.05,Math.sin(e)*.55)),lunar:()=>[te(new Et(.66,.08,4,20),0,0,.02,0,Math.PI/2),...Wi(4,(s,e)=>te(li(.07,0),0,Math.cos(e+1)*.8,.03,Math.sin(e+1)*.8))],sakura:()=>Wi(12,(s,e)=>te(us(.07,.015).scale(1.6,1,1),s%3?3:1,Math.cos(e*2.7)*(.3+s%3*.13),.01,Math.sin(e*1.9)*.6)),rust:()=>[te(mt(.4,.06,.25),4,-.45,.08,.35,0,.3),te(mt(.3,.05,.3),0,.5,.06,-.3,0,-.25),te(bi(.06,.06,.5,6),0,.3,.05,.5,0,Math.PI/2)],hexcore:()=>[te(new Et(.62,.03,4,6),2,0,.02,0,Math.PI/2),te(new Et(.45,.025,4,6),2,0,.02,0,Math.PI/2)],prism:()=>Wi(5,(s,e)=>te(new qt(.12).scale(.7,2.4,.7),2,Math.cos(e)*.62,.15,Math.sin(e)*.62,.3*Math.cos(e),.3*Math.sin(e))),blackline:()=>[te(mt(1.12,.01,.02),3,0,.005,.56),te(mt(1.12,.01,.02),3,0,.005,-.56),te(mt(.02,.01,1.12),3,.56,.005),te(mt(.02,.01,1.12),3,-.56,.005)],storm:()=>[te(jh(.75).scale(1,1,.8),4,0,.01),te(new Et(.7,.02,4,20),2,0,.02,0,Math.PI/2)],savanna:()=>Wi(6,(s,e)=>te(Mi(.09,.35+s%3*.12,4),1,Math.cos(e)*.6,.15,Math.sin(e)*.6,.2*Math.sin(e),.2*Math.cos(e))),vapor:()=>[te(mt(1.12,.12,1.12),3,0,.06),te(mt(1.16,.04,1.16),1,0,.12)],swamp:()=>[te(jh(.72).scale(1,1,.8),2,0,.01),...Wi(3,(s,e)=>te(us(.08,.06),2,Math.cos(e)*.45,.02,Math.sin(e)*.4))]},Kf=s=>{let e=Vn((Yf[s]||Yf.meridian)());return e.computeVertexNormals(),e},Zf=s=>{let e=(ql[s]||ql.meridian)(),t=[];for(let n of[-1,1]){t.push(te(mt(1,7.6,1),0,n*6.7,3.8),...[1.2,3.4,5.6].map(r=>te(mt(1.14,.2,1.14),2,n*6.7,r)));for(let r of e)t.push(r.clone().scale(1.7,1.7,1.7).translate(n*6.7,8.5,0))}t.push(te(mt(14.6,1.1,1.2),0,0,8),te(mt(13.4,.14,1.26),2,0,7.4),te(mt(12.4,1.7,.12),5,0,6.1));let i=Vn(t);return i.computeVertexNormals(),i},Jf=s=>{let e=Vn((ql[s]||ql.meridian)());return e.computeVertexNormals(),e},ks=`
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
`,jf=`
  attribute vec4 iPos; attribute vec4 iSize; varying vec3 vP, vS, vN; varying float vKind;
  void main(){ vP = position; vS = iSize.xyz; vN = normal; vKind = iSize.w;
    gl_Position = place(iPos.xyz + vec3(0., iSize.y*.5, -iSize.z*.5) + position*iSize.xyz); }`,Qh={orb:()=>new Li(.36,1),shard:()=>new qt(.42).scale(.72,1.25,.72),cube:()=>new $t(.5,.5,.5).rotateX(.615).rotateZ(Math.PI/4),halo:()=>new Et(.34,.085,4,6),delta:()=>new na(.5),star:()=>{let s=new Li(.2,0).attributes.position,e=[];for(let i=0;i<s.count;i+=3){let n=[0,1,2].map(a=>new k().fromBufferAttribute(s,i+a)),r=n[0].clone().add(n[1]).add(n[2]).normalize().multiplyScalar(.52);for(let a=0;a<3;a++)e.push(...n[a],...n[(a+1)%3],...r)}let t=new _t;return t.setAttribute("position",new Ke(e,3)),t}},Xl=class{constructor(e){this.skinU={uSkin:{value:0},uBody:{value:new pe},uTrim:{value:new pe}},this.setSkin("meridian");let t=new $t(1,1,1),i={iPos:4,iSize:4};this.solid=new Nt(t,i,120),Ye(e,this.solid.geo,{uniforms:this.skinU,vs:jf,fs:ks+`varying vec3 vP, vS, vN; varying float vKind;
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
        }`}),this.field=new Nt(t,i,120),Ye(e,this.field.geo,{uniforms:this.skinU,transparent:!0,depthWrite:!1,side:pt,vs:jf,fs:ks+`varying vec3 vP, vS, vN; varying float vKind;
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
        }`},{order:4}),this.ball=new Nt(Vi(new Li(1,0)),{iPos:4,iSpin:4},40),Ye(e,this.ball.geo,{uniforms:this.skinU,vs:`attribute vec4 iPos, iSpin; attribute vec3 bary; varying vec3 vB, vN; varying float vK;
        void main(){ vB = bary; vK = iSpin.w; float a = iSpin.y, c = cos(a), s = sin(a); mat2 m = mat2(c,s,-s,c);
          vec3 q = position; q.yz = m*q.yz; vN = normal; vN.yz = m*vN.yz; q *= iSpin.x;
          if(iSpin.w > .5){ q.xy += position.xy*.0; } gl_Position = place(iPos.xyz + q); }`,fs:ks+`varying vec3 vB, vN; varying float vK;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.22,.0,length(vB-.3333));
          vec3 sk = mix(uBody*.75, skin(normalize(vN).xy*2.2 + normalize(vN).zz, 1. + normalize(vN).y, 2.), nr);
          vec3 c = mix(sk*(.3 + (.5+.5*n.y)*.5), HOT*.4, .2) + mix(HOT,vec3(1.),.3)*e*2.0 + HOT*core*(1.+uBeat*.3)*1.2*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mover=new Nt(Vi(new qt(1)),{iPos:4},24),Ye(e,this.mover.geo,{uniforms:this.skinU,vs:`attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
        void main(){ vB = bary; float t = uTime*3.4 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*vec3(1.18,1.36,1.18); q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:ks+`varying vec3 vB, vN;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.25,.0,length(vB-.3333));
          vec3 sk = mix(uBody*.75, skin(normalize(vN).xy*2. + normalize(vN).zz, 1. + normalize(vN).y, 2.), nr);
          vec3 c = mix(sk*(.3 + (.5+.5*n.y)*.5), HOT*.45, .22) + mix(HOT,vec3(1.),.25)*e*2.2 + HOT*core*(1.+uBeat*.3)*1.4*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mark=new Nt(new Xt(1,1,1,24).rotateX(-Math.PI/2),i,240),Ye(e,this.mark.geo,{uniforms:this.skinU,...Ot,vs:`attribute vec4 iPos, iSize; varying vec2 vP, vS; varying vec2 vK;
        void main(){ vP = position.xz*iSize.xz; vS = iSize.xz*.5; vK = vec2(iSize.w, iPos.w); gl_Position = place(vec3(iPos.x,.03,iPos.z) + position*vec3(iSize.x,1.,iSize.z)); }`,fs:ks+`varying vec2 vP, vS; varying vec2 vK;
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
          gl_FragColor = vec4(charged(c)*a*exp(-vDepth*vDepth/62500.), 1.); }`},{reflect:!1,order:3}),this.core=new Nt(Vi(Qh.orb()),{iPos:4,iLook:4},260),this.coreMesh=Ye(e,this.core.geo,this.coreSpec={vs:`attribute vec4 iPos, iLook; attribute vec3 bary; varying vec3 vB, vN; varying vec4 vL;
        void main(){ vB = bary; vL = iLook; float t = uTime*2.6 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*iLook.x; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:`varying vec3 vB, vN; varying vec4 vL;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float nr = near(35., 110.), e = mix(.35, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 tint = vL.y > 1.5 ? vec3(1.,.70,.12) : mix(vec3(.06,.72,1.), vec3(1.,.14,.62), vL.y); tint = mix(tint, vec3(1.,.97,1.), uOD*.6);
          float f = mix(.75, .5+.5*normalize(vN).z, nr); vec3 c = tint*(.12 + f*f*.6) + mix(tint,vec3(1.),.25)*e*.6 + vec3(.12)*pow(max(f,0.),6.)*nr;
          gl_FragColor = vec4(fog(c*mix(.55, 1., near(60., 200.)), 290.), 1.); }`}),this.halo=new Nt(new Xt(1,1),{iPos:4,iLook:4},260),Ye(e,this.halo.geo,{...Ot,side:pt,vs:`attribute vec4 iPos, iLook; varying vec2 vU; varying vec4 vL;
        void main(){ vU = uv*2.-1.; vL = iLook; gl_Position = place(iPos.xyz + vec3(position.xy*iLook.x*(2.1+uBeat*.2), .0)); }`,fs:`varying vec2 vU; varying vec4 vL;
        void main(){ float r = length(vU); float a = exp(-r*r*5.)*.20*near(60., 200.);
          if(vL.y > .5){ float an = atan(vU.y,vU.x)+uTime*1.5; a += smoothstep(.07,.0,abs(r-.72))*step(.3,fract(an*.955))*1.1; }
          vec3 tint = vL.y > 1.5 ? vec3(1.,.72,.15) : mix(vec3(.1,.75,1.), vec3(1.,.2,.8), vL.y); gl_FragColor = vec4(tint*a*smoothstep(1.,.8,r)*exp(-vDepth*vDepth/62500.)*(1.+uOD*.5), 1.); }`},{order:5}),this.pow=[...kr,"repair"].map(n=>{let r=Kx[n](),a=new Nt(Vi(r.index?r.toNonIndexed():r),{iPos:4},8);return Ye(e,a.geo,{uniforms:{uPc:{value:new pe(n==="repair"?"#5dff8a":fi[n].tint)}},vs:`attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
          void main(){ vB = bary; float t = uTime*2.2 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
            vec3 q = position*1.25; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:`uniform vec3 uPc; varying vec3 vB, vN;
          void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), f = .5+.5*normalize(vN).z;
            vec3 c = uPc*(.25 + f*.7) + mix(uPc, vec3(1.), .5)*e*(1.4 + .6*sin(uTime*8.)) + vec3(.2)*pow(f, 8.);
            gl_FragColor = vec4(fog(c, 300.), 1.); }`},{reflect:!1,order:3}),a}),this.cage=new Nt(new Xt(1,1),{iPos:4,iCol:4},24),Ye(e,this.cage.geo,{...Ot,side:pt,vs:`attribute vec4 iPos, iCol; varying vec2 vU; varying vec4 vC;
        void main(){ vU = uv*2.-1.; vC = iCol; gl_Position = place(iPos.xyz + vec3(position.xy*iPos.w, 0.)); }`,fs:`varying vec2 vU; varying vec4 vC;
        void main(){ float r = length(vU), an = atan(vU.y, vU.x);
          float ring = smoothstep(.05, .0, abs(r - .78))*step(.45, fract(an*1.273 + uTime*.9)) + smoothstep(.035, .0, abs(r - .62))*step(.5, fract(-an*.955 + uTime*1.4))*.8;
          float a = (exp(-r*r*4.)*.35 + ring*1.3)*smoothstep(1., .85, r)*(.85 + .15*sin(uTime*10.));
          gl_FragColor = vec4(vC.rgb*a*exp(-vDepth*vDepth/62500.), 1.); }`},{order:5}),this.powC=kr.map(n=>new pe(fi[n].tint)),this.repC=new pe("#5dff8a"),this.top=new Nt(Jf("meridian"),{iPos:4,iSize:4},120),this.foot=new Nt(Kf("meridian"),{iPos:4,iSize:4},120);for(let n of[this.top,this.foot])Ye(e,n.geo,{uniforms:this.skinU,vs:`uniform float uSkin; attribute vec4 iPos, iSize; attribute float tone; varying vec3 vN; varying float vT, vY;
        void main(){ vN = normal; vT = tone; vY = position.y; vec3 p = position; float t = uTime + iPos.x*.7 + iPos.z*.13, k = iPos.w;
          // each world's toppers move in their own way (k = 1 for toppers, 0 for footings)
          if(k > .5){
            if(abs(uSkin - 5.) < .5){ float j = sin(t*7.); p.xz *= 1. + .1*j; p.y *= 1. - .12*j; }                                  // jelly
            else if(abs(uSkin - 6.) < .5) p.y += .15 + .12*sin(t*2.2);                                                                // a ghostly float
            else if(abs(uSkin - 9.) < .5 || abs(uSkin - 2.) < .5) p.y += .08*sin(t*1.7);                                            // bobbing
            else if(abs(uSkin - 14.) < .5 || abs(uSkin - 13.) < .5 || abs(uSkin - 10.) < .5){ float a = t*.9, c = cos(a), s = sin(a); p.xz = mat2(c,s,-s,c)*p.xz; } // turning
            else if(abs(uSkin - 8.) < .5 || abs(uSkin - 17.) < .5) p.x += p.y*.08*sin(t*1.3);                                       // swaying in the wind
          }
          gl_Position = place(iPos.xyz + p*iSize.xyz); }`,fs:ks+`varying vec3 vN; varying float vT, vY;
        void main(){ vec3 n = normalize(vN); float l = .45 + .55*max(0., dot(n, normalize(vec3(.3,.9,.5)))), nr = near(30., 200.);
          vec3 base = vT < .5 ? uBody : vT < 1.5 ? uTrim : vT < 2.5 ? uTrim : vT < 3.5 ? vec3(.95) : vec3(.03,.03,.04);
          vec3 c = base*l*.95 + (vT > 1.5 && vT < 2.5 ? uTrim*(1.3 + uBeat*.6) : vec3(0.)) + HOT*.12*smoothstep(.15,.0,vY)*nr;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`});this.gateU={uGateZ:{value:0}},this.gate=Ye(e,Zf("meridian"),{uniforms:{...this.skinU,...this.gateU},vs:"uniform float uGateZ; attribute float tone; varying vec3 vN, vQ; varying float vT; void main(){ vN = normal; vT = tone; vQ = position; gl_Position = place(position + vec3(0., 0., uGateZ)); }",fs:ks+`varying vec3 vN, vQ; varying float vT;
        void main(){ vec3 n = normalize(vN); float l = .45 + .55*max(0., dot(n, normalize(vec3(.3,.9,.5))));
          vec3 base = vT < .5 ? uBody : vT < 1.5 ? uTrim : vT < 2.5 ? uTrim : vT < 3.5 ? vec3(.95) : vT < 4.5 ? vec3(.03,.03,.04) : vec3(1.);
          vec3 c = base*l*.95 + (vT > 1.5 && vT < 2.5 ? uTrim*(1.4 + uBeat*.8) : vec3(0.));
          if(vT > 4.5){ float k = mod(floor(vQ.x*1.6) + floor((vQ.y - 5.25)*1.6), 2.); c = mix(vec3(.04), vec3(1.15), k) + uTrim*.25*(.5 + .5*sin(uTime*6. + vQ.x)); }
          gl_FragColor = vec4(mix(uFog, fog(c, 420.), arrive()), 1.); }`},{reflect:!1,order:2}),this.gate.visible=!1,this.y={y0:0,y1:0,k:1}}setSkin(e){let t=Xf[e]||Xf.meridian,i=this.skinU;if(this.skinId=e,i.uSkin.value=t[0],i.uBody.value.set(t[1]),i.uTrim.value.set(t[2]),this.gate&&(this.gate.geometry.dispose(),this.gate.geometry=Zf(e)),!!this.top)for(let[n,r]of[[this.top,Jf(e)],[this.foot,Kf(e)]]){let a=n.geo;for(let o of["position","normal","tone"])a.setAttribute(o,r.attributes[o]);a.index=null,a.setDrawRange(0,r.attributes.position.count)}}setOrb(e){let t=Vi((Qh[e]||Qh.orb)());for(let i in this.core.geo.attributes)this.core.a[i]||this.core.geo.deleteAttribute(i);for(let i in t.attributes)this.core.geo.setAttribute(i,t.attributes[i]);this.core.geo.setDrawRange(0,t.attributes.position.count)}update(e,t,i=null){let n=(v,S,_,E,T)=>i&&Math.abs(v-i.x)<E+2.2&&Math.abs(_-T/2-i.z)<T/2+2.6&&S<i.y+1.4,{solid:r,field:a,mover:o,mark:l,core:c,halo:h,ball:u}=this,d=this.y,f=this.top,p=this.foot,y=e.mode.length,g=y?y-e.dist:1e9;this.gate.visible=g<340&&g>-25&&!i,this.gateU.uGateZ.value=-g;for(let v of[r,a,o,l,c,h,u,f,p,this.cage,...this.pow])v.reset();let m=(v,S,_,E,T,x,b,P,C)=>{let L=v.next();L>=0&&(v.set("iPos",L,S,_,E,T),v.set("iSize",L,x,b,P,C))};for(let v of e.gen.obstacles){if(v.dead)continue;let S=v.s-e.dist;if(S>335)break;let _=v.roll?-S*(1+v.roll):-S,E=Ur(v,S);za(v,S,d);let T=v.hw*2,x=d.y1-d.y0;if(!n(E,d.y0,_,v.hw,v.len)){if(v.type==="low"||v.type==="high")m(a,E,d.y0,_,0,T,x,v.len,v.type==="low"?3:4),m(l,E,0,_-v.len/2,1,T*1.1,1,5,v.type==="low"?1:2);else if(v.type==="mover"){let b=o.next();b>=0&&o.set("iPos",b,E,1.42,_-v.len/2,v.id),m(l,E,0,_-v.len/2,1,4.4,1,5,0)}else if(v.type==="roller"){let b=u.next();b>=0&&(u.set("iPos",b,E,1.45,_-v.len/2,0),u.set("iSpin",b,1.65,(e.dist+S*2)*-.6%6.2832,0,0)),m(l,E,0,-S-v.len/2,1,4.2,1,5,0)}else if(v.type==="pendulum"){let b=u.next();b>=0&&(u.set("iPos",b,E,1.6,_-v.len/2,0),u.set("iSpin",b,1.45,t*.6%6.2832,0,1)),m(r,E,3,_-v.len/2+.06,0,.12,9,.12,2),m(l,E,0,_-v.len/2,1,4.2,1,5,0)}else if(v.type==="laser")m(a,E,d.y0,_,0,T,x,v.len,3),m(a,E,.45,_,0,T,.08,.08,3),m(l,E,0,_-v.len/2,1,T*1.1,1,5,1);else if(v.type==="strike"){m(a,E,d.y0,_,0,T*.7,30,v.len,7);let b=Math.min(1,Math.max(0,(v.settle1*2-S)/(v.settle1*.35))),P=Math.min(Math.max(S,0),80);P>1&&b>0&&m(l,E,0,-S+P/2,b,T*1.02,1,P,7),m(l,E,0,_-v.len/2,1,T*1.3,1,v.len+3,0)}else if(v.type==="pit")m(r,E,0,_,0,T,.05,v.len,6),m(a,E,0,_,0,T,.42,.12,3),m(a,E,0,_-v.len+.12,0,T,.7,.12,3),m(l,E,0,_-v.len/2,1,T*1.1,1,5,1);else{if(x>.02&&m(r,E,d.y0,_,0,T,x,v.len,v.type==="popup"||v.type==="drop"?1:v.type==="wall"||v.type==="crusher"?2:0),x>.3&&d.y0<.3&&v.type!=="wall"){let b=p.next();b>=0&&(p.set("iPos",b,E,0,_-v.len/2,0),p.set("iSize",b,T*1.08,1,v.len+.9,0))}if(x>.3&&v.type!=="wall"){let b=f.next(),P=Math.min(T,2.4)*.5;b>=0&&(f.set("iPos",b,E,d.y1-.02,_-v.len/2,1),f.set("iSize",b,P*1.9,P*1.5,Math.min(P*1.9,v.len*1.1),0))}x>.4&&m(l,E,0,_-v.len/2,1,4.2,1,v.len+4.5,0)}if(v.type==="mover"||v.type==="popup"||v.type==="crusher"||v.type==="drop"||v.type==="roller"||v.type==="pendulum"||v.type==="laser"){let b=Math.min(9,e.speed*.14);m(l,v.x,0,_-v.len/2,Math.min(1,Math.max(0,(v.settle1*1.5-S)/(v.settle1*.4))),2,1,b,5)}}}for(let v of e.gen.pads){let S=v.s-e.dist;if(S>300)break;S>-4&&m(l,v.x,0,-S+1.6,v.got?.25:1,2.4,1,3.2,6)}for(let v of e.gen.orbs){if(v.got)continue;let S=v.s-e.dist;if(S>300)break;if(n(v.px,v.py-.4,-S,.4,.4))continue;let _=c.next();if(_<0)break;h.next();let E=(v.prism?1.9:1)*Math.min(1,(300-S)/40),T=v.prism?Math.sin(t*3+v.id)*.12:0,x=v.strike?1.7:v.triple?1.3:1,b=v.strike||v.triple?2:v.prism?1:0;c.set("iPos",_,v.px,v.py+T,-S,v.id*.35),c.set("iLook",_,E*x,b,0,0),h.set("iPos",_,v.px,v.py+T,-S,0),h.set("iLook",_,E*x,b,0,0)}for(let v of e.gen.pows){if(v.got)continue;let S=v.s-e.dist;if(S>300)break;if(S<-3)continue;let _=kr.indexOf(v.kind),E=this.pow[_],T=E.next(),x=this.cage.next(),b=Math.sin(t*3+v.id)*.15,P=this.powC[_];T>=0&&E.set("iPos",T,v.x,v.y+b,-S,v.id),x>=0&&(this.cage.set("iPos",x,v.x,v.y+b,-S,3.4),this.cage.set("iCol",x,P.r,P.g,P.b,0))}for(let v of e.gen.repairs){if(!v.live||v.got)continue;let S=v.s-e.dist;if(S>110)break;if(S<-3)continue;let _=this.pow[this.pow.length-1],E=_.next(),T=this.cage.next(),x=Math.sin(t*4+v.id)*.18,b=this.repC,P=Math.min(1,(110-S)/20);E>=0&&_.set("iPos",E,v.x,v.y+x-(1-P)*3,-S,v.id),T>=0&&(this.cage.set("iPos",T,v.x,v.y+x-(1-P)*3,-S,3.6*P),this.cage.set("iCol",T,b.r,b.g,b.b,0)),m(l,v.x,0,-S,1,2.4,1,3,0)}for(let v of e.gen.phrases){let S=v.risk;if(!S)continue;if(S.a-e.dist>330)break;if(S.b<e.dist-4)continue;let _=Math.max(S.a,e.dist-3),E=S.b-_;E>1&&m(l,yt(S.lane),0,-((_+S.b)/2-e.dist),1,2.1,1,E,8)}for(let v of[r,a,o,l,c,h,u,f,this.foot,this.cage,...this.pow])v.commit()}};var Re={ico:(s,e=1)=>new Li(s,e),oct:s=>new qt(s),ring:(s,e)=>new Et(s,e,5,18),box:(s,e,t)=>new $t(s,e,t),cyl:(s,e,t,i=8)=>new vi(s,e,t,i),cone:(s,e,t=6)=>new xi(s,e,t)},Ce=(s,e,t=[0,0,0],i=0,n=0,r=0,a=0)=>({g:s,o:e,r:t,ax:i,sp:n,look:r,sway:Array.isArray(a)?a:[a*3,a%1]}),Zx=[{tint:"#ff2f9a",glow:"#ffd2ee",parts:[Ce(Re.ico(2.6,1),[0,0,0],[0,0,0],2,.4,2),Ce(Re.ring(5.4,.45),[0,0,0],[0,0,0],1,.7,1),Ce(Re.ring(7.2,.35),[0,0,0],[0,0,.5],1,-.45,1),...[[-1,1],[1,1],[-1,-1],[1,-1]].map(([s,e])=>Ce(Re.oct(1.5),[s*9.5,e*3.5,1],[0,0,0],2,1.6,0)),Ce(Re.box(22,.6,2.4),[0,-.2,1.5],[0,0,0],0,0,0),Ce(Re.box(.6,12,1.6),[0,0,1.5],[0,0,0],0,0,0)]},{tint:"#ff8a2a",glow:"#ffe3b0",parts:[Ce(Re.box(13,4.5,9),[0,0,0]),Ce(Re.box(9,2.6,7),[0,3.4,-.5]),Ce(Re.cone(5.5,3.5,4),[0,-1.2,5.8],[Math.PI/2,Math.PI/4,0],0,0,0),...[-1,1].map(s=>Ce(Re.cyl(.9,.9,9),[s*3,3.6,5],[Math.PI/2,0,0],0,0,1)),...[-1,1].map(s=>Ce(Re.cyl(2.6,2.6,2,10),[s*7.4,-1.6,0],[0,0,Math.PI/2],3,4,0)),Ce(Re.ico(1.4,1),[0,3.6,3.2],[0,0,0],2,.6,2)]},{tint:"#3dffb0",glow:"#d0fff0",parts:[Ce(Re.ico(4.2,1),[0,-1,0],[0,0,0],2,.2,0),...[-1,0,1].flatMap((s,e)=>[0,1,2,3].map(t=>Ce(Re.ico(1.6-t*.15,1),[s*(2.2+t*1.5),2+t*2.1,1+t*.6],[0,0,0],0,0,0,e*10+(t+1)*.22))),...[-1,0,1].map((s,e)=>Ce(Re.cone(1.4,3.2,5),[s*8.2,10.6,4],[Math.PI/2,0,0],0,0,2,e*10+.88)),...[-1,1].map(s=>Ce(Re.cone(1.6,5,4),[s*5,-2,-2],[0,0,s*2.2],0,0,1))]},{tint:"#6d8bff",glow:"#e2e8ff",parts:[Ce(Re.oct(1).scale(13,1.3,6),[0,0,0]),Ce(Re.oct(1).scale(5,1.9,4),[0,.7,1]),...[-1,1].map(s=>Ce(Re.oct(.9),[s*2.2,.9,3.6],[0,0,0],2,1.2,2)),...[-1,1].flatMap(s=>[0,1,2].map(e=>Ce(Re.box(2.6,.25,.35),[s*(4.5+e*1.6),.3,2.2-e*.6],[0,s*.35,0],0,0,1))),...[0,1,2,3,4].map(s=>Ce(Re.cone(.55-s*.08,2.6,4),[0,0,-6-s*2.3],[-Math.PI/2,0,0],0,0,s===4?1:0,[-s*.7,.15+s*.12])),...[-1,1].map(s=>Ce(Re.cone(1.2,4,4),[s*12.6,0,-1],[0,0,-s*Math.PI/2],0,0,0,30+s+.3))]},{tint:"#ffb43a",glow:"#fff0c8",parts:[Ce(Re.box(8,9,7),[0,0,0]),Ce(Re.box(9,1.4,7.6),[0,2.2,.4]),Ce(Re.box(3.2,2.4,1.2),[0,-2.4,3.6]),...[-1,1].map(s=>Ce(Re.box(2.2,.9,.6),[s*2,.9,3.7],[0,0,s*.2],0,0,2)),...[-2,-1,0,1,2].map(s=>Ce(Re.cone(.9,3-Math.abs(s)*.6,4),[s*1.8,5.6-Math.abs(s)*.3,0],[0,0,0],2,.8,1)),...[-1,1].flatMap(s=>[Ce(Re.box(4.2,4.6,4.2),[s*10,-2.5,2],[0,0,s*.2],0,0,0,40+(s+1)*5+.7),Ce(Re.box(4.4,1,1),[s*10,-.6,4.2],[0,0,s*.2],0,0,1,40+(s+1)*5+.7)])]},{tint:"#ff4b3a",glow:"#ffd9c8",parts:[Ce(Re.ico(2.2,1).scale(1.1,.9,1.5),[-9,0,3],[0,0,0],0,0,0,[.9,.9]),Ce(Re.cone(1.6,3.6,5),[-9,-.2,6],[Math.PI/2,0,0],0,0,0,[.9,.9]),...[-1,1].map(s=>Ce(Re.oct(.6),[-9+s*1.1,.8,5],[0,0,0],2,2,2,[.9,.9])),...[-1,1].map(s=>Ce(Re.cone(.5,3.4,4),[-9+s*1.5,2.3,1.6],[-.7,0,-s*.5],0,0,1,[.9,.9])),...[0,1,2,3,4,5,6,7].flatMap(s=>[Ce(Re.ico(1.9-s*.13,1),[-6.4+s*2.5,0,1-s*.3],[0,0,0],0,0,0,[-(s+1)*.8,.95]),Ce(Re.ring(1.95-s*.13,.22),[-6.4+s*2.5,0,1-s*.3],[0,Math.PI/2,0],3,1.5,1,[-(s+1)*.8,.95])])]},{tint:"#ffe14a",glow:"#fffbe0",parts:[Ce(Re.ico(2.4,1),[0,0,1],[0,0,0],2,1.4,2),...[[-4.6,.6,0,3.4],[4.6,.4,0,3.4],[-2.4,2.6,-1,3],[2.6,2.8,-1,3.2],[0,3.6,-1.6,3.4],[-7.6,-.6,-1,2.4],[7.6,-.4,-1,2.6],[0,-2.2,-2,3]].map(([s,e,t,i],n)=>Ce(Re.ico(i,1),[s,e,t],[0,0,0],2,.15+n*.03,0,50+n+.12)),Ce(Re.ring(6.6,.3),[0,.5,0],[Math.PI/2,0,0],1,.9,1),...[-6,-2,2,6].map((s,e)=>Ce(Re.cone(.6,5.5,4),[s,-5.2-e%2*1.2,.5],[Math.PI,0,(e-1.5)*.15],2,3,1,60+e+.2))]},{tint:"#ff8a3a",glow:"#ffe1b8",parts:[Ce(Re.box(9,6,13),[0,0,0]),Ce(Re.box(10,1.4,11),[0,3.4,-.5]),Ce(Re.box(6,4.6,4.6),[0,.6,8.2]),Ce(Re.cone(1.5,5.6,5),[0,2.6,11.6],[Math.PI/2-.5,0,0],0,0,1),Ce(Re.cone(.8,2.6,5),[0,4.2,9.6],[Math.PI/2-.9,0,0],0,0,1),...[-1,1].map(s=>Ce(Re.oct(.6),[s*2.2,1.6,10.5],[0,0,0],2,2,2)),...[-1,1].flatMap(s=>[-1,1].map(e=>Ce(Re.box(2.4,5.5,2.4),[s*3.6,-5,e*4.2],[0,0,0],0,0,0,[(s+e*2)*.8+70,.4]))),...[-1,1].map(s=>Ce(Re.box(.6,7.5,.6),[s*4.2,4.6,-3],[.35,0,s*.25],0,0,1))]},{tint:"#ff71ce",glow:"#e0fbff",parts:[Ce(Re.box(14,10,2.2),[0,0,-1.4]),Ce(Re.box(12.6,8.6,.4),[0,0,-.2],[0,0,0],0,0,1),Ce(Re.ico(2.6,1).scale(.85,1.05,.9),[0,.8,1.6]),Ce(Re.box(3.6,1.6,2.4),[0,-2.4,1.2]),...[-1,1].map(s=>Ce(Re.box(1.1,.35,.3),[s*1,1.3,3.8],[0,0,0],0,0,2)),...[0,1,2,3].map(s=>Ce(Re.cone(1.5,2.4,4),[Math.cos(s*1.571)*10,Math.sin(s*1.571)*7,1.5],[0,0,0],2,1.5,s%2,80+s*1.5+.35)),Ce(Re.ring(9.5,.2),[0,0,0],[0,0,0],1,.4,1),Ce(Re.box(2.4,3.6,2.4),[0,-6.6,-1.4])]},{tint:"#9dff3a",glow:"#eaffd0",parts:[Ce(Re.box(10,3,14),[0,0,0]),Ce(Re.box(9,1.6,9),[0,-2.6,2.6],[.35,0,0]),...[-1,1].map(s=>Ce(Re.box(3,2.2,3),[s*3.4,2.2,-3.4])),...[-1,1].map(s=>Ce(Re.oct(.9),[s*3.4,2.8,-1.8],[0,0,0],2,1,2)),...[-3.6,-1.2,1.2,3.6].flatMap(s=>[Ce(Re.cone(.5,1.6,4),[s,-1.8,6.6],[Math.PI,0,0],0,0,1),Ce(Re.cone(.5,1.6,4),[s*.9,-2.4,6.2],[.35,0,0],0,0,1)]),...[-1,0,1].map(s=>Ce(Re.cyl(1.1,1.1,2.6,8),[s*3,3.2+(s?0:.8),-5.5],[0,0,s*.4],2,.6,s?0:1,90+s+.15)),Ce(Re.cone(1.2,7,4),[0,-.4,-10.5],[-Math.PI/2,0,0],0,0,0,[2,.5])]}],Jx=`
  attribute vec3 bary; uniform float uRage, uSpin; uniform vec4 uBoss, uPart; uniform vec3 uOff, uRot; uniform vec2 uSway; varying vec3 vB, vN; varying float vLook;
  mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1,0,0, 0,c,s, 0,-s,c); }
  mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0,-s, 0,1,0, s,0,c); }
  mat3 rz(float a){ float c=cos(a),s=sin(a); return mat3(c,s,0, -s,c,0, 0,0,1); }
  void main(){
    vB = bary; vLook = uPart.w;
    float t = uSpin*uPart.y; mat3 sp = uPart.x > 2.5 ? rx(t) : uPart.x > 1.5 ? ry(t) : uPart.x > .5 ? rz(t) : mat3(1.);
    mat3 r = rz(uRot.z)*ry(uRot.y)*rx(uRot.x);
    vec3 off = uOff; if(uSway.y > 0.){ off.x += sin(uSpin*1.7 + uSway.x)*uSway.y*2.2; off.y += cos(uSpin*1.3 + uSway.x)*uSway.y*1.2; }
    off *= 1. + uRage*.08; off += uRage*.25*vec3(sin(uTime*37. + uOff.x), cos(uTime*41. + uOff.y), 0.); // enraged: it swells and shudders
    vec3 q = r*(sp*position) + off; vN = r*(sp*normal);
    float roll = uBoss.w; q.xy = mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*q.xy;
    gl_Position = place(uBoss.xyz + q*2.1);
  }`,jx=`
  uniform vec3 uTint, uGlow; uniform float uHit, uHP, uRage; varying vec3 vB, vN; varying float vLook;
  void main(){
    vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), n = .5+.5*normalize(vN).y;
    vec3 c = vec3(.035,.03,.05)*(.6+n) + uTint*e*(.9 + uBeat*.4);
    if(vLook > .5) c = uTint*(1.1 + .5*sin(uTime*6.)) + uGlow*e;
    if(vLook > 1.5) c = mix(uGlow, uTint, .35)*(1.6 + .8*sin(uTime*9.)) * (.4 + .6*uHP);
    // phase two: the hull glows red-hot along its seams and every light burns red
    vec3 hot = vec3(1.,.16,.05), pulse = hot*(1.2 + .8*sin(uTime*11.));
    c = mix(c, c*.5 + pulse*(e*1.6 + (vLook > .5 ? 1.1 : .12)), uRage);
    c += vec3(1.)*uHit*1.6;
    gl_FragColor = vec4(fog(c, 520.), 1.);
  }`,Yl=class{constructor(e){this.group=new Qi,e.add(this.group),this.u={uBoss:{value:new lt(0,40,-400,0)},uHit:{value:0},uHP:{value:1},uRage:{value:0},uSpin:{value:0},uTint:{value:new pe},uGlow:{value:new pe}},this.models=Zx.map(i=>{let n=new Qi;n.visible=!1,this.group.add(n);for(let r of i.parts){let a={...this.u,uPart:{value:new lt(r.ax,r.sp,1,r.look)},uOff:{value:new k(...r.o)},uRot:{value:new k(...r.r)},uSway:{value:new He(...r.sway)}};Ye(n,Vi(r.g),{vs:Jx,fs:jx,uniforms:a},{reflect:!1,order:2})}return{g:n,tint:new pe(i.tint),glow:new pe(i.glow)}}),this.kind=-1,this.t=0,this.state="off",this.pos=new k(0,40,-400),this.hit=0,this.beam=0;let t=new $t(1,1,1).translate(0,0,-.5);this.bu={uP0:{value:new k},uP1:{value:new k},uOn:{value:0}},Ye(this.group,t,{uniforms:this.bu,transparent:!0,depthWrite:!1,blending:Bn,vs:"uniform vec3 uP0, uP1; varying float vT; void main(){ vT = -position.z; vec3 p = mix(uP0, uP1, vT); p.xy += position.xy*mix(.5, 2.2, vT); gl_Position = place(p); }",fs:"uniform float uOn; varying float vT; void main(){ gl_FragColor = vec4(vec3(1.,.82,.3)*uOn*(1.2 - vT*.5), 1.); }"},{reflect:!1,order:6})}get z(){return this.pos.z}update(e,t,i){let n=t.boss;if(n&&this.state==="off"&&(this.kind=n.kind,this.state="in",this.t=0,this.pos.set(0,46,-420),this.models.forEach((c,h)=>{c.g.visible=h===n.kind}),this.u.uTint.value.copy(this.models[n.kind].tint),this.u.uGlow.value.copy(this.models[n.kind].glow)),this.state==="off")return null;this.t+=e,n&&this.state==="in"&&n.down&&(this.state="down"),!n&&this.state==="in"&&(this.state="out");let r=Math.sin(this.t*.7)*4+Math.sin(this.t*1.9)*1,a=11+Math.sin(this.t*1.3)*.7;if(this.state==="in"){let c=r*(1+(this.rage||0)*.8);this.pos.x=Qe(this.pos.x,c,2+(this.rage||0)*2,e),this.pos.y=Qe(this.pos.y,a,1.6,e),this.pos.z=Qe(this.pos.z,-68,1.3,e)}else this.state==="out"?(this.pos.y+=e*18,this.pos.z-=e*160,this.pos.z<-600&&this.off()):this.state==="down"&&(this.pos.y-=e*(6+this.t),this.pos.z+=e*30,this.u.uBoss.value.w+=e*1.5,this.pos.y<-14&&this.off());let o=n&&n.rage&&this.state==="in"?1:0;this.rage=Qe(this.rage||0,o,2.5,e),this.u.uSpin.value+=e*(1+this.rage*1.6),this.u.uRage.value=this.rage,this.hit=Math.max(0,this.hit-e*5),this.beam=Math.max(0,this.beam-e*4);let l=this.u;return l.uBoss.value.x=this.pos.x,l.uBoss.value.y=this.pos.y,l.uBoss.value.z=this.pos.z,this.state==="in"&&(l.uBoss.value.w=Math.sin(this.t*.9)*.12),l.uHit.value=this.hit,l.uHP.value=n?n.hp/n.max:0,this.bu.uP0.value.set(i.x,i.y+.4,-1),this.bu.uP1.value.copy(this.pos),this.bu.uOn.value=this.beam,this.pos}struck(){this.hit=1,this.beam=1}off(){this.state="off",this.models.forEach(e=>{e.g.visible=!1}),this.u.uBoss.value.w=0,this.bu.uOn.value=0}};var eu=320,Kl=9,Zl=36,Jl=class{constructor(e){this.u={uAmt:{value:0},uP1:{value:new pe},uP2:{value:new pe},uRun:{value:0},uTier:{value:0}};let t=new vi(15,15,eu,64,1,!0).rotateX(Math.PI/2).translate(0,2.5,-eu/2);Ye(e,t,{...Ot,side:Yt,uniforms:this.u,vs:"varying vec3 vW; void main(){ vW = position; gl_Position = place(position); }",fs:`uniform float uAmt, uRun, uTier; uniform vec3 uP1, uP2; varying vec3 vW;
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
        }`.replace(/LEN/g,eu.toFixed(1))},{reflect:!1,order:4}),this.rings=[];let i=new Et(9.5,.16,3,6).rotateZ(Math.PI/6);for(let l=0;l<Kl;l++){let c={...this.u,uZ:{value:-l*Zl}};Ye(e,i,{...Ot,uniforms:c,vs:`uniform float uZ, uTier, uRun; void main(){ float a = step(3.5, uTier)*(uRun*2. + uZ*.03); vec3 p = position; p.xy = mat2(cos(a), -sin(a), sin(a), cos(a))*p.xy;
          gl_Position = place(p + vec3(0., 3.2, uZ)); }`,fs:`uniform float uAmt, uZ, uTier, uRun; uniform vec3 uP1, uP2;
          void main(){ vec3 col = uTier > 3.5 ? .55 + .45*cos(6.283*(uZ*.01 + uRun*.3 + vec3(0.,.33,.67))) : uP1; float f = smoothstep(2., 20., -uZ)*smoothstep(${(Kl*Zl).toFixed(1)}, ${(Kl*Zl*.6).toFixed(1)}, -uZ);
            gl_FragColor = vec4(mix(col, vec3(1.), .3)*2.2*f*uAmt, 1.); }`},{reflect:!1,order:4}),this.rings.push(c.uZ)}this.au={uPos:{value:new k},uOd:{value:0},uBar:{value:0},uPop:{value:0},uP1:this.u.uP1},Ye(e,new Li(1,3),{...Ot,uniforms:this.au,vs:`uniform vec3 uPos; uniform float uPop; varying vec3 vN, vV, vP;
        void main(){ vP = position; vec3 w = uPos + position*vec3(1.55, 1.05, 2.0)*(1. + uPop*1.5); vN = normal;
          vec4 v = modelViewMatrix*vec4(w, 1.); vV = -v.xyz; gl_Position = place(w); }`,fs:`uniform float uOd, uBar, uPop; uniform vec3 uP1; varying vec3 vN, vV, vP;
        void main(){
          float fr = pow(1. - abs(dot(normalize(vN), normalize(vec3(0., .25, 1.)))), 2.2);
          vec2 g = vec2(atan(vP.z, vP.x)*3., vP.y*5.); vec2 c = fract(g) - .5; float cell = smoothstep(.36, .46, max(abs(c.x)*1.15 + abs(c.y)*.6, abs(c.y)*1.2));
          float wave = .6 + .4*sin(vP.y*9. - uTime*7.);
          vec3 od = mix(uP1, vec3(1.), .25)*fr*wave*uOd*1.1;
          vec3 bar = vec3(.25, 1., .6)*(fr*.6 + cell*fr*.9 + cell*.05)*uBar;
          gl_FragColor = vec4((od + bar)*(1. - uPop*.6), 1.);
        }`},{reflect:!1,order:6});let n=7,r=9,a=new Float32Array(n*r*6*3),o=new Float32Array(n*r*6*2);this.ag=new _t,this.ag.setAttribute("position",new kt(a,3).setUsage(Os)),this.ag.setAttribute("fade",new kt(o,2)),this.arcU={uArc:{value:0},uP1:this.u.uP1},this.arcN=n,this.arcS=r,this.arcT=0,Ye(e,this.ag,{...Ot,side:pt,uniforms:this.arcU,vs:"attribute vec2 fade; varying vec2 vF; void main(){ vF = fade; gl_Position = place(position); }",fs:"uniform float uArc; uniform vec3 uP1; varying vec2 vF; void main(){ float x = abs(vF.y), core = smoothstep(.35, 0., x), glow = (1. - x)*(1. - x); gl_FragColor = vec4((mix(uP1, vec3(1.), .3)*glow*1.2 + vec3(1.)*core*1.6)*vF.x*uArc, 1.); }"},{reflect:!1,order:7}),this.bu={uBlast:{value:0},uR:{value:45},uNovaC:{value:0},uP1:this.u.uP1},Ye(e,new Et(1,.06,4,48),{...Ot,uniforms:this.bu,vs:`uniform float uBlast, uR; varying float vA; void main(){ float k = 1. - pow(1. - uBlast, 2.);
        vec3 p = position*(2.5 + k*9.); p.y = max(p.y, -.2); vA = 1. - uBlast; gl_Position = place(p + vec3(0., 1.4, -k*uR)); }`,fs:`uniform float uBlast, uNovaC; uniform vec3 uP1; varying float vA;
        void main(){ vec3 c = mix(mix(uP1, vec3(1.), .5), .6 + .4*cos(6.283*(uBlast*2. + vec3(0.,.33,.67))), uNovaC); gl_FragColor = vec4(c*3.*vA*step(.001, uBlast), 1.); }`},{reflect:!1,order:7}),this.blastT=0,this.run=0,this.amt=0,this.pop=0}blast(e,t){this.blastT=1,this.bu.uR.value=e,this.bu.uNovaC.value=t?1:0}arcs(e,t){let i=this.ag.attributes.position.array,n=this.ag.attributes.fade.array,r=this.arcN,a=this.arcS,o=0,l=0;for(let c=0;c<r;c++){let h=t&&Math.random()<.8,u=Math.random()*Math.PI*2,d=1.4+Math.random()*2.2,f=.05+Math.random()*.04,p=e.x+Math.cos(u)*.7,y=e.y+.45+Math.sin(u)*.35,g=(Math.random()-.3)*1.6,m=Math.cos(u)*d/a,v=Math.sin(u)*d/a*.8,S=(Math.random()-.5)*d/a;for(let _=0;_<a;_++){let E=p+m+(Math.random()-.5)*.38,T=Math.max(.05,y+v+(Math.random()-.5)*.38),x=g+S+(Math.random()-.5)*.25,b=-(T-y),P=E-p,C=Math.hypot(b,P)||1,L=b/C*f,N=P/C*f,q=h?1-_/a:0,A=[[p-L,y-N,g],[p+L,y+N,g],[E+L,T+N,x],[p-L,y-N,g],[E+L,T+N,x],[E-L,T-N,x]],U=[-1,1,1,-1,1,-1];for(let G=0;G<6;G++){let V=A[G];i[o++]=V[0],i[o++]=V[1],i[o++]=V[2],n[l++]=q,n[l++]=U[G]}p=E,y=T,g=x}}this.ag.attributes.position.needsUpdate=!0,this.ag.attributes.fade.needsUpdate=!0}update(e,t,i,n){let r=t.odBlend,a=t.odTier||0;this.u.uTier.value=a,this.arcU.uArc.value=Qe(this.arcU.uArc.value,t.od>0&&a>=1?1:0,8,e),this.arcU.uArc.value>.01&&(this.arcT-=e)<=0&&(this.arcT=.045,this.arcs(i,t.od>0)),this.blastT=Math.max(0,this.blastT-e*1.6),this.bu.uBlast.value=this.blastT>0?1-this.blastT:0,this.amt=Qe(this.amt,t.od>0?1:0,t.od>0?5:2.5,e),this.u.uAmt.value=this.amt*(.85+.15*Math.sin(this.run*40)),this.u.uP1.value.copy(n.a),this.u.uP2.value.copy(n.b),this.run+=e*(.8+r*1.6),this.u.uRun.value=this.run;for(let l of this.rings)l.value+=t.speed*e*1.25,l.value>4&&(l.value-=Kl*Zl);this.pop=Math.max(0,this.pop-e*2.5);let o=this.au;o.uPos.value.set(i.x,i.y+.45,.1),o.uOd.value=Qe(o.uOd.value,r,8,e),o.uBar.value=Qe(o.uBar.value,t.bubble?1:this.pop,10,e),o.uPop.value=this.pop>0?1-this.pop:0}burst(){this.pop=1}};function Si(s,e=0,t=e){let i=[],n=[],r=([l,c,h,u,d,f=0])=>[[f,h,l],[f+c*.62,u+(h-u)*.62,l],[f+c,u,l],[f+c*.5,d,l],[f-c*.5,d,l],[f-c,u,l],[f-c*.62,u+(h-u)*.62,l]],a=(l,c,h,u)=>{i.push(...l,...c,...h),n.push(u,u,u)};for(let l=0;l<s.length-1;l++){let c=r(s[l]),h=r(s[l+1]);for(let u=0;u<7;u++){let d=(u+1)%7;a(c[u],h[u],h[d],e),a(c[u],h[d],c[d],e)}}let o=r(s[s.length-1]);for(let l=1;l<6;l++)a(o[0],o[l],o[l+1],t);return{pos:i,glow:n}}function Rt(s,e,t=0){let i=[],n=[],r=s.map(l=>[l[0],l[1]+e,l[2]]),a=s.map(l=>[l[0],l[1]-e,l[2]]),o=(l,c,h)=>{i.push(...l,...c,...h),n.push(t,t,t)};for(let l=1;l<s.length-1;l++)o(r[0],r[l],r[l+1]),o(a[0],a[l+1],a[l]);for(let l=0;l<s.length;l++){let c=(l+1)%s.length;o(r[l],a[l],a[c]),o(r[l],a[c],r[c])}return{pos:i,glow:n}}var ya=(s,e=-.25,t=1.15,i=.15,n=.5)=>Si([[e,.04,.34,.28,.22,s*n],[e+.4,i,.42,.28,.14,s*n],[t-.2,i,.4,.28,.16,s*n],[t,i*.73,.36,.28,.2,s*n]],0,1),wr=(s,e,t,i,n,r=.45,a=.38)=>{let o=Rt([[0,0,t],[0,0,i],[n,0,i+.2],[n,0,i-.08]],.018);for(let l=0;l<o.pos.length;l+=3){let[c,h]=[o.pos[l],o.pos[l+1]];o.pos[l]=s*(e+c*r+h),o.pos[l+1]=a+c*.9}return o},Er=s=>{let e=new _t;return e.setAttribute("position",new Ke(s.flatMap(t=>t.pos),3)),e.setAttribute("glow",new Ke(s.flatMap(t=>t.glow),1)),Vi(e)},Qf={vector:()=>ip(),dart:()=>{let s=[Si([[-2.45,.02,.2,.17,.15],[-1.6,.12,.31,.21,.13],[-.4,.21,.44,.26,.1],[.7,.23,.43,.26,.12],[1.1,.17,.36,.27,.17]],0,1),Si([[-1.25,.02,.33,.31,.3],[-.8,.1,.5,.4,.36],[-.1,.1,.52,.42,.36],[.35,.02,.44,.4,.36]],.55)];for(let e of[-1,1])s.push(Rt([[e*.2,.25,.35],[e*.98,.2,-.2],[e*1.04,.2,.08],[e*.24,.25,.85]],.022),Rt([[e*.95,.2,-.24],[e*1.06,.2,-.22],[e*1.08,.2,.1],[e*1,.2,.1]],.04,1),ya(e,.1,1.15,.12),wr(e,.36,.55,1.05,.5,.2));return Er(s)},manta:()=>{let s=[Si([[-1.7,.04,.22,.2,.17],[-.9,.3,.36,.24,.12],[.3,.4,.4,.26,.1],[1.1,.3,.34,.26,.15]],0,1),Si([[-.8,.02,.36,.34,.32],[-.35,.16,.54,.44,.38],[.25,.14,.55,.45,.38],[.7,.03,.46,.43,.38]],.55)];for(let e of[-1,1])s.push(Rt([[e*.3,.25,-1.2],[e*1.62,.17,.42],[e*1.5,.17,.9],[e*.35,.25,.95]],.03),Rt([[e*1.5,.17,.3],[e*1.66,.17,.42],[e*1.55,.17,.95],[e*1.47,.17,.92]],.045,1),Rt([[e*.4,.27,-1],[e*1.2,.21,.15],[e*1.12,.21,.2],[e*.38,.27,-.9]],.02,1),ya(e,.05,1.12,.13),wr(e,.42,.5,1,.36,.3));return Er(s)},bulwark:()=>{let s=[Si([[-1.75,.22,.34,.28,.14],[-1.25,.46,.56,.34,.06],[.45,.52,.62,.34,.06],[1.12,.44,.56,.34,.1]],0,1),Si([[-1.05,.02,.58,.56,.54],[-.65,.16,.76,.66,.58],[-.1,.16,.78,.68,.58],[.25,.03,.7,.66,.58]],.55)];for(let e of[-1,1])s.push(Rt([[e*.5,.32,-1.1],[e*.86,.3,-.6],[e*.9,.3,.9],[e*.52,.32,1]],.09),Rt([[e*.86,.33,-.55],[e*.93,.33,-.5],[e*.95,.33,.85],[e*.88,.33,.88]],.05,1),ya(e,-.2,1.16,.2,.55),wr(e,.3,.45,.95,.32,.15,.6));return Er(s)},phantom:()=>{let s=[Si([[-.95,.02,.42,.4,.38],[-.5,.15,.6,.48,.38],[.2,.15,.6,.48,.38],[.7,.04,.5,.46,.38]],.55),Si([[-.6,.1,.4,.34,.3],[.9,.12,.42,.34,.3],[1.1,.1,.38,.32,.3]],0,1)];for(let e of[-1,1])s.push(Si([[-2,.02,.25,.22,.2,e*.55],[-1.3,.13,.36,.25,.12,e*.55],[.6,.17,.4,.26,.1,e*.55],[1.15,.13,.36,.27,.16,e*.55]],0,1),Rt([[e*.1,.3,-.5],[e*.5,.3,-.7],[e*.6,.3,.5],[e*.1,.3,.7]],.025),Rt([[e*.68,.24,-.3],[e*1.25,.2,.55],[e*1.2,.2,.85],[e*.68,.24,.75]],.022),Rt([[e*1.18,.2,.5],[e*1.28,.2,.56],[e*1.24,.2,.9],[e*1.16,.2,.86]],.04,1),wr(e,.55,.5,1,.45,-.35,.4));return Er(s)},comet:()=>{let s=[Si([[-2.1,.02,.22,.19,.16],[-1.3,.16,.36,.23,.12],[-.2,.26,.48,.28,.08],[.75,.3,.5,.28,.08],[1.18,.24,.44,.3,.12]],0,1),Si([[-1,.02,.4,.38,.36],[-.55,.13,.58,.47,.4],[.05,.13,.6,.48,.4],[.55,.03,.5,.46,.4]],.55)];for(let e of[-1,1])s.push(Rt([[e*.28,.27,-.5],[e*1.3,.2,.85],[e*1.22,.2,1.1],[e*.3,.27,.95]],.025),Rt([[e*.3,.29,-.55],[e*1.33,.22,.82],[e*1.28,.22,.86],[e*.27,.29,-.45]],.03,1),ya(e,-.4,1.18,.17),wr(e,.38,.6,1.08,.55,.6));return Er(s)}},ep={fins:()=>{let s=[];for(let e of[-1,1])s.push(wr(e,.22,.35,1.05,.95,.12,.45),Rt([[e*.24,1.28,.95],[e*.3,1.28,.98],[e*.3,.6,1.2],[e*.24,.6,1.16]],.02,1));return s},wing:()=>{let s=[Rt([[-1,.92,.82],[1,.92,.82],[.95,.92,1.2],[-.95,.92,1.2]],.035),Rt([[-1,.95,1.12],[1,.95,1.12],[1,.95,1.2],[-1,.95,1.2]],.02,1)];for(let e of[-1,1])s.push(Si([[.95,.04,.92,.6,.4,e*.42],[1.1,.04,.92,.6,.4,e*.42]],0));return s},boosters:()=>{let s=[];for(let e of[-1,1])s.push(ya(e,-.35,1.3,.17,.98),Rt([[e*.55,.3,.1],[e*.85,.3,.1],[e*.85,.3,.6],[e*.55,.3,.6]],.03));return s},canards:()=>{let s=[];for(let e of[-1,1])s.push(Rt([[e*.12,.33,-1.55],[e*.78,.3,-1.2],[e*.8,.3,-1.02],[e*.16,.33,-1.05]],.022),Rt([[e*.72,.31,-1.22],[e*.82,.31,-1.2],[e*.84,.31,-1.02],[e*.74,.31,-1.04]],.03,1));return s},blades:()=>{let s=[];for(let e of[-1,1])s.push(Rt([[e*1.12,-.15,-.2],[e*1.12,.75,.55],[e*1.12,.75,.85],[e*1.12,-.15,.8]].map(([t,i,n])=>[t,i,n]),.02),Rt([[e*1.13,.75,.5],[e*1.13,.8,.55],[e*1.13,.8,.9],[e*1.13,.75,.88]],.03,1));return s}},tu=(s,e="stock")=>{let t=(Qf[s]||Qf.vector)();if(!ep[e])return t;let i=Er(ep[e]());return Vn([t,i].map(r=>r.index?r.toNonIndexed():r))||t};function ip(){let s=[Si([[-1.95,.02,.2,.18,.16],[-1.2,.17,.34,.22,.12],[-.3,.3,.5,.28,.08],[.6,.32,.48,.28,.1],[1.05,.2,.38,.28,.16]],0,1),Si([[-.95,.02,.38,.36,.34],[-.45,.13,.57,.46,.4],[.15,.13,.6,.48,.4],[.7,.03,.5,.46,.4]],.55)];for(let t of[-1,1])s.push(Rt([[t*.26,.27,-.75],[t*.95,.2,.45],[t*1.02,.2,.95],[t*.3,.27,.8]],.025),Rt([[t*.93,.2,.2],[t*1.06,.2,.5],[t*1.08,.2,1.25],[t*.98,.2,1.1]],.05,1),Rt([[t*.17,.27,-1.35],[t*.4,.23,-.95],[t*.2,.27,-.85]],.02,1),Si([[-.25,.04,.34,.28,.22,t*.5],[.15,.15,.42,.28,.14,t*.5],[.95,.15,.4,.28,.16,t*.5],[1.15,.11,.36,.28,.2,t*.5]],0,1),(()=>{let i=Rt([[0,0,.35],[0,0,1.1],[.46,0,1.3],[.46,0,1.02]],.018);for(let n=0;n<i.pos.length;n+=3){let[r,a]=[i.pos[n],i.pos[n+1]];i.pos[n]=t*(.46+r*.45+a),i.pos[n+1]=.38+r*.9}return i})());let e=new _t;return e.setAttribute("position",new Ke(s.flatMap(t=>t.pos),3)),e.setAttribute("glow",new Ke(s.flatMap(t=>t.glow),1)),Vi(e)}var tp={ion:{style:0,off:[-.5,.5],width:.16,len:1},helix:{style:1,off:[0,0],width:.13,len:1.2,helix:.62},ribbon:{style:2,off:[0],width:1,len:1.1},spectrum:{style:3,off:[-.95,-.32,.32,.95],width:.13,len:1.25},pulse:{style:4,off:[-1,1],width:.3,len:1.1},comet:{style:5,off:[-.5,0,.5],width:.42,len:1.5},prismatic:{style:6,off:[0],width:.85,len:1.4}},wn=44,jl=class{constructor(e){this.group={x:0,y:0,roll:0,pitch:0,yaw:0,squash:1},this.m={value:new At},this.heat={value:0},this.vis={value:1},this.shield={value:0},this.fxU={uReady:{value:0},uDamage:{value:0},uBrake:{value:0},uWeather:{value:new k}},this.lastSpeed=0,this.brakeT=0;let t="uniform mat4 uM; vec3 ship(vec3 p){ return (uM*vec4(p,1.)).xyz; }";this.meshes=[],this.paint={uHull:{value:new pe},uS1:{value:new pe},uS2:{value:new pe},uPaint:{value:new k(-1,0,0)},uShow:{value:0}};let i=this.body=Ye(e,ip(),{uniforms:{uM:this.m,uHeat:this.heat,uVis:this.vis,uShield:this.shield,...this.paint,...this.fxU},side:pt,vs:t+`attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
        void main(){ vL = position; vB = bary; vG = glow; vN = mat3(uM)*normal; vW = ship(position); gl_Position = place(vW); }`,fs:`varying vec3 vB, vN, vW, vL; varying float vG; uniform float uHeat, uVis, uShield, uShow, uReady, uDamage, uBrake; uniform vec3 uHull, uS1, uS2, uPaint, uWeather;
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
          gl_FragColor = vec4(uMirror < 0. ? c*.42 : c, 1.); }`},{order:3}),n=[],r=[];for(let[m,v]of[[-.5,.17],[.5,.17],[0,.2]])for(let S of[0,1]){let _=S?[[m-v,.28],[m+v,.28]]:[[m,.28-v],[m,.28+v]],E=1.08,T=[[..._[0],E,0,0],[..._[1],E,1,0],[..._[1],E+1,1,1],[..._[0],E+1,0,1]];for(let x of[0,1,2,0,2,3])n.push(T[x][0],T[x][1],T[x][2]),r.push(T[x][3],T[x][4])}let a=new _t;a.setAttribute("position",new Ke(n,3)),a.setAttribute("uv",new Ke(r,2)),this.flame={value:1};let o=Ye(e,a,{uniforms:{uM:this.m,uLen:this.flame,uVis:this.vis},...Ot,side:pt,vs:t+"uniform float uLen; varying vec2 vU; void main(){ vU = uv; vec3 p = position; p.z = 1.08 + (p.z-1.08)*uLen; gl_Position = place(ship(p)); }",fs:`varying vec2 vU; uniform float uVis; void main(){ if(uVis < .5) discard; float r = abs(vU.x-.5)*2., t = vU.y;
        float n = noise(vec2(vU.x*4., t*5. - uTime*26.)); float a = smoothstep(1.-t*.75,0.,r)*pow(max(0.,1.-t),1.4)*(.65+.7*n);
        gl_FragColor = vec4(mix(uA, vec3(1.), smoothstep(.55,1.2,a)*.7 + uOD*.3)*a*(.6+uOD*.7), 1.); }`},{order:6}),l=[];for(let m of[-.46,.46])for(let v of[0,1,2,0,2,3]){let S=[[-1,-1],[1,-1],[1,1],[-1,1]][v];l.push(m,.34,1.12,S[0],S[1])}let c=new _t;c.setAttribute("position",new Ke(l.filter((m,v)=>v%5<3),3)),c.setAttribute("uv",new Ke(l.filter((m,v)=>v%5>=3),2));let h=Ye(e,c,{uniforms:{uM:this.m,uVis:this.vis,uBrake:this.fxU.uBrake},...Ot,vs:t+"uniform float uBrake; varying vec2 vU; void main(){ vU = uv; vec3 w = ship(position); vec4 q = place(w); q.xy += uv*(.13 + uBrake*.26)*vec2(1., 1.5)*projectionMatrix[1][1]*.9; gl_Position = q; }",fs:`varying vec2 vU; uniform float uVis, uBrake; void main(){ if(uVis < .5) discard; float r = length(vU), a = exp(-r*r*5.)*(.25 + uBrake*1.6) + exp(-vU.y*vU.y*60.)*exp(-vU.x*vU.x*1.5)*uBrake*.7;
        gl_FragColor = vec4(vec3(1.,.08,.12)*a + vec3(1.,.7,.7)*exp(-r*r*40.)*uBrake, 1.); }`},{reflect:!1,order:7}),u=this.aura=Ye(e,i.geometry,{uniforms:{uM:this.m,uVis:this.vis,uReady:this.fxU.uReady},...Ot,side:Ni,vs:t+"uniform float uReady; varying vec3 vN, vW, vL; void main(){ vL = position; vec3 p = position + normal*(.05 + .05*sin(uTime*9.))*uReady; vN = mat3(uM)*normal; vW = ship(p); gl_Position = place(vW); }",fs:`varying vec3 vN, vW, vL; uniform float uVis, uReady; void main(){ if(uVis < .5 || uReady < .02) discard;
        float fr = pow(1. - abs(dot(normalize(vN), normalize(cameraPosition - vW))), 2.2), run = .5 + .5*sin(vL.z*9. - uTime*16.);
        gl_FragColor = vec4(mix(uA, vec3(1.), .3)*fr*uReady*(.9 + .9*run), 1.); }`},{reflect:!1,order:5});this.meshes.push(i,o,h,u),this.hist=[],this.trailMeshes=[];let d=4,f=this.tg=new _t,p=d*(wn+1)*2,y=[];f.setAttribute("position",new kt(new Float32Array(p*3),3).setUsage(Os));let g=new Float32Array(p*3);for(let m=0;m<d;m++)for(let v=0;v<=wn;v++)for(let S=0;S<2;S++){let _=(m*(wn+1)+v)*2+S;g.set([S*2-1,v/wn,m],_*3),v<wn&&!S&&y.push(_,_+1,_+2,_+1,_+3,_+2)}f.setAttribute("tuv",new kt(g,3)),f.setIndex(y),this.tStyle={value:0},this.trail=Ye(e,f,{uniforms:{uStyle:this.tStyle,uVis:this.vis},...Ot,side:pt,vs:"attribute vec3 tuv; varying vec3 vT; void main(){ vT = tuv; gl_Position = place(position); }",fs:`varying vec3 vT; uniform float uStyle, uVis;
        void main(){ if(uVis < .5) discard; float r = abs(vT.x), t = vT.y, a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t); vec3 c = uA;
          if(uStyle < .5) a *= exp(-r*r*3.);
          else if(uStyle < 1.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : uB; }
          else if(uStyle < 2.5){ a *= .16 + smoothstep(.12,.0,abs(r-.93))*.9 + .3*step(.7,fract(t*16.-uTime*5.)); c = mix(uA,uB,t); }
          else if(uStyle < 3.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : (vT.z < 1.5 ? uC*1.3 : (vT.z < 2.5 ? uB : vec3(.9,.95,1.))); }
          else if(uStyle < 4.5){ a *= step(.42,fract(t*9. - uTime*3.5 + r*.22))*smoothstep(1.,.75,r)*1.1; c = mix(uB,vec3(1.),.15); }
          else { a *= exp(-r*r*4.)*(.35+.9*noise(vec2(vT.x*3.+vT.z*7., t*13.-uTime*16.))); c = mix(vec3(1.),uA,smoothstep(0.,.35,t)); c = mix(c,uB,smoothstep(.3,1.,t)); }
          if(uStyle > 5.5){ a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t)*(.5+.5*smoothstep(1.,.7,r)); c = .55+.45*cos(6.283*(vT.x*.42+t*.8-uTime*.5+vec3(0.,.67,.33))); }
          c = mix(c, vec3(1.), uOD*.35); gl_FragColor = vec4(c*a*(.30+uOD*.45), 1.); }`},{order:5}),this.setTrail("ion")}setPaint(e){let t=Pn[e]||Pn.stock,i=this.paint;i.uHull.value.set(t[2]),i.uS1.value.set(t[3]),i.uS2.value.set(t[4]),i.uPaint.value.set(t[5],{4:.9,0:.35,7:.15,6:.1}[t[5]]??.3,0)}setKit(e){if(this.kit===e)return;this.kit=e;let t=this.craft;this.craft=null,this.setCraft(t||"vector")}setCraft(e){if(this.craft===e)return;this.craft=e;let t=tu(e,this.kit),i=this.body.geometry;this.body.geometry=t,this.body.userData.mirror.geometry=t,this.aura.geometry=t,i.dispose()}setTrail(e){this.t=tp[e]||tp.ion,this.tStyle.value=this.t.style,this.tg.setDrawRange(0,this.t.off.length*wn*6)}reset(){this.hist.length=0}update(e,t,{time:i,visible:n,hover:r=1,weather:a=null}){let o=t.p,l=this.group,c=o.slide>0;l.x=o.x,l.y=Qe(l.y,o.y+(c?.02:.3+Math.sin(i*5)*.035*r),o.ground?22:60,e),l.roll=Qe(l.roll,Math.max(-.95,Math.min(.95,-o.vx*.032)),16,e),l.yaw=Qe(l.yaw,Math.max(-.4,Math.min(.4,-o.vx*.012)),14,e),l.pitch=Qe(l.pitch,o.ground?c?-.05:0:Math.max(-.4,Math.min(.45,o.vy*.026)),14,e),l.squash=Qe(l.squash,c?.6:1,24,e),this.m.value.compose(np.set(l.x,l.y,0),sp.setFromEuler(Qx.set(l.pitch,l.yaw,l.roll)),rp.set(c?1.2:1.12,l.squash*1.12,1.08));let h=t.invuln>0&&t.alive&&Math.sin(i*48)<-.2&&!t.mode.zen;this.vis.value=n&&!h?1:0,this.heat.value=Qe(this.heat.value,t.invuln>0?1:0,8,e),this.shield.value=Qe(this.shield.value,t.grace>0?1.2*(.5+.5*Math.sin(i*30)):t.shield?.12:0,12,e),this.flame.value=.8+Oe.uSpeed.value*1.3+t.odBlend*1.8+Math.sin(i*70)*.08;let u=this.fxU,d=e>0?(this.lastSpeed-t.speed)/e:0;this.lastSpeed=t.speed,d>2.5||t.pw?.warp>0||t.over&&t.alive?this.brakeT=.35:this.brakeT=Math.max(0,this.brakeT-e),u.uBrake.value=Qe(u.uBrake.value,this.brakeT>0?1:o.slide>0?.45:0,18,e),u.uReady.value=Qe(u.uReady.value,t.energy>=100&&!(t.od>0)&&t.alive?1:0,6,e);let f=t.mode.zen?0:Math.max(t.invuln>0?1:0,(t.mode.shield||0)>0&&t.shield===0?.75:0);for(u.uDamage.value=Qe(u.uDamage.value,f,f>u.uDamage.value?20:.8,e),this.damage=u.uDamage.value,a&&u.uWeather.value.lerp(a,1-Math.exp(-e*1.5)),this.trail.visible=n,this.trail.userData.mirror.visible=n,this.hist.unshift({t:i,x:l.x,y:l.y+.28,r:l.roll});this.hist.length>2&&this.hist[this.hist.length-2].t<i-1.1;)this.hist.pop();let p=this.tg.attributes.position,y=p.array,g=this.t,m=.5*g.len,v=17+t.odBlend*6,S=0,_=0;for(let E=0;E<=wn;E++){let T=E/wn*m,x=i-T;for(;S<this.hist.length-2&&this.hist[S+1].t>x;)S++;let b=this.hist[S],P=this.hist[S+1]||b,C=b.t>P.t?Math.min(1,Math.max(0,(b.t-x)/(b.t-P.t))):0,L=b.x+(P.x-b.x)*C,N=b.y+(P.y-b.y)*C,q=b.r+(P.r-b.r)*C,A=1.15+T*v,U=Math.cos(q),G=Math.sin(q);for(let V=0;V<g.off.length;V++){_=(V*(wn+1)+E)*6;let ie=g.off[V],$=0,K=g.width*(g.style===2?1-E/wn*.5:1);if(g.helix){let ne=x*17+V*Math.PI;ie=Math.cos(ne)*g.helix,$=Math.sin(ne)*g.helix*.5}y[_]=L+(ie-K)*U-$*G,y[_+1]=Math.max(.06,N+(ie-K)*G+$*U),y[_+2]=A,y[_+3]=L+(ie+K)*U-$*G,y[_+4]=Math.max(.06,N+(ie+K)*G+$*U),y[_+5]=A}}p.needsUpdate=!0}},np=new k,sp=new en,Qx=new _n,rp=new k,Ql=class{constructor(e){this.m={value:new At},this.fade={value:0},this.craft=null,this.mesh=Ye(e,tu("vector"),{uniforms:{uM:this.m,uFade:this.fade},...Ot,side:pt,vs:`uniform mat4 uM; attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
        void main(){ vL = position; vB = bary; vG = glow; vN = mat3(uM)*normal; vW = (uM*vec4(position,1.)).xyz; gl_Position = place(vW); }`,fs:`varying vec3 vB, vN, vW, vL; varying float vG; uniform float uFade;
        void main(){ if(uFade < .01) discard;
          vec3 n = normalize(vN), v = normalize(cameraPosition - vW); float fr = pow(1. - abs(dot(n, v)), 2.);
          vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.5 + .02, vB); float e = 1. - min(l.x, min(l.y, l.z));
          float scan = .55 + .45*step(.5, fract(vL.z*5. - uTime*2.5));
          vec3 c = mix(vec3(.45,.95,1.), uB, .3)*(fr*1.4 + e*1.3 + .12)*scan + vec3(1.,.5,.85)*smoothstep(.7, 1., vG)*1.2;
          gl_FragColor = vec4(fog(c, 420.)*uFade, 1.); }`},{reflect:!1,order:7})}setCraft(e){if(this.craft===e)return;this.craft=e;let t=this.mesh.geometry;this.mesh.geometry=tu(e),t.dispose()}update(e,t,i){if(!e){this.fade.value=0;return}let n=e.dist-t.dist,r=e.x-t.p.x,a=Math.min(1,Math.max(0,(Math.abs(n)-1.5)/5,(Math.abs(r)-.9)/1.4));this.fade.value=e.done?Math.max(0,this.fade.value-.03):Math.max(.18,a)*(n<-9?0:1)*Math.min(1,(330-n)/60);let o=e.slide?.6:1;this.m.value.compose(np.set(e.x,e.y+(e.slide?.02:.3+Math.sin(i*5+1)*.03),-n),sp.identity(),rp.set(1.12,1.12*o,1.08))}};var Tr=3e3,St={spark:0,shard:1,ring:2,pixel:3,glow:4},ec=class{constructor(e){this.inst=new Nt(new Xt(1,1),{p0:4,p1:4,p2:4,p3:4},Tr),this.inst.n=Tr,this.inst.commit(),this.head=0,this.lo=Tr,this.hi=-1,this.density=1,Ye(e,this.inst.geo,{...Ot,side:pt,vs:`attribute vec4 p0, p1, p2, p3; varying vec2 vU; varying vec4 vC; varying float vSh, vT;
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
        }`,fs:`varying vec2 vU; varying vec4 vC; varying float vSh, vT;
        void main(){ float r = length(vU), a;
          if(vSh < .5) a = smoothstep(1.,.1,abs(vU.x))*smoothstep(1.,.4,abs(vU.y));
          else if(vSh < 1.5){ float e = min(vU.y + .8, .8 - abs(vU.x)*1.5 - vU.y*.8); if(e < 0.) discard; a = .35 + smoothstep(.2,.0,e)*1.2; }
          else if(vSh < 2.5) a = smoothstep(.16,.0,abs(r-.84))*1.1;
          else if(vSh < 3.5){ float e = 1. - max(abs(vU.x),abs(vU.y)); a = .25 + step(e,.28)*1.; }
          else a = exp(-r*r*5.)*smoothstep(1.,.7,r);
          gl_FragColor = vec4(vC.rgb*vC.a*a*(uMirror < 0. ? .4 : 1.), 1.); }`},{order:7})}emit(e,t,i,n,r,a,o,l,c,h,u=0,d=.25,f=0){let p=this.head,y=this.inst;this.head=(p+1)%Tr,y.set("p0",p,e,t,i,Oe.uTime.value),y.set("p1",p,n,r,a,o),y.set("p2",p,l.r*c,l.g*c,l.b*c,h),y.set("p3",p,d,Oe.uDist.value,f,u),this.lo=Math.min(this.lo,p),this.hi=Math.max(this.hi,p)}burst(e,t){e=Math.round(e*this.density);let{x:i,y:n,z:r=0,w:a=0,h:o=0,d:l=0,speed:c=8,up:h=0,back:u=0,life:d=.6,colors:f,gain:p=1.6,size:y=.4,shape:g=0,scroll:m=.25,gravity:v=0}=t;for(let S=0;S<e;S++){let _=Math.random()*6.283,E=Math.acos(Math.random()*2-1),T=c*(.35+Math.random()*.9);this.emit(i+(Math.random()-.5)*a,n+(Math.random()-.5)*o,r-Math.random()*l,Math.sin(E)*Math.cos(_)*T,Math.cos(E)*T+h,Math.sin(E)*Math.sin(_)*T+u,d*(.5+Math.random()*.8),f[Math.random()*f.length|0],p*(.6+Math.random()*.7),y*(.5+Math.random()),g,m,v)}}flush(){if(!(this.hi<0)){for(let e in this.inst.a){let t=this.inst.a[e];t.clearUpdateRanges(),t.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),t.needsUpdate=!0}this.lo=Tr,this.hi=-1}}clear(){this.inst.a.p1.array.fill(0),this.lo=0,this.hi=Tr-1}};var wa={low:{name:"LOW",pr:.75,samples:1,msaa:0,reflect:!1,particles:.4},medium:{name:"MEDIUM",pr:1,samples:4,msaa:2,reflect:!0,particles:.75},high:{name:"HIGH",pr:1.5,samples:8,msaa:4,reflect:!0,particles:1},ultra:{name:"ULTRA",pr:2,samples:12,msaa:4,reflect:!0,particles:1.5}},Ct=s=>new pe(s),_a=(s,e,t,i)=>({a:Ct(s),b:Ct(e),c:Ct(t),fog:Ct(i)}),ap={hyperlight:{style:0,pal:_a("#8df2ff","#19c8ff","#3b6bff","#061233"),tint:Ct("#2fd0ff")},singularity:{style:1,pal:_a("#b98cff","#7a35ff","#ff4fd0","#10042c"),tint:Ct("#8a3dff")},fracture:{style:2,pal:_a("#ff6cc0","#ff2f9a","#b34dff","#1c0418"),tint:Ct("#ff2f8a")},whiteout:{style:3,pal:_a("#ffffff","#ffd2ec","#b9c0e0","#15161f"),tint:Ct("#cfd6ff")},solar:{style:0,pal:_a("#ffd58a","#ff9a2e","#ff5a2a","#2a0d02"),tint:Ct("#ff9a3a")}},ey={sparks:St.spark,shards:St.shard,rings:St.ring,pixels:St.pixel},qi=Ct("#2fe4ff"),si=Ct("#ff2f8e"),Wn=Ct("#9a5cff"),Fe=Ct("#ffffff"),ba=new pe(1,.72,.15),iu={block:[si,si,Fe],popup:[si,Fe],wall:[si,Wn],mover:[si,Fe,Wn],low:[qi,Fe],high:[Wn,Fe],pit:[qi,Fe],crusher:[si,Wn,Fe],drop:[si,Fe],roller:[si,Fe,Wn],pendulum:[si,Fe],laser:[qi,Fe]},ic=class{constructor(e){this.r=new Ol({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.r.outputColorSpace=Es,this.scene=new Ts,this.cam=new Ti(72,16/9,.1,1200),this.env=new Wl(this.scene),this.portals=new $l(this.scene),Uf(()=>{this.ents=new Xl(this.scene),this.boss=new Yl(this.scene),this.warp=new Jl(this.scene),this.ship=new jl(this.scene),this.ghost=new Ql(this.scene)}),this.parts=new ec(this.scene),this.post=new Bl(this.r),this.fx={trauma:0,flash:0,flashC:Fe,shock:0,shockR:9,punch:0,hurt:0,kick:0,chroma:0},this.opt={blur:.25,shake:.5,flash:.6,bloom:.45,fov:66},this.camT=0,this.garage=0,this.offset=0,this.orbit=0,this.look=new k(0,1.2,-14),this.spin=2.3,this.gP=new k(5,1.4,-1),this.gL=new k(0,.8,-1.5),this.time=0,this.scale=1,this.dead=!1,this.fxShape=0,this.x=0,this.y=0,this.setOD("hyperlight")}setOD(e){this.odStyle=ap[e]||ap.hyperlight,this.post.u.uStyle.value=this.odStyle.style,this.post.u.uTint.value.copy(this.odStyle.tint)}equip(e){this.env.set(e.env),this.ship.setPaint(e.paint),this.ship.setKit(e.kit||"stock"),this.ship.setCraft(e.craft),this.ship.setTrail(e.trail),this.ents.setOrb(e.orb),this.fxShape=ey[e.fx]??0,this.setOD(e.od)}configure(e){let t=this.q=wa[e.quality]||wa.high;Object.assign(this.opt,{blur:e.blur,shake:e.shake,flash:e.calm?Math.min(e.flash,.2):e.flash,bloom:e.bloom,fov:e.fov}),this.calm=!!e.calm,Oe.uCalm.value=this.calm?1:0,Oe.uCB.value=e.cb?1:0,this.post.u.uCalm.value=Oe.uCalm.value,this.post.configure({samples:e.blur>.01?t.samples:1,msaa:t.msaa,bloom:e.bloom>.01}),this.parts.density=t.particles,this.env.floor.u.uGloss.value=t.reflect?1:0,this.reflect=this.portals.reflect=t.reflect;for(let i of qh)i.visible=t.reflect;this.resize()}resize(){let e=window.innerWidth||1280,t=window.innerHeight||720;this.r.setPixelRatio(1);let i=window.devicePixelRatio||1,n=this.q.pr,r=(n>1.5?Math.min(2,i*1.25):n>1?Math.min(i,n):n)*this.scale;this.r.setSize(e*r,t*r,!1),this.post.resize(e*r,t*r),this.cam.aspect=e/t,this.w=e,this.h=t}setScale(e){this.scale=e,this.resize()}shake(e){this.fx.trauma=Math.min(1,this.fx.trauma+e)}flash(e,t){this.fx.flashC=e,this.fx.flash=Math.max(this.fx.flash,t)}shock(e=1){this.fx.shock=e,this.fx.shockR=0}reset(){this.dead=!1,this.ship.reset(),this.boss.off(),this.parts.clear(),Object.assign(this.fx,{hurt:0,trauma:0,chroma:0}),this.env.floor.u.uPB.value=-1}on(e,t){let i=t.p,n=this.parts,r=i.y+.5,a=this.fx,o=this.fxShape;switch(e.type){case"orb":{let l=e.prism?[si,Fe,Wn]:[qi,Fe];n.burst(e.prism?46:9,{x:e.o.px,y:e.o.py,z:-.6,speed:e.prism?11:6,back:-6,life:e.prism?.7:.4,colors:l,size:(e.prism?.45:.3)*(o===St.ring?.7:1),gain:1.7,shape:o,scroll:.12}),n.emit(e.o.px,e.o.py,-.7,0,0,0,.26,l[0],1.1,e.prism?1.1:.5,St.ring,.05),e.prism&&(this.flash(si,.1),a.punch+=.35,this.shake(.12));break}case"near":{let l=i.x+e.side*.95;n.burst(26,{x:l,y:e.side?.9:r+(e.o.type==="high"?.5:-.3),z:.2,h:e.side?1.6:.2,w:e.side?.1:1.6,speed:5,back:16,up:2,life:.5,colors:iu[e.o.type],size:.42,gain:2.2,shape:St.spark,scroll:.35,gravity:-9}),a.kick=-e.side*1.4,a.punch+=.4,a.chroma=Math.max(a.chroma,.6),this.shake(.2),this.flash(Fe,.07);break}case"perfect":this.flash(qi,.14),a.punch+=.5,n.burst(50,{x:i.x,y:r,speed:12,life:.7,colors:[qi,Fe,Wn],size:.4,shape:o,scroll:.05}),n.emit(i.x,r,0,0,0,-8,.6,Fe,1,2.4,St.ring,0);break;case"mult":e.up&&(a.punch+=.3,n.emit(i.x,r,0,0,0,-4,.45,Wn,1.3,1.6,St.ring,0));break;case"ready":n.emit(i.x,r,0,0,0,0,.6,qi,1.2,2,St.ring,0),this.flash(qi,.08);break;case"overdrive":{let l=e.tier||0;if(this.flash(Fe,.75),this.shock(1.5+l*.15),a.punch+=2.4+l*.3,a.chroma=2.2+l*.4,this.shake(.85),l>=1)for(let c=0;c<l+1;c++)n.emit(i.x,r,0,0,0,0,.5+c*.12,c%2?this.odStyle.pal.b:Fe,1.4,3.5+c*2.2,St.ring,0);l>=4&&n.burst(120,{x:i.x,y:r,speed:34,life:1.1,colors:[Ct("#ff3fa8"),Ct("#ffd21a"),Ct("#4dff3a"),Ct("#19e3ff"),Ct("#9a5cff")],size:.55,gain:2.6,shape:o,scroll:.05})}n.burst(170,{x:i.x,y:r,speed:26,life:.9,colors:[Fe,this.odStyle.pal.a,this.odStyle.pal.b],size:.6,gain:2.4,shape:o,scroll:.1});for(let l=0;l<4;l++)n.emit(i.x,r,-l*4,0,0,-20-l*14,.8,l%2?Fe:this.odStyle.pal.a,1.3,3+l,St.ring,0);break;case"odend":this.shock(.6),a.punch-=1.2,a.chroma=.8;break;case"blast":{this.warp.blast(e.range,e.nova),this.shock(e.nova?2:1.3),this.shake(e.nova?.7:.45),a.chroma=Math.max(a.chroma,e.nova?2.5:1.4),e.nova&&(this.flash(Fe,.55),a.punch+=1.5),n.burst(e.nova?160:90,{x:i.x,y:.6,z:-2,w:7,h:.4,speed:9,back:-60,up:3,life:.8,colors:e.nova?[Fe,Ct("#ff3fa8"),Ct("#ffd21a"),Ct("#19e3ff")]:[Fe,this.odStyle.pal.a,this.odStyle.pal.b],size:.5,gain:2.4,shape:o,scroll:.1});break}case"smash":{let l=e.o,c=Math.min(l.hw*2,6);n.burst(34,{x:e.x,y:(l.y0+Math.min(l.y1,3))/2,z:-1,w:c,h:Math.min(3,l.y1-l.y0),speed:13,back:-18,up:4,life:.85,colors:iu[l.type],size:.75,gain:1.7,shape:St.shard,scroll:.45,gravity:-20}),n.burst(16,{x:i.x,y:r,z:-1.4,speed:20,back:6,life:.4,colors:[Fe,this.odStyle.pal.a],size:.5,gain:2.4,scroll:.3}),n.emit(i.x,r,-1.5,0,0,0,.35,Fe,1.3,1.9,St.ring,.1),this.shake(.3),a.chroma=Math.max(a.chroma,.9),this.flash(Fe,.09),a.punch+=.25;break}case"hit":case"ghost":{let l=e.type==="ghost",c=e.o;n.burst(l?20:60,{x:e.x,y:1.2,z:-.8,w:Math.min(4,c.hw*2),h:1.8,speed:l?5:15,back:l?0:-8,up:2,life:.8,colors:iu[c.type],size:l?.4:.6,gain:l?1:2,shape:St.shard,scroll:.3,gravity:l?0:-16}),l||(this.shake(.8),a.hurt=1,a.chroma=2.4,this.flash(si,.35),a.punch-=1.4,this.shock(.8));break}case"scrape":n.burst(18,{x:e.x,y:.7,z:-.4,h:.5,speed:4,back:18,up:3,life:.4,colors:[si,Fe],size:.35,gain:2.2,scroll:.3,gravity:-14}),this.shake(.15);break;case"death":this.dead=!0,this.shake(1),a.hurt=1,a.chroma=3,this.flash(Fe,.8),this.shock(1.8),a.punch-=2,n.burst(150,{x:i.x,y:r,speed:17,back:-4,up:3,life:1.6,colors:[Fe,qi,si],size:.75,gain:2,shape:St.shard,scroll:.2,gravity:-9}),n.burst(120,{x:i.x,y:r,speed:28,life:1.1,colors:[Fe,qi,Oe.uA.value.clone()],size:.6,gain:2.6,scroll:.1});for(let l=0;l<3;l++)n.emit(i.x,r,0,0,0,0,.9+l*.3,l?si:Fe,1.4,3+l*2,St.ring,0);n.emit(i.x,r,0,0,0,0,.5,Fe,3,9,St.glow,0);break;case"portal":{let l=Ct(st[e.world].tint);this.env.set(e.world),this.flash(l.clone().multiplyScalar(.7),.8),this.shock(1.4),a.punch+=2.2,a.chroma=1.4,this.shake(.4);for(let c=0;c<5;c++)n.emit(i.x,r+.6,-c*5,0,0,-16-c*12,.8,c%2?Fe:l,1.1,3+c,St.ring,0);n.burst(120,{x:i.x,y:r,speed:22,life:.9,colors:[Fe,l],size:.5,gain:1.8,shape:o,scroll:.1});break}case"best":this.flash(Fe,.3),a.punch+=.8,n.burst(110,{x:i.x,y:r+1,z:-3,w:8,speed:15,up:6,life:1.3,colors:[Fe,qi,si,Wn],size:.5,shape:St.shard,scroll:.05,gravity:-14});break;case"shield":n.emit(i.x,r,0,0,0,0,.6,qi,1.2,1.8,St.ring,0);break;case"land":a.thump=Math.min(1,(e.v||0)/14),n.burst(8,{x:i.x,y:.1,z:.2,w:1.4,speed:4,back:8,life:.3,colors:[Oe.uA.value.clone()],size:.3,scroll:.3}),this.shake(.05);break;case"jump":n.emit(i.x,.15,.4,0,0,0,.3,qi,.7,1.1,St.ring,.3);break;case"power":{let l=Ct(fi[e.kind].tint);this.flash(l,.07),a.punch+=.6,a.chroma=Math.max(a.chroma,.8),n.burst(50,{x:i.x,y:r,z:-1,speed:7,back:-14,up:3,life:.55,colors:[l,Fe],size:.36,gain:1.6,shape:St.shard,scroll:.05});for(let c=0;c<3;c++)n.emit(i.x,r,-c*1.5,0,0,-3-c*4,.55,c%2?Fe:l,1.3,2+c,St.ring,0);break}case"bubble":this.warp.burst(),this.flash(Ct("#46ff9c"),.12),this.shake(.4),a.chroma=1.6,n.burst(60,{x:i.x,y:r,z:-1,speed:9,back:-12,up:3,life:.6,colors:[Ct("#46ff9c"),Fe],size:.4,gain:1.6,shape:St.shard,scroll:.2});break;case"bossIn":this.shake(.25),this.flash(si,.12);break;case"clutch":this.flash(ba,.3),this.shock(1.3),a.punch+=1.4,n.burst(90,{x:i.x,y:r,speed:16,life:1,colors:[ba,Fe],size:.5,shape:o,scroll:.05});break;case"repair":this.flash(new pe("#5dff8a"),.15),n.burst(40,{x:e.x,y:1,speed:8,life:.6,colors:[new pe("#5dff8a"),Fe],size:.4,scroll:.2});break;case"comboClear":this.flash(ba,.12),a.punch+=.6;break;case"bossRage":{let l=this.boss.pos;n.burst(90,{x:l.x,y:l.y,z:l.z,w:9,h:6,d:4,speed:22,life:1.1,colors:[new pe("#ff3018"),new pe("#ffb040"),Fe],size:1.4,gain:2.2,scroll:0}),this.flash(new pe("#ff2010"),.35),this.shock(1.2),this.shake(.6),a.punch-=.8;break}case"strike":{this.boss.struck();let l=this.boss.pos;n.burst(30,{x:l.x,y:l.y,z:l.z,w:3,h:3,speed:14,life:.6,colors:[ba,Fe],size:1.2,gain:2,scroll:0}),this.shake(.08);break}case"bossDown":{let l=this.boss.pos;for(let c=0;c<3;c++)n.burst(80,{x:l.x,y:l.y,z:l.z,w:10,h:6,d:6,speed:26,life:1.4,colors:[ba,Fe,si],size:1.6,gain:2.4,scroll:0,gravity:9});this.flash(Fe,.5),this.shock(1),this.shake(.6);break}}}update(e,t,i,{mode:n,beat:r,intensity:a}){let o=this.fx,l=this.opt,c=i.p,h=i.odBlend,u=this.cam;this.time+=e,Oe.uTime.value=this.time,Oe.uDist.value=i.dist,Oe.uBeat.value=r*(this.calm?.2:1);let d=Math.min(1,Math.max(0,(vs(i.speed)-330)/820));Oe.uSpeed.value=Qe(Oe.uSpeed.value,d,6,t);let f=i.od>0&&i.od<1.2&&!this.calm?.82+.18*Math.sin(this.time*15):1;Oe.uOD.value=h*f;let p=n==="game",y=p&&i.mode.heat||0;this.hyper=Qe(this.hyper||0,p&&i.hyper?1:0,4,t),this.stretchK=Qe(this.stretchK||0,p&&i.stretch?1:0,2,t),this.env.update(t,{od:h,odPal:this.odStyle.pal,speed:Oe.uSpeed.value,playerX:c.x,curve:n==="garage"?.2:1,bend:1+y*.9+this.stretchK*.3});let g=null;if(p){for(let A of i.gen.phrases)if(A.twist&&A.twist.b>i.dist-5&&A.twist.a-i.dist<700){g=A.twist;break}}{let A={dark:0,mirror:0,flip:0},U=null,G=i.dist;if(p)for(let ie of i.gen.phrases){let $=ie.zone;if(!$)continue;if($.a-G>420)break;if($.b<G-60)continue;let K={dark:[70,50],mirror:[22,22],flip:[55,45]}[$.kind];K&&(A[$.kind]=Math.max(A[$.kind],Math.min(Math.max(0,(G-($.a-K[0]))/K[0]),1,Math.max(0,($.b+K[1]-G)/K[1])))),$.kind==="bridge"&&!U&&(U=$)}let V=ie=>ie*ie*(3-2*ie);Oe.uDark.value=V(A.dark),this.post.u.uMirX.value=V(A.mirror),Oe.uFlip.value=V(A.flip),Oe.uBridge.value.set(U?U.a-G:-100,U?U.b-G:-100)}{let A=0,U=i.mode,G=i.dist;if(p&&U.length&&ty.has(U.level)){let Me=G/U.length;A=Ma((Me-.25)/.2)*(1-Ma((Me-.86)/.09))}else if(p&&!U.length&&!U.id==="attract"){let Me=G%7e3/7e3;A=Ma((Me-.55)/.1)*(1-Ma((Me-.85)/.1))}this.storm=Qe(this.storm||0,A,1,t),this.boltT=(this.boltT??4)-t,this.flashL=Math.max(0,(this.flashL||0)-t*5),this.storm>.5&&this.boltT<=0&&(this.boltT=2.5+Math.random()*4.5,this.flashL=1,this.bolt=.6+Math.random()*.4,this.flash(new pe(.85,.9,1),.45*l.flash+.1)),Oe.uGloom.value=this.storm*.85*(1-Math.min(1,this.flashL*1.6));let V=p&&!U.length&&U.id!=="attract"?G/15e3%1*3:0,ie=Math.floor(V),$=Ma(V-ie),K=op[ie%3],ne=op[(ie+1)%3];Oe.uGrade.value.set(K[0]+(ne[0]-K[0])*$,K[1]+(ne[1]-K[1])*$,K[2]+(ne[2]-K[2])*$),(!p||U.length||U.id==="attract")&&Oe.uGrade.value.set(1,1,1)}Oe.uTwist.value.set(g?g.a-i.dist:0,g?g.b-i.dist:1,g?g.turns*Math.PI*2:0,y*8e-4*Math.sin(this.time*.31)*Math.min(1,l.shake*2+.3));let m=p?(i.mode.length?.45+.55*y:Math.min(1,.3+i.dist/4e3))*(i.mode.zen?.6:1):.35;if(Oe.uHill.value=Qe(Oe.uHill.value,(sy[this.env.id]??3)*m,1.2,t),this.ents.skinId!==this.env.id&&this.ents.setSkin(this.env.id),Oe.uLevel.value=y,this.ents.update(i,this.time,n==="garage"?this.cam.position:null),this.portals.update(n==="game"?i.portal:null,i.dist,Vl,i.portalSide),this.ship.update(e,i,{time:this.time,visible:!this.dead,weather:cp[this.env.id]||lp}),this.ghost.update(p&&this.ghostState?this.ghostState:null,i,this.time),this.bossPos=this.boss.update(e,i,c),this.warp.update(e,i,this.ship.group,this.odStyle.pal),!this.dead&&e>0){c.slide>0&&Math.random()<e*70&&this.parts.burst(2,{x:c.x,y:.1,z:.9,w:1.1,speed:2.5,back:12,up:4,life:.35,colors:[Fe,Oe.uA.value.clone()],size:.3,gain:2,scroll:.3,gravity:-18});let A=tc[this.env.id];A&&c.ground&&p&&Math.random()<e*A[1]*(.4+Oe.uSpeed.value)&&this.parts.burst(1,{x:c.x,y:.06,z:1.1,w:1.3,speed:2.5,back:10,up:A[2],life:A[5],colors:A[0],size:A[4],gain:A[6],scroll:.5,gravity:A[3]});let U=this.ship.damage||0;U>.2&&p&&Math.random()<e*40*U&&this.parts.burst(1,{x:c.x+(Math.random()-.5)*.6,y:c.y+.45,z:.9,w:.3,speed:1.2,back:6,up:2.5,life:1,colors:iy,size:.9,gain:.6,scroll:.6,gravity:1.5}),U>.2&&p&&Math.random()<e*14*U&&this.parts.burst(2,{x:c.x,y:c.y+.35,z:.6,w:.8,speed:4,back:6,up:3,life:.35,colors:ny,size:.18,gain:2.4,scroll:.3,gravity:-16}),p&&this.ship.fxU.uReady.value>.5&&Math.random()<e*22&&this.parts.burst(1,{x:c.x,y:c.y+.35,z:.2,w:1.6,h:.5,d:1.6,speed:1.5,life:.4,colors:[this.odStyle.pal.a,Fe],size:.22,gain:2.4,scroll:.15}),h>.4&&Math.random()<e*90&&this.parts.burst(2,{x:c.x,y:c.y+.5,z:1.2,w:1.8,h:.5,speed:3,back:18,life:.5,colors:[this.odStyle.pal.a,Fe],size:.4,gain:2,shape:this.fxShape===St.ring?0:this.fxShape,scroll:.2})}this.parts.flush();for(let[A,U]of[["trauma",1.5],["flash",5.5],["hurt",1.8],["chroma",3.2]])o[A]=A==="trauma"?Math.max(0,o[A]-U*t):o[A]*Math.exp(-U*t);o.punch*=Math.exp(-4.5*t),o.kick*=Math.exp(-6*t),o.thump=(o.thump||0)*Math.exp(-9*t),o.shockR+=t*1.7,o.shock*=Math.exp(-2.6*t);let v=n==="game";this.camT=Qe(this.camT,v?1:0,v?5.5:3,t),this.garage=Qe(this.garage,n==="garage"?1:0,4,t),this.x=Qe(this.x,c.x,11,t),this.y=Qe(this.y,c.y,7,t),this.orbit+=t*(n==="garage"?.32:.1);let S=this.camT,_=this.garage,E=this.dead?-1.4:0,T=_>.01?-.55+Math.sin(this.orbit)*1.1*_-.1:-.62+Math.sin(this.orbit)*.1,x=5.6-_*1.7;if(nu.set(c.x*.6+Math.sin(T)*x,1.35+_*.45+Math.sin(this.orbit*1.3)*.12,Math.cos(T)*x),ru.set(c.x*.6,.75-_*.25,-1.5+_*1.4),_>.01){this.spin+=t*.28;let A=this.spin,U=this.x,G=this.y,V=4.9+Math.sin(A*.5)*.5;this.gP.set(U+Math.sin(A)*V,1.05+Math.sin(A*.7+1)*.5+G*.6,Math.cos(A)*V+.2),this.gL.set(U,.48+G*.8,.2),this.gF=33,nu.lerp(this.gP,_),ru.lerp(this.gL,_)}if(this.ship.paint.uShow.value=_,su.set(this.x*.78,5.3+this.y*.25-(c.slide>0?.35:0)-h*.35,7.6+E+h*.5),au.set(this.x*.6,.55+this.y*.15,-14),this.vic=Qe(this.vic||0,this.victory>0?1:0,2.2,t),this.victory>0&&(this.victory+=t),this.vic>.01){let A=-.5+Math.min(this.victory||3,3)*1.05,U=6.2-Math.min(this.victory||3,3)*.5;this.gP.set(this.x+Math.sin(A)*U,1.1+Math.sin(this.victory*.9)*.5,Math.cos(A)*U),this.gL.set(this.x,.6,-.4),su.lerp(this.gP,this.vic),au.lerp(this.gL,this.vic)}u.position.lerpVectors(nu,su,S),this.look.lerpVectors(ru,au,S),u.position.y-=(o.thump||0)*.28*l.shake*S;let b=o.trauma*o.trauma*l.shake,P=this.time*31,C=(Oe.uSpeed.value*.012+h*.03)*l.shake*S;u.position.x+=(Math.sin(P*1.1)+Math.sin(P*2.3))*(.22*b+C*.4),u.position.y+=(Math.sin(P*1.7+2)+Math.sin(P*2.9))*(.2*b+C*.4),u.position.y=Math.max(.4,u.position.y),u.lookAt(this.look),u.rotateZ((-c.vx*.0024+o.kick*.035*l.shake)*S+Math.sin(P*1.3)*.035*b);let L=Math.min(1,this.w/this.h/1.6);if(u.fov=46+(l.fov-46)*S-(46-(this.gF||46))*_*(1-S)+S*(Oe.uSpeed.value*9+h*12-o.punch*4.5*(o.punch>0?1:.6))+(1-L)*14,u.fov+=S*(Oe.uBeat.value*y*3.2+this.hyper*9+this.stretchK*2),u.fov=Math.max(30,Math.min(128,u.fov)),this.offset=(1-S)*(this.w>900?.17+_*.07:.05),this.offset>.002?u.setViewOffset(this.w,this.h,-this.w*this.offset,0,this.w,this.h):u.view&&u.clearViewOffset(),this.photo){let A=this.photo,U=this.ship.group;Sa.set(U.x,U.y+.45,0),u.position.set(Sa.x+Math.sin(A.yaw)*Math.cos(A.pitch)*A.dist,Sa.y+Math.sin(A.pitch)*A.dist,Sa.z+Math.cos(A.yaw)*Math.cos(A.pitch)*A.dist),u.position.y=Math.max(.12,u.position.y),u.lookAt(Sa),u.rotateZ(A.roll),u.fov=A.fov,u.view&&u.clearViewOffset()}u.updateProjectionMatrix(),u.updateMatrixWorld();let N=this.post.u;ou.set(Oe.uCurve.value.x*14400,1.2+Oe.uCurve.value.y*14400,-120).project(u);let q=A=>Number.isFinite(A)?Math.max(-1,Math.min(2,A)):.5;N.uCenter.value.set(q(ou.x*.5+.5),q(ou.y*.5+.5)),N.uTime.value=this.time,N.uOD.value=h,N.uBloom.value=l.bloom*(.62+h*.3+Oe.uBeat.value*(.05+y*.1)+this.stretchK*.08),N.uBlur.value=l.blur*S*(Oe.uSpeed.value*.16+h*.2+this.hyper*.15+Math.max(0,o.punch)*.06),N.uChroma.value=(4e-4+Oe.uSpeed.value*6e-4+h*.003+o.chroma*.011)*(h>.2&&this.odStyle.style===2?1.8:1),N.uFlash.value.set(o.flashC.r,o.flashC.g,o.flashC.b,Math.min(.85,o.flash*l.flash)),N.uHurt.value=o.hurt*(.3+.7*l.flash),N.uDmg.value=(this.ship.damage||0)*l.flash*S,N.uWet.value=Qe(N.uWet.value,Math.max((cp[this.env.id]||lp).x*(p?1:.4),this.storm||0)*S,1.5,t),N.uShock.value.set(this.scr(0),this.scr(1),o.shockR,o.shock),N.uRain.value=Qe(N.uRain.value,i.od>0&&i.odTier>=4?1:Math.max(this.hyper*.8,this.stretchK*y*.7),4,t),this.nova=Qe(this.nova||0,i.od>0&&i.odTier>=5?h:0,3,t),N.uNova.value=this.nova*Math.min(1,l.flash*2+(this.calm?0:.3)),N.uSat.value=Qe(N.uSat.value,this.dead?.25:(this.env.air.mesh.visible?1.25:1)*(1-i.warpBlend*.35),3,t),N.uWarp.value=i.warpBlend}scr(e){return e?lu.y*.5+.5:(lu.set(this.ship.group.x,this.ship.group.y+.3,0).project(this.cam),lu.x*.5+.5)}render(){this.post.render(this.scene,this.cam)}snap(){return this.render(),new Promise(e=>this.r.domElement.toBlob(e,"image/png"))}warm(){this.r.compile(this.scene,this.cam);let e=this.ents;for(let i of[e.solid,e.field,e.mover,e.mark,e.core,e.halo,e.ball,e.top,e.cage,...e.pow])i.geo.instanceCount||(i.geo.instanceCount=1);for(let i of this.boss.models)i.g.visible=!0;let t=this.env.id;this.portals.show(!0);for(let i in st)this.env.set(i),this.render();this.portals.show(!1),this.env.set(t),this.boss.off()}},ty=new Set([6,10,13,17,22,27,31,35]),op=[[1.08,.88,.8],[.5,.55,.85],[1.04,.92,1]],Ma=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),$i=(s,e,t)=>new k(s,e,t),lp=$i(0,0,0),cp={coast:$i(.45,0,0),reef:$i(.8,0,0),storm:$i(1,0,0),swamp:$i(.7,0,0),cloud:$i(.35,.15,0),frost:$i(.15,1,0),lunar:$i(0,.2,0),caldera:$i(0,0,1),rust:$i(0,0,.45),dune:$i(0,0,.3),savanna:$i(0,0,.25),haunt:$i(.2,.1,0)},tc={meridian:[["#19e3ff","#ff2f9a"],10,2,-8,.18,.4,1.6],coast:[["#bff6ff","#ffffff"],45,5,-14,.26,.45,1.1],reef:[["#7ffff0","#e0ffff"],30,3,6,.22,.8,1.1],dune:[["#e8b25c","#ffd9a0"],50,3,-4,.5,.8,.55],frost:[["#ffffff","#cfe9ff"],50,4,-6,.35,.7,.9],candy:[["#ff7ad9","#8dffb0","#ffe14a","#7fd8ff"],28,6,-18,.22,.5,1.4],haunt:[["#9be36b","#d0ffd0"],14,2,3,.6,1.1,.7],caldera:[["#ff7a2a","#ffd24a"],32,6,4,.22,.7,2],canopy:[["#b6e04a","#5fbf3a"],12,3,-3,.4,1.2,.8],cloud:[["#ffffff","#e6f6ff"],30,2,0,.7,.7,.45],lunar:[["#c9d4ff","#ffffff"],26,5,-2,.35,1.3,.7],sakura:[["#ff9ec8","#ffd6e8"],14,3,-2,.4,1.4,.9],rust:[["#ff9a3c","#ffe0a0"],32,5,-22,.18,.4,2],hexcore:[["#7d6bff","#c8c0ff"],20,4,0,.2,.4,2],prism:[["#b98cff","#9ff0ff","#ffffff"],20,4,-2,.25,.6,1.8],blackline:[["#ffffff"],18,3,0,.18,.35,2],storm:[["#cfe6ff","#ffffff"],50,5,-18,.2,.35,1.1],savanna:[["#ff8a3a","#e8b25c"],38,3,-4,.45,.8,.55],vapor:[["#ff9ee8","#9ff0ff"],20,3,-1,.25,.8,1.4],swamp:[["#9dff3a","#d8ff9a"],32,4,-12,.3,.5,1.1]};for(let s in tc)tc[s][0]=tc[s][0].map(e=>new pe(e));var iy=[new pe("#5a5460"),new pe("#8a8490")],ny=[new pe("#ffd27a"),new pe("#ff7a2a")],sy={meridian:2,coast:3.5,reef:4,dune:8,frost:6,candy:5,haunt:4,caldera:6,canopy:5,cloud:7,lunar:4.5,sakura:4,rust:3,hexcore:.5,prism:4,blackline:2,storm:5,savanna:6.5,vapor:3,swamp:3},Sa=new k,nu=new k,su=new k,ru=new k,au=new k,ou=new k,lu=new k;var Fs=s=>1+(Math.random()*2-1)*s,hp={whoosh:["chipnoise",1.6,.55],glass:["chiphat",.8,.8],crunch:["chipnoise",.7,.9],riser:["chipnoise",2.2,.35],crash:["chipnoise",.5,.5],bell:["chiphat",1.4,.7]},Ea=class{constructor(e=null){this.vol={master:.8,music:.75,sfx:.85},e&&this.build(e)}init(){if(!this.ctx)try{this.build(new AudioContext({latencyHint:"interactive"}))}catch{return}this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume()}get ready(){return!!this.ctx}build(e){this.ctx=e,this.S=Gu(e);let t=(a,o)=>{let l=e.createGain();return l.gain.value=a,l.connect(o),l},i=e.createDynamicsCompressor();i.threshold.value=-8,i.ratio.value=12,i.knee.value=6,i.attack.value=.002,i.release.value=.14,i.connect(e.destination),this.lim=i,this.master=t(this.vol.master,i),this.musicBus=t(1,this.master),this.sfxBus=t(1,this.master);let n=e.createConvolver();n.buffer=Vu(e),n.connect(t(.5,this.master)),this.send=n,this.musicSend=t(1,n),this.sfxSend=t(.35,n),this.sfxBus.connect(this.sfxSend),this.music=new Ha(e,this.S,this.musicBus,this.musicSend),this.eng=t(0,this.sfxBus),this.engF=e.createBiquadFilter(),this.engF.type="lowpass",this.engF.frequency.value=240,this.engF.connect(this.eng),this.engO=[0,7].map(a=>{let o=e.createOscillator();return o.type="sawtooth",o.detune.value=a*2,o.frequency.value=48,o.connect(this.engF),o.start(),o}),this.wind=t(0,this.sfxBus),this.windF=e.createBiquadFilter(),this.windF.type="bandpass",this.windF.Q.value=.7,this.windF.frequency.value=700,this.windF.connect(this.wind);let r=e.createBufferSource();r.buffer=this.S.noise,r.loop=!0,r.connect(this.windF),r.start(),this.last={},this.setVolumes(this.vol)}setVolumes(e){if(Object.assign(this.vol,e),!this.ctx)return;let t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master**1.5,t,.03);for(let i of[this.musicBus,this.musicSend])i.gain.setTargetAtTime(this.vol.music**1.5*.8,t,.03);this.sfxBus.gain.setTargetAtTime(this.vol.sfx**1.5,t,.03)}suspend(e){this.paused=e,this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}hit(e,t,{rate:i=1,pan:n=0,when:r=0,cut:a=0}={}){if(!this.ctx)return;let o=this.ctx,l=o.createBufferSource(),c=o.createGain(),h=o.createStereoPanner();if(this.retro&&hp[e]){let[u,d,f]=hp[e];e=u,i*=d,t*=f}if(l.buffer=this.S[e],l.playbackRate.value=i,c.gain.value=t,h.pan.value=n,a){let u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=a,l.connect(u),u.connect(c)}else l.connect(c);c.connect(h),h.connect(this.sfxBus),l.start(o.currentTime+r)}note(e,t,i,{type:n="sine",when:r=0,pan:a=0,to:o=null,det:l=0}={}){if(!this.ctx)return;t*=2,this.retro&&(n=n==="sawtooth"?"square":n==="sine"?"triangle":n,l=0,n==="square"&&(t*=.45));let c=this.ctx,h=c.currentTime+r,u=c.createOscillator(),d=c.createGain(),f=c.createStereoPanner();if(u.type=n,u.detune.value=l,u.frequency.setValueAtTime(jn(e),h),o!==null&&this.retro){let p=Math.max(2,Math.round(i*30));for(let y=1;y<=p;y++)u.frequency.setValueAtTime(jn(e+(o-e)*y/p),h+i*y/p)}else o!==null&&u.frequency.exponentialRampToValueAtTime(jn(o),h+i);d.gain.setValueAtTime(0,h),d.gain.linearRampToValueAtTime(t,h+.004),d.gain.exponentialRampToValueAtTime(6e-4,h+i),f.pan.value=a,u.connect(d),d.connect(f),f.connect(this.sfxBus),u.start(h),u.stop(h+i+.02)}limit(e,t){let i=performance.now();return i-(this.last[e]||0)<t?!0:(this.last[e]=i,!1)}get penta(){return this.music?.scale||[0,3,5,7,10]}get root(){return(this.music?.key||30)+48}duckMusic(e,t,i=.25){let n=this.music.out.gain,r=this.ctx.currentTime;n.cancelScheduledValues(r),n.setTargetAtTime(e,r,.015),n.setTargetAtTime(1,r+t,i)}orb(e,t,i){if(t){[0,7,12,19,24].forEach((o,l)=>this.note(this.root+o,.15,.5,{type:"triangle",when:l*.045,pan:i*.5})),this.hit("glass",.16,{rate:1.3});return}if(this.limit("orb",34))return;let n=e-1,r=n<15?n:10+[0,2,1,3,4,2][n%6],a=this.penta[r%5]+12*Math.floor(r/5);this.note(this.root+a,.2,.22,{pan:i}),this.note(this.root+a+12,.07,.11,{type:"triangle",pan:i}),this.note(this.root+a+24,.02,.05,{type:"square",pan:i})}near(e,t){this.hit("whoosh",.62,{rate:1.15*Fs(.08)+e*.05,pan:t*.75}),this.note(this.root+12+this.penta[Math.min(4,e-1)],.13,.28,{type:"triangle",when:.03,pan:t*.3}),this.note(this.root+(e>1?24:19)+(e>1?this.penta[Math.min(4,e-1)]:0),.09,.32,{type:"triangle",when:.085,pan:t*.3})}mult(e,t){if(!e){this.note(this.root-5,.1,.3,{type:"triangle",to:this.root-12});return}let i=this.penta;[0,i[1],i[3],i[4],12,12+i[1],12+i[3]].slice(0,2+Math.min(5,t-1)).forEach((r,a)=>{this.note(this.root+r,.1,.45,{type:"sawtooth",when:a*.035,det:-6}),this.note(this.root+r,.1,.45,{type:"triangle",when:a*.035})}),this.hit("clap",.25,{rate:1.2})}overdrive(e=0){this.hit("impact",1.15),this.hit("crash",.4,{rate:.8}),this.note(62,.24,1,{type:"sine",to:24});for(let[t,i]of[0,7,12,19,24].entries())for(let n of[-14,12])this.note(this.root-12+i,.075,1.1,{type:"sawtooth",det:n,when:t*.012,pan:n/20});this.hit("whoosh",.9,{rate:.5,when:.3}),this.hit("impact",.9,{rate:.7,when:.38}),this.note(this.root-24,.2,1.6,{type:"sawtooth",when:.38,to:this.root-12}),this.duckMusic(.12,.42,.05);for(let t=1;t<=e;t++)this.note(this.root+12+[0,7,12,19,24][t-1],.06,1.2,{type:t>3?"square":"triangle",when:.38+t*.06,pan:(t%2?-1:1)*.4});e>=5&&this.hit("riser",.5,{rate:1.4,when:.4})}blast(e){this.hit("impact",e?1.3:1,{rate:e?.55:.8}),this.hit("crash",e?.6:.35,{rate:.7}),this.hit("crunch",.7,{rate:.6,when:.05}),this.note(this.root-12,.18,.9,{type:"sawtooth",to:this.root-36})}power(e){let t={magnet:[0,4,7,12],double:[0,12,0,12,24],warp:[24,19,12,7,0],barrier:[0,7,12,19],charge:[0,5,7,12,17,19,24]}[e]||[0,12];t.forEach((i,n)=>this.note(this.root+12+i,.11,.35,{type:n%2?"square":"triangle",when:n*.045,pan:(n/t.length-.5)*.8})),this.hit("riser",.25,{rate:2.2}),this.hit("bell",.3,{rate:1.2})}bubble(){this.hit("glass",.9,{rate:.9}),this.hit("impact",.5,{rate:1.6}),[12,7,0].forEach((e,t)=>this.note(this.root+12+e,.1,.3,{type:"triangle",when:t*.05}))}powerEnd(){this.note(this.root+12,.06,.25,{type:"triangle",to:this.root})}odend(){this.note(this.root+12,.14,.6,{type:"sawtooth",to:this.root-24}),this.hit("whoosh",.5,{rate:.55})}ready_(){[0,7,12].forEach((e,t)=>this.note(this.root+12+e,.15,.4,{type:"square",when:t*.07})),this.hit("riser",.28,{rate:2})}smash(e,t){this.limit("smash",40)||(this.hit("crunch",.75,{rate:Fs(.12),pan:t}),this.hit("glass",.4,{rate:Fs(.2),pan:t}),this.note(this.root-24+this.penta[e%5],.22,.2,{type:"triangle"}))}warn(e,t){if(!this.limit("warn",110))if(e==="mover")this.note(this.root+18,.12,.07,{type:"square",pan:t}),this.note(this.root+24,.12,.07,{type:"square",pan:t,when:.09});else if(e==="popup")for(let i of[0,.07,.14])this.note(this.root-11,.15,.05,{type:"square",pan:t,when:i});else this.note(this.root,.1,.24,{type:"sawtooth",to:this.root+13,pan:t})}jump(){this.hit("whoosh",.24,{rate:1.9*Fs(.06)}),this.note(this.root-12,.09,.16,{type:"triangle",to:this.root})}pad(){this.hit("whoosh",.5,{rate:1.6}),[0,7,12].forEach((e,t)=>this.note(this.root+12+e,.09,.14,{type:"square",when:t*.035}))}bossIn(){this.hit("impact",1);for(let e=0;e<4;e++)this.note(this.root+(e%2?6:0),.12,.3,{type:"square",when:e*.32,to:this.root+(e%2?0:6)});this.note(this.root-24,.2,1.4,{type:"sawtooth",to:this.root-12})}strike(){this.hit("crunch",.8,{rate:1.3}),this.hit("impact",.6,{rate:1.4}),this.note(this.root+24,.12,.25,{type:"square",to:this.root+12})}bossDown(){this.hit("impact",1.3,{rate:.6}),this.hit("crash",.7,{rate:.6}),this.hit("crunch",1,{rate:.5,when:.1}),this.best()}land(){this.hit("softkick",.35,{rate:1.5})}slide(){this.hit("whoosh",.34,{rate:.95*Fs(.06),cut:2600})}lane(e){this.limit("lane",60)||this.hit("whoosh",.13,{rate:2.3*Fs(.08),pan:e*.35})}scrape(e){this.hit("crunch",.3,{rate:1.7*Fs(.1),pan:e})}collide(){this.hit("impact",.85,{rate:1.25}),this.hit("crunch",.85,{rate:.75}),this.hit("glass",.4,{rate:.7}),this.duckMusic(.2,.35,.3),this.music?.dip?.()}thunder(e=1){this.hit("crash",.55*e,{rate:.32}),this.hit("impact",.5*e,{rate:.4,when:.05}),this.hit("crunch",.3*e,{rate:.3,when:.2})}death(){this.hit("impact",1.3,{rate:.8}),this.hit("crunch",1,{rate:.5}),this.hit("glass",.6,{rate:.5,when:.05}),this.note(50,.2,1.4,{type:"sawtooth",to:22}),this.music.stop(.9)}ghost(){this.note(this.root-12,.07,.4,{type:"sine",to:this.root-17})}shield(){[0,5,12].forEach((e,t)=>this.note(this.root+e,.1,.4,{when:t*.06,type:"triangle"}))}perfect(){let e=this.penta;[12,12+e[1],12+e[3],24,24+e[1]].forEach((t,i)=>this.note(this.root+t,.1,.5,{type:"triangle",when:i*.05,pan:(i-2)*.25})),this.hit("crash",.14,{rate:1.5})}approach(){this.hit("riser",.5,{rate:1.15}),this.note(this.root-12,.05,.9,{type:"sawtooth",to:this.root+7})}portal(){this.hit("impact",.9),this.hit("whoosh",.8,{rate:.6}),this.hit("glass",.2,{rate:1.5}),this.note(80,.1,.5,{to:36})}sector(){this.hit("impact",.6,{rate:1.1}),this.hit("riser",.3,{rate:1.6}),[0,12,19].forEach(e=>this.note(this.root+e,.09,.9,{type:"sawtooth"}))}best(){[0,7,12,16,19,24,28,31].forEach((e,t)=>this.note(this.root+e,.11,.8,{type:"triangle",when:t*.06,pan:Math.sin(t)*.5})),this.hit("crash",.35)}tick(e){this.note(this.root+(e?12:24),.12,.12,{type:"square"})}unlock(){[0,4,7,12,16].forEach((e,t)=>this.note(this.root+12+e,.09,.6,{type:"triangle",when:t*.07}))}hover(){this.limit("hover",35)||this.note(this.root+12,.035,.05,{type:"triangle"})}click(){this.hit("bell",.16,{rate:1.5}),this.hit("softkick",.3,{rate:1.8})}back(){this.hit("bell",.12,{rate:1})}launch(){this.hit("impact",.8),this.hit("whoosh",.7,{rate:.7}),this.hit("crash",.3)}update({running:e,speed:t,od:i,intensity:n}){if(!this.ctx)return;this.music.set(n,i,t),this.music.tick();let r=this.ctx.currentTime,a=e?1:0;this.eng.gain.setTargetAtTime(a*(.05+i*.03),r,.1),this.engF.frequency.setTargetAtTime(170+t*340+i*600,r,.1);for(let o of this.engO)o.frequency.setTargetAtTime(40+t*42+i*26,r,.1);this.wind.gain.setTargetAtTime(a*(.012+t*.05+i*.05),r,.12),this.windF.frequency.setTargetAtTime(500+t*1500+i*1400,r,.12)}};var be=s=>Math.floor(s).toLocaleString("en-US"),up=20,ry=s=>{let e=(180+s*9+.9)*Math.PI/180,t=e+7.2*Math.PI/180,i=n=>`${(60+50*Math.cos(n)).toFixed(2)} ${(60+50*Math.sin(n)).toFixed(2)}`;return`<path d="M${i(e)}A50 50 0 0 1 ${i(t)}"/>`},ay={magnet:"MAGNET",double:"x2 SCORE",warp:"WARP",barrier:"BARRIER"},nc=class{constructor(e){e.innerHTML=`
      <div class="h-tl"><div class="lab">SCORE</div><div class="h-score" data-h="score">0</div>
        <div class="h-best"><i data-h="bestbar"></i></div><div class="h-bestt" data-h="best"></div></div>
      <div class="h-tr"><div class="lab" data-h="sector">WORLD 1</div><div class="h-dist"><b data-h="dist">0</b><span>M</span></div></div>
      <div class="h-time" data-h="time"></div><div class="h-ghost" data-h="ghost"></div>
      <div class="h-bl"><div class="h-speed"><b data-h="speed">0</b><span>KM/H</span></div><div class="h-sbar"><i data-h="sbar"></i></div></div>
      <div class="h-br" data-h="cbox"><div class="h-mult" data-h="mult">x1</div><div class="h-combo"><b data-h="combo">0</b> COMBO</div>
        <div class="h-cbar"><i data-h="cbar"></i></div><div class="h-nbar"><i data-h="nbar"></i></div></div>
      <div class="h-od" data-h="od"><div class="h-pws" data-h="pws"></div>
        <div class="h-dial"><svg viewBox="0 0 120 62"><path class="h-spin" d="M21 60A39 39 0 0 1 99 60"/><path class="h-spin2" d="M27 60A33 33 0 0 1 93 60"/><g class="h-segs">${Array.from({length:up},(t,i)=>ry(i)).join("")}</g></svg>
          <b data-h="odv">0</b><span data-h="odl">OVERDRIVE</span></div>
        <div class="h-side"><span class="h-shield" data-h="shield"></span></div></div>
      <div class="h-gate" data-h="gate"><div></div><div></div></div><div class="h-hint" data-h="hint"></div><div class="h-banner" data-h="banner"></div><div class="h-bossbar" data-h="bossbar"><b data-h="bossname"></b><i><s data-h="bosshp"></s></i></div><div class="h-pops" data-h="pops"></div><div class="h-toasts" data-h="toasts"></div><div class="h-frame"></div>`,this.root=e,this.e={},this.c={},e.querySelectorAll("[data-h]").forEach(t=>{this.e[t.dataset.h]=t}),this.segs=[...e.querySelectorAll(".h-segs path")],this.chips={},this.shown=0}txt(e,t){this.c[e]!==t&&(this.c[e]=t,this.e[e].textContent=t)}bar(e,t){t=Math.round(Math.max(0,Math.min(1,t))*400)/400,this.c["b"+e]!==t&&(this.c["b"+e]=t,this.e[e].style.transform=`scaleX(${t})`)}cls(e,t,i){let n=t+(e.dataset.h||"root");this.c[n]!==i&&(this.c[n]=i,e.classList.toggle(t,i))}reset(e,t){this.best=t,this.shown=0,this.e.pops.innerHTML="",this.e.banner.className="h-banner",this.e.banner.innerHTML="",this.hint(null),this.gate(null),this.e.time.style.display=e.mode.limit?"":"none",this.e.pws.innerHTML="",this.chips={},this.txt("best",t?`BEST ${be(t)}`:"SET A RECORD"),this.cls(this.root,"zen",!!e.mode.zen),this.cls(this.root,"record",!1)}update(e,t){this.shown+=(e.score-this.shown)*(1-Math.exp(-t*14)),e.score-this.shown<2&&(this.shown=e.score);{let c=String(Math.floor(this.shown)),h=Math.max(0,8-c.length);this.c.score!==c&&(this.c.score=c,this.e.score.innerHTML=`<i>${"0".repeat(h)}</i>${c}`)}this.bar("bestbar",this.best?e.score/this.best:1);{let c=e.boss;if(this.cls(this.e.bossbar,"on",!!c&&!c.down),c){this.txt("bossname",`${c.name}   ${c.hp} HITS LEFT`);let h=`${c.hp/c.max*100}%`;this.c.bw!==h&&(this.c.bw=h,this.e.bosshp.style.width=h)}}this.txt("dist",be(e.dist)),this.txt("sector",e.mode.length?`${st[e.world].name}  ${Math.min(99,Math.floor(e.dist/e.mode.length*100))}%`:st[e.world].name),this.txt("speed",String(Math.round(vs(e.speed)/3)*3)),this.bar("sbar",(vs(e.speed)-250)/1100),this.txt("mult",`x${e.multTotal}`),this.txt("combo",String(e.combo));let i=e.mult,n=Kn[i-1],r=Kn[i];this.bar("nbar",r?(e.combo-n)/(r-n):1),this.bar("cbar",e.od>0?1:e.combo?e.comboT/zs:0),this.cls(this.e.cbox,"off",e.combo===0),this.cls(this.e.cbox,"low",e.combo>0&&e.od<=0&&e.comboT<1.3),this.c.tier!==i&&(this.c.tier=i,this.e.cbox.style.setProperty("--t",(i-1)/7));let a=e.od>0,o=a?e.od/Ri.time:e.energy/100,l=Math.ceil(o*up-.001);this.c.seg!==l&&(this.c.seg=l,this.segs.forEach((c,h)=>c.classList.toggle("on",h<l))),this.cls(this.root,"od",a),this.cls(this.e.od,"ready",!a&&e.energy>=100),this.cls(this.root,"odready",!a&&e.energy>=100&&e.alive),this.cls(this.root,"practice",!!e.practice),this.cls(this.e.od,"ending",a&&e.od<1.5),this.txt("odl",a?`LV${(e.odTier||0)+1} OVERDRIVE`:e.energy>=100?"PRESS E":"ENERGY"),this.txt("odv",a?e.od.toFixed(1):String(Math.floor(e.energy))),this.powers(e),this.txt("shield",e.mode.shield?e.shield?"SHIELD UP":e.mode.regen?`SHIELD ${Math.floor(e.shieldT/e.mode.regen*100)}%`:"SHIELD LOST":""),this.cls(this.e.shield,"down",!!e.mode.shield&&!e.shield),e.mode.limit&&(this.txt("time",e.timeLeft.toFixed(e.timeLeft<10?1:0)),this.cls(this.e.time,"low",e.timeLeft<10))}powers(e){let t=Object.keys(e.pw).filter(n=>e.pw[n]>0);e.bubble&&t.push("barrier");let i=this.e.pws;for(let n in this.chips)if(!t.includes(n)){let r=this.chips[n].el;r.classList.add("gone"),setTimeout(()=>r.remove(),250),delete this.chips[n]}for(let n of t){if(!this.chips[n]){let o=document.createElement("div");o.className="chip",o.style.setProperty("--c",fi[n].tint),o.innerHTML=`<b>${ay[n]}</b><i><s></s></i>`,i.append(o),this.chips[n]={el:o,bar:o.querySelector("s"),v:-1}}let r=this.chips[n],a=n==="barrier"?1:Math.round(e.pw[n]/fi[n].time*200)/200;r.v!==a&&(r.v=a,r.bar.style.transform=`scaleX(${a})`,r.el.classList.toggle("low",n!=="barrier"&&e.pw[n]<1.8))}}bump(e){let t=this.e[e];t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}pop(e,t,i,n,r="",a=""){let o=this.e.pops;for(;o.childElementCount>5;)o.firstChild.remove();let l=document.createElement("div");l.className=`pop ${r}`,l.style.left=`${i}px`,l.style.top=`${n}px`,a&&l.style.setProperty("--c",a),l.innerHTML=`<b>${e}</b>${t?`<span>${t}</span>`:""}`,l.addEventListener("animationend",()=>l.remove()),o.append(l)}gate(e,t){let i=this.e.gate,n=e?e[0].id+e[1].id:"";this.c.gate!==n&&(this.c.gate=n,e&&e.forEach((r,a)=>{i.children[a].style.setProperty("--c",r.tint),i.children[a].innerHTML=`<b>${r.name}</b><span>${r.genre}</span>`}),i.classList.toggle("show",!!e)),e&&this.c.gside!==t&&(this.c.gside=t,i.children[0].classList.toggle("on",t===0),i.children[1].classList.toggle("on",t===1))}ghost(e,t){let i=this.e.ghost;if(!e){this.cls(i,"show",!1);return}if(this.cls(i,"show",!0),e.done){this.txt("ghost",e.finished?"GHOST FINISHED":`GHOST OUT AT ${be(e.final)} M`),this.cls(i,"ahead",!e.finished);return}let n=Math.round(t.dist-e.dist);this.txt("ghost",`GHOST  ${n>=0?"+":""}${be(n)} M`),this.cls(i,"ahead",n>=0)}struck(){let e=this.e.bossbar;e.classList.remove("hit"),e.offsetWidth,e.classList.add("hit")}bannerOn(){return performance.now()<this.bannerT}banner(e,t,i="",n=""){this.bannerT=performance.now()+1050;let r=this.e.banner;r.style.setProperty("--c",n||"#fff"),r.className="h-banner",r.offsetWidth,r.innerHTML=`<b>${e}</b>${t?`<span>${t}</span>`:""}`,r.className=`h-banner show ${i}`}toast(e,t){let i=document.createElement("div");i.className="toast",i.innerHTML=`<b>${e}</b><span>${t}</span>`,i.addEventListener("animationend",()=>i.remove());let n=this.e.toasts;for(;n.childElementCount>2;)n.firstChild.remove();n.append(i)}hint(e){let t=e?e.key+e.text:"";this.c.hint!==t&&(this.c.hint=t,this.e.hint.innerHTML=e?`${e.key.split(" ").map(i=>`<kbd>${i}</kbd>`).join("")}<span>${e.text}</span>`:"",this.e.hint.classList.toggle("show",!!e))}};var sc=[".","B","L","H","G","Z"],dp={".":"Empty",B:"Block: go around",L:"Barrier: jump",H:"Gate: slide",G:"Pit: jump",Z:"Laser: jump"},oy=".LHGZ",Ar=60,rc=6,ly={e:"easy",m:"medium",h:"hard"},Ta="ODC1";function Rr(s){let e=[];s.forEach((i,n)=>{[...i].some(r=>oy.includes(r))||e.push(n)});let t=s.filter(i=>/[^.]/.test(i)).length;return{ok:!e.length&&t>=3,bad:e,filled:t}}function cu(s,e,t="medium"){let n={...Ia(8,Wt[t]?t:"medium"),id:"custom",name:"CUSTOM COURSE",level:void 0,phrases:[],events:[],boss:null,legs:[],route:[e],custom:s.slice(0,Ar),length:1e9},r=new qs(n,7);return r.nextPhrase(),n.length=Math.ceil(r.prev.end+n.v0*2),n}function fp(s,e,t="medium"){let i=new xs(cu(s,e,t),7,e),n=new Cn,r=0;for(;i.alive&&!i.over&&i.time<300;){n.update(i),i.update(1/60);for(let a of i.events)(a.type==="hit"||a.type==="death")&&r++;i.events.length=0}return{ok:i.finished&&r===0,hits:r,dist:i.dist}}function hu(s){let e=i=>Math.max(0,Oi.indexOf(i)).toString(36),t=i=>(i||"medium")[0];return s.kind==="remix"?[Ta,"R",s.rank.toString(36),(s.seed>>>0).toString(36),t(s.diff),s.worlds.map(e).join("")].join("-"):s.kind==="endless"?[Ta,"E",s.id,t(s.diff),(s.seed>>>0).toString(36),e(s.world)].join("-"):s.kind==="custom"?[Ta,"X",e(s.world),t(s.diff),s.rows.map(i=>i.replace(/\./g,"o")).join("")].join("-"):null}var pp=s=>typeof s=="string"&&s.trim().toUpperCase().startsWith(Ta+"-");function mp(s){let e=s.trim().split("-"),t=a=>Oi[parseInt(a,36)],i=a=>{throw new Error(a)};(e[0].toUpperCase()!==Ta||e.length<5)&&i("That course code is not complete. Copy all of it");let n=e[1].toUpperCase(),r=ly[e[n==="E"||n==="X"?3:4]]||"medium";if(n==="R"){let a=[...e[5]||""].map(t);return(a.length<3||a.some(o=>!o))&&i("That Remix code names worlds this version does not have"),{kind:"remix",rank:parseInt(e[2],36)||0,seed:parseInt(e[3],36)>>>0,diff:r,worlds:a}}if(n==="E"){(!di[e[2]]||["daily","weekly"].includes(e[2]))&&i("That code is from a mode this version does not have");let a=t(e[5]);return a||i("That code names a world this version does not have"),{kind:"endless",id:e[2],diff:r,seed:parseInt(e[4],36)>>>0,world:a}}if(n==="X"){let a=t(e[2]),o=(e[4]||"").replace(/o/g,".");(!a||!st[a])&&i("That code names a world this version does not have"),(!o.length||o.length%5||/[^.BLHGZ]/.test(o))&&i("That course code is damaged. Copy all of it");let l=o.match(new RegExp(`.{${5}}`,"g")).slice(0,Ar);return Rr(l).ok||i("That course has a row with no way through"),{kind:"custom",world:a,diff:r,rows:l}}return i("That is not a course code")}var cy=[...xc,"levels"],gp={easy:"#46ff9c",medium:"#ffd45c",hard:"#ff3b5c"},hy={O:"M19 7H53V60L41 73H7V20Z",V:"M5 0L30 71L55 0",E:"M56 7H7V73H56M9 40H46",R:"M7 80V7H42L53 18V35L44 45H9M33 45L54 80",D:"M7 7H39L53 21V59L39 73H7Z",I:"M7 0V80"};function uy(){let s=0,e="";return[..."OVERDRIVE"].forEach((t,i)=>{let n=t==="I"?14:60;e+=`<path d="${hy[t]}" transform="translate(${s} 0)" stroke="url(#${i<4?"lg1":"lg2"})"/>`,s+=n+13}),`<svg class="logo" viewBox="-70 -6 690 92" role="img" aria-label="OVERDRIVE"><defs>
    <linearGradient id="lg1" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#7defff"/></linearGradient>
    <linearGradient id="lg2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset="0" stop-color="#ff8fcf"/><stop offset=".5" stop-color="#ff2f9a"/><stop offset="1" stop-color="#8a3dff"/></linearGradient>
    <mask id="cut" maskUnits="userSpaceOnUse" x="-80" y="-10" width="760" height="110"><rect x="-80" y="-10" width="760" height="110" fill="#fff"/><g fill="#000"><rect class="slit" x="-80" y="52" width="760" height="3.4"/><rect x="-80" y="61" width="760" height="2.2"/></g></mask></defs>
    <g transform="skewX(-14)" mask="url(#cut)"><g fill="none" stroke-width="14" stroke-linejoin="miter">${e}</g></g>
    <g transform="skewX(-14)" class="dash"><rect x="-52" y="18" width="46" height="5" fill="#19e3ff"/><rect x="-30" y="32" width="26" height="5" fill="#fff"/><rect x="-62" y="67" width="54" height="5" fill="#ff2f9a"/></g></svg>`}var dy=[["GRAPHICS",[["quality","Quality","pick",Object.keys(wa).map(s=>[s,wa[s].name])],["dynamic","Adaptive resolution","bool"],["bloom","Bloom",0,1],["blur","Motion blur",0,1],["fov","Field of view",55,95],["fullscreen","Fullscreen","bool"],["fps","Show frame rate","bool"]]],["ACCESSIBILITY",[["cb","Colour-blind hazard symbols","bool"],["calm","Reduced flashing","bool"],["shake","Camera shake",0,1],["flash","Screen flashes",0,1],["speed","Game speed",.7,1]]],["RETRO",[["crt","CRT scanlines","bool"],["retro","Chiptune sound effects","bool"]]],["AUDIO",[["master","Master",0,1],["music","Music",0,1],["sfx","Effects",0,1]]],["REPLAYS",[["ghosts","Race against your ghosts","bool"],["clips","Keep the last 15 seconds for clips (C)","bool"]]],["CONTROLS",[["mouse","Mouse steering","bool"],["sens","Mouse sensitivity",.4,2],["rumble","Controller vibration","bool"]]]],uu=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,fy=s=>s>=3600?`${(s/3600).toFixed(1)} h`:`${Math.floor(s/60)} min`,ac=class{constructor(e,t){this.root=e,this.api=t,this.screen=null,this.cat="paint",this.stab="records",e.addEventListener("click",i=>{let n=i.target.closest("[data-act]");n&&this.act(n.dataset.act,n.dataset.v,n)}),e.addEventListener("mouseover",i=>{let n=i.target.closest(".nav");n&&n!==this.sel&&this.select(n)}),e.addEventListener("input",i=>{i.target.dataset.set&&this.slider(i.target)})}get d(){return this.api.save.data}show(e,t){this.screen=e,this.data=t,this.root.dataset.screen=e||"",this.root.innerHTML=e?`<div class="screen s-${e}">${this[e](t)}</div>`:"",this.sel=null;let i=this.root.querySelector(".nav.first")||this.root.querySelector(".nav");i&&(this.select(i,!0),i.scrollIntoView({block:"nearest"}))}refresh(e){let t=this.sel?.dataset,i=this.root.querySelector(".scroll")?.scrollTop;this.show(this.screen,this.data),this.root.firstChild?.classList.add("still");let n=this.root.querySelector(".scroll");if(n&&i&&(n.scrollTop=i),t&&e!==!1){let r=[...this.root.querySelectorAll(".nav")].find(a=>a.dataset.act===t.act&&a.dataset.v===t.v&&a.dataset.set===t.set);r&&this.select(r,!0)}}select(e,t){this.sel&&this.sel.classList.remove("sel"),this.sel=e,e.classList.add("sel"),t||this.api.audio.hover()}key(e){if(!this.screen)return!1;let t={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]}[e];if(t&&this.sel){if(t[0]&&this.sel.matches("input")){let l=this.sel;return l.value=+l.value+t[0]*(l.max-l.min)*.05,this.slider(l),!0}let i=this.sel.getBoundingClientRect(),n=i.x+i.width/2,r=i.y+i.height/2,a=null,o=1e9;for(let l of this.root.querySelectorAll(".nav")){if(l===this.sel)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-n,u=c.y+c.height/2-r,d=h*t[0]+u*t[1],f=Math.abs(h*t[1])+Math.abs(u*t[0]);d>4&&d+f*(t[0]?4:.6)<o&&(!t[0]||f<40)&&(o=d+f*(t[0]?4:.6),a=l)}return a&&(this.select(a),a.scrollIntoView({block:"nearest"})),!0}return(e==="Enter"||e==="Space"||e==="NumpadEnter")&&this.sel?(this.screen==="over"&&performance.now()-this.shownAt<200||this.sel.matches("input")||this.sel.click(),!0):!1}act(e,t,i){let n=this.api,r=n.audio;if(e!=="play"&&e!=="resume"&&e!=="restart"&&(e==="back"||e==="menu"?r.back():r.click()),e==="mode"){if(this.d.mode===t){n.play();return}this.d.mode=t,n.save.write(),this.refresh()}else if(e==="cat")this.cat=t,n.prog.markSeen(t),n.save.write(),this.refresh(),n.preview(t);else if(e==="equip")n.prog.has(this.cat,t)?(this.d.equipped[this.cat]=t,n.save.write(),n.equip(this.cat),this.refresh()):(i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny"));else if(e==="diff")this.d.levelDiff=t,n.save.write(),this.refresh();else if(e==="deny"||e==="buy"&&!n.buy(t))i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny");else if(e!=="buy")if(e==="stab")this.stab=t,this.refresh();else if(e==="practiceToggle")this.practice=!this.practice,this.pick=null,this.refresh();else if(e==="practicePick")this.pick=+t,this.refresh();else if(e==="toggle")this.d.settings[t]=!this.d.settings[t],n.settings(t),this.refresh();else if(e==="pick"){let[a,o]=t.split(":");this.d.settings[a]=o,n.settings(a),this.refresh()}else e==="wipe"?i.dataset.arm?(n.save.reset(),n.equip(),this.refresh()):(i.dataset.arm=1,i.textContent="PRESS AGAIN TO ERASE EVERYTHING"):n[e]?.(t)}slider(e){let t=e.dataset.set;this.d.settings[t]=+e.value,e.style.setProperty("--p",(e.value-e.min)/(e.max-e.min)),e.nextElementSibling.textContent=this.val(t,+e.value),this.api.settings(t)}val(e,t){return e==="fov"?`${Math.round(t)}\xB0`:`${Math.round(t*100)}%`}menu(){let{prog:e}=this.api,t=this.d.mode,i=this.d.levelDiff||"medium",n=e.bestFor(gs(t,i)),r=this.api.dailyInfo(),a=this.api.weeklyInfo(),o=e.newCount,l=e.next({...this.d.totals,dist:0,score:0,time:0,near:0,perfect:0,overdrives:0,orbs:0,cleanDist:0,mode:""}),c=t==="levels",h=c?`${xt.length} fixed courses, each wilder than the last. Three stars on every difficulty.`:t==="daily"?`Today: <em>${r.name}</em>. ${r.desc}.`:t==="weekly"?`This week: <em>${a.name}</em> in ${st[a.world].name}. ${a.desc}. Medals at ${ms.map(p=>be(p)).join(" / ")} m pay ${Hs.map(p=>be(p)).join(" / ")} FLUX once a week.`:An.includes(t)?La({...di[t]},i).tag:di[t].tag,u=c||An.includes(t),d={easy:"Slower, roomier, three shields that recharge",medium:"As designed",hard:`Faster and denser, no shield. ${Math.round(Pr.hard.flux*100-100)}% more FLUX`},f={classic:"CLASSIC",time:"TIME ATTACK",zen:"ZEN",daily:"DAILY",weekly:"WEEKLY",levels:"LEVELS"};return`<div class="col"><div class="brand">${uy()}</div>
      <button class="nav first play" data-act="play"><b>PLAY</b><span>${c?(()=>{let p=e.nextLevel(i);return`LEVEL ${p+1}  ${xt[p].name}`})():di[t].name}</span></button>
      <div class="modes">${cy.map(p=>`<button class="nav mode ${p===t?"on":""}" data-act="mode" data-v="${p}">${f[p]}</button>`).join("")}</div>
      <div class="diffs ${u?"":"off"}">${u?pn.map(p=>`<button class="nav dif ${p===i?"on":""}" data-act="diff" data-v="${p}" style="--c:${gp[p]}">${Wt[p].name}</button>`).join("")+`<span>${c?Wt[i].tag:`${d[i]}.`}</span>`:`<span>${t==="daily"||t==="weekly"?`The ${t==="daily"?"Daily":"Weekly"} is the same for everyone: no difficulty, upgrades or craft perks`:"Zen has no difficulty: nothing can stop you"}</span>`}</div>
      <div class="mtag">${h}<br><span>${c?`${e.levelsDone()} of ${xt.length} finished, ${e.starCount()} of ${xt.length*9} stars <button class="nav alllv" data-act="levelsOpen">ALL LEVELS</button>`:n.score?`${t==="daily"?"Best today":t==="weekly"?`${n.medals?`${Ir[n.medals-1]} medal. `:""}Best this week`:"Your best"} <b>${be(n.score)}</b> at ${be(n.dist)} m`:"No score yet. Set the first one."}</span></div>
      <nav class="links"><button class="nav" data-act="garage">GARAGE${o?`<i>${o} NEW</i>`:""}</button><button class="nav" data-act="upgrades">UPGRADES<i class="fx">${be(this.d.flux||0)} FLUX</i></button><button class="nav" data-act="stats">STATISTICS</button><button class="nav" data-act="ghosts">GHOSTS</button><button class="nav" data-act="editor">EDITOR</button><button class="nav" data-act="jukebox">JUKEBOX</button><button class="nav" data-act="settingsOpen">SETTINGS</button><button class="nav" data-act="quit">QUIT</button></nav></div>
      <div class="keys"><span><kbd>A</kbd><kbd>D</kbd> move</span><span><kbd>SPACE</kbd> jump</span><span><kbd>SHIFT</kbd> or <kbd>S</kbd> slide</span><span><kbd>E</kbd> OVERDRIVE</span><span>Controllers work too</span></div>
      ${l?`<div class="target"><div class="lab">NEXT TARGET</div><b>${l.a.name}</b><span>${l.a.desc}${this.reward(l.a)}</span></div>`:""}`}reward(e){return e.reward?`<em>Unlocks ${Pi[e.reward[0]].items[e.reward[1]][0]} ${Pi[e.reward[0]].name.toLowerCase()}</em>`:""}garage(){let{prog:e}=this.api,t=this.cat,i=this.d.equipped[t];return`<div class="col wide"><h1>GARAGE</h1>
      <div class="tabs">${Object.entries(Pi).map(([n,r])=>{let a=Object.keys(r.items).some(o=>e.isNew(n,o));return`<button class="nav tab ${n===t?"on":""}" data-act="cat" data-v="${n}">${r.name}${a?"<i></i>":""}</button>`}).join("")}</div>
      <div class="items ${t==="env"||t==="paint"?"many":""} ${t==="paint"?"paints":""}">${Object.entries(Pi[t].items).map(([n,[r,a]])=>{let o=e.has(t,n),l=Fr(t,n),c=t==="paint"?`<i class="sw" style="--h:${Pn[n][2]};--s:${Pn[n][3]};--t:${Pn[n][4]}"></i>`:"";return`<button class="nav item ${n===i?"on first":""} ${o?"":"locked"}" data-act="equip" data-v="${n}">${c}<b>${r}</b><span>${o?a:l?`Locked: ${l.desc.toLowerCase()}`:"Locked: reach it through a portal"}</span><u>${n===i?"EQUIPPED":o?"EQUIP":"LOCKED"}</u></button>`}).join("")}</div>
      ${t==="od"?(()=>{let n=this.d.up.core|0;return`<p class="note">Your OVERDRIVE is <b>LV${n+1} ${Xn[n].name}</b>. ${n<5?`Next, LV${n+2} ${Xn[n+1].name}: ${Xn[n+1].adds.toLowerCase()}. Level it up with OVERDRIVE CORE in Upgrades.`:"Maximum level."}</p>`})():""}
      ${t==="env"?`<p class="note">Runs start here; portals take you onward. Now playing: ${Ga[i]} (${st[i].genre.toLowerCase()})</p>`:""}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>
      <div class="livecam"><i></i>LIVE <b>SHOWROOM</b><span>${Pi.craft.items[this.d.equipped.craft]?.[0]||"VECTOR"}  /  ${Pn[this.d.equipped.paint]?.[0]||"STOCK"} PAINT  /  ${Pi.trail.items[this.d.equipped.trail][0]} TRAIL  /  OVERDRIVE LV${(this.d.up.core|0)+1}</span></div>`}stats(){let e=this.d.totals,t=this.stab==="records",i=_s.filter(a=>this.d.ach[a.id]).length,n=(a,o)=>`<div><dt>${a}</dt><dd>${o}</dd></div>`,r=t?`<table><thead><tr><th>MODE</th><th>SCORE</th><th>DISTANCE</th><th>COMBO</th><th>TOP SPEED</th></tr></thead><tbody>${xc.flatMap(a=>An.includes(a)?pn.map(o=>[a,o]):[[a,null]]).map(([a,o])=>{let l=this.d.best[gs(a,o)];return`<tr><th>${di[a].name}${o?` <small style="color:${gp[o]}">${Wt[o].name}</small>`:""}</th>${l?`<td>${be(l.score)}</td><td>${be(l.dist)} m</td><td>${be(l.combo)}</td><td>${be(l.speed)} km/h</td>`:'<td colspan="4" class="dim">Not raced yet</td>'}</tr>`}).join("")}</tbody></table>
      <dl>${n("Runs",be(e.runs))}${n("Time raced",fy(e.time))}${n("Distance",`${(e.dist/1e3).toFixed(1)} km`)}${n("Energy collected",be(e.orbs))}${n("Prisms",be(e.prisms))}${n("Near misses",be(e.near))}${n("Perfect sequences",be(e.perfect))}${n("OVERDRIVES",be(e.overdrives))}${n("Hazards smashed",be(e.smashes))}${n("Best smash chain",be(e.bestSmash))}${n("Highest combo",be(e.maxCombo))}${n("Daily courses",be(Object.keys(this.d.daily).length))}</dl>`:this.stab==="graphs"?this.graphs():`<div class="ach">${_s.map(a=>{let o=this.d.ach[a.id],l=a.secret&&!o;return`<div class="${o?"got":""} ${l?"secret":""}"><b>${l?"? ? ?":a.name}</b><span>${l?"Secret achievement. Keep playing to find it":a.desc+this.reward(a)}</span></div>`}).join("")}</div>`;return`<div class="col xwide"><h1>STATISTICS</h1><div class="tabs"><button class="nav tab ${t?"on first":""}" data-act="stab" data-v="records">RECORDS</button><button class="nav tab ${this.stab==="ach"?"on first":""}" data-act="stab" data-v="ach">ACHIEVEMENTS ${i}/${_s.length}</button><button class="nav tab ${this.stab==="graphs"?"on first":""}" data-act="stab" data-v="graphs">GRAPHS</button></div>
      <div class="scroll">${r}</div><button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}editor(){let e=this.api.ed(),t=Rr(e.rows),i=new Set(t.bad),n={".":"",B:"BLOCK",L:"JUMP",H:"SLIDE",G:"PIT",Z:"LASER"};return`<div class="col xwide"><h1>COURSE EDITOR</h1><p class="note">Click a cell to cycle it: empty, block, barrier, gate, pit, laser. The road runs up the screen from row 1. Every row needs a way through; the autopilot drives it before you can share it.</p>
      <div class="edwrap"><div class="scroll egrid">${e.rows.map((a,o)=>`<div class="erow ${i.has(o)?"bad":""}"><em>${o+1}</em>${[...a].map((l,c)=>`<button class="nav ecell k${l==="."?"o":l} ${o===e.rows.length-1&&c===2,""}" data-act="edCell" data-v="${o}:${c}" title="${dp[l]}">${n[l]}</button>`).join("")}</div>`).reverse().join("")}<div class="estart">START</div></div>
      <div class="eside"><div class="lab">WORLD</div><button class="nav first" data-act="edWorld">${st[e.world]?.name||e.world}<i>CHANGE</i></button>
        <div class="lab">DIFFICULTY</div><button class="nav" data-act="edDiff">${Wt[e.diff]?.name||e.diff}<i>CHANGE</i></button>
        <div class="lab">LENGTH: ${e.rows.length} ROWS</div><div class="row"><button class="nav" data-act="edRows" data-v="-4" ${e.rows.length<=rc?"disabled":""}>FEWER</button><button class="nav" data-act="edRows" data-v="4" ${e.rows.length>=Ar?"disabled":""}>MORE</button></div>
        <div class="row"><button class="nav" data-act="edClear">CLEAR</button><button class="nav" data-act="edTest">TEST DRIVE</button></div>
        <button class="nav ${t.ok?"":"off"}" data-act="edShare">CHECK AND SHARE</button>
        <p class="estat ${t.ok?"ok":"no"}">${t.ok?`Every row has a way through (${t.filled} rows of hazards).`:t.filled<3?"Place hazards in at least three rows.":`Row ${t.bad.map(a=>a+1).join(", ")}: no way through.`}</p>
        ${e.msg?`<p class="emsg">${e.msg}</p>`:""}${e.code?`<textarea class="gcode" readonly spellcheck="false">${e.code}</textarea>`:""}
      </div></div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}graphs(){let e=this.d,t=e.history||[],i=d=>String(d).replace(/[<>&]/g,""),n="#19e3ff",r=560,a=74,o='<p class="gnone">Finish a few runs to see your scores here.</p>';if(t.length>=2){let d=0,f=t.map((E,T)=>(d=Math.max(d,E[2]),{i:T,s:E[2],b:d,day:E[0],mode:E[1]})),p=Math.max(1,d),y=180,g=E=>a+E/(f.length-1)*(r-a-12),m=E=>12+(1-E/p)*(y-30),v=[0,.5,1].map(E=>`<line x1="${a}" x2="${r-12}" y1="${m(p*E)}" y2="${m(p*E)}" class="gg"/><text x="${a-6}" y="${m(p*E)+4}" class="gt" text-anchor="end">${be(Math.round(p*E))}</text>`).join(""),S=f.map(E=>`<circle cx="${g(E.i)}" cy="${m(E.s)}" r="4" fill="${n}" opacity=".35"><title>Run ${E.i+1} (${i(E.day)}, ${i(di[E.mode]?.name||E.mode)}): ${be(E.s)}</title></circle>`).join(""),_=f.map((E,T)=>`${T?"L":"M"}${g(E.i).toFixed(1)},${m(E.b).toFixed(1)}`).join("");o=`<svg viewBox="0 0 ${r} ${y}" class="gsvg" role="img" aria-label="Best score over your last ${f.length} runs">${v}<path d="${_}" fill="none" stroke="${n}" stroke-width="2"/>${S}<text x="${g(f.length-1)}" y="${m(d)-8}" class="gt gv" text-anchor="end">BEST ${be(d)}</text></svg><p class="gkey"><i class="gl"></i>best so far <i class="gd"></i>each run (hover for details)</p>`}let l=(d,f,p)=>{if(!d.length)return`<p class="gnone">${p}</p>`;let y=Math.max(...d.map(m=>m[1])),g=r-170;return`<svg viewBox="0 0 ${r} ${d.length*30+4}" class="gsvg" role="img">${d.map(([m,v],S)=>`<g><title>${i(m)}: ${be(v)} ${f}</title><text x="150" y="${S*30+19}" class="gt" text-anchor="end">${i(m)}</text><rect x="158" y="${S*30+6}" width="${Math.max(4,v/y*g)}" height="18" rx="4" fill="${n}"/><text x="${162+Math.max(4,v/y*g)}" y="${S*30+19}" class="gt">${be(v)}</text></g>`).join("")}</svg>`},c={block:"Blocks",low:"Barriers",high:"Gates",mover:"Movers",popup:"Pop-ups",wall:"Walls",pit:"Pits",crusher:"Crushers",drop:"Drops",roller:"Rollers",pendulum:"Wrecking balls",laser:"Lasers",strike:"Boss beams",crush:"Crushers"},h=Object.entries(e.killers||{}).sort((d,f)=>f[1]-d[1]).slice(0,6).map(([d,f])=>[c[d]||d,f]),u=Object.entries(e.worldDist||{}).filter(([d])=>st[d]).sort((d,f)=>f[1]-d[1]).slice(0,6).map(([d,f])=>[st[d].name,Math.round(f/100)/10]);return`<div class="graphs"><h3>BEST SCORE OVER TIME</h3>${o}
      <h3>HAZARDS THAT HIT YOU MOST</h3>${l(h,"hits","Nothing has hit you yet.")}
      <h3>FAVOURITE WORLDS</h3>${l(u,"km","Race a little to see where you spend your time.")}
      <table class="sr"><caption>Graph data</caption><tr><th>Runs recorded</th><td>${t.length}</td></tr>${h.map(([d,f])=>`<tr><th>${i(d)}</th><td>${f} hits</td></tr>`).join("")}${u.map(([d,f])=>`<tr><th>${i(d)}</th><td>${f} km</td></tr>`).join("")}</table></div>`}settings(){let e=this.d.settings;return`<div class="col xwide"><h1>SETTINGS</h1><div class="scroll sets">${dy.map(([t,i])=>`<section><h2>${t}</h2>${i.map(([n,r,a,o])=>`<div class="set"><label>${r}</label>${a==="bool"?`<button class="nav tog ${e[n]?"on":""}" data-act="toggle" data-v="${n}" role="switch" aria-checked="${!!e[n]}">${e[n]?"ON":"OFF"}</button>`:a==="pick"?`<div class="picks">${o.map(([l,c])=>`<button class="nav pick ${e[n]===l?"on":""}" data-act="pick" data-v="${n}:${l}">${c}</button>`).join("")}</div>`:`<input class="nav" type="range" tabindex="-1" aria-label="${r}" data-set="${n}" min="${a}" max="${o}" step="0.01" value="${e[n]}" style="--p:${(e[n]-a)/(o-a)}"><output>${this.val(n,e[n])}</output>`}</div>`).join("")}</section>`).join("")}
      <section><h2>DATA</h2><div class="set"><label>Scores, unlocks and statistics</label><button class="nav pick" data-act="wipe">ERASE PROGRESS</button></div></section></div>
      <button class="nav back first" data-act="back">BACK<kbd>ESC</kbd></button></div>`}pause(){return`<div class="center"><h1>PAUSED</h1><button class="nav first big" data-act="resume">RESUME</button><button class="nav big" data-act="restart">RESTART<kbd>R</kbd></button><button class="nav big" data-act="photo">PHOTO MODE<kbd>P</kbd></button>${this.api.clipsOn()?'<button class="nav big" data-act="saveClip">SAVE CLIP<kbd>C</kbd></button>':""}<button class="nav big" data-act="settingsOpen">SETTINGS</button>${this.data?.zen?'<button class="nav big" data-act="finish">FINISH RUN</button>':""}<button class="nav big" data-act="menu">MAIN MENU</button></div>`}levels(){let{prog:e}=this.api,t=this.d.levelDiff||"medium",i=xt.map((r,a)=>({...r,i:a,open:e.levelOpen(a),r:this.d.levels[a]?.[t]})),n=e.nextLevel(t);return`<div class="col xwide"><h1>LEVELS</h1>
      <div class="tabs">${pn.map(r=>`<button class="nav tab ${r===t?"on":""}" data-act="diff" data-v="${r}">${Wt[r].name}</button>`).join("")}<button class="nav tab ptab ${this.practice?"on":""}" data-act="practiceToggle">PRACTICE</button><span class="startot">${e.starCount()} / ${xt.length*9} <s>&#9733;</s></span></div>
      <p class="note">${this.practice?"Practice: pick a level, then where to start. No score and no stars; a crash puts you back at your checkpoint.":`${Wt[t].tag} Stars: finish, collect 70% of the energy, take no hits.`}</p>
      ${this.practice&&this.pick!=null?`<div class="row pick"><b>LEVEL ${this.pick+1} ${xt[this.pick].name}: START FROM</b>${[0,.25,.5,.75].map((r,a)=>`<button class="nav ${a?"":"first"}" data-act="practice" data-v="${this.pick}:${r}">${r?`${r*100}%`:"START"}</button>`).join("")}</div>`:""}
      <div class="scroll lvscroll">${Ru.map(([r,a],o)=>`<h2 class="circ">CIRCUIT ${["I","II","III","IV"][o]}${o===3?"  <span>WORLD GATES: EACH LEVEL CROSSES SEVERAL WORLDS</span>":""}</h2><div class="levels">${i.slice(r,a).map(l=>{let c=st[l.world],h=l.r?.stars||[0,0,0];return`<button class="nav lvl ${l.open?"":"locked"} ${l.i===n?"first":""}" data-act="${l.open?this.practice?"practicePick":"playLevel":"deny"}" data-v="${l.i}" style="--c:${c.tint}"><em>${l.i+1}</em><b>${l.name}</b><span>${l.open?l.route?l.route.map(u=>st[u].name).join(" > "):`${c.name}  /  ${c.genre}`:"Finish the previous level"}</span><i>${h.map(u=>`<s class="${u?"on":""}">&#9733;</s>`).join("")}</i><u>${l.r?.score?be(l.r.score):`${be(l.len)} m`}</u></button>`}).join("")}</div>`).join("")}
        <h2 class="circ">REMIX  <span>A NEW COURSE EVERY PLAY. CLEAR IT TO RANK UP; ONE CRASH ENDS THE STREAK</span></h2>${(()=>{let r=this.api.remixOpen(),a=this.d.remix||{};return`<div class="levels"><button class="nav lvl remixc ${r?"":"locked"}" data-act="${r?"remix":"deny"}" style="--c:#ff5fd2"><em>?</em><b>${r?`PLAY RANK ${(a.rank||0)+1}`:"REMIX"}</b><span>${r?`Three random worlds, random hazards${a.best?`. Best streak ${a.best}`:""}`:`Finish level ${xt.length?12:""} to unlock`}</span><i></i><u>${r?`${be(Math.min(5200,3e3+(a.rank||0)*200))} m`:""}</u></button></div>`})()}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}upgrades(){let e=this.d,t=e.flux||0;return`<div class="col wide"><h1>UPGRADES</h1><div class="flux">FLUX <b>${be(t)}</b></div>
      <div class="items ups">${Nu.map((i,n)=>{let r=e.up[i.id]|0,a=r>=5,o=Da[r];return`<button class="nav item ${n?"":"first"} ${a?"on":t<o?"locked":""}" data-act="buy" data-v="${i.id}"><b>${i.name}</b><span>${a?i.show(r):`${i.show(r)}  >  ${i.show(r+1)}`}${i.next&&!a?`<em>Next: ${i.next(r)}</em>`:""}</span><i>${[0,1,2,3,4].map(l=>`<s class="${l<r?"on":""}"></s>`).join("")}</i><u>${a?"MAX":`${be(o)} FLUX`}</u></button>`}).join("")}</div>
      <p class="note">Every run earns FLUX; new level stars earn a bonus. Upgrades apply everywhere except the Daily Challenge, which stays the same for everyone.</p>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}over({run:e,res:t,unlocked:i,next:n,cause:r,flux:a=0,level:o=null,vs:l=null,remix:c=null}){let h=(m,v)=>`<div><dt>${m}</dt><dd>${v}</dd></div>`,u=t.previous-e.score,d=o?.got[0],f=c?c.ok?`<div class="pb">REMIX CLEARED  /  STREAK ${c.rank+1}  /  +${be(c.bonus)} FLUX</div>`:`<div class="miss">${be(e.dist)} of ${be(c.len)} m. ${c.rank?`Streak over at ${c.rank}`:"Streak over"}</div>`:o&&!d?`<div class="miss">${be(e.dist)} of ${be(xt[o.i].len)} m</div>`:t.isBest?'<div class="pb">NEW PERSONAL BEST</div>':`<div class="miss">${u>0?`${be(u)} short of your best`:"Matched your best"}</div>`,p=c?`REMIX  RANK ${c.rank+1}  /  ${Wt[e.diff]?.name||""}`:o?`LEVEL ${o.i+1} ${xt[o.i].name}  /  ${Wt[o.diff].name}`:`${di[e.mode]?.name||e.mode.toUpperCase()}${e.diff?`  /  ${Wt[e.diff].name}`:""}`,y=o?`<div class="stars">${["FINISH","70% ENERGY","NO HITS"].map((m,v)=>`<div class="${o.got[v]?"on":""}" style="--i:${v}"><s>&#9733;</s><span>${m}</span></div>`).join("")}</div>`:"",g=c?`<button class="nav first play" data-act="remix"><b>${c.ok?"NEXT REMIX":"NEW REMIX"}</b><span>RANK ${this.d.remix.rank+1}</span></button><div class="row"><button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="menu">MAIN MENU</button></div>`:o?`${o.next!==null?`<button class="nav first play" data-act="nextLevel"><b>NEXT LEVEL</b><span>${xt[o.next].name}</span></button><div class="row"><button class="nav" data-act="restart">RETRY</button>`:'<button class="nav first play" data-act="restart"><b>RETRY</b><span>R</span></button><div class="row">'}<button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="menu">MAIN MENU</button></div>`:'<button class="nav first play" data-act="restart"><b>RACE AGAIN</b><span>SPACE</span></button><div class="row"><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="upgrades">UPGRADES</button><button class="nav" data-act="menu">MAIN MENU</button></div>';return`<div class="center over ${t.isBest?"isbest":""}"><div class="lab">${r} / ${p}</div><div class="final" data-n="${e.score}">0</div>${f}
      <dl>${h("Distance",`${be(e.dist)} m`)}${h("Max speed",`${be(e.maxSpeed)} km/h`)}${h("Highest combo",be(e.maxCombo))}${h("Near misses",e.near)}${h("Perfects",e.perfect)}${h("Time",uu(e.time))}</dl>
      ${y}${e.medals?`<div class="medals">${Ir.map((m,v)=>`<span class="${v<e.medals?"on":""}" style="--i:${v}">${m}</span>`).join("")}</div>`:e.mode==="weekly"?`<div class="miss">Bronze at ${be(ms[0])} m</div>`:""}
      ${l?`<div class="vs ${l.won?"won":""}">${l.text}</div>`:""}<div class="fluxwin">+${be(a)} FLUX</div>
      ${o||c?"":`<div class="route">${e.route.slice(-6).map(m=>`<span style="--c:${st[m].tint}">${st[m].name}</span>`).join("")}</div>`}
      ${i.length?`<div class="earned"><div class="lab">REWARDS EARNED</div>${i.map((m,v)=>`<div style="--i:${v}"><b>${m.name}</b><span>${m.desc}${this.reward(m)}</span></div>`).join("")}</div>`:""}
      ${n&&!o?`<div class="nexts"><span>Next: <b>${n.a.name}</b> ${n.a.desc}</span><i><u style="width:${Math.round(n.pct*100)}%"></u></i></div>`:""}
      ${g}${(()=>{let m=this.api.hasGhost(),v=this.api.courseable(),S=this.api.clipsOn();return!m&&!v&&!S?"":`<div class="row ghostrow">${m?'<button class="nav" data-act="rematch">RACE THIS RUN<kbd>G</kbd></button><button class="nav" data-act="shareGhost">SHARE GHOST CODE</button>':""}${v?'<button class="nav" data-act="shareCourse">SHARE COURSE CODE</button>':""}${S?'<button class="nav" data-act="saveClip">SAVE CLIP<kbd>C</kbd></button>':""}</div><div class="codeout"></div>`})()}</div>`}showCode(e,t,i){let n=this.root.querySelector(".codeout");if(!n)return;n.innerHTML=e?`<p>${t?`Copied. Paste it to a friend: in GHOSTS on the main menu they ${i?"play this exact course":"race your exact run"}.`:"Select the code and copy it. A friend pastes it in GHOSTS on the main menu."} ${be(e.length)} characters.</p><textarea class="gcode" readonly spellcheck="false">${e}</textarea>`:"<p>This browser could not make a code.</p>";let r=n.querySelector("textarea");r&&!t&&(r.focus(),r.select())}ghosts(){let e=Object.entries(this.d.ghosts||{}),t=i=>i.kind==="level"?`LEVEL ${i.i+1}  ${xt[i.i]?.name||""}  /  ${Wt[i.diff]?.name||""}`:i.kind==="daily"?`DAILY  ${i.key}`:i.kind==="weekly"?`WEEKLY GAUNTLET  ${i.key}`:`${di[i.id]?.name||i.id}${i.diff?`  /  ${Wt[i.diff].name}`:""}`;return`<div class="col xwide"><h1>GHOSTS</h1><p class="note">Your best run on each course is kept as a ghost, and races beside you next time. Paste a friend's code to race their exact run.</p>
      <div class="lab">RACE A FRIEND'S CODE</div><textarea class="gcode" spellcheck="false" placeholder="Paste a code here: OD1-..."></textarea><div class="row"><button class="nav first" data-act="raceCode">RACE THIS CODE</button><em class="cerr"></em></div>
      <div class="lab">YOUR GHOSTS</div><div class="scroll gscroll">${e.length?e.sort((i,n)=>i[0].localeCompare(n[0])).map(([i,n])=>`<button class="nav gh" data-act="raceSaved" data-v="${i}"><b>${t(n)}</b><span>${be(n.score)} points  /  ${be(n.dist)} m${n.finished&&n.kind==="level"?`  /  ${n.time.toFixed(2)} s`:""}  /  ${(n.craft||"vector").toUpperCase()}</span><i>RACE</i></button>`).join(""):'<p class="note">No ghosts yet. Finish a level, or race a Daily, Weekly or endless mode, and your best run is saved here.</p>'}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}codeError(e){let t=this.root.querySelector(".cerr");t?(t.textContent=e,t.classList.remove("flashin"),t.offsetWidth,t.classList.add("flashin")):(this.api.ghosts(),requestAnimationFrame(()=>this.codeError(e)))}animateOver(){this.shownAt=performance.now();let e=this.root.querySelector(".final"),t=+e.dataset.n,i=performance.now(),n=()=>{if(!e.isConnected)return;let r=Math.min(1,(performance.now()-i)/380),a=1-(1-r)**4;e.textContent=be(t*a),r<1&&requestAnimationFrame(n)};n(),setTimeout(()=>{e.isConnected&&(e.textContent=be(t))},450)}jukebox(){let e=this.api.juke(),t=Oi.filter(n=>this.api.songOpen(n)).length,i=e.id&&st[e.id];return`<div class="col xwide"><h1>JUKEBOX</h1><p class="note">Every world has its own song. Reach a world to unlock its track: ${t} of ${Oi.length} unlocked.</p>
      <div class="scroll lvscroll jscroll"><div class="levels">${Oi.map((n,r)=>{let a=st[n],o=this.api.songOpen(n);return`<button class="nav lvl trk ${o?"":"locked"} ${n===e.id?"on first":""}" data-act="${o?"jukePlay":"deny"}" data-v="${n}" style="--c:${a.tint}"><em>${String(r+1).padStart(2,"0")}</em><b>${o?Ga[n]:"? ? ?"}</b><span>${o?`${a.name}  /  ${a.genre}`:`Reach ${a.name} to unlock`}</span><i>${n===e.id?"&#9654;":""}</i><u>${o?`${Ys[n].bpm} BPM`:""}</u></button>`}).join("")}</div></div>
      ${i?`<div class="nowp" style="--c:${i.tint}"><div class="viz">${"<s></s>".repeat(18)}</div><div><div class="lab">NOW PLAYING</div><b>${Ga[e.id]}</b><span>${i.name}  /  ${i.genre}</span><div class="jbar"><i></i></div><div class="jtime">0:00 / 0:00</div></div>
        <div class="jbtns"><button class="nav" data-act="jukeNext">NEXT TRACK</button><button class="nav ${e.boss?"on":""}" data-act="jukeBoss">BOSS MIX ${e.boss?"ON":"OFF"}</button><button class="nav" data-act="jukeAll">${e.all?"PLAY ALL":"REPEAT ONE"}</button></div></div>`:""}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}jukeTick(e,t,i,n){let r=this.root;if(!this.jk||!this.jk.bar.isConnected){let l=r.querySelector(".jbar i");if(!l)return;this.jk={bar:l,time:r.querySelector(".jtime"),viz:[...r.querySelectorAll(".viz s")],lv:new Float32Array(18)}}let a=this.jk;a.bar.style.transform=`scaleX(${e.toFixed(4)})`;let o=`${uu(t)} / ${uu(i)}`;a.tx!==o&&(a.tx=o,a.time.textContent=o),a.viz.forEach((l,c)=>{let h=.12+n*(.55+.45*Math.sin(c*1.7+t*3))*(1-Math.abs(c-8.5)/14)+.08*Math.sin(t*(2+c*.37));a.lv[c]+=(Math.max(.06,h)-a.lv[c])*.35,l.style.transform=`scaleY(${a.lv[c].toFixed(3)})`})}photo(){let e=this.api.photoInfo();return`<div class="pbar"><div class="lab">PHOTO MODE</div><p>Drag or <kbd>A</kbd><kbd>D</kbd><kbd>W</kbd><kbd>S</kbd> orbit  /  wheel or <kbd>Q</kbd><kbd>E</kbd> zoom  /  <kbd>Z</kbd><kbd>X</kbd> tilt  /  <kbd>C</kbd><kbd>V</kbd> lens  /  <kbd>H</kbd> hide this</p>
      <div class="row"><button class="nav first" data-act="photoSave">SAVE PHOTO<kbd>ENTER</kbd></button><button class="nav" data-act="photoFilter">FILTER: ${["NONE","NOIR","SEPIA","ARCTIC","VAPOR","PUNCH","8-BIT"][e?.filter||0]}<kbd>F</kbd></button><button class="nav" data-act="photoExit">BACK<kbd>ESC</kbd></button></div><em class="saved"></em></div>`}photoSaved(){let e=this.root.querySelector(".saved");e&&(e.textContent="SAVED TO YOUR DOWNLOADS FOLDER",e.classList.remove("flashin"),e.offsetWidth,e.classList.add("flashin"))}bye(){return'<div class="center"><h1>SEE YOU OUT THERE</h1><p>Your progress is saved. You can close this window.</p><button class="nav first big" data-act="menu">BACK TO MENU</button></div>'}};var oc=()=>{let s=new Date,e=t=>String(t).padStart(2,"0");return`${s.getFullYear()}${e(s.getMonth()+1)}${e(s.getDate())}-${e(s.getHours())}${e(s.getMinutes())}${e(s.getSeconds())}`};function lc(s,e){let t=document.createElement("a"),i=URL.createObjectURL(s);t.href=i,t.download=e,t.style.display="none",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(i),3e4)}var cc=1280,hc=720,vp=30,py=15,xp=30,du={sound:["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"],quiet:["video/mp4;codecs=avc1.42E01F","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"]},yp=(s,e)=>s.find(t=>!(e&&t.startsWith("video/mp4"))&&MediaRecorder.isTypeSupported(t))||"",uc=class{constructor(e,t){this.src=e,this.audio=t,this.on=!1,this.recs=[],this.held=!1,this.type=typeof MediaRecorder<"u"&&HTMLCanvasElement.prototype.captureStream?yp(du.quiet):null}get supported(){return this.type!==null}begin(){if(this.end(),!this.supported)return;this.cv||(this.cv=Object.assign(document.createElement("canvas"),{width:cc,height:hc}),this.g=this.cv.getContext("2d"),this.stream=this.cv.captureStream(vp));let e=this.audio;if(e.ready&&e.ctx.state==="running"&&!this.sound)try{this.sound=e.ctx.createMediaStreamDestination(),e.lim.connect(this.sound),this.stream.addTrack(this.sound.stream.getAudioTracks()[0])}catch{this.sound=null}this.type=yp(this.sound?du.sound:du.quiet,this.noMp4),this.on=!0,this.held=!1,this.t=0,this.next=0,this.recs=[this.recorder(),null]}end(){this.on=!1;for(let e of this.recs)if(e){e.dead=!0;try{e.m.stop()}catch{}}this.recs=[]}recorder(){let e=new MediaRecorder(this.stream,{mimeType:this.type||void 0,videoBitsPerSecond:6e6}),t={m:e,parts:[],age:0};return e.ondataavailable=i=>{i.data.size&&t.parts.push(i.data)},e.start(1e3),t}hold(e){if(!(!this.on||this.held===e)){this.held=e;for(let t of this.recs)if(t)try{e?t.m.pause():t.m.resume()}catch{}}}frame(e){if(!this.on||this.held)return;for(let l of this.recs)l&&(l.age+=e);let t=this.recs[0];if(!this.checked&&t.age>3&&(this.checked=!0,!t.parts.length&&this.type.startsWith("video/mp4"))){this.noMp4=!0,this.begin();return}!this.recs[1]&&this.recs[0].age>=py&&(this.recs[1]=this.recorder());for(let l=0;l<2;l++){let c=this.recs[l];c&&c.age>=xp&&(c.dead=!0,c.m.stop(),this.recs[l]=this.recorder())}if(this.t+=e,this.t<this.next)return;this.next=this.t+1/vp-.004;let i=this.g,n=this.src,r=Math.max(cc/n.width,hc/n.height),a=n.width*r,o=n.height*r;i.drawImage(n,(cc-a)/2,(hc-o)/2,a,o),i.font='700 22px "Courier New", monospace',i.textAlign="right",i.fillStyle="rgba(255,255,255,.55)",i.fillText("OVERDRIVE",cc-22,hc-20)}get length(){let e=this.best();return e?Math.round(e.age):0}best(){return this.recs.filter(Boolean).sort((e,t)=>t.age-e.age).find(e=>e.age<=xp+1)||null}save(){let e=this.best();if(!this.on||!e||e.age<1)return Promise.resolve(0);let t=this.recs.indexOf(e),i=Math.round(e.age);if(this.recs[t]=this.recorder(),this.held)try{this.recs[t].m.pause()}catch{}return new Promise(n=>{e.m.onstop=()=>{let r=(this.type||"video/webm").split(";")[0];lc(new Blob(e.parts,{type:r}),`overdrive-clip-${oc()}.${r==="video/mp4"?"mp4":"webm"}`),n(i)};try{e.m.state==="paused"&&e.m.resume(),e.m.requestData(),e.m.stop()}catch{n(0)}})}};var dc=class{constructor(){this.d=[],this.x=[],this.y=[],this.sl=[],this.next=0}tick(e){let t=e.p;for(;e.time>=this.next;)this.d.push(e.dist),this.x.push(t.x),this.y.push(t.y),this.sl.push(t.slide>0?1:0),this.next+=1/10}get n(){return this.d.length}},_p=s=>s<<1^s>>31,bp=s=>s>>>1^-(s&1);function Aa(s,e){for(e>>>=0;e>127;)s.push(e&127|128),e>>>=7;s.push(e)}function Ra(s,e){let t=0,i=0,n;do n=s[e.i++],t|=(n&127)<<i,i+=7;while(n&128);return t>>>0}function my(s){let e=[],t=0,i=0,n=0;Aa(e,s.n);for(let r=0;r<s.n;r++){let a=Math.round(s.d[r]*20),o=Math.round(s.x[r]*20),l=Math.round(s.y[r]*20);Aa(e,a-t),Aa(e,_p(o-i)),Aa(e,_p(l-n)<<1|s.sl[r]),t=a,i=o,n=l}return Uint8Array.from(e)}function gy(s,e={i:0}){let t=Ra(s,e),i=new Float32Array(t),n=new Float32Array(t),r=new Float32Array(t),a=new Uint8Array(t),o=0,l=0,c=0;for(let h=0;h<t;h++){o+=Ra(s,e),l+=bp(Ra(s,e));let u=Ra(s,e);c+=bp(u>>>1),a[h]=u&1,i[h]=o/20,n[h]=l/20,r[h]=c/20}return{n:t,d:i,x:n,y:r,sl:a}}var pu=s=>{let e="";for(let t=0;t<s.length;t+=32768)e+=String.fromCharCode(...s.subarray(t,t+32768));return btoa(e)},mu=s=>Uint8Array.from(atob(s),e=>e.charCodeAt(0)),Mp=(s,e)=>({...s,path:pu(my(e))}),Sp=s=>s&&s.path?new fu(s,gy(mu(s.path))):null;async function wp(s,e){return new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(e)).arrayBuffer())}async function Ep(s){let{path:e,...t}=s,i=new TextEncoder().encode(JSON.stringify(t)),n=mu(e),r=[];Aa(r,i.length);let a=new Uint8Array(r.length+i.length+n.length);a.set(r),a.set(i,r.length),a.set(n,r.length+i.length);let o=await wp(a,new CompressionStream("deflate-raw"));return"OD1-"+pu(o).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function Tp(s){let e=String(s||"").replace(/\s+/g,""),t=/^OD1-([A-Za-z0-9_-]+)$/.exec(e);if(!t)throw new Error("That is not an OVERDRIVE ghost code. Codes start with OD1-");let i;try{i=await wp(mu(t[1].replace(/-/g,"+").replace(/_/g,"/")),new DecompressionStream("deflate-raw"))}catch{throw new Error("The code is incomplete. Copy the whole code and try again")}let n={i:0},r=Ra(i,n);return{...JSON.parse(new TextDecoder().decode(i.subarray(n.i,n.i+r))),path:pu(i.subarray(n.i+r))}}var fu=class{constructor(e,t){this.meta=e,this.p=t,this.end=(t.n-1)/10}at(e,t={}){let i=this.p,n=Math.max(0,Math.min(i.n-1,e*10)),r=Math.min(i.n-2,Math.floor(n)),a=i.n>1?n-r:0,o=Math.max(0,r);return t.dist=i.d[o]+(i.d[o+1]-i.d[o])*a||i.d[o]||0,t.x=i.x[o]+(i.x[o+1]-i.x[o])*a||i.x[o]||0,t.y=i.y[o]+(i.y[o+1]-i.y[o])*a||0,t.slide=i.sl[Math.round(n)]===1,t.done=e>=this.end,t}get finalDist(){return this.p.n?this.p.d[this.p.n-1]:0}};var Ap=["NONE","NOIR","SEPIA","ARCTIC","VAPOR","PUNCH","8-BIT"],En=s=>document.getElementById(s),vy={...di.zen,id:"attract",v0:70,vMax:70,gapScale:1.2},fc={roller:[[.3,50,30],[.4,50,25],[.55,50,20],[.7,70]],pendulum:[[.5,160,260],[.5,160]],drop:[[.9,90]],crusher:[[.35,380]],laser:[[.4,35,35],[.4,35,35],[.4,35]],strike:[[.8,260,60],[.4,120]],popup:[[.5,60,70],[.5,60]],mover:[[.4,90,90],[.4,90]]},Rp=["menu","garage","stats","settings","bye","levels","upgrades","jukebox","ghosts","editor"],pc={rush:["ORB RUSH","Grab every orb"],surge:["SURGE","Double score. Stay clean"],boost:["BOOST LANE","Hit every pad"],corkscrew:["CORKSCREW","The road twists. Ride the spiral"],hyper:["HYPERSPEED","30% faster. Double score"],stampede:["STAMPEDE","Heavy hazards. Double score"],blackout:["BLACKOUT","The lights go out. Only hazards glow"],mirror:["MIRROR WORLD","Left is right. Right is left"],flip:["GRAVITY FLIP","The world turns over. Hold your line"],bridge:["NARROW BRIDGE","Three lanes. Nowhere to hide"]},gu=class{constructor(){this.save=new Na,this.prog=new Wa(this.save),this.audio=new Ea,this.input=new Ua,this.view=new ic(En("view")),this.hud=new nc(En("hud")),this.clips=new uc(this.view.r.domElement,this.audio),this.ui=new ac(En("ui"),{save:this.save,prog:this.prog,audio:this.audio,dailyInfo:()=>this.daily(),remix:()=>this.remix(),remixOpen:()=>this.prog.levelOpen(Pu+1),play:()=>this.play(),restart:()=>this.restart(),weeklyInfo:()=>this.weekly(),rematch:()=>this.rematch(),shareGhost:()=>this.shareGhost(),ghosts:()=>this.go("ghosts"),raceCode:()=>this.raceCode(this.ui.root.querySelector(".gcode")?.value),hasGhost:()=>!!this.lastGhost,raceSaved:e=>this.raceGhost(this.save.data.ghosts[e]),playLevel:e=>this.playLevel(+e),nextLevel:()=>this.playLevel(this.result.level.next,this.level.diff),levelsOpen:()=>{this.state==="over"&&this.attract(),this.go("levels")},upgrades:()=>this.go("upgrades"),buy:e=>this.buy(e),resume:()=>this.resume(),menu:()=>this.menu(),finish:()=>{this.ui.show(null),this.sim.alive=!1,this.finish("RUN COMPLETE")},garage:()=>{this.attract(),this.showroom(),this.go("garage")},stats:()=>this.go("stats"),settingsOpen:()=>{this.back=this.state,this.state="settings",this.ui.show("settings")},jukebox:()=>this.jukebox(),jukePlay:e=>this.jukePlay(e),jukeNext:()=>this.jukeNext(),jukeBoss:()=>{this.juke.boss=!this.juke.boss,this.audio.music.boss=this.juke.boss,this.ui.refresh()},jukeAll:()=>{this.juke.all=!this.juke.all,this.ui.refresh()},juke:()=>this.juke,songOpen:e=>this.songOpen(e),saveClip:()=>this.saveClip(),clipsOn:()=>this.clips.on,shareCourse:()=>this.shareCourse(),courseable:()=>{let e=this.info;return!!e&&["remix","endless","custom"].includes(e.kind)},editor:()=>this.go("editor"),ed:()=>this.ed,edCell:e=>this.edCell(e),edRows:e=>this.edRows(+e),edWorld:()=>this.edWorld(),edDiff:()=>this.edDiff(),edClear:()=>this.edClear(),edTest:()=>this.edTest(),edShare:()=>this.edShare(),photo:()=>this.photo(),photoSave:()=>this.photoSave(),photoFilter:()=>this.photoFilter(1),photoExit:()=>this.photoExit(),photoInfo:()=>this.view.photo,goBack:()=>this.goBack(),back:()=>this.goBack(),quit:()=>this.quit(),settings:e=>this.applySettings(e),equip:e=>{this.equip(),this.preview(e)},preview:e=>this.preview(e)}),this.state="menu",this.slowmo=1,this.slowT=0,this.frames=[],this.scaleUps=0,this.good=0,this.input.onKey=(e,t)=>this.key(e,t),this.input.onOverdrive=()=>this.trigger(),this.input.onMouseToggle=()=>{let e=this.save.data.settings;e.mouse=!e.mouse,this.applySettings("mouse"),this.hud.banner(e.mouse?"MOUSE STEERING":"KEYBOARD STEERING",e.mouse?"Click jumps, right-click slides":"")},addEventListener("resize",()=>this.view.resize()),addEventListener("pointerdown",()=>this.gesture(),!0),addEventListener("keydown",()=>this.gesture(),!0),addEventListener("blur",()=>this.pause()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.pause(),this.audio.suspend(document.hidden)}),document.addEventListener("fullscreenchange",()=>{!!document.fullscreenElement?navigator.keyboard?.lock?.(["Escape"]).catch(()=>{}):this.wantFS&&(this.wantFS=!1,this.save.data.settings.fullscreen=!1,this.save.write(),this.state==="settings"&&this.ui.refresh())}),addEventListener("pointermove",e=>{let t=this.view.photo;this.state==="photo"&&t&&e.buttons&1&&!e.target.closest?.(".pbar")&&(t.yaw-=e.movementX*.006,t.pitch=Math.max(-.12,Math.min(1.45,t.pitch+e.movementY*.006)))}),addEventListener("wheel",e=>{let t=this.view.photo;this.state==="photo"&&t&&(t.dist=Math.max(1.6,Math.min(40,t.dist*Math.exp(e.deltaY*.0012))))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.save.data.settings.mouse&&this.pause()}),this.applySettings(),this.equip(),this.attract(),this.ui.show("menu"),this.view.warm(),this.audio.init(),this.last=performance.now(),requestAnimationFrame(e=>this.loop(e)),requestAnimationFrame(()=>En("boot").classList.add("off"))}gesture(){let e=!this.audio.ready||this.audio.ctx.state!=="running";this.audio.init(),e&&this.audio.ready&&!this.audio.music.on&&this.startMenuMusic(),this.gestured||(this.gestured=!0,this.setFullscreen(this.save.data.settings.fullscreen))}setFullscreen(e){e&&!document.fullscreenElement?document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{this.wantFS=!0}).catch(()=>{}):!e&&document.fullscreenElement&&(this.wantFS=!1,document.exitFullscreen())}applySettings(e){let t=this.save.data.settings;(!e||["quality","blur","bloom","shake","flash","fov","cb","calm"].includes(e))&&(e==="quality"&&(this.view.scale=1,this.scaleUps=0),this.view.configure(t)),(!e||["master","music","sfx"].includes(e))&&this.audio.setVolumes({master:t.master,music:t.music,sfx:t.sfx}),e==="fullscreen"&&this.setFullscreen(t.fullscreen),e==="dynamic"&&!t.dynamic&&this.view.setScale(1),this.view.post.u.uCRT.value=t.crt===!1?0:1,this.audio.retro=t.retro!==!1,this.input.mouseOn=t.mouse,this.input.sens=t.sens,this.input.rumbleOn=t.rumble!==!1,En("fps").style.display=t.fps?"block":"none",document.body.classList.toggle("calm",!!t.calm),e&&(clearTimeout(this.saveT),this.saveT=setTimeout(()=>this.save.write(),200))}equip(){let e=this.save.data.equipped;for(let t in e)(!Pi[t].items[e[t]]||!this.prog.has(t,e[t]))&&(e[t]=Object.keys(Pi[t].items)[0]);this.view.equip(e),this.audio.ready&&this.audio.music.song&&Rp.includes(this.state)&&this.startMenuMusic(!1)}startMenuMusic(e=!0){if(!this.audio.ready)return;let t=this.audio.music;t.setSong(this.save.data.equipped.env),t.muffle(!1),t.start("menu",{restart:e})}weekly(){let e=Zn(),t=bc(`OVERDRIVE-WEEK-${e}`),i=Lr[(t>>>5)%Lr.length];return{key:e,seed:t,mod:i,world:Oi[t%Oi.length],name:`${i.name} WEEK`,desc:i.desc}}daily(){let e=Rn(),t=bc(`OVERDRIVE-${e}`),i=Lr[t%Lr.length];return{key:e,seed:t,...i,mod:i}}attract(){this.view.victory=0,this.clips?.end(),this.view.ghostState=null,this.hud.ghost(null),this.sim=new xs({...vy},Math.random()*1e9|0),this.sim.dist=30,this.sim.boost=0,this.bot=new Cn,this.view.reset(),this.view.env.set(this.save.data.equipped.env),this.input.attach(null),this.hudOn(!1),this.slowT=0}go(e){this.state=e,this.ui.show(e),document.body.classList.remove("racing")}menu(){let e=this.state;this.attract(),this.go("menu"),(!["garage","stats","settings","bye"].includes(e)||!this.audio.music?.on)&&this.startMenuMusic()}goBack(){if(this.state==="jukebox"){this.audio.music&&(this.audio.music.boss=!1),this.attract(),this.go("menu"),this.startMenuMusic();return}if(this.state==="garage"&&this.attract(),this.state==="settings"&&this.back==="pause"){this.state="pause",this.ui.show("pause",{zen:this.sim.mode.zen});return}this.go("menu"),this.audio.ready&&!this.audio.music.on&&this.startMenuMusic()}hudOn(e){En("hud").classList.toggle("show",e)}play(){let e=this.save.data,t=e.mode;if(t==="levels"){this.playLevel(this.prog.nextLevel(e.levelDiff||"medium"));return}if(t==="daily"){let i=this.daily();this.endless("daily",null,i.seed,e.equipped.env,e.ghosts[`D${i.key}`]);return}if(t==="weekly"){let i=this.weekly();this.endless("weekly",null,i.seed,i.world,e.ghosts[`W${i.key}`]);return}this.endless(t,An.includes(t)?e.levelDiff:null,Math.random()*2**31|0,e.equipped.env,null)}endless(e,t,i,n,r){let a=this.save.data,o={...di[e]};this.level=null,e==="daily"?this.daily().mod.apply(o):e==="weekly"?this.weekly().mod.apply(o):Nr(Dr(La(o,t||"medium"),a.up),a.equipped.craft),this.run(o,i,n,{kind:e==="daily"||e==="weekly"?e:"endless",id:e,diff:o.diff||null,seed:i,world:n,key:e==="daily"?Rn():e==="weekly"?Zn():null},r)}playLevel(e,t=this.save.data.levelDiff,i,n=null){if(this.level=n===null?{i:e,diff:t}:null,this.ui.lastLevel=e,this.run(Nr(Dr(Ia(e,t),this.save.data.up),this.save.data.equipped.craft),Du(e),xt[e].world,{kind:"level",id:"level",i:e,diff:t,practice:n},n===null?i??this.save.data.ghosts[`L${e}.${t}`]:null),n!==null){let r=this.sim,a=new Cn,o=r.mode.length*n;for(r.grace=1e9,r.practice=!0;r.dist<o&&r.alive&&!r.over;)a.update(r),r.update(1/60),r.events.length=0;r.grace=1.5,r.p.mouse=null,this.view.env.set(r.world),this.env=r.world,this.audio.ready&&this.audio.music.travel?.(r.world),this.hud.banner("PRACTICE",n?`From ${Math.round(n*100)}%. No score; a crash puts you back here`:"No score; a crash puts you back at the start","event","#5dff8a")}}practice(e){let[t,i]=e.split(":").map(Number);this.playLevel(t,this.save.data.levelDiff||"medium",null,i)}remix(e=this.save.data.remix.rank||0,t=Math.random()*2**31>>>0,i=null,n=this.save.data.levelDiff){let r=this.save.data,a=r.envs.filter(c=>st[c]),o=i||(a.length>=3?a:Oi),l=Nr(Dr(Iu(e,t,n,o),r.up),r.equipped.craft);this.level=null,this.run(l,t,l.course.world,{kind:"remix",id:"remix",rank:e,seed:t,diff:n,worlds:o,shared:!!i})}restart(){let e=this.info;if(e?.kind==="custom"){this.playCustom(e.rows,e.world,e.diff);return}if(e?.kind==="remix"){e.shared?this.remix(e.rank,e.seed,e.worlds,e.diff):this.remix();return}this.level?this.playLevel(this.level.i,this.level.diff,e?.raced):e?.raced&&e.kind==="endless"?this.endless(e.id,e.diff,e.seed,e.world,e.raced):this.play()}rematch(){let e=this.info,t=this.lastGhost;!e||!t||(e.kind==="level"?this.playLevel(e.i,e.diff,t):e.kind==="endless"?this.endless(e.id,e.diff,e.seed,e.world,t):this.play())}run(e,t,i,n={},r=null){this.info={...n,raced:r||null},this.rec=new dc,this.ghost=r&&this.save.data.settings.ghosts!==!1?Sp(r):null,this.gs={},this.ghost&&this.view.ghost.setCraft(r.craft||"vector"),this.view.ghostState=null,this.hud.ghost(null),this.medalN=0,this.save.data.settings.clips!==!1?this.clips.begin():this.clips.end();let a=this.save.data,o=e.id,l=this.level;this.sim=new xs(e,t,i),this.view.victory=0,this.audio.music&&(this.audio.music.boss=!1),this.bot=null,this.state="play",this.ui.show(null),document.body.classList.add("racing");let c=l?this.prog.levelBest(l.i,l.diff):this.prog.bestFor(gs(o,e.diff));if(this.best=c.score,this.beaten=!1,this.earned=[],this.checkT=0,this.tickN=11,this.slowT=0,this.lastHint=null,this.env=i,a.envs.includes(i)||a.envs.push(i),this.gateNear=0,this.view.reset(),this.view.env.set(this.env),this.view.env.floor.u.uPB.value=c.dist>60?c.dist:-1,this.hud.reset(this.sim,c.score),this.hud.update(this.sim,1),this.hudOn(!0),this.input.attach(this.sim),a.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}if(this.view.fx.punch=1.6,this.view.flash(this.view.env.target.a,.25),this.view.shake(.35),this.audio.ready){let u=this.audio.music;u.setSong(this.env),u.muffle(!1),u.start(e.zen?"zen":"game"),this.audio.launch()}let h=this.ghost?`Race your ghost: ${be(r.score)}`:"";if(o==="remix"){let u=e.course;this.hud.banner(`REMIX  RANK ${e.rank+1}`,`${u.route.map(d=>st[d].name).join("  >  ")}${u.boss!=null?"  /  BOSS":""}`);return}l?this.hud.banner(xt[l.i].name,`LEVEL ${l.i+1}  ${Wt[l.diff].name}  ${h||xt[l.i].intro}`):o==="daily"?this.hud.banner(this.daily().name,h||this.daily().desc):o==="weekly"?this.hud.banner("WEEKLY GAUNTLET",h||`${this.weekly().mod.name}: ${this.weekly().desc}`):this.hud.banner(e.name,`${e.diff?`${Wt[e.diff].name}  `:""}${h||(c.score?`Beat ${be(c.score)}`:"")}`)}pause(){this.state==="play"&&(this.state="pause",this.clips.hold(!0),this.input.clear(),this.input.sim=null,this.ui.show("pause",{zen:this.sim.mode.zen}),document.body.classList.remove("racing"),document.exitPointerLock?.(),this.audio.ready&&this.audio.music.muffle(!0))}resume(){if(this.state==="pause"){if(this.state="play",this.clips.hold(!1),this.ui.show(null),this.input.attach(this.sim),document.body.classList.add("racing"),this.slow(.6,.35),this.save.data.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}this.audio.ready&&this.audio.music.muffle(!1)}}async saveClip(){if(!this.clips.on){this.hud.toast("CLIPS ARE OFF",this.clips.supported?"Turn them on in Settings, under Replays":"This browser cannot record video");return}let e=await this.clips.save();e&&(this.hud.toast("CLIP SAVED",`The last ${e} seconds, in your downloads folder`),this.audio.ready&&this.audio.unlock())}photo(){this.state==="play"&&this.pause(),this.state==="pause"&&(this.state="photo",this.hudOn(!1),this.view.photo={yaw:.35,pitch:.22,dist:6.5,fov:50,roll:0,filter:this.view.post.u.uFilter.value},this.ui.show("photo"))}photoExit(){this.ui.root.classList.remove("hidden"),this.view.photo=null,this.view.post.u.uFilter.value=0,this.hudOn(!0),this.state="pause",this.ui.show("pause",{zen:this.sim.mode.zen})}photoFilter(e){let t=this.view.photo;t.filter=(t.filter+e+Ap.length)%Ap.length,this.view.post.u.uFilter.value=t.filter,this.ui.refresh()}async photoSave(){let e=await this.view.snap();e&&(lc(e,`overdrive-photo-${oc()}.png`),this.ui.photoSaved(),this.audio.ready&&this.audio.unlock())}photoKey(e,t){let i=this.view.photo,n=!t?.type;if(e==="Enter"||e==="Space"||e==="NumpadEnter")return this.photoSave(),!0;if(e==="KeyF")return this.photoFilter(1),!0;if(e==="KeyH")return this.ui.root.classList.toggle("hidden"),!0;if(n){let r={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e];r&&(i.yaw+=r[0],i.pitch=Math.max(-.12,Math.min(1.45,i.pitch+r[1])))}return!0}photoTick(e){let t=this.view.photo,i=this.input.held,n=r=>r.some(a=>i.has(a))?e:0;t.yaw+=(n(["KeyA","ArrowLeft"])-n(["KeyD","ArrowRight"]))*1.6,t.pitch=Math.max(-.12,Math.min(1.45,t.pitch+(n(["KeyW","ArrowUp"])-n(["KeyS","ArrowDown"]))*1.1)),t.dist=Math.max(1.6,Math.min(40,t.dist*Math.exp((n(["KeyE"])-n(["KeyQ"]))*1.4))),t.roll+=(n(["KeyX"])-n(["KeyZ"]))*.8,t.fov=Math.max(20,Math.min(100,t.fov+(n(["KeyV"])-n(["KeyC"]))*30))}ghostResult(){let e=this.ghost,t=this.sim;if(!e)return null;let i=e.meta;if(t.mode.length){let r=t.finished&&(!i.finished||t.time<i.time);return{won:r,text:t.finished&&i.finished?`${r?"You beat":"Lost to"} your ghost by ${Math.abs(t.time-i.time).toFixed(2)} s`:r?"Your ghost never made the finish":"Your ghost made it further"}}if(t.mode.limit){let r=t.score>i.score;return{won:r,text:`${r?"You beat":"Lost to"} your ghost by ${be(Math.abs(t.score-i.score))} points`}}let n=t.dist>e.finalDist;return{won:n,text:`${n?"You outlasted":"Your ghost outlasted"} ${n?"your ghost":"you"} by ${be(Math.abs(t.dist-e.finalDist))} m`}}keepGhost(e,t){let i=this.info,n=this.sim,r=this.save.data;if(!i?.kind||i.kind==="remix"||n.mode.zen){this.lastGhost=null;return}let a={v:1,kind:i.kind,id:i.id,diff:i.diff,seed:i.seed,world:i.world,i:i.i,key:i.key,craft:r.equipped.craft,score:e.score,dist:Math.floor(n.dist),time:+n.time.toFixed(2),finished:n.finished||t==="TIME UP"},o=this.lastGhost=Mp(a,this.rec),l=i.kind==="custom"||i.kind==="remix"?null:i.kind==="level"?n.finished?`L${i.i}.${i.diff}`:null:i.kind==="daily"?`D${i.key}`:i.kind==="weekly"?`W${i.key}`:`E${i.id}.${i.diff||"medium"}`;l&&(!r.ghosts[l]||e.score>r.ghosts[l].score)&&(r.ghosts[l]=o);for(let c of Object.keys(r.ghosts))(c[0]==="D"&&c!==`D${Rn()}`||c[0]==="W"&&c!==`W${Zn()}`)&&delete r.ghosts[c]}async shareGhost(){let e=this.lastGhost;if(!e)return;let t="",i=!1;try{t=await Ep(e),await navigator.clipboard.writeText(t),i=!0}catch{}this.ui.showCode(t,i)}async raceCode(e){if(pp(e)){try{this.playCourse(mp(e))}catch(t){this.ui.codeError(t.message)}return}try{this.raceGhost(await Tp(e))}catch(t){this.ui.codeError(t.message)}}playCourse(e){e.kind==="remix"?this.remix(e.rank,e.seed,e.worlds,e.diff):e.kind==="endless"?this.endless(e.id,e.diff,e.seed,e.world):this.playCustom(e.rows,e.world,e.diff)}get ed(){let e=this.save.data;return(!e.editor||!Array.isArray(e.editor.rows))&&(e.editor={rows:Array(16).fill("....."),world:"meridian",diff:"medium"}),e.editor}edDone(e=""){this.ed.msg=e,this.save.write(),this.ui.refresh()}edCell(e){let[t,i]=e.split(":").map(Number),n=this.ed,r=[...n.rows[t]];r[i]=sc[(sc.indexOf(r[i])+1)%sc.length],n.rows[t]=r.join(""),n.code=null,this.edDone()}edRows(e){let t=this.ed;if(e>0)for(let i=0;i<e&&t.rows.length<Ar;i++)t.rows.push(".....");else t.rows.splice(Math.max(rc,t.rows.length+e));t.code=null,this.edDone()}edWorld(){let e=this.ed,t=this.save.data.envs.filter(r=>st[r]),i=t.length?t:["meridian"],n=i.indexOf(e.world);e.world=i[(n+1)%i.length],e.code=null,this.edDone()}edDiff(){let e=this.ed,t=["easy","medium","hard"];e.diff=t[(t.indexOf(e.diff)+1)%3],e.code=null,this.edDone()}edClear(){let e=this.ed;e.rows=e.rows.map(()=>"....."),e.code=null,this.edDone()}edTest(){let e=this.ed,t=Rr(e.rows);if(!t.ok){this.edDone(t.filled<3?"Place hazards in at least three rows first.":`Row ${t.bad[0]+1} has no way through. Open a lane.`);return}this.playCustom(e.rows,e.world,e.diff)}async edShare(){let e=this.ed,t=Rr(e.rows);if(!t.ok){this.edDone(t.filled<3?"Place hazards in at least three rows first.":`Row ${t.bad[0]+1} has no way through. Open a lane.`);return}if(!fp(e.rows,e.world,e.diff).ok){this.edDone("The autopilot could not find a clean way through. Give it more room.");return}e.code=hu({kind:"custom",world:e.world,diff:e.diff,rows:e.rows});let n=!1;try{await navigator.clipboard.writeText(e.code),n=!0}catch{}this.edDone(`Checked: the autopilot drove it clean. ${n?"Code copied.":"Copy the code below."} A friend pastes it in GHOSTS.`)}playCustom(e,t,i="medium"){let n=Nr(Dr(cu(e,t,i),this.save.data.up),this.save.data.equipped.craft);this.level=null,this.run(n,7,t,{kind:"custom",id:"custom",rows:e,world:t,diff:i})}courseCode(){let e=this.info;return e?hu(e.kind==="remix"?{kind:"remix",rank:e.rank,seed:e.seed,diff:e.diff,worlds:e.worlds}:e):null}async shareCourse(){let e=this.courseCode();if(!e)return;let t=!1;try{await navigator.clipboard.writeText(e),t=!0}catch{}this.ui.showCode(e,t,!0)}raceGhost(e){if(!e)return;let t=this.save.data;if(e.kind==="level"){if(!xt[e.i]||!Wt[e.diff]){this.ui.codeError("That level is not in this version of the game");return}this.playLevel(e.i,e.diff,e);return}if(e.kind==="daily"){if(e.key!==Rn()){this.ui.codeError(`That ghost raced the Daily of ${e.key}. Daily courses change every day`);return}t.mode="daily",this.endless("daily",null,this.daily().seed,t.equipped.env,e);return}if(e.kind==="weekly"){if(e.key!==Zn()){this.ui.codeError(`That ghost raced the Weekly Gauntlet of ${e.key}. It changes every week`);return}this.endless("weekly",null,this.weekly().seed,this.weekly().world,e);return}if(!di[e.id]||!st[e.world]){this.ui.codeError("That code is from a mode this version does not have");return}this.endless(e.id,e.diff,e.seed>>>0,e.world,e)}slow(e,t){this.slowmo=e,this.slowT=this.slowDur=t}trigger(){this.state==="play"&&!this.sim.overdrive()&&this.sim.od<=0&&this.hud.bump("odl")}finish(e){if(this.info?.practice!=null){this.input.attach(null),this.state="dying",this.dyingT=e==="LEVEL COMPLETE"?2.8:.9,this.practiceEnd=e;return}let t=this.sim,i=this.prog.snapshot(t,this.env,!0),n=this.ghostResult();i.ghostBeat=!!n?.won;let r=null;if(t.mode.id==="remix"&&!this.info.shared){let h=this.save.data,u=t.mode.rank,d=t.finished;r={rank:u,ok:d,len:t.mode.length,bonus:d?100*(u+1):0},h.remix={rank:d?u+1:0,best:Math.max(h.remix.best||0,d?u+1:0)},i.remixStreak=d?u+1:0,i.diff=t.mode.diff}let a=this.prog.check(i);this.earned.push(...a);let o=this.level?this.prog.commitLevel(i,this.level,t):null,l=o?{isBest:o.isBest,previous:o.previous}:this.prog.commit(i);o&&this.earned.push(...this.prog.check({...i,orbs:0}));let c=Ou(i)+(o?o.bonus:0)+(l.medalFlux||0)+(r?.bonus||0);this.save.data.flux+=c;{let h=this.save.data;if(t.mode.id!=="attract"){h.history.push([new Date().toISOString().slice(0,10),t.mode.id,i.score,Math.floor(t.dist)]),h.history.length>200&&h.history.splice(0,h.history.length-200);for(let[u,d]of Object.entries(t.stats.wd||{}))h.worldDist[u]=(h.worldDist[u]||0)+Math.round(d)}}this.keepGhost(i,e),this.save.write(),this.result={run:i,res:l,unlocked:this.earned,next:this.prog.next(i),cause:e,flux:c,level:o,vs:n,remix:r,info:this.info},this.input.attach(null),this.state="dying",this.dyingT=this.sim.over||e==="RUN COMPLETE"?.3:.5,document.exitPointerLock?.()}showOver(){if(this.practiceEnd){let e=this.info,t=this.practiceEnd==="CRASHED";if(this.practiceEnd=null,t){this.playLevel(e.i,e.diff,null,e.practice);return}this.hudOn(!1),this.attract(),this.go("levels"),this.startMenuMusic();return}if(this.state="over",this.hudOn(!1),document.body.classList.remove("racing"),this.ui.show("over",this.result),this.ui.animateOver(),this.audio.ready){let e=this.audio.music;e.start("menu"),e.muffle(!1),this.result.res.isBest?this.audio.best():this.result.unlocked.length&&this.audio.unlock()}}buy(e){let t=this.save.data,i=t.up[e]|0,n=Da[i];return i>=5||t.flux<n?(this.audio.back(),!1):(t.flux-=n,t.up[e]=i+1,this.save.write(),this.audio.unlock(),this.ui.refresh(),!0)}songOpen(e){return e==="meridian"||this.save.data.envs.includes(e)}jukebox(){let e=this.save.data.equipped.env;this.juke={id:null,boss:!1,all:!0},this.attract(),this.go("jukebox"),this.jukePlay(this.songOpen(e)?e:"meridian")}jukePlay(e){if(this.songOpen(e)){if(this.juke.id=e,this.view.env.set(e),this.audio.ready){let t=this.audio.music;t.setSong(e),t.boss=this.juke.boss,t.muffle(!1),t.start("game")}this.ui.refresh()}}jukeNext(){let e=Oi.filter(i=>this.songOpen(i)),t=e.indexOf(this.juke.id);this.jukePlay(e[(t+1)%e.length])}jukeTick(){let e=this.audio.ready&&this.audio.music;if(!(!e||!this.juke?.id)){if(e.song!==null&&e.step>=Va){if(this.juke.all){this.jukeNext();return}e.step=0}this.ui.jukeTick(e.step/Va,e.step*15/e.tempo,Va*15/e.tempo,e.pulse())}}quit(){this.save.write(),this.go("bye"),this.audio.music?.stop(.4),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),setTimeout(()=>window.close(),250)}showroom(){let e=this.sim;e.mode={...e.mode,zen:!0},e.grace=1e9,e.odTier=this.save.data.up.core|0,this.bot={update(){}},this.demoT=0}showcase(e){let t=this.sim,i=(this.demoT||0)+e,n=(a,o=0)=>Math.floor((i+o)/a)!==Math.floor((i+o-e)/a);this.demoT=i;for(let a of t.gen.obstacles)a.dead=!0;for(let a of t.gen.orbs)a.got=!0;for(let a of t.gen.pows)a.got=!0;t.setMouse(Math.sin(i*.5)*.32),t.grace=1e9,n(7.5,3)&&t.jump();let r=this.ui.cat;r==="od"&&n(8,6)&&t.od<=0&&this.preview("od",!0),r==="fx"&&n(2.2)&&this.preview("fx",!0)}preview(e,t){if(this.state!=="garage")return;let i=this.sim.p,n=this.view;if(e==="od"&&(this.sim.energy=100,this.sim.od=0,this.sim.overdrive(),this.sim.od=3.4),e==="fx")for(let r=0;r<3;r++)setTimeout(()=>n.on({type:"orb",prism:!0,o:{px:i.x+(r-1)*1.1,py:1.2}},this.sim),r*130)}key(e,t){let i=this.state;return e==="F11"?!0:i==="photo"?e==="Escape"?(this.ui.root.classList.remove("hidden"),this.photoExit(),!0):this.photoKey(e,t):e==="KeyP"&&i==="play"?(this.photo(),!0):e==="Escape"?(i==="play"?this.pause():i==="pause"?this.resume():i==="over"?this.level?this.ui.act("levelsOpen"):this.menu():["garage","stats","settings","bye","levels","upgrades","jukebox","ghosts"].includes(i)&&(this.audio.back(),this.goBack()),!0):e==="KeyR"&&["over","dying","pause"].includes(i)?(this.restart(),!0):e==="KeyG"&&i==="over"&&this.lastGhost?(this.rematch(),!0):e==="KeyC"&&["play","pause","dying","over"].includes(i)?(this.saveClip(),i!=="play"):i==="play"?!1:i==="dying"?!0:this.ui.key(e)}events(){let e=this.sim,t=this.state==="play",i=this.audio,n=this.hud,r=this.view;for(let a of e.events){if(!t&&a.type==="portal")continue;if(!t&&this.bot){["orb","smash","overdrive","odend","jump","land","blast"].includes(a.type)&&(i.ready&&a.type==="overdrive"&&i.overdrive(a.tier),i.ready&&a.type==="blast"&&i.blast(a.nova),r.on(a,e));continue}r.on(a,e);let o=innerWidth*Math.max(.12,Math.min(.88,r.scr(0))),l=innerHeight*(1-r.scr(1))-innerHeight*.13,c=Math.max(-.8,Math.min(.8,e.p.x/6));if(i.ready)switch(a.type){case"orb":i.orb(a.streak,a.prism,c);break;case"near":i.near(a.streak,a.side);break;case"mult":i.mult(a.up,a.mult);break;case"overdrive":i.overdrive(a.tier);break;case"blast":i.blast(a.nova);break;case"odend":i.odend();break;case"ready":i.ready_();break;case"smash":i.smash(a.n,c);break;case"warn":i.warn(a.o.type==="mover"||a.o.type==="crusher"?"mover":a.o.type==="popup"||a.o.type==="drop"?"popup":"shift",Math.max(-.9,Math.min(.9,a.x/5)));break;case"jump":i.jump();break;case"land":i.land();break;case"slide":i.slide();break;case"lane":i.lane(a.dir);break;case"scrape":i.scrape(a.side*-.7);break;case"hit":i.collide();break;case"ghost":i.ghost();break;case"death":i.death();break;case"shield":i.shield();break;case"perfect":i.perfect();break;case"event":i.sector();break;case"stretch":i.sector(),i.perfect();break;case"eventEnd":a.ok&&i.unlock();break;case"pad":i.pad();break;case"power":i.power(a.kind);break;case"bubble":i.bubble();break;case"powerEnd":i.powerEnd();break;case"bossIn":i.bossIn(),i.music.boss=!0,i.music.rage=!1;break;case"bossRage":i.bossIn(),i.music.rage=!0;break;case"clutch":i.perfect(),i.unlock();break;case"repair":i.shield();break;case"comboClear":i.unlock();break;case"finish":i.music.boss=!1;break;case"strike":i.strike();break;case"bossDown":i.bossDown(),i.music.boss=!1,i.music.rage=!1;break;case"bossEscape":i.odend(),i.music.boss=!1,i.music.rage=!1;break;case"portal":i.portal(),i.music.travel(a.world);break}switch(a.type){case"orb":a.prism&&n.pop("PRISM",`+${be(a.pts)}`,o,l,"prism");break;case"near":n.pop(a.streak>1?`NEAR MISS x${a.streak}`:"NEAR MISS",`+${be(a.pts)}`,o+a.side*innerWidth*.06,l,"near");break;case"mult":a.up&&n.bump("mult");break;case"ready":e.mode.zen||n.pop("OVERDRIVE READY",this.input.pad?"PRESS X":"PRESS E",innerWidth/2,innerHeight*.62,"odready"),this.input.rumble(.4,140);break;case"perfect":n.pop("PERFECT",`+${be(a.pts)}`,innerWidth/2,innerHeight*(n.bannerOn()?.44:.3),"perfect");break;case"risk":n.banner("RISK LANE","Gold lane: triple orbs. Jump and duck all the way","event","#ffc93a");break;case"comboClear":n.banner(`${a.name} CLEARED`,`+${be(a.pts)}`,"event","#ffd45c");break;case"clutch":n.banner("CLUTCH!",`Full combo perfect  +${be(a.pts)}`,"od","#ffd45c"),this.slow(.25,1.1);break;case"repair":n.pop("SHIELD REPAIRED","",innerWidth/2,innerHeight*.62,"odready");break;case"bossIn":n.banner("WARNING",`${a.boss.name} APPROACHING`,"boss","#ff3b5c");break;case"bossRage":n.banner(`${a.boss.name} ENRAGED`,"PHASE TWO: TWIN BEAMS","boss","#ff3018");break;case"strike":n.struck();break;case"bossDown":{let h=this.save.data;h.bossKinds=[...new Set([...h.bossKinds||[],a.boss.kind])]}n.banner(`${a.boss.name} DOWN`,`+${be(a.pts)}`,"event","#ffd45c");break;case"bossEscape":n.banner("IT GOT AWAY",`${a.boss.max-a.boss.hp} of ${a.boss.max} hits`,"");break;case"event":n.banner(pc[a.name][0],pc[a.name][1],"event","#ffd45c");break;case"stretch":n.banner("FINAL STRETCH","Double score to the line","event","#ffd45c");break;case"eventEnd":n.banner(a.ok?`${pc[a.name][0]} CLEAR`:`${pc[a.name][0]} OVER`,a.ok?`+${be(a.pts)}  ${a.got} of ${a.of}`:`${a.got} of ${a.of}`,a.ok?"event":"",a.ok?"#ffd45c":"");break;case"pad":n.bump("mult");break;case"power":n.pop(fi[a.kind].name,fi[a.kind].desc,innerWidth/2,innerHeight*(n.bannerOn()?.5:.36),"power",fi[a.kind].tint);break;case"bubble":n.pop("BARRIER BROKEN","Combo saved",innerWidth/2,innerHeight*.36,"power",fi.barrier.tint);break;case"overdrive":n.banner("OVERDRIVE",`LV${a.tier+1} ${Xn[a.tier].name}`,"od"),this.slow(.2,.4);break;case"blast":a.nova?n.banner("HYPERNOVA",a.n?`${a.n} SMASHED`:"","od"):a.n&&n.pop("SHOCKWAVE",`${a.n} cleared`,innerWidth/2,innerHeight*.3,"power","#ff5fd2");break;case"odend":a.smashed>3&&n.banner(`${a.smashed} SMASHED`,"OVERDRIVE complete","good");break;case"smash":a.pts&&!a.blast&&n.pop(`SMASH ${a.n}`,`+${be(a.pts)}`,o+(Math.random()-.5)*160,l-20,"smash small");break;case"hit":this.tally(a),n.pop(a.penalty?`-${a.penalty} SECONDS`:"SHIELD DOWN",a.lost>5?`${a.lost} combo lost`:"",innerWidth/2,innerHeight*.36,"bad");break;case"portal":this.enterWorld(a);break;case"shield":n.pop("SHIELD RESTORED","",innerWidth/2,innerHeight*.4,"small");break;case"death":this.tally(a),this.slow(.4,.3),this.finish("CRASHED");break;case"timeup":i.ready&&(i.music.stop(.6),i.sector()),this.finish("TIME UP"),this.coast();break;case"finish":i.ready&&(i.perfect(),i.portal()),n.banner("FINISH","","world",st[e.world].tint),this.finish("LEVEL COMPLETE"),this.coast(),this.view.victory=.001,this.dyingT=2.8;break}switch(a.type){case"hit":this.input.pattern(fc[a.o?.type]?fc[a.o.type].map(([h,u,d])=>[Math.min(1,h*1.6),u*1.3,d]):[[.7,220]]);break;case"warn":fc[a.o.type]&&this.input.pattern(fc[a.o.type].map(([h,u,d])=>[h*.45,u,d]));break;case"death":this.input.rumble(1,450);break;case"overdrive":this.input.rumble(.45,350);break;case"near":this.input.rumble(.18,70);break;case"pad":this.input.rumble(.3,90);break;case"power":this.input.rumble(.35,120);break;case"bubble":this.input.rumble(.6,200);break;case"strike":this.input.rumble(.5,120);break;case"clutch":this.input.rumble(.7,300);break;case"repair":this.input.rumble(.4,160);break;case"bossRage":this.input.rumble(.9,450);break;case"bossDown":this.input.rumble(1,600);break;case"portal":case"finish":this.input.rumble(.4,220);break;case"scrape":this.input.rumble(.14,60);break}}e.events.length=0}enterWorld(e){let t=st[e.world],i=this.save.data,n=!i.envs.includes(t.id);this.env=t.id,this.hud.banner(t.name,`${t.genre}  +${be(e.pts)}`,"world",t.tint),this.hud.gate(null),n&&(i.envs.push(t.id),this.save.write(),this.prog.viaPortal("env",t.id)&&this.hud.toast("NEW WORLD",`${t.name} unlocked as a start`))}gate(){let e=this.sim,t=e.portal.s-e.dist,i=t<e.speed*3;if(e.portal.finish||e.portal.leg){this.hud.gate(null);return}this.hud.gate(i?e.portal.worlds.map(n=>st[n]):null,e.portalSide),t<e.speed*1.1&&this.gateNear!==e.sector&&(this.gateNear=e.sector,this.audio.ready&&this.audio.approach())}tally(e){let t=this.save.data.killers,i=e.o?.type||"block";t[i]=(t[i]||0)+1}coast(){let e=this.sim;e.over=!1,e.mode={...e.mode,zen:!0,limit:0},e.grace=1e9,e.od=0,this.bot=new Cn}hints(){if(this.save.data.totals.runs>=3)return;let e=this.sim,t=e.gen.path.find(r=>r.end>e.dist),i=t?(t.s+t.end)/2-e.dist:1e9,n=null;e.energy>=100&&e.od<=0?n={key:"E",text:"OVERDRIVE"}:t&&e.od<=0&&i<e.speed*.95&&(t.action===Ui&&e.p.ground&&i>e.speed*.12?n={key:"SPACE",text:"JUMP"}:t.action===Jn&&e.p.slide<=0?n={key:"SHIFT",text:"SLIDE"}:!t.action&&t.lane!==e.p.lane&&e.gen.obstacles.some(r=>Math.abs(r.s-t.s)<1&&Math.abs(r.x-e.p.x)<r.hw)&&(n=t.lane<e.p.lane?{key:"A",text:"LEFT"}:{key:"D",text:"RIGHT"})),this.hud.hint(n)}loop(e){requestAnimationFrame(i=>this.loop(i));let t=Math.min(.05,Math.max(5e-4,(e-this.last)/1e3));this.perf(e-this.last),this.last=e,this.frame(t)}frame(e){this.input.poll(e);let t=this.sim,i=this.state,n=1;if(this.slowT>0){this.slowT-=e;let p=Math.max(0,this.slowT/this.slowDur);n=this.slowmo+(1-this.slowmo)*(1-Math.min(1,p*1.6))**2}let r=i==="play"||i==="dying"?Math.min(1,Math.max(.7,this.save.data.settings.speed??1)):1,a=i==="pause"||i==="photo"||i==="settings"&&this.back==="pause"?0:e*n*r;i==="photo"&&this.photoTick(e),a>0&&(this.bot?this.bot.update(t):i==="play"&&this.input.update(e),t.alive?t.update(a):(t.speed*=Math.exp(-a*1.6),t.dist+=t.speed*a,t.gen.ensure(t.dist+340),t.gen.prune(t.dist-16)),Rp.includes(i)&&t.od<=0&&t.dist>6e4&&(this.attract(),i==="garage"&&this.showroom())),this.events(),this.state==="play"&&this.live(e),i==="garage"?this.showcase(e):this.demoT=0,i==="jukebox"&&this.jukeTick(),this.state==="dying"&&(this.dyingT-=e)<=0&&this.showOver(),this.view.bolt&&(this.audio.ready&&this.audio.thunder(this.view.bolt),this.view.bolt=0);let o=this.state==="play",l=Math.min(1,Math.max(0,(t.speed-40)/75)),c=t.mode.heat||0,h=o?t.stretch?1:Math.min(1,t.dist/5200+(t.mult-1)*.055+.04+c*.35+(t.hyper||t.surge?.25:0)):.1,u=this.state==="jukebox";this.audio.update({running:o||this.state==="dying",speed:o?l:u?.55:.1,od:u?0:t.odBlend,intensity:u?.88:h});let d=this.audio.ready&&this.audio.music.on?this.audio.music.pulse():0,f=["play","pause","photo","dying","over"].includes(this.state)||this.state==="settings"&&this.back==="pause"?"game":this.state==="garage"?"garage":"menu";this.view.update(a,e,t,{mode:f,beat:d,intensity:h}),this.view.render(),this.clips?.frame(e)}live(e){let t=this.sim;if(this.hud.update(t,e),this.hints(),this.gate(),this.rec?.tick(t),this.ghost){let i=this.ghost.at(t.time,this.gs);i.final=this.ghost.finalDist,i.finished=this.ghost.meta.finished,this.view.ghostState=i,this.hud.ghost(i,t)}if(t.mode.id==="weekly"&&this.medalN<3&&t.dist>=ms[this.medalN]){let i=this.medalN++;this.hud.banner(Ir[i],`${be(ms[i])} m  +${be(Hs[i])} FLUX once this week`,"event",["#e09a5a","#d8e2f0","#ffd45c"][i]),this.audio.ready&&this.audio.unlock()}if(!this.beaten&&this.best>0&&t.score>this.best&&(this.beaten=!0,this.hud.cls(En("hud"),"record",!0),this.hud.txt("best","NEW RECORD"),this.hud.banner("NEW RECORD",`Old best ${be(this.best)}`,"rec"),this.view.on({type:"best"},t),this.audio.ready&&this.audio.best()),t.mode.limit){let i=Math.ceil(t.timeLeft);i<=10&&i<this.tickN&&(this.tickN=i,this.audio.ready&&i&&this.audio.tick(i>3))}if((this.checkT+=e)>.4){this.checkT=0;for(let i of this.prog.check(this.prog.snapshot(t,this.env)))this.earned.push(i),this.hud.toast(i.name,i.reward?`Unlocked ${Pi[i.reward[0]].items[i.reward[1]][0]}`:i.desc),this.audio.ready&&this.audio.unlock()}}perf(e){if(document.hidden||e>250){this.frames.length=0;return}if(this.frames.push(e),this.frames.length<90)return;let t=this.frames.reduce((r,a)=>r+a)/this.frames.length;this.frames.length=0;let i=this.save.data.settings,n=this.view;i.fps&&(En("fps").textContent=`${Math.round(1e3/t)} FPS  ${Math.round(n.scale*100)}%`),i.dynamic&&(t>19.5&&n.scale>.5?(n.setScale(Math.max(.5,n.scale*.85)),this.good=0):t<17.2&&n.scale<1&&++this.good>8&&this.scaleUps<2&&(this.scaleUps++,this.good=0,n.setScale(Math.min(1,n.scale/.85))))}};try{let s=new gu;location.search.includes("debug")&&(window.game=s,window.Bot=Cn,window.AudioRig=Ea)}catch(s){console.error(s),En("fail").style.display="grid",En("boot").remove()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
