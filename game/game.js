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
(()=>{var ie=n=>(n-2)*2.2;var Se={halfW:.5,halfLen:.7,height:1,slideHeight:.5,jumpHeight:2.4,jumpTime:.62,slideTime:.58,laneSharpness:27,mouseSharpness:32,jumpBuffer:.2,edgeGrace:.34};Se.gravity=8*Se.jumpHeight/Se.jumpTime**2;Se.jumpVel=4*Se.jumpHeight/Se.jumpTime;var Hc=340,qe={metre:2,orb:50,prism:600,near:250,smash:200,perfect:1500,portal:1e3,discover:2500,pad:300,event:3e3,strike:800,boss:25e3},Zs={orb:1.5,prism:15,near:6,perfect:12,dodge:.6},Js=[0,12,30,60,105,170,260,380],Kn=4,Fi={time:6,maxTime:11,speed:1.42,orbExtend:.05,smashExtend:.14,grace:1.3,orbValue:3},pi={classic:{id:"classic",name:"CLASSIC",tag:"Endless. Faster every second.",v0:44,vMax:108,vLen:4600,diffOffset:0,diffLen:4600,startEnergy:50,shield:1,regen:16,lethal:!0},time:{id:"time",name:"TIME ATTACK",tag:"75 seconds. Every hit costs five.",v0:56,vMax:108,vLen:4200,diffOffset:500,diffLen:4600,startEnergy:60,shield:0,regen:0,lethal:!1,limit:75,hitPenalty:5},zen:{id:"zen",name:"ZEN",tag:"Nothing can stop you. Just flow.",v0:46,vMax:60,vLen:6e3,diffOffset:0,diffLen:3e4,gapScale:1.45,zen:!0,startEnergy:40,shield:0,regen:0,lethal:!1},daily:{id:"daily",name:"DAILY CHALLENGE",tag:"One course a day, the same for everyone.",v0:50,vMax:108,vLen:4300,diffOffset:350,diffLen:4400,startEnergy:50,shield:1,regen:0,lethal:!0},weekly:{id:"weekly",name:"WEEKLY GAUNTLET",tag:"One long, hard course a week, the same for everyone.",v0:52,vMax:114,vLen:3800,diffOffset:1400,diffLen:4e3,startEnergy:50,shield:1,regen:30,lethal:!0,gapScale:.96}},Gc=["classic","time","zen","daily","weekly"],yn=[3e3,6e3,9e3],Wr=["BRONZE","SILVER","GOLD"],Zn=[400,900,1800],Vc=n=>yn.filter(t=>n>=t).length,js=(n=new Date)=>{let t=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())),e=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-e);let i=Math.ceil(((t-Date.UTC(t.getUTCFullYear(),0,1))/864e5+1)/7);return`${t.getUTCFullYear()}-W${String(i).padStart(2,"0")}`},$r=[{id:"surge",name:"SURGE",desc:"Everything runs 10% faster",apply:n=>{n.v0*=1.1,n.vMax*=1.08}},{id:"reactor",name:"REACTOR",desc:"Energy charges twice as fast",apply:n=>{n.energyMul=2}},{id:"swarm",name:"SWARM",desc:"Starts deep in the difficulty curve",apply:n=>{n.diffOffset=1600}},{id:"glass",name:"GLASS",desc:"No shield. Near misses pay double",apply:n=>{n.shield=0,n.nearMul=2}},{id:"static",name:"STATIC",desc:"Moving hazards from the first second",apply:n=>{n.early=!0,n.diffOffset=900}}],Xe={easy:{id:"easy",name:"EASY",tag:"Slower, roomier, three shields that recharge.",speed:.86,gap:1.22,diff:-500,shield:3,regen:9},medium:{id:"medium",name:"MEDIUM",tag:"The course as designed. One shield.",speed:1,gap:1,diff:0,shield:1,regen:16},hard:{id:"hard",name:"HARD",tag:"Faster and denser. No shield.",speed:1.12,gap:.92,diff:1300,shield:0,regen:0}},Wi=["easy","medium","hard"],be=(n,t,e,i,s,r,a=null)=>({name:n,world:t,len:e,at:i,phrases:s,intro:r,boss:a}),xn=(n,t,e,i,s,r,a=null)=>({...be(n,t[0],e,i,s,r,a),route:t,legs:t.slice(1).map((o,l)=>Math.round(e*(l+1)/t.length))}),me=[be("FIRST LIGHT","meridian",1300,0,["scatter","hurdles","ducks"],"Go around magenta, jump cyan, slide under violet"),be("LOW TIDE","coast",1500,150,["scatter","hurdles","ducks","pits","weave"],"New: pits. Jump the cyan-rimmed gaps"),be("UNDERTOW","reef",1700,300,["scatter","weave","movers","corridor","pits"],"Movers drift, then lock into their lane"),be("SANDSTORM","dune",1900,500,["scatter","popups","needle","pits","hurdles"],"Pop-ups rise from the road. Read the floor"),be("WHITEOUT","frost",2100,700,["weave","shifters","slalom","drops","ducks"],"New: drops. Blocks fall from the sky"),be("SUGAR CRASH","candy",2600,900,["mixed","crushers","scatter","hurdles","popups"],"Boss: the Warden. Grab the gold cores to strike",0),be("NIGHT SHIFT","haunt",2500,1100,["drops","squeeze","popups","corridor","shifters"],"The road closes in. Keep calm"),be("MELTDOWN","caldera",2700,1400,["pits","crushers","needle","movers","mixed"],"Everything moves. Trust the telegraphs"),be("OVERGROWN","canopy",2900,1700,["slalom","drops","weave","corridor","crushers","pits"],"Long weaves through the jungle"),be("CORE BREACH","hexcore",3100,2e3,["movers","shifters","needle","squeeze","crushers","popups"],"Tight gaps at speed"),be("REFRACTION","prism",3400,2400,["mixed","slalom","drops","pits","shifters","gauntlet"],"Every hazard, mixed"),be("THE LINE","blackline",3800,2900,["gauntlet","needle","crushers","drops","pits","squeeze","movers"],"Boss: the Juggernaut. The end of circuit one",1),be("SKY HIGH","cloud",3e3,1800,["weave","pits","drops","slalom","hurdles","lasers"],"New: laser sweeps. Jump the cyan beams"),be("LOW GRAVITY","lunar",3200,2e3,["hurdles","pits","shifters","needle","lasers","rollers"],"New: rollers rush in at double speed"),be("PETAL STORM","sakura",3300,2200,["slalom","ducks","popups","corridor","pendulums","drops"],"New: wrecking balls swing, then hang still. Boss: the Manta",3),be("SCRAP HEAP","rust",3400,2400,["crushers","squeeze","rollers","drops","pendulums","pits"],"The yard closes in from both sides"),be("NEON RERUN","meridian",3500,2600,["needle","scatter","movers","shifters","gauntlet"],"Back where it started. Faster"),be("RIPTIDE","coast",3500,2700,["weave","pits","crushers","slalom","popups","hurdles","rollers"],"Boss: the Hydra rises from the surf",2),be("ABYSS","reef",3600,2800,["movers","squeeze","corridor","drops","needle"],"Deep water, tight walls"),be("MIRAGE","dune",3600,2900,["popups","shifters","pits","lasers","crushers","rollers"],"Nothing stays where it was"),be("AVALANCHE","frost",3700,3e3,["drops","slalom","ducks","needle","pendulums","gauntlet"],"The sky keeps falling. Boss: the Serpent",5),be("DEAD OF NIGHT","haunt",3800,3100,["squeeze","shifters","popups","corridor","movers","drops"],"Read every telegraph"),be("ERUPTION","caldera",4e3,3300,["gauntlet","crushers","pits","rollers","lasers","drops"],"Everything at once, at full heat"),be("LIGHTSPEED","blackline",4400,3600,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums"],"Boss: the Colossus. The end of circuit two",4),be("STORMCHASER","storm",3600,3e3,["lasers","drops","weave","needle","rollers","pits"],"Lightning drops blocks from the sky"),be("GOLDEN PLAINS","savanna",3700,3100,["rollers","hurdles","slalom","pendulums","popups","corridor"],"The herd is running. Boss: the Behemoth",7),be("MALL RAT","vapor",3800,3200,["shifters","popups","mixed","squeeze","lasers","ducks"],"Nothing in the mall stays put"),be("BOG BLAST","swamp",3900,3300,["pits","movers","crushers","drops","weave","pendulums"],"Boss: the Bog King rises from the bayou",9),be("SUPERCELL","storm",4200,3500,["gauntlet","lasers","drops","rollers","squeeze","needle","shifters"],"Boss: the Tempest. The storm at full strength",6),be("LAST RESORT","vapor",4600,3800,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums","rollers"],"Boss: the Mainframe. The end of circuit three",8),xn("WORLD TOUR",["meridian","coast","candy"],5e3,3e3,["scatter","weave","hurdles","popups","rollers","drops","needle"],"Three worlds, two gates, one run"),xn("NIGHT AND DAY",["haunt","cloud","caldera"],5200,3200,["squeeze","pits","drops","lasers","shifters","crushers","corridor"],"Boss: the Manta, above the clouds",3),xn("FAR SIDE",["lunar","prism","storm"],5400,3400,["hurdles","lasers","needle","slalom","shifters","drops","gauntlet"],"Moon, crystal, lightning"),xn("WILD THINGS",["canopy","savanna","swamp"],5600,3600,["rollers","pendulums","pits","movers","crushers","weave","popups"],"Boss: the Serpent in the long grass",5),xn("NEON DREAMS",["vapor","sakura","hexcore"],5800,3800,["shifters","popups","mixed","squeeze","pendulums","needle","lasers"],"Pastel, blossom, reactor"),xn("GRAND FINALE",["rust","dune","frost","blackline"],6500,4e3,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums","rollers","movers"],"Four worlds. Boss: the Colossus. The very end",4)],M0=n=>Math.min(1,n/29),Jn=[[0,12],[12,24],[24,30],[30,36]],w0=[["rush",0],["boost",1],["surge",2],["corkscrew",3],["hyper",6],["bridge",8],["stampede",9],["blackout",12],["mirror",16],["flip",20]],Wc=xn("OVERMIND",["hexcore","storm","vapor","blackline"],7200,4400,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums","rollers","movers","walls","trains"],"The mind behind every boss",10);function sd(n){return{...$c(Wc,n,1,31,{id:"overmind",name:"OVERMIND"}),final:!0}}function Ka(n,t){let e=n<24?n:23+(Math.min(n,30)-23)*.4+Math.max(0,n-30)*.25;return $c(me[n],t,M0(n),e,{id:"level",name:`LEVEL ${n+1}`,level:n})}function $c(n,t,e,i,s){let r=Xe[t];return{...s,diff:t,length:n.len,phrases:n.phrases,boss:n.boss,heat:e,route:n.route,legs:n.legs,events:w0.filter(([,a])=>(s.level??99)>=a).map(([a])=>a),eventGap:760-330*e,v0:(44+i*1.6)*r.speed,vMax:(68+i*3.4)*r.speed,vLen:2600,diffOffset:Math.max(0,n.at+r.diff),diffLen:4600,gapScale:r.gap,startEnergy:40,shield:r.shield,regen:r.regen,lethal:!0}}var nd=11,E0=[...new Set(me.flatMap(n=>n.phrases))],T0=["gauntlet","squeeze"];function A0(n,t,e){let i=t>>>0,s=()=>(i=Math.imul(i^i>>>15,2246822507)+2654435769>>>0)/4294967296,r=(u,d)=>{let f=[...u];for(let p=f.length-1;p>0;p--){let y=Math.floor(s()*(p+1));[f[p],f[y]]=[f[y],f[p]]}return f.slice(0,d)},a=r(e,3),o=E0.filter(u=>n>=3||!T0.includes(u)),l=Math.min(5200,3e3+n*200),c=n%3===2?Math.floor(s()*10):null;return{name:`REMIX ${n+1}`,world:a[0],len:l,phrases:r(o,6+Math.min(4,n>>1)),boss:c,route:a,legs:[Math.round(l/3),Math.round(l*2/3)],at:Math.min(4e3,1600+n*260)}}function rd(n,t,e,i){let s=A0(n,t,i);return{...$c(s,e,Math.min(1,.45+n*.08),Math.min(26,14+n*1.5),{id:"remix",name:s.name,rank:n,remixSeed:t}),course:s}}var Vr={easy:{speed:.86,top:.88,gap:1.2,len:1.35,shield:3,regen:9,penalty:3,flux:.75},medium:{speed:1,top:1,gap:1,len:1,shield:1,regen:16,penalty:5,flux:1},hard:{speed:1.1,top:1.08,gap:.92,len:.8,shield:0,regen:0,penalty:8,flux:1.4,offset:900}},Ds=["classic","time"];function Za(n,t="medium"){if(!Ds.includes(n.id)||!Vr[t])return n;let e=Vr[t];return n.diff=t,n.v0*=e.speed,n.vMax*=e.top,n.gapScale=(n.gapScale||1)*e.gap,n.diffLen*=e.len,n.diffOffset+=e.offset||0,n.lethal?(n.shield=e.shield,n.regen=e.regen):n.hitPenalty&&(n.hitPenalty=e.penalty,n.tag=`${n.limit} seconds. Every hit costs ${e.penalty}.`),n}var _n=(n,t)=>Ds.includes(n)&&t&&t!=="medium"?`${n}.${t}`:n,ad=.7,od=n=>7700+n*131,Ks=[{name:"IGNITION",adds:"Warp tunnel, hex gates and an energy aura"},{name:"ARC",adds:"Lightning crackles around your craft; every smash adds extra combo"},{name:"SHOCKWAVE",adds:"Launching OVERDRIVE blasts away every hazard in the next 45 m"},{name:"HELIX",adds:"Twin light spirals coil through the tunnel; energy is worth double"},{name:"SUPERNOVA",adds:"The tunnel burns in every colour, gates spin; smashes score double"},{name:"HYPERNOVA",adds:"Space twists around you; OVERDRIVE ends in a nova that clears 80 m"}],Ja=[250,600,1200,2400,4500],ld=[{id:"shield",name:"SHIELD CAPACITOR",desc:"Your shield recharges faster",show:n=>`${(16*(1-.08*n)).toFixed(1)} s recharge (Classic)`},{id:"magnet",name:"ORB MAGNET",desc:"Collect energy from further away",show:n=>`+${n*12}% pickup range`},{id:"core",name:"OVERDRIVE CORE",desc:"Every level makes OVERDRIVE longer and wilder",show:n=>`LV${n+1} ${Ks[n].name}, ${(6+n*.5).toFixed(1)} s`,next:n=>Ks[n+1]?.adds},{id:"charge",name:"PRE-CHARGE",desc:"Start every run with more energy",show:n=>`${Math.min(100,50+n*8)}% start (Classic)`},{id:"keeper",name:"COMBO KEEPER",desc:"Your combo waits longer before fading",show:n=>`${(4+n*.35).toFixed(2)} s window`}];function jn(n,t={}){let e=i=>Math.max(0,Math.min(5,t[i]|0));return n.regen&&(n.regen*=1-.08*e("shield")),n.magnet=1+.12*e("magnet"),n.odTime=Fi.time+.5*e("core"),n.odTier=e("core"),n.odMax=Fi.maxTime+.8*e("core"),n.startEnergy=Math.min(100,n.startEnergy+8*e("charge")),n.comboTime=Kn+.35*e("keeper"),n}var qc={vector:{name:"VECTOR",desc:"Balanced. Nothing to give up"},dart:{name:"DART",desc:"Lane changes 25% quicker; pickup range 10% smaller",lane:1.25,magnet:.9},manta:{name:"MANTA",desc:"Pickup range 25% wider; combo window 0.4 s shorter",magnet:1.25,combo:-.4},bulwark:{name:"BULWARK",desc:"Shield recharges 30% faster; OVERDRIVE 1 s shorter",regen:.7,od:-1},phantom:{name:"PHANTOM",desc:"Near misses pay 50% more score and energy; orbs charge 15% less",near:1.5,orbE:.85},comet:{name:"COMET",desc:"OVERDRIVE lasts 1.5 s longer; energy charges 10% slower",od:1.5,energy:.9}},R0=["daily","weekly"];function Qn(n,t){let e=qc[t];return!e||R0.includes(n.id)||(n.laneK=e.lane||1,n.magnet=(n.magnet||1)*(e.magnet||1),n.comboTime=(n.comboTime||Kn)+(e.combo||0),n.regen&&e.regen&&(n.regen*=e.regen),e.od&&(n.odTime=(n.odTime||Fi.time)+e.od,n.odMax=(n.odMax||Fi.maxTime)+e.od),e.near&&(n.nearMul=(n.nearMul||1)*e.near,n.nearE=e.near),n.orbE=e.orbE||1,n.energyMul=(n.energyMul||1)*(e.energy||1)),n}var cd=n=>Math.floor((n.score/2500+n.dist/45)*(n.mode==="zen"?.5:1)*(Ds.includes(n.mode)?Vr[n.diff||"medium"].flux:1)),ls=(n=new Date)=>n.toISOString().slice(0,10),tr=(n,t)=>n.v0+(n.vMax-n.v0)*(1-Math.exp(-t/n.vLen)),hd=(n,t)=>1-Math.exp(-(t+n.diffOffset)/n.diffLen),bn=n=>n*9;function Xc(n){let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var de=class{constructor(t){this.a=t>>>0}next(){let t=this.a+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}weighted(t){let e=this.next()*t.reduce((i,s)=>i+s[1],0);for(let[i,s]of t)if((e-=s)<=0)return i;return t[t.length-1][0]}};var ud="overdrive.save.v1",dd="overdrive.profiles",Qa=n=>n?`${ud}.p${n}`:ud;function C0(){try{let n=JSON.parse(localStorage.getItem(dd));if(n&&Array.isArray(n.list)&&n.list.length)return n.list.some(t=>t.id===n.cur)||(n.cur=n.list[0].id),n}catch{}return{cur:0,list:[{id:0,name:"PLAYER 1"}]}}function qr(n){try{return localStorage.setItem(dd,JSON.stringify(n)),!0}catch{return!1}}function fd(n){try{return JSON.parse(localStorage.getItem(Qa(n)))}catch{return null}}function pd(n,t){try{return localStorage.setItem(Qa(n),JSON.stringify(t)),!0}catch{return!1}}function md(n){try{localStorage.removeItem(Qa(n))}catch{}}var Yc=()=>({settings:{quality:"high",dynamic:!0,bloom:.45,blur:0,shake:.5,flash:.6,fov:66,look:3,crt:!0,retro:!0,fps:!1,fullscreen:location.hash==="#app",master:.8,music:.75,sfx:.85,mouse:!1,sens:1,rumble:!0,cb:!1,calm:!1,speed:1,announcer:!0,cinema:!0,seasonal:!0,assist:!1,cues:!1,hc:!1,clips:!0,ghosts:!0},equipped:{paint:"stock",craft:"vector",kit:"stock",env:"meridian",trail:"ion",fx:"sparks",orb:"orb",od:"hyperlight"},history:[],killers:{},worldDist:{},craftDist:{},looks:{},variants:{},tours:{},editor:{},mode:"classic",best:{},daily:{},weekly:{},ghosts:{},remix:{rank:0,best:0},secret:{},secretSeen:!1,bossKinds:[],weeklyGold:!1,touchSetup:0,ach:{},seen:[],envs:[],flux:0,up:{},levels:{},levelDiff:"medium",totals:{runs:0,time:0,dist:0,orbs:0,prisms:0,near:0,perfect:0,smashes:0,overdrives:0,hits:0,score:0,maxCombo:0,maxMult:1,maxSpeed:0,bestSmash:0,bestNearStreak:0}}),ja=class{constructor(){this.ok=!0;let t=Yc(),e=null;this.prof=C0(),this.key=Qa(this.prof.cur);try{e=JSON.parse(localStorage.getItem(this.key))}catch{}if(this.data=t,e&&typeof e=="object")for(let i in t)e[i]===void 0||e[i]===null||(t[i]=Array.isArray(t[i])?Array.isArray(e[i])?e[i]:t[i]:typeof t[i]=="object"?{...t[i],...e[i]}:e[i]);this.migrate(e)}migrate(t){if(t?.settings&&t.settings.look!==3){let e=Yc().settings;for(let i of t.settings.look===2?["blur","look","crt","retro"]:["bloom","blur","shake","flash","fov","look","crt","retro"])this.data.settings[i]=e[i];this.write()}}write(){try{localStorage.setItem(this.key,JSON.stringify(this.data)),this.ok=!0}catch{this.ok=!1}}reset(){let t=this.data.settings;this.data=Yc(),this.data.settings=t,this.write()}};var gd={left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],jump:["Space","ArrowUp"],slide:["ShiftLeft","ArrowDown"],od:["KeyE","Enter"]},vd={jump:[0],slide:[1,6],od:[2,3,5,7]},P0={jump:["KeyW"],slide:["KeyS","ShiftRight","ControlLeft"]},Kc=.15,I0=.085,to=class{constructor(){this.setBinds(),this.held=new Set,this.dir=0,this.rep=0,this.sim=null,this.mouseOn=!1,this.sens=1,this.mx=0,this.onKey=()=>{},this.onOverdrive=()=>{},this.onMouseToggle=()=>{},addEventListener("keydown",i=>this.down(i)),addEventListener("keyup",i=>this.up(i.code)),addEventListener("blur",()=>this.clear()),addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("mousemove",i=>{document.pointerLockElement?this.mx=Math.max(-1,Math.min(1,this.mx+i.movementX/innerWidth*3.2*this.sens)):this.mx=Math.max(-1,Math.min(1,(i.clientX/innerWidth*2-1)*1.7*this.sens)),this.sim&&this.mouseOn&&this.sim.setMouse(this.mx)}),addEventListener("mousedown",i=>{!this.sim||!this.mouseOn||(i.button===0?this.doJump():i.button===2?this.doSlide():this.onOverdrive())}),addEventListener("mouseup",i=>{(i.button===2||this.assist&&i.button===0)&&this.sim&&this.doSlideEnd()}),this.T=new Map,this.lastTap=0;let t={passive:!1};addEventListener("touchstart",i=>{this.touch||(this.touch=!0,document.body.classList.add("touch"),this.onTouch?.());let s=i.target.closest?.(".tbtn");if(s){i.preventDefault(),s.dataset.t==="pause"?this.onKey("Escape",{}):this.onOverdrive();return}if(!(!this.sim||i.target.closest?.("#ui .screen"))){if(i.preventDefault(),this.assist){this.doJump();for(let r of i.changedTouches)this.T.set(r.identifier,{x:r.clientX,y:r.clientY,ox:r.clientX,oy:r.clientY,t:performance.now(),acted:!0,sliding:!0});return}for(let r of i.changedTouches)this.T.set(r.identifier,{x:r.clientX,y:r.clientY,ox:r.clientX,oy:r.clientY,t:performance.now(),acted:!1,jumped:!1,sliding:!1})}},t),addEventListener("touchmove",i=>{if(!this.sim||!this.T.size||(i.preventDefault(),this.assist))return;let s=Math.min(innerWidth,innerHeight)*.08;for(let r of i.changedTouches){let a=this.T.get(r.identifier);if(!a)continue;let o=r.clientX-a.ox,l=r.clientY-a.oy;Math.abs(o)>s*(a.lanes?2.6:1)&&Math.abs(o)>Math.abs(l)*1.1?(this.sim.move(Math.sign(o)),a.lanes=(a.lanes||0)+1,a.ox=r.clientX,a.oy=r.clientY,a.acted=!0):l<-s&&Math.abs(l)>Math.abs(o)?(a.jumped||this.doJump(),a.jumped=a.acted=!0,a.oy=r.clientY,a.ox=r.clientX):l>s&&Math.abs(l)>Math.abs(o)&&(a.sliding||this.doSlide(),a.sliding=a.acted=!0,a.oy=r.clientY,a.ox=r.clientX)}},t);let e=i=>{for(let s of i.changedTouches){let r=this.T.get(s.identifier);if(r&&(this.T.delete(s.identifier),r.sliding&&this.sim&&![...this.T.values()].some(a=>a.sliding)&&this.doSlideEnd(),!r.acted&&performance.now()-r.t<260&&this.sim)){let a=performance.now();a-this.lastTap<320?(this.onOverdrive(),this.lastTap=0):this.lastTap=a}}};addEventListener("touchend",e),addEventListener("touchcancel",e)}setBinds(t={},e={}){this.B={};for(let i in gd)this.B[i]=t[i]?.length?[...t[i]]:[...gd[i],...P0[i]||[]];this.PB={};for(let i in vd)this.PB[i]=e[i]?.length?[...e[i]]:[...vd[i]]}doJump(){this.sim&&(this.assist?this.onDodge(!0):this.sim.jump(!0))}doSlide(){this.sim&&(this.assist?this.onDodge(!0):this.sim.slide())}doSlideEnd(){this.sim&&(this.assist?this.onDodge(!1):this.sim.slideEnd())}attach(t){this.sim=t,this.clear(),t&&this.mouseOn&&(this.mx=t.p.x/4.4)}clear(){this.held.clear(),this.T?.clear(),this.dir=0,this.sim&&this.sim.slideEnd()}isSlideKey(t){return this.B.slide.includes(t)||this.assist&&this.B.jump.includes(t)}down(t){let e=t.code,i=this.sim;if(t.target?.matches?.("textarea, input.pname")){e==="Escape"&&this.onKey(e,t);return}(/^(Arrow|Space|Tab|F1$|F3|Slash|Quote)/.test(e)||i&&e!=="F11"&&e!=="F12"&&!t.altKey)&&t.preventDefault(),!t.repeat&&(this.held.add(e),!this.onKey(e,t)&&i&&(this.B.left.includes(e)?this.assist||this.steer(-1):this.B.right.includes(e)?this.assist||this.steer(1):this.B.jump.includes(e)?this.doJump():this.B.slide.includes(e)?this.doSlide():this.B.od.includes(e)?this.onOverdrive():e==="KeyM"&&this.onMouseToggle()))}steer(t){this.assist||(this.dir=t,this.rep=Kc,this.sim.move(t))}up(t){if(this.held.delete(t),!this.sim)return;this.isSlideKey(t)&&![...this.held].some(s=>this.isSlideKey(s))&&this.doSlideEnd();let e=this.B.left.some(s=>this.held.has(s)),i=this.B.right.some(s=>this.held.has(s));this.dir<0&&!e?(this.dir=i?1:0,this.rep=Kc):this.dir>0&&!i&&(this.dir=e?-1:0,this.rep=Kc)}poll(t){let e=[...navigator.getGamepads?.()||[]].find(u=>u&&u.connected)||null;if(this.pad=e,!e){this.padWas=null;return}let i=u=>!!e.buttons[u]?.pressed,s=e.axes[0]||0,r=e.axes[1]||0,a=u=>u.some(i);if(this.capture){let u=e.buttons.findIndex((d,f)=>d.pressed&&f!==9&&!(this.padHeld||[]).includes(f));this.padHeld=e.buttons.map((d,f)=>d.pressed?f:-1).filter(d=>d>=0),u>=0&&this.capture(u);return}let o={L:i(14)||s<-.5,R:i(15)||s>.5,U:i(12)||r<-.6,D:i(13)||r>.6,A:i(0),B:i(1),J:a(this.PB.jump),SL:a(this.PB.slide),O:a(this.PB.od),ST:i(9),BK:i(8)},l=this.padWas||o;this.padWas=o;let c=u=>o[u]&&!l[u];if(c("ST")&&this.onKey("Escape",{}),c("BK")&&this.onKey("KeyC",{}),this.sim){let u=o.L?-1:o.R?1:0;u!==this.padDir&&(this.padDir=u,u?this.steer(u):this.B.left.concat(this.B.right).some(p=>this.held.has(p))||(this.dir=0)),(c("J")||c("U"))&&this.doJump();let d=o.SL||o.D||this.assist&&o.J,f=l.SL||l.D||this.assist&&l.J;d&&!f&&!(this.assist&&c("J"))?this.doSlide():!d&&f&&![...this.held].some(p=>this.isSlideKey(p))&&this.doSlideEnd(),c("O")&&this.onOverdrive()}else{this.padDir=0;let u=o.U?"ArrowUp":o.D?"ArrowDown":o.L?"ArrowLeft":o.R?"ArrowRight":null;u!==this.padNav?(this.padNav=u,this.navT=.38,u&&this.onKey(u,{})):u&&(this.navT-=t)<=0&&(this.navT=.11,this.onKey(u,{})),c("A")&&this.onKey("Enter",{}),c("B")&&this.onKey("Escape",{})}}pattern(t){if(!this.rumbleOn||!this.pad)return;let e=0;for(let[i,s,r=40]of t)setTimeout(()=>this.rumble(i,s),e),e+=s+r}rumble(t,e){this.rumbleOn&&!this.pad&&this.touch&&t>=.3&&navigator.vibrate?.(Math.round(e*Math.min(1,t))),this.rumbleOn&&this.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:e,strongMagnitude:Math.min(1,t),weakMagnitude:Math.min(1,t*1.4)})?.catch?.(()=>{})}update(t){this.sim&&this.dir&&(this.rep-=t)<=0&&(this.rep=I0,this.sim.move(this.dir))}};var Ye=(n,t,e,i,s)=>({id:n,name:t,desc:e,genre:i,tint:s}),Jt=Object.fromEntries([Ye("meridian","MERIDIAN","A midnight city under a dead star","PHONK","#19e3ff"),Ye("coast","SOL COAST","Palms, surf and a sun that never sets","SYNTHWAVE","#ffa24a"),Ye("reef","CORAL DEEP","The road runs along the sea bed","DRUM & BASS","#2fd6c8"),Ye("dune","RED SANDS","Pyramids and ruins under two suns","DESERT TRAP","#e8b25c"),Ye("frost","FROSTLINE","Snowbound pines beneath the peaks","TRANCE","#a9dcff"),Ye("candy","SUGAR RUSH","Lollipops, gumdrops, no brakes","CHIPTUNE","#8dffb0"),Ye("haunt","GRAVE SHIFT","Something is awake in the manor","ELECTRO SWING","#9be36a"),Ye("caldera","CALDERA","Straight through the volcano","METAL","#ff7a2a"),Ye("canopy","LOST CANOPY","Temples, giants and green light","TRIBAL HOUSE","#b6e04a"),Ye("cloud","CLOUDREACH","Islands adrift above the clouds","EUROBEAT","#7fd8ff"),Ye("lunar","TRANQUILITY","A moon base under a full Earth","SPACE DISCO","#c9d4ff"),Ye("sakura","PETAL PASS","Shrines and blossom at dusk","CITY POP","#ff9ec8"),Ye("rust","RUSTWORKS","Furnaces, cranes and scrap","BREAKBEAT","#ff9a3c"),Ye("hexcore","HEXCORE","Inside the reactor shaft","TECHNO","#7d6bff"),Ye("prism","PRISM VOID","Crystal shards, endless aurora","MELODIC PHONK","#b98cff"),Ye("blackline","BLACKLINE","White light. Nothing else","DARK PHONK","#e6edff"),Ye("storm","THUNDERHEAD","Wind farms under a living storm","DUBSTEP","#ffe14a"),Ye("savanna","SUNSET PLAINS","Acacias, giants and a red sun","AFROBEAT","#ff8a3a"),Ye("vapor","VAPOR MALL","Marble heads in a pastel dream","FUTURE FUNK","#ff9ee8"),Ye("swamp","TOXIC BAYOU","Glowing water and leaking barrels","SWAMP ROCK","#9dff3a")].map(n=>[n.id,n])),$i=Object.keys(Jt),Sn={secs:45,before:60,after:2.1},eo=[];{let n=0,t=0;for(let e=1;e<=300;e++){for(;t<e*Sn.secs;)n+=tr(pi.classic,n)*.05,t+=.05;eo.push(Math.round(n))}}var er=n=>eo[Math.min(n,eo.length)-1],xd=n=>{let t=n>>1,e=t?er(t):0,i=er(t+1);return e+(i-e)*(n%2?.68:.34)};function yd(n,t,e){let i=Math.max(45,e*Sn.after),s=1;for(;s<eo.length&&er(s)+i<=n;)s++;let r=er(s);return n+t>r-Sn.before&&n<r+i?r+i:n}var io=class{constructor(t){this.rng=new de((t^1592611294)>>>0),this.last=[]}draw(t,e=[t]){let i=$i.map(s=>[s,this.rng.next()+(e.includes(s)?10:0)+(this.last.includes(s)?5:0)]);return this.last=i.filter(([s])=>s!==t).sort((s,r)=>s[1]-r[1]).slice(0,2).map(([s])=>s),this.last}};var qi=0,mi=1,cs=2,Jc=1.3,_d={L:mi,J:mi,G:mi,Z:mi,H:cs,K:cs},ir=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n));function wn(n,t){return n.slideIn?t<=n.settle0?n.x:n.x+n.slideIn*ir((t-n.settle0)/(n.settle1-n.settle0)):!n.amp||t<=n.settle0?n.x:n.x+n.amp*Math.sin((t-n.settle0)*n.freq)*ir((t-n.settle0)/(n.settle1-n.settle0))}function so(n,t,e){if(n.type==="popup"||n.type==="riser"){let i=1-ir((t-n.settle0)/(n.settle1-n.settle0));e.y0=n.y0,e.y1=n.y1*i-.05,e.k=i}else if(n.shift){let i=ir((t-n.settle0)/(n.settle1-n.settle0));e.y0=n.y0+n.shift*i,e.y1=n.y1+n.shift*i,e.k=1-i}else e.y0=n.y0,e.y1=n.y1,e.k=1;return e}var Zc={B:{type:"block",y0:0,y1:3.4,len:1.6},L:{type:"low",y0:0,y1:.95,len:.6},H:{type:"high",y0:.75,y1:3.6,len:.7},M:{type:"mover",y0:0,y1:2.6,len:1.8},P:{type:"popup",y0:0,y1:3.4,len:1.6},J:{type:"low",y0:0,y1:.95,len:.6,shift:2.6},K:{type:"high",y0:.75,y1:3.6,len:.7,shift:-.75},G:{type:"pit",y0:-3,y1:.2,len:6},C:{type:"crusher",y0:0,y1:3,len:1.5},D:{type:"drop",y0:0,y1:3.4,len:1.6,shift:12},R:{type:"roller",y0:0,y1:2.6,len:2.4,roll:1},W:{type:"pendulum",y0:.15,y1:3,len:2.2},Z:{type:"laser",y0:0,y1:.9,len:.4},S:{type:"strike",y0:0,y1:3.4,len:2.4,shift:16},U:{type:"riser",y0:0,y1:3,len:1.2}},L0="LHJKGZU",no=new Set(["wall","train"]),bd=[["scatter",0,3,1],["hurdles",0,2,1],["ducks",250,2,1],["weave",700,2,2.2],["needle",800,1.5,2],["corridor",1e3,1.4,1.6],["movers",1200,1.5,2.4],["mixed",1300,1.5,3],["slalom",1700,1,2.4],["popups",1900,1,2.2],["squeeze",2200,.8,1.5],["shifters",2400,.8,2],["gauntlet",3e3,.5,4],["pits",900,1.2,1.8],["crushers",1500,1,2],["drops",1700,1,2],["lasers",1e3,1.2,1.8],["rollers",1300,1,2],["pendulums",1600,1,2],["walls",1400,1,2],["trains",1800,.8,1.8],["teleports",2e3,.7,1.4],["grinds",900,1,1.4]],D0=["movers","popups","shifters","crushers","drops","rollers","pendulums"],jc=[{name:"THE WARDEN",attacks:["drops","lasers","drops","needle"],rage:["rollers","crushers","pendulums"]},{name:"THE JUGGERNAUT",attacks:["rollers","crushers","rollers","scatter"],rage:["lasers","drops","pendulums"]},{name:"THE HYDRA",attacks:["pendulums","popups","movers","pendulums"],rage:["crushers","rollers","drops"]},{name:"THE MANTA",attacks:["lasers","shifters","drops","lasers"],rage:["pits","rollers","movers"]},{name:"THE COLOSSUS",attacks:["crushers","pendulums","popups","crushers"],rage:["drops","rollers","lasers"]},{name:"THE SERPENT",attacks:["rollers","movers","lasers","weave"],rage:["pendulums","pits","crushers"]},{name:"THE TEMPEST",attacks:["lasers","drops","needle","drops"],rage:["shifters","rollers","movers"]},{name:"THE BEHEMOTH",attacks:["rollers","hurdles","pendulums","rollers"],rage:["lasers","crushers","drops"]},{name:"THE MAINFRAME",attacks:["shifters","lasers","popups","shifters"],rage:["drops","movers","pendulums"]},{name:"THE BOG KING",attacks:["pits","movers","crushers","weave"],rage:["pendulums","rollers","lasers"]},{name:"THE OVERMIND",attacks:["lasers","crushers","pendulums","rollers","drops","shifters"],rage:["squeeze","needle","pits"],waves:4}],Sd=10,N0=["gauntlet","squeeze","slalom","needle","popups","trains","teleports"],O0=[["ZIPPER",["weave","slalom"]],["GAUNTLET RUN",["gauntlet","needle"]],["STAIRCASE",["hurdles","ducks","hurdles"]],["CROSSFIRE",["lasers","crushers"]],["MINEFIELD",["pits","drops"]],["BOWLING ALLEY",["rollers","pendulums"]],["SHELL GAME",["shifters","popups"]]],Si={magnet:{name:"MAGNET",desc:"Every orb flies to you",time:9,tint:"#38d8ff"},double:{name:"DOUBLE SCORE",desc:"Everything pays twice",time:9,tint:"#ffc93a"},warp:{name:"TIME WARP",desc:"The world slows down",time:6,tint:"#b26bff"},barrier:{name:"BARRIER",desc:"Shrugs off the next hit",time:0,tint:"#46ff9c"},charge:{name:"OVERCHARGE",desc:"OVERDRIVE ready now",time:0,tint:"#ff5fd2"}},Mn=Object.keys(Si),k0={1:"blackout",2:"mirror",3:"flip",4:"bridge",5:"rush",6:"boost"},sr=class{constructor(t,e){this.mode=t,this.rng=new de(e),this.prng=new de((e^5370206)+977),this.pows=[],this.powGap=2,this.bossN=this.prng.int(0,Sd-1),this.obstacles=[],this.orbs=[],this.rows=[],this.path=[],this.phrases=[],this.pads=[],this.repairs=[],this.teles=[],this.rails=[],this.rrng=new de((e^190881)+31),this.repGap=3,this.ev=0,this.lastEvent="",this.bossDone=!1,this.vMul=1,this.nextId=1,this.prev={s:0,end:20,lane:2,action:qi},this.lastPhrase="",this.phrase=null,this.opening()}get d(){return hd(this.mode,this.prev.end)}get v(){return tr(this.mode,this.prev.end)*this.vMul}eventAt(t){let e=this.mode;return e.eventGap?320+t*e.eventGap:xd(t)}ensure(t){for(;this.prev.end<t;)this.nextPhrase()}opening(){this.begin("opening"),this.reward(.9,2),this.row("LLLLL",2,{orbs:!0}),this.row("B.BBB",1,{orbs:!0}),this.row("BBB.B",3,{orbs:!0}),this.end()}begin(t,e=null){this.phrase={id:this.nextId++,name:t,event:e,s:this.prev.end,orbs:0,got:0,pads:0,padGot:0,hit:!1,end:1/0},this.phrases.push(this.phrase)}end(){this.phrase.end=this.prev.end+6,this.phrase=null,this.reward(this.mode.zen?2.2:1.35-.55*this.d,this.clampLane(this.rng.int(0,4),2))}nextPhrase(){let t=this.mode;if(t.custom){if(this.customDone){this.reward(2,this.prev.lane);return}this.customDone=!0,this.begin("custom");let l=0;t.custom.forEach((c,h)=>{if(c==="|"){this.end();let p=Math.round(this.prev.end+Sn.before+8);t.legsFixed||t.legs.push(p),this.begin("custom"),this.hop(this.prev.lane,.6),l=0;return}let u=/^([1-6])\1*$/.exec(c);if(u){let p=k0[u[1]];this.end(),this.begin(p,p),this[p](),this.end(),this.begin("custom"),l=0;return}let d=c.replace(/[NAQ]/g,".");if(!/[^.]/.test(d))this.hop(this.prev.lane,.8);else{let p=".LHGZNAQ",y=-1,g=1e9;for(let m=0;m<5;m++){if(!p.includes(c[m]))continue;let b=Math.abs(m-this.prev.lane)*2+(".NAQ".includes(c[m])?0:1);b<g&&(g=b,y=m)}this.row([...d],y,{scale:1.05})}let f=this.prev.s;for(let p=0;p<5;p++){let y=c[p],g=ie(p);if(y==="N")for(let m=0;m<4;m++)this.orb(f-9+m*3,g,.7);else y==="A"?(this.pads.push({id:this.nextId++,s:f-4,x:g,got:!1,phrase:this.phrase}),this.phrase.pads++):y==="Q"&&this.pows.push({id:this.nextId++,s:f-4,x:g,y:1.05,kind:Mn[(h+p)%Mn.length],got:!1})}++l%8===0&&h<t.custom.length-1&&t.custom[h+1]!=="|"&&(this.end(),this.begin("custom"))}),this.end();return}if(t.boss!=null&&!this.bossDone&&this.prev.end>=t.length*(t.final?.1:.28)){this.bossDone=!0,this.fight(t.boss);return}for(;this.eventAt(this.ev)<this.prev.end-this.v*3;)this.ev++;if(this.prev.end+this.v>=this.eventAt(this.ev)&&!(t.length&&this.prev.end>t.length-this.v*7)){let l=this.ev++;!t.zen&&!t.length&&l%6===2?this.fight(this.bossN++%Sd):this.event();return}let e=this.rng,i=this.d,s=this.prev.end+this.mode.diffOffset,r=bd.filter(([l,c])=>l!==this.lastPhrase&&(this.mode.phrases?this.mode.phrases.includes(l):s>=c||this.mode.early&&D0.includes(l))&&!(this.mode.zen&&N0.includes(l))).map(([l,,c,h])=>[l,c+(h-c)*i]);if(!t.zen&&i>.25&&e.chance(.15)&&(!t.phrases||t.phrases.includes("hurdles")||t.phrases.includes("ducks"))){this.begin("risk"),this.risk(),this.end();return}let a=O0.filter(([,l])=>l.every(c=>t.phrases?t.phrases.includes(c):bd.some(([h,u])=>h===c&&s>=u)));if(!t.zen&&i>.35&&a.length&&e.chance(.18)){let[l,c]=e.pick(a);this.begin("combo"),this.phrase.combo=l;for(let h of c)this[h](3+Math.round(i*2));this.end();return}let o=e.weighted(r);this.lastPhrase=o,this.begin(o),this[o](Math.round(4+4*i*e.range(.7,1.1))),this.end()}clampLane(t,e){let i=this.prev.lane;return Math.max(0,Math.min(4,Math.max(i-e,Math.min(i+e,t))))}step(t=2,e=0){let i=this.prev.lane,s=[];for(let r=0;r<5;r++){let a=Math.abs(r-i);a<=t&&a>=e&&s.push([r,a===0?.6:a===1?2:1.5])}return this.rng.weighted(s)}need(t,e){let i=Math.abs(t-this.prev.lane),s=this.prev.action,r=.2+.125*i;return e!==qi&&(r=Math.max(r,.42+.05*i)),s===mi&&e!==qi&&(r=Math.max(r,.74)),s===cs&&e===mi&&(r=Math.max(r,.56)),r}gap(t,e,i=1,s=2){let r=(1.02-.56*this.d)*i*(this.mode.gapScale||1),a=this.prev.end+Math.max(r,this.need(t,e))*this.v,o=yd(a,s,this.v);for(let l of this.mode.legs||[]){let c=Math.max(45,this.v*Sn.after);o+s>l-Sn.before&&o<l+c&&(o=l+c)}return o-this.prev.end}newRow(t){return{id:this.nextId++,s:t,end:t,phrase:this.phrase,n:0,passed:!1,near:!1,hit:!1}}row(t,e,i={}){let s=this.rng,r=this.v,a=_d[t[e]]||qi,o=this.prev.end+this.gap(e,a,i.scale),l=this.newRow(o);for(let c=0;c<5;c++){let h=t[c];if(h===".")continue;let u=c;if(L0.includes(h))for(;u+1<5&&t[u+1]===h;)u++;let d=this.add(Zc[h],o,(ie(c)+ie(u))/2,(u-c+1)*2.2/2-.12,l);h==="M"?(d.amp=s.range(2.6,4.6)*(s.chance(.5)?1:-1),d.freq=Math.PI*2/(r*s.range(1.1,1.5)),d.settle0=r*.42,d.settle1=r*1):h==="P"?(d.settle0=r*.78,d.settle1=r*1.3):h==="U"?(d.settle0=r*.62,d.settle1=r*1.2):h==="C"?(d.slideIn=(Math.sign(d.x-ie(e))||1)*9,d.settle0=r*.55,d.settle1=r*1.25):h==="D"?(d.settle0=r*.62,d.settle1=r*1.3):h==="R"?(d.settle0=0,d.settle1=r*1.5):h==="W"?(d.amp=s.range(3,5)*(s.chance(.5)?1:-1),d.freq=Math.PI*2/(r*s.range(1.4,1.8)),d.settle0=r*.48,d.settle1=r*1.1):h==="Z"?(d.slideIn=(Math.sign(d.x)||(s.chance(.5)?1:-1))*11,d.settle0=r*.6,d.settle1=r*1.2):h==="S"?(d.settle0=r*(this.rage?.62:.8),d.settle1=r*(this.rage?1:1.3),d.rage=this.rage):(h==="J"||h==="K")&&(d.settle0=r*.72,d.settle1=r*1.15),c=u}return this.commit(l,e,a,i)}add(t,e,i,s,r){let a={id:this.nextId++,...t,s:e,x:i,hw:s,row:r,danger:-9,dead:!1,passed:!1,warned:!1};return this.obstacles.push(a),r.n++,r.end=Math.max(r.end,e+a.len),a}commit(t,e,i,s={}){this.rows.push(t);let r={s:t.s,end:t.end,lane:e,action:i},a=s.orbs?1:this.mode.zen?.95:.62;return this.rng.chance(a)&&this.trail(this.prev,r),this.prev=r,this.path.push(r),r}trail(t,e,i=1){let s=this.v,r=e.s-t.end,a=Math.max(3.2,s*.072)/i,o=ie(t.lane),l=ie(e.lane),c=Math.min(r*.6,s*.42),h=s*Se.jumpTime*.5,u=(f,p)=>{let y=(p-(f.s+f.end)/2)/h;return f.action===mi?Math.max(0,1-y*y)*Se.jumpHeight:0},d=e.s+(e.action===mi?h*.4:-1);for(let f=t.end+2;f<d;f+=a){let p=o+(l-o)*ir((f-t.end-1)/c),y=e.action===cs&&e.s-f<s*.14?.45:.7;this.orb(f,p,y+Math.max(u(t,f),u(e,f)))}}orb(t,e,i,s=!1,r=!1){(!this.mode.length||t<this.mode.length)&&(this.orbTotal=(this.orbTotal||0)+1),this.orbs.push({id:this.nextId++,s:t,x:e,y:i,prism:s,strike:r,phrase:s?null:this.phrase,got:!1,px:e,py:i,pull:0}),this.phrase&&!s&&this.phrase.orbs++}reward(t,e){let i=this.rng,s=this.v,r=this.prev,a=Math.max(t,.5)*s,o=r.end+4,l=Math.floor(a/Math.max(3.2,s*.072)),c=ie(r.lane),h=ie(e),u=i.chance(.35)&&!r.action?1.1:0;for(let f=0;f<l;f++){let p=f/l,y=(o+p*a-(r.s+r.end)/2)/(s*Se.jumpTime*.5),g=r.action===mi?Math.max(0,1-y*y)*Se.jumpHeight:0;this.orb(o+p*a,c+(h-c)*ir(p*1.3)+Math.sin(p*9)*u*p*(1-p)*4,.7+g)}if(r.s>0&&i.chance(.5)){let f=e<=2?e+i.int(1,2):e-i.int(1,2);this.orb(o+a*.6,ie(f),i.chance(.5)?2.3:.9,!0)}if(r.s>0&&this.mode.shield>0&&--this.repGap<=0&&(this.repGap=3+this.rrng.int(0,2),this.repairs.push({id:this.nextId++,s:o+a*.45,x:ie(e),y:1,got:!1,live:null})),r.s>0&&!this.mode.noPowers&&--this.powGap<=0&&this.prng.chance(.45)){let f=Mn.filter(y=>!(this.mode.zen&&y==="barrier")&&y!==this.lastPow),p=this.lastPow=this.prng.pick(f);this.powGap=2+this.prng.int(0,2),this.pows.push({id:this.nextId++,s:o+a*.82,x:ie(e),y:1.05,kind:p,got:!1})}let d={s:o+a,end:o+a,lane:e,action:qi};this.prev=d,this.path.push(d)}event(){let t=this.prev.end>2500?["blackout","mirror","flip","bridge","magnet"]:[],e=(this.mode.events||(this.mode.zen?["rush","boost","flip"]:["rush","surge","boost",...t])).filter(s=>s!==this.lastEvent),i=this.lastEvent=this.rng.pick(e);this.begin(i,i),this[i](),this.end()}hop(t,e,i=1,s=!1){let r=this.prev.end+Math.max(this.need(t,qi)*this.v,.5*e*this.v),a={s:r,end:r,lane:t,action:qi};this.trail(this.prev,a,i),s&&(this.pads.push({id:this.nextId++,s:r,x:ie(t),got:!1,phrase:this.phrase}),this.phrase.pads++),this.prev=a,this.path.push(a)}fight(t){this.begin("boss","boss");let e=jc[t],i=this.phrase,s=e.waves||3;i.boss={kind:t,strikes:0,weak:[]},this.reward(2.4,this.prev.lane);let r=this.mode.phrases,a=e.rage.find(o=>!r||r.includes(o))||e.attacks[0];for(let o=0;o<s;o++){let l=o===s-1;l&&(i.boss.rageAt=this.prev.end,this.rage=!0),this.strikes(l||o&&!this.mode.length?2:1);for(let c=0;c<1+Math.min(2,o)+(o&&!this.mode.length?1:0);c++)this[l&&c===0?a:e.attacks[(c+o)%e.attacks.length]](2);l&&(this.rage=!1);for(let c=0;c<4;c++)this.hop(this.step(1,c?1:0),.7),this.orb(this.prev.end,ie(this.prev.lane),.95,!1,!0),this.orbs[this.orbs.length-1].wave=o,(!this.mode.length||this.prev.end<this.mode.length-20)&&i.boss.strikes++;(!this.mode.length||this.prev.end<this.mode.length-40)&&(this.hop(this.step(1,1),.7),this.orb(this.prev.end,ie(this.prev.lane),1.2,!1,!0),Object.assign(this.orbs[this.orbs.length-1],{wave:o,weak:!0}),i.boss.weak[o]=this.prev.end)}i.boss.hp=Math.max(1,Math.ceil(i.boss.strikes*(e.waves?.8:.7))),this.end()}strikes(t){for(let e=0;e<t;e++){let i=this.prev.lane,s=i===0?1:i===4?3:i+(this.rng.chance(.5)?1:-1),r=Array(5).fill(".");r[i]="S";let a=i+(i-s),o=s+(s-i);(this.rage||this.d>.45&&this.rng.chance(.45))&&(a>=0&&a<5?r[a]="S":this.rage&&o>=0&&o<5&&(r[o]="S")),this.row(r,s,{scale:1.2})}}rollers(t){for(let e=0;e<t;e++){let i=this.step(2),s=this.cells(1+Math.floor(this.d*1.8),i,"R");if(this.d>.4)for(let r=0;r<5;r++)r!==i&&s[r]==="."&&this.rng.chance(.3)&&(s[r]="B");this.row(s,i,{scale:1.05})}}pendulums(t){for(let e=0;e<t;e++){let i=this.step(2),s=this.cells(1+Math.floor(this.d*1.4),i,"W");this.row(s,i,{scale:1.15})}}lasers(t){for(let e=0;e<t;e++){let i=this.step(1);e%2&&this.d>.2?this.row(this.cells(this.density(),i),i):this.row(this.fillWith(this.cells(Math.floor(this.d*2.5),i),"Z"),i,{scale:1.05})}}rush(){let t=9+Math.round(this.d*4),e=this.prev.lane<2?1:-1;for(let i=0;i<t;i++)(this.prev.lane+e<0||this.prev.lane+e>=5)&&(e=-e,this.orb(this.prev.end+this.v*.2,ie(this.prev.lane),1.6,!0)),this.hop(this.prev.lane+e,.62,2)}boost(){let t=7+Math.round(this.d*3);for(let e=0;e<t;e++)this.hop(this.step(1,1),.72,1,!0)}corkscrew(){let t=this.phrase,e=8+Math.round(this.d*3);this.hop(this.prev.lane,.5),t.twist={a:this.prev.end,b:0,turns:this.rng.chance(.5)?1:-1};let i=this.prev.lane<2?1:-1;for(let s=0;s<e;s++)(this.prev.lane+i<0||this.prev.lane+i>=5)&&(i=-i,this.orb(this.prev.end+this.v*.2,ie(this.prev.lane),1.6,!0)),this.hop(this.prev.lane+i,.55,2);t.twist.b=this.prev.end,this.hop(this.prev.lane,1.4)}hyper(){let t=this.phrase,e=(this.mode.phrases||["scatter","hurdles","needle"]).filter(i=>!["corridor","squeeze","gauntlet","slalom"].includes(i));this.vMul=Jc,this.hop(this.prev.lane,.6);for(let i=0;i<2;i++)this[this.rng.pick(e)](3+Math.round(this.d*2));t.fastEnd=this.prev.end,this.hop(this.prev.lane,1.1),this.vMul=1}risk(){let t=this.phrase,e=this.mode,i=!e.phrases||e.phrases.includes("hurdles"),s=!e.phrases||e.phrases.includes("ducks"),r=this.prev.lane<=2?0:4;for(;this.prev.lane!==r;)this.hop(this.prev.lane+Math.sign(r-this.prev.lane)*Math.min(2,Math.abs(r-this.prev.lane)),.8);let a=this.orbs.length;t.risk={lane:r,a:this.prev.end,b:0};let o=5+Math.round(this.d*3);for(let l=0;l<o;l++){let c=Array(5).fill(".");c[r]=i&&s?l%2?"H":"L":i?"L":"H",this.row(c,r,{scale:1.1,orbs:!0})}t.risk.b=this.prev.end+3;for(let l=a;l<this.orbs.length;l++)Math.abs(this.orbs[l].x-ie(r))<1.2&&(this.orbs[l].triple=!0)}zoneOf(t,e){let i=this.phrase;this.hop(this.prev.lane,.9),i.zone={kind:t,a:this.prev.end,b:0},e(),i.zone.b=this.prev.end+4,this.hop(this.prev.lane,1.3)}soft(){let t=["scatter","hurdles","ducks","weave","needle","mixed"],e=this.mode.phrases,i=t.filter(s=>!e||e.includes(s));return i.length?i:["scatter"]}blackout(){this.zoneOf("dark",()=>{for(let t=0;t<2;t++)this[this.rng.pick(this.soft())](3+Math.round(this.d*2))})}mirror(){this.zoneOf("mirror",()=>{for(let t=0;t<2;t++)this[this.rng.pick(this.soft())](3+Math.round(this.d))})}flip(){this.zoneOf("flip",()=>{for(let i=0;i<2;i++)this[this.rng.pick(this.mode.zen?["weave"]:this.soft())](3+Math.round(this.d*2))});let t=this.phrase.zone,e=this.rng.chance(.5)?-1:1;for(let i=t.a+30;i<t.b-20;i+=4.5)this.orbs.push({id:this.nextId++,s:i,x:e*7.3,y:2.4,prism:!1,strike:!1,phrase:null,got:!1,px:e*7.3,py:2.4,pull:0,wall:!0});this.orbs.sort((i,s)=>i.s-s.s)}magnet(){let t=this.rng.chance(.5)?-1:1;this.zoneOf("magnet",()=>{this.phrase.zone.side=t;for(let e=0;e<2;e++)this[this.rng.pick(this.soft())](3+Math.round(this.d*2))})}bridge(){(this.prev.lane<1||this.prev.lane>3)&&this.hop(Math.min(3,Math.max(1,this.prev.lane)),.8),this.zoneOf("bridge",()=>{let t=6+Math.round(this.d*4),e=this.mode.phrases,i=!e||e.includes("hurdles"),s=!e||e.includes("ducks");for(let r=0;r<t;r++){let a=[1,2,3].filter(h=>Math.abs(h-this.prev.lane)<=2),o=this.rng.pick(a),l=Array(5).fill(".");for(let h of[1,2,3])h!==o&&this.rng.chance(.5+this.d*.3)&&(l[h]="B");let c=this.rng.next();i&&c<.25?l[o]="L":s&&c<.45&&(l[o]="H"),this.row(l,o,{scale:1.05})}})}stampede(){let t=["rollers","pendulums","drops","crushers","movers","popups"],e=this.mode.phrases,i=t.filter(s=>!e||e.includes(s));for(let s=0;s<3;s++)this[this.rng.pick(i.length?i:["scatter","needle"])](2)}surge(){let t=2+Math.round(this.d*2),e=(this.mode.phrases||["needle","mixed","scatter"]).filter(i=>!["corridor","squeeze","gauntlet","slalom"].includes(i));for(let i=0;i<3;i++)this[this.rng.pick(e)](t)}cells(t,e,i="B"){let s=Array(5).fill("."),r=[0,1,2,3,4].filter(a=>a!==e);for(let a=0;a<t&&r.length;a++)s[r.splice(this.rng.int(0,r.length-1),1)[0]]=i;return s}fillWith(t,e){return t.map(i=>i==="."?e:i)}density(){return Math.min(4,1+Math.floor(this.d*3.2+this.rng.next()*1.4))}scatter(t){for(let e=0;e<t;e++){let i=this.step(2),s=this.cells(this.density(),i);i!==this.prev.lane&&this.rng.chance(.7)&&(s[this.prev.lane]="B"),this.row(s,i)}}bars(t,e){for(let i=0;i<t;i++){let s=this.step(1);i%2&&this.d>.12?this.row(this.cells(this.density(),s),s):this.row(this.fillWith(this.cells(Math.floor(this.d*3),s),e),s)}}hurdles(t){this.bars(t,"L")}ducks(t){this.bars(t,"H")}weave(t){let e=this.rng.chance(.5);for(let i=0;i<t;i++,e=!e){let s=this.step(this.d>.5?1:0);this.row(this.fillWith(this.cells(this.d>.4?2:0,s),e?"L":"H"),s)}}needle(t){for(let e=0;e<t;e++){let i=this.step(2,1);this.row(this.cells(4,i),i)}}slalom(t){let e=this.prev.lane<2?1:this.prev.lane>2?-1:this.rng.pick([1,-1]);for(let i=0;i<t+2;i++){(this.prev.lane+e<0||this.prev.lane+e>=5)&&(e=-e);let s=this.prev.lane+e;this.row(this.cells(4,s),s,{scale:i?.66:1,orbs:!0})}}mixed(t){for(let e=0;e<t;e++){let i=this.step(2),s=[];for(let r=0;r<5;r++)s.push(this.rng.weighted(r===i?[[".",1.2],["L",1.5],["H",1.5]]:[["B",2.4+this.d*2],["L",1],["H",1],[".",1.2-this.d]]));s.every(r=>r===".")&&(s[(i+1)%5]="B"),this.row(s,i)}}movers(t){for(let e=0;e<t;e++){let i=this.step(2),s=this.cells(1+Math.floor(this.d*1.8),i,"M");if(this.d>.45)for(let r=0;r<5;r++)r!==i&&s[r]==="."&&this.rng.chance(.4)&&(s[r]="B");this.d>.5&&this.rng.chance(.35)&&(s[i]=this.rng.pick(["L","H"])),this.row(s,i,{scale:1.1})}}grinds(t){let e=this.step(1),i=this.rows.length;for(let o=0;o<3+Math.round(this.d*2);o++){let l=this.cells(Math.floor(this.d*2.2),e);l[e]="L",this.row(l,e,{scale:.85})}let s=this.rows[i],r=s?s.s-this.v*.25:this.prev.end,a=this.prev.end+8;this.rails.push({id:this.nextId++,s:r,end:a,x:ie(e),y:1.15})}walls(t){for(let e=0;e<t;e++){let i=this.step(2),s=Array(5).fill("U");if(s[i]=".",this.d<.55||this.rng.chance(.4)){let r=i+(i===0?1:i===4?-1:this.rng.chance(.5)?1:-1);s[r]="."}this.row(s,i,{scale:1.2,orbs:!0})}}trains(t){for(let e=0;e<Math.max(1,Math.ceil(t/2));e++){let i=this.step(1),s=this.v,r=s*this.rng.range(.7,1),a=this.prev.end+this.gap(i,qi,1.25,r),o=this.newRow(a),l=[i-1,i+1].filter(h=>h>=0&&h<5),c=l.length>1&&this.d>.45&&this.rng.chance(.5)?l:[this.rng.pick(l)];for(let h of c){let u=this.add({type:"train",y0:0,y1:2.9,len:r,roll:1.4},a,ie(h),.98,o);u.settle0=0,u.settle1=s*1.7}o.end=a+2,this.commit(o,i,qi,{orbs:!0}),this.prev={...this.prev,end:a+r},this.path.push({s:a+r,end:a+r,lane:i,action:qi})}}teleports(t){for(let e=0;e<Math.max(1,Math.ceil(t/2));e++){let i=this.prev.lane,s=[0,1,2,3,4].filter(l=>Math.abs(l-i)>=2),r=this.rng.pick(s);this.hop(i,.8);let a=this.prev.end;this.teles.push({id:this.nextId++,s:a,from:i,to:r,used:!1}),this.prev={...this.prev,lane:r};let o=Array(5).fill("B");if(o[r]=".",this.d<.5){let l=r+(r===0?1:r===4?-1:this.rng.chance(.5)?1:-1);Math.abs(l-i)>=2&&(o[l]=".")}this.row(o,r,{scale:.9})}}popups(t){for(let e=0;e<t;e++){let i=this.step(2,1),s=this.cells(2+Math.floor(this.d*2),i,"P");s[this.prev.lane]="P",this.row(s,i)}}shifters(t){for(let e=0;e<t;e++){let i=this.step(1);this.row(this.fillWith(this.cells(Math.floor(this.d*2.4),i),this.rng.pick(["J","K"])),i,{scale:1.1})}}corridor(t){for(let e=0;e<Math.ceil(t/3);e++){let i=this.step(2,1),s=this.v,r=s*this.rng.range(.9,1.3),a=this.prev.end+this.gap(i,qi,1.1,r),o=this.newRow(a),l={type:"wall",y0:0,y1:2.6,len:r};for(let u=0;u<5;u++)u!==i&&this.add(Math.abs(u-i)===1?l:Zc.B,a,ie(u),.98,o);o.end=a+2,this.commit(o,i,qi,{orbs:!0});let c=this.rng.pick(["L","H"]),h=this.newRow(a+r*.55);this.add(Zc[c],h.s,ie(i),.98,h),this.commit(h,i,_d[c],{orbs:!0}),this.prev={...this.prev,end:a+r},this.path.push({s:a+r,end:a+r,lane:i,action:qi})}}squeeze(t){for(let e=0;e<Math.ceil(t/3);e++){let i=this.clampLane(this.rng.int(1,3),2),s=Array(5).fill("."),r=[0,4,1,3,2].filter(a=>a!==i);for(let a=0;a<3;a++)s[r[a]]="B",a===2&&(s[r[3]]="B"),this.row([...s],i,{scale:.62,orbs:!0});this.row(this.rng.pick(["LLLLL","HHHHH"]),i)}}gauntlet(t){for(let e=0;e<t+1;e++)this[this.rng.pick(["needle","mixed","movers","popups","shifters","weave","pits","crushers","drops","lasers","rollers","pendulums"])](1)}pits(t){for(let e=0;e<t;e++){let i=this.step(1),s=this.cells(Math.max(0,this.density()-1),i);if(this.d>.25&&this.rng.chance(.3))this.row("GGGGG",i);else{s[i]="G";for(let r of[i-1,i+1])s[r]==="."&&this.rng.chance(.25+this.d*.4)&&(s[r]="G");this.row(s,i)}}}crushers(t){for(let e=0;e<t;e++){let i=this.step(2),s=this.cells(2+Math.floor(this.d*1.6),i,"C");this.row(s,i,{scale:1.12})}}drops(t){for(let e=0;e<t;e++){let i=this.step(2,1),s=this.cells(1+Math.floor(this.d*2.4),i,"D");s[this.prev.lane]="D",this.row(s,i,{scale:1.08})}}prune(t){let e=(i,s)=>{let r=0;for(;r<i.length&&s(i[r]);)r++;r&&i.splice(0,r)};this.obstacles.length&&this.obstacles[0].s<t&&(this.obstacles=this.obstacles.filter(i=>i.s+i.len>t)),this.orbs.length&&(this.orbs[0].s<t||this.orbs[0].got)&&(this.orbs=this.orbs.filter(i=>i.s>t&&!i.got)),e(this.pads,i=>i.s<t),e(this.teles,i=>i.s<t),e(this.rails,i=>i.end<t),e(this.pows,i=>i.s<t),e(this.repairs,i=>i.s<t),e(this.rows,i=>i.passed),e(this.path,i=>i.end<t),e(this.phrases,i=>i.done)}};var U0=1/120,Qc={y0:0,y1:0,k:1},En=(n,t,e)=>Math.max(t,Math.min(e,n)),th=n=>En(Math.round(n/2.2+4/2),0,4),Tn=class{constructor(t,e,i="meridian"){this.mode=t,this.world=i,this.visited=[i],this.deck=new io(e),this.lastDir=1,this.gen=new sr(t,e),this.events=[],this.boss=null,this.time=0,this.dist=0,this.boost=.35,this.speed=t.v0*1.35,this.timeLeft=t.limit||0,this.p={x:0,y:0,vx:0,vy:0,lane:2,ground:!0,slide:0,slideHeld:!1,jumpBuf:0,mouse:null,h:Se.height,rail:null,wall:0,dashUsed:!1,dashT:0},this.graze=0,this.grazed=!1,this.dashK=0,this.score=0,this.combo=0,this.mult=1,this.comboT=0,this.energy=t.startEnergy,this.ready=!1,this.od=0,this.odUsed=0,this.odSmash=0,this.odBlend=0,this.grace=0,this.shield=t.shield,this.shieldT=0,this.invuln=0,this.slow=0,this.pw={magnet:0,double:0,warp:0},this.hyper=!1,this.hyperK=0,this.stretch=!1,this.bubble=!1,this.warpBlend=0,this.orbStreak=0,this.orbT=0,this.alive=!0,this.over=!1,this.finished=!1,this.sector=1,this.lastHit=0,this.odTime=t.odTime||Fi.time,this.odMax=t.odMax||Fi.maxTime,this.comboTime=t.comboTime||Kn,this.magnet=t.magnet||1,this.odTier=t.odTier||0,t.length?(this.legs=[...t.legs||[]],this.nextLeg()):this.nextPortal(),this.stats={orbs:0,prisms:0,bosses:0,events:0,powers:0,near:0,dodges:0,perfect:0,smashes:0,bestSmash:0,overdrives:0,hits:0,maxCombo:0,maxMult:1,worlds:1,maxSpeed:0,jumps:0,slides:0,nearStreak:0,bestNearStreak:0,cleanDist:0,dashes:0,grind:0,wallRide:0,grazeSaves:0},this.gen.ensure(Hc)}emit(t,e={}){e.type=t,this.events.push(e)}get invincible(){return this.od>0||this.grace>0}get multTotal(){return this.mult*(this.od>0?2:1)*(this.surge||this.stretch?2:1)*(this.pw.double>0?2:1)}get lo(){return this.zone==="bridge"?1:0}get hi(){return this.zone==="bridge"?3:4}move(t){let e=this.p,i=En(e.lane+t,this.lo,this.hi);if(e.wall){t===-e.wall&&(e.wall=0,this.emit("wall",{on:!1}));return}if(this.zone==="flip"&&i===e.lane&&e.ground&&!e.rail&&(t>0?e.lane===this.hi:e.lane===this.lo)&&this.alive){e.wall=t,e.mouse=null,this.emit("wall",{on:!0,dir:t});return}e.mouse=null,this.lastDir=t,i!==e.lane&&(e.lane=i,this.emit("lane",{dir:t}))}setMouse(t){this.p.mouse=En(t,-1,1)*ie(4)}jump(t=!1){let e=this.p;if(!e.wall){if(t&&!e.ground&&!e.dashUsed&&e.y>1&&this.alive){e.dashUsed=!0,e.dashT=.34,e.vy=Math.max(e.vy,1.5),this.dashK=.7,this.stats.dashes++,this.addCombo(1,!1),this.emit("dash",{pts:this.addScore(qe.near*.3)});return}e.jumpBuf=Se.jumpBuffer}}addGraze(t){this.grazed||this.mode.zen||(this.graze=Math.min(100,this.graze+t),this.graze>=100&&(this.grazed=!0,this.emit("grazeFull")))}slide(){let t=this.p;t.slideHeld=!0,t.ground||(t.vy=Math.min(t.vy,-26)),t.slide<=0&&(this.stats.slides++,this.emit("slide")),t.slide=Se.slideTime,t.jumpBuf=0}slideEnd(){this.p.slideHeld=!1}overdrive(){return!this.alive||this.over||this.energy<100||this.od>0?!1:(this.od=this.odTime,this.odUsed=this.odTime,this.odSmash=0,this.energy=0,this.ready=!1,this.grace=0,this.grazed&&(this.grazed=!1,this.graze=0,this.od=this.odUsed=this.odTime*2,this.emit("grazeOD")),this.stats.overdrives++,this.comboT=this.comboTime,this.emit("overdrive",{tier:this.odTier}),this.odTier>=2&&this.blast(45),!0)}update(t){if(!this.alive||this.over)return;let e=Math.max(1,Math.ceil(t/U0));for(let i=0;i<e&&this.alive&&!this.over;i++)this.step(t/e);this.gen.ensure(this.dist+Hc),this.gen.prune(this.dist-16)}step(t){let e=this.mode,i=this.p,s=this.stats;this.time+=t,this.odBlend+=((this.od>0?1:0)-this.odBlend)*(1-Math.exp(-t*(this.od>0?9:2.6))),this.boost*=Math.exp(-t*1.4),this.slow*=Math.exp(-t*2.4),this.warpBlend+=((this.pw.warp>0?1:0)-this.warpBlend)*(1-Math.exp(-t*3));for(let h in this.pw)this.pw[h]>0&&(this.pw[h]-=t)<=0&&(this.pw[h]=0,this.emit("powerEnd",{kind:h}));this.hyperK+=((this.hyper?1:0)-this.hyperK)*(1-Math.exp(-t*6)),this.speed=tr(e,this.dist)*(1+(Jc-1)*this.hyperK)*(1+(Fi.speed-1)*this.odBlend+this.boost)*(1-this.slow)*(1-.3*this.warpBlend),this.dashK>0&&(this.dashK=Math.max(0,this.dashK-t*1.4),this.speed*=1+.16*this.dashK);let r=this.speed*t;this.dist+=r;let a=this.stats.wd||={};if(a[this.world]=(a[this.world]||0)+r,s.maxSpeed=Math.max(s.maxSpeed,bn(this.speed)),s.cleanDist=Math.max(s.cleanDist,this.dist-this.lastHit),this.score+=r*qe.metre*this.multTotal,e.limit&&(this.timeLeft-=t)<=0){this.timeLeft=0,this.over=!0,s.bestSmash=Math.max(s.bestSmash,this.odSmash),this.emit("timeup");return}this.od>0&&(this.od-=t)<=0&&(this.od=0,this.grace=Fi.grace,s.bestSmash=Math.max(s.bestSmash,this.odSmash),this.emit("odend",{smashed:this.odSmash,tier:this.odTier}),this.odTier>=5&&(this.grace=Math.max(this.grace,.6),this.blast(80,!0))),this.grace=Math.max(0,this.grace-t),this.invuln=Math.max(0,this.invuln-t),e.regen&&this.shield<e.shield&&(this.shieldT+=t)>=e.regen&&(this.shield=e.shield,this.shieldT=0,this.emit("shield")),(this.orbT-=t)<=0&&(this.orbStreak=0),this.combo>0&&this.od<=0&&(this.comboT-=t)<=0&&this.fadeCombo(),(i.lane<this.lo||i.lane>this.hi)&&(i.lane=En(i.lane,this.lo,this.hi)),i.wall&&(this.zone!=="flip"||!this.alive)&&(i.wall=0,this.emit("wall",{on:!1})),i.wall&&(this.stats.wallRide+=t,this.addScore(qe.near*.9*t),this.addEnergy(4*t));let o=i.mouse!==null&&!i.wall,l=i.wall?i.wall*7.3:o?En(i.mouse,ie(this.lo),ie(this.hi)):ie(i.lane),c=i.x;i.x+=(l-i.x)*(1-Math.exp(-t*(o?Se.mouseSharpness:Se.laneSharpness)*(e.laneK||1))),o&&(i.lane=th(i.x));for(let h of this.gen.teles){if(h.s>this.dist)break;h.used||(h.used=!0,Math.abs(i.x-ie(h.from))<2.2*.62&&(i.lane=h.to,i.x=ie(h.to),o&&(i.mouse=i.x),this.stats.teleports=(this.stats.teleports||0)+1,this.emit("teleport",{from:h.from,to:h.to,x:i.x})))}if(this.zone==="magnet"&&this.alive){if((this.tugT=(this.tugT??.8)-t)<=0){this.tugT=1.05;let h=this.gen.rows.find(d=>!d.passed&&d.s>this.dist),u=En(i.lane+this.zoneSide,this.lo,this.hi);u!==i.lane&&i.mouse===null&&(!h||(h.s-this.dist)/Math.max(1,this.speed)>.62)&&(i.lane=u,this.emit("tug",{dir:this.zoneSide}))}}else this.tugT=.8;if(this.dist>=this.portal.s)if(!this.portal.finish)this.enterPortal();else{this.over=this.finished=!0,this.portal.s=1e12,this.emit("finish");return}if(i.slide>0&&(i.slide-=t,i.slideHeld&&(i.slide=Math.max(i.slide,.05))),i.jumpBuf>0&&(i.jumpBuf-=t,i.ground&&(i.vy=Se.jumpVel,i.ground=!1,i.slide=0,i.slideHeld=!1,i.jumpBuf=0,s.jumps++,this.emit("jump"))),i.rail){let h=i.rail;this.dist>h.end||Math.abs(i.x-h.x)>.75||!i.ground?(i.rail=null,i.ground&&(i.ground=!1,i.vy=0),this.emit("grindEnd",{secs:h.t})):(i.y=h.y,h.t=(h.t||0)+t,this.stats.grind+=t,this.addScore(qe.near*.8*t),this.addEnergy(6*t),(this.grindT=(this.grindT||0)+t)>.5&&(this.grindT=0,this.addCombo(1,!1)))}if(i.dashT>0&&(i.dashT-=t,i.vy=Math.max(i.vy,0)),!i.ground){let h=i.y;if(i.vy-=Se.gravity*t,i.y+=i.vy*t,i.vy<0)for(let u of this.gen.rails){if(u.s>this.dist+1)break;if(!(u.end<this.dist||Math.abs(i.x-u.x)>.6)&&h>=u.y-.05&&i.y<=u.y){i.y=u.y,i.vy=0,i.ground=!0,i.rail=u,u.t=0,i.dashUsed=!1,this.emit("grind",{x:u.x});break}}!i.rail&&i.y<=0&&(i.y=0,i.ground=!0,i.dashUsed=!1,this.emit("land",{v:-i.vy}),i.vy=0)}i.h=i.slide>0?Se.slideHeight:Se.height,this.collide(c),this.alive&&(i.vx=(i.x-c)/t,this.collect(t),this.passRows())}nextLeg(){let t=this.mode,e=(t.legs||[]).length-this.legs.length;this.portal=this.legs.length?{s:this.legs.shift(),worlds:[t.route[e+1],t.route[e+1]],leg:!0,near:!1}:{s:t.length,worlds:[this.world,this.world],finish:!0}}nextPortal(){this.portal={s:er(this.sector),worlds:this.deck.draw(this.world,this.visited),near:!1}}get portalSide(){return this.p.x<-.3?0:this.p.x>.3?1:this.lastDir<0?0:1}enterPortal(){let t=this.portalSide,e=!this.visited.includes(this.portal.worlds[t]);this.world=this.portal.worlds[t],this.sector++,e&&(this.visited.push(this.world),this.stats.worlds=this.visited.length),this.emit("portal",{world:this.world,side:t,fresh:e,n:this.sector,pts:this.addScore(e?qe.discover:qe.portal)}),this.addCombo(3,!0),this.mode.length?this.nextLeg():this.nextPortal()}collide(t){let e=this.p,i=this.speed;for(let s of this.gen.obstacles){let r=s.s-this.dist;if(r>i*2)break;if(!s.warned&&s.settle1&&r<s.settle1&&(s.warned=!0,this.emit("warn",{o:s,x:s.x})),s.dead||s.passed)continue;if(r+s.len<=-Se.halfLen){s.passed=!0,this.passObstacle(s);continue}if(r>i*.45)continue;let a=wn(s,Math.max(0,r)),o=s.hw+Se.halfW;if(so(s,Math.max(0,r),Qc),Math.abs(e.x-a)<o&&e.y<Qc.y1-.08&&e.y+e.h>Qc.y0+.04){if(r>=Se.halfLen){s.danger=this.time;continue}if(!(s.type==="pit"&&this.invincible)){if(this.invincible){this.smash(s,a);continue}if(!no.has(s.type)&&o-Math.abs(e.x-a)<Se.edgeGrace){let c=Math.sign(t-a)||Math.sign(e.x-a)||1;e.x=a+c*(o+.01),e.mouse===null&&Math.abs(ie(e.lane)-a)<o&&(e.lane=th(e.x+c*2.2*.45)),this.time-s.scraped<.25||(s.scraped=this.time,this.emit("scrape",{x:e.x-c*.5,side:c,edge:!0}));continue}if(no.has(s.type)&&Math.abs(t-a)>=o-.02&&r<-Se.halfLen){let c=Math.sign(t-a)||1;e.x=a+c*o,e.mouse===null&&(e.lane=th(e.x)),this.time-s.scraped<.25||(s.scraped=this.time,this.emit("scrape",{x:e.x-c*.5,side:c}));continue}if(this.invuln>0){s.dead=!0,s.row.hit=!0,this.emit("ghost",{o:s,x:a});continue}if(this.hit(s,a),!this.alive)return}}}}passObstacle(t){if(t.row.near||t.row.hit||this.invincible)return;let e=this.p,i=this.time-t.danger,s=Math.abs(e.x-t.x)-t.hw-Se.halfW,r=s<0;if(i<(r?.17:.24)||!r&&s<.28&&!no.has(t.type)){let a=this.stats;t.row.near=!0,a.near++,a.nearStreak++,a.bestNearStreak=Math.max(a.bestNearStreak,a.nearStreak),this.addGraze(20+Math.min(a.nearStreak-1,4)*5);let o=this.addScore(qe.near*(this.mode.nearMul||1)*(1+Math.min(a.nearStreak-1,4)*.25));this.addEnergy(Zs.near*(this.mode.nearE||1)),this.addCombo(3,!0),this.emit("near",{pts:o,streak:a.nearStreak,side:r?0:Math.sign(t.x-e.x)||1,o:t})}}passRows(){for(let e of this.gen.rows){if(e.end>this.dist-Se.halfLen-.5)break;e.passed||(e.passed=!0,!e.hit&&(this.stats.dodges++,e.near||(this.stats.nearStreak=0),this.addCombo(1,!1),this.addEnergy(Zs.dodge),this.emit("dodge")))}this.surge=!1,this.hyper=!1,this.zone=null;let t=this.mode.length;t&&!this.stretch&&this.dist>=t*.86&&(this.stretch=!0,this.emit("stretch"));for(let e of this.gen.phrases){if(e.s-this.speed*(e.boss?2.6:1.9)>this.dist)break;e.risk&&!e.told&&(e.told=!0,this.emit("risk",{lane:e.risk.lane})),e.event&&(e.told||(e.told=!0,e.boss?(this.boss={...e.boss,max:e.boss.hp,name:jc[e.boss.kind].name,down:!1,ph:e},this.emit("bossIn",{boss:this.boss})):this.emit("event",{name:e.event})),e.zone&&this.dist>=e.zone.a-2&&this.dist<e.zone.b&&(this.zone=e.zone.kind,this.zoneSide=e.zone.side||0),this.dist>=e.s&&this.dist<e.end&&((e.event==="surge"||e.event==="hyper"||e.event==="stampede")&&(this.surge=!0),e.event==="hyper"&&this.dist<e.fastEnd&&(this.hyper=!0)))}{let e=this.boss;e&&e.exposed!=null&&this.dist>e.weak[e.exposed]+3&&(e.exposed=null)}{let e=this.boss;e&&!e.down&&!e.rage&&(e.hp<=e.max/2||e.rageAt&&this.dist>=e.rageAt-this.speed*2)&&(e.rage=!0,this.emit("bossRage",{boss:e}))}for(let e of this.gen.phrases){if(e.end>this.dist)break;if(!e.done){if(e.done=!0,e.boss){this.boss&&!this.boss.down&&this.emit("bossEscape",{boss:this.boss}),this.boss=null;continue}if(e.event){let i=e.event==="rush"||e.event==="corkscrew"?e.got>=e.orbs*.85:e.event==="boost"?e.padGot>=e.pads-1:!e.hit;i&&(this.stats.events=(this.stats.events||0)+1,(this.stats.cleared||={})[e.event]=(this.stats.cleared[e.event]||0)+1),this.emit("eventEnd",{name:e.event,ok:i,pts:i?this.addScore(qe.event):0,got:e.event==="boost"?e.padGot:e.got,of:e.event==="boost"?e.pads:e.orbs}),i&&(this.addEnergy(Zs.perfect),this.addCombo(5,!0));continue}if(e.combo&&!e.hit&&(this.stats.combos=(this.stats.combos||0)+1,this.emit("comboClear",{name:e.combo,pts:this.addScore(qe.event)}),this.addCombo(5,!0)),!e.hit&&e.orbs>=6&&e.got>=e.orbs*.85){this.stats.perfect++;let i=this.addScore(qe.perfect);this.addEnergy(Zs.perfect),this.addCombo(5,!0),this.emit("perfect",{pts:i}),this.mult>=Js.length&&(this.stats.clutch=(this.stats.clutch||0)+1,this.emit("clutch",{pts:this.addScore(qe.perfect*3)}))}}}}collect(t){let e=this.p,i=this.od>0,s=e.y+e.h*.6;for(let r of this.gen.orbs){let a=r.s-this.dist;if(a>46)break;if(r.got||a<-2.5)continue;if(i||r.pull>0||this.pw.magnet>0&&a<34){r.pull=Math.min(1,r.pull+t*4);let l=1-Math.exp(-t*26*r.pull*(1-En(a/46,0,1)));r.px+=(e.x-r.px)*l,r.py+=(s-r.py)*l}let o=this.magnet;Math.abs(a)<1.3*o&&Math.abs(r.px-e.x)<(r.prism?1.3:1.15)*o&&(Math.abs(r.py-s)<1.25*o||r.wall&&e.wall)&&this.take(r,i)}for(let r of this.gen.pows){let a=r.s-this.dist;if(a>3)break;r.got||a<-2||Math.abs(a)<1.5&&Math.abs(r.x-e.x)<1.5&&Math.abs(r.y-s)<1.8&&this.power(r)}for(let r of this.gen.repairs){let a=r.s-this.dist;if(a>110)break;r.live===null&&(r.live=this.mode.shield>0&&this.shield<this.mode.shield),!(!r.live||r.got||a<-2)&&Math.abs(a)<1.5&&Math.abs(r.x-e.x)<1.6&&Math.abs(r.y-s)<1.9&&(r.got=!0,this.shield=Math.min(this.mode.shield,this.shield+1),this.shieldT=0,this.stats.repairs=(this.stats.repairs||0)+1,this.emit("repair",{x:r.x}))}for(let r of this.gen.pads){let a=r.s-this.dist;if(a>3)break;r.got||a<-2||Math.abs(a)<1.6&&Math.abs(r.x-e.x)<1.35&&e.y<1.6&&(r.got=!0,r.phrase&&r.phrase.padGot++,this.boost=Math.min(.42,this.boost+.2),this.addEnergy(Zs.prism*.4),this.addCombo(2,!0),this.emit("pad",{pts:this.addScore(qe.pad),x:r.x}))}}power(t){t.got=!0,this.stats.powers++;let e=t.kind,i=Si[e];i.time&&(this.pw[e]=i.time),e==="barrier"&&(this.bubble=!0),e==="charge"&&(this.od>0?this.extend(2.5):(this.energy=99.9,this.addEnergy(1))),this.addCombo(3,!0),this.emit("power",{kind:e,x:t.x,pts:this.addScore(qe.pad*2)})}take(t,e){t.got=!0,t.phrase&&t.phrase.got++,this.orbStreak++,this.orbT=.9,this.stats.orbs++,t.prism&&this.stats.prisms++,t.strike&&(t.weak?this.critical(t,e):this.strike(e,t)),t.triple&&(this.stats.triples=(this.stats.triples||0)+1);let i=this.addScore((t.prism?qe.prism:qe.orb)*(t.triple?3:1)*(e?Fi.orbValue*(this.odTier>=3?2:1):1));e?this.extend(t.prism?.8:Fi.orbExtend):this.addEnergy((t.prism?Zs.prism:Zs.orb)*(this.mode.orbE||1)),this.addCombo(t.prism?5:1,!0),this.emit("orb",{o:t,pts:i,streak:this.orbStreak,prism:t.prism,hot:e})}strike(t,e){let i=this.boss;if(!(!i||i.down)){if(i.hp=Math.max(0,i.hp-(t?2:1)),this.addScore(qe.strike),this.emit("strike",{boss:i}),e?.wave!=null){let s=i.chain||=[];s[e.wave]=(s[e.wave]||0)+1,s[e.wave]===4&&i.hp>0&&i.weak?.[e.wave]!=null&&(i.exposed=e.wave,this.emit("exposed",{boss:i}))}this.felled(i)}}critical(t,e){let i=this.boss;!i||i.down||i.exposed!==t.wave||(i.exposed=null,i.hp=Math.max(0,i.hp-(e?3:2)),this.stats.weak=(this.stats.weak||0)+1,this.emit("critical",{boss:i,pts:this.addScore(qe.strike*4)}),this.felled(i))}felled(t){t.hp<=0&&!t.down&&(t.down=!0,this.stats.bosses=(this.stats.bosses||0)+1,(this.stats.bossKinds||=[]).push(t.kind),this.addEnergy(40),this.addCombo(10,!0),this.emit("bossDown",{boss:t,pts:this.addScore(qe.boss)}))}extend(t){let e=Math.min(t,this.odMax-this.odUsed,this.odTime-this.od);e>0&&(this.od+=e,this.odUsed+=e)}blast(t,e=!1){let i=0;for(let s of this.gen.obstacles){let r=s.s-this.dist;if(r>t)break;s.dead||s.passed||s.type==="pit"||r+s.len<-1||(this.smash(s,wn(s,Math.max(0,r)),!0),i++)}this.emit("blast",{range:t,n:i,nova:e})}smash(t,e,i=!1){let s=this.od>0||i;t.dead=!0,t.row.near=!0;let r=0;s&&(this.stats.smashes++,this.odSmash++,r=this.addScore(qe.smash*(this.odTier>=4?2:1)),this.od>0&&this.extend(Fi.smashExtend),this.addCombo(this.odTier>=1?2:1,!0)),this.emit("smash",{o:t,x:e,pts:r,n:this.odSmash,blast:i})}hit(t,e){let i=this.mode;if(t.dead=!0,t.row.hit=!0,t.row.phrase&&(t.row.phrase.hit=!0),this.stats.nearStreak=0,i.zen){this.invuln=.5,this.slow=.18,this.emit("ghost",{o:t,x:e,zen:!0});return}if(this.bubble){this.bubble=!1,this.invuln=1.2,this.emit("bubble",{o:t,x:e});return}if(this.grazed){this.grazed=!1,this.graze=0,this.invuln=1,this.stats.grazeSaves++,this.emit("grazeSave",{o:t,x:e});return}this.stats.hits++,this.lastHit=this.dist;let s=this.combo;if(this.setCombo(0),i.lethal&&this.shield<=0){this.alive=!1,this.stats.bestSmash=Math.max(this.stats.bestSmash,this.odSmash),this.emit("death",{o:t,x:e,lost:s});return}i.lethal&&(this.shield--,this.shieldT=0),i.hitPenalty&&(this.timeLeft=Math.max(.01,this.timeLeft-i.hitPenalty)),this.invuln=1.6,this.slow=.5,this.emit("hit",{o:t,x:e,lost:s,penalty:i.hitPenalty})}addScore(t){let e=Math.round(t*this.multTotal);return this.score+=e,e}addEnergy(t){this.od>0||(this.energy=Math.min(100,this.energy+t*(this.mode.energyMul||1)),this.energy>=100&&!this.ready&&(this.ready=!0,this.emit("ready")))}addCombo(t,e){e&&(this.comboT=this.comboTime),this.setCombo(this.combo+t)}setCombo(t){let e=this.mult,i=0;for(;i+1<Js.length&&t>=Js[i+1];)i++;this.combo=t,this.mult=i+1,this.stats.maxCombo=Math.max(this.stats.maxCombo,t),this.stats.maxMult=Math.max(this.stats.maxMult,this.mult),this.mult!==e&&this.emit("mult",{up:this.mult>e,mult:this.mult})}fadeCombo(){this.comboT=1.3,this.setCombo(this.mult>1?Js[this.mult-1]-1:0),this.emit("fade")}};var _s=class{constructor({useOD:t=!1,err:e=0,rand:i=Math.random,steerOnly:s=!1}={}){Object.assign(this,{useOD:t,err:e,rand:i,steerOnly:s,done:null,seen:null,miss:!1})}update(t){let e=t.dist,i=t.speed;this.useOD&&t.energy>=100&&t.overdrive();let s=t.gen.path.find(o=>o.end+Se.halfLen+.1>e);if(!s||(this.seen!==s&&(this.seen=s,this.miss=this.rand()<this.err),this.miss)||(s.lane!==t.p.lane&&t.move(Math.sign(s.lane-t.p.lane)),this.steerOnly)||this.done===s)return;let r=(s.s+s.end)/2-e,a=Math.abs(t.p.x-ie(s.lane))<1.6;s.action===mi&&r<i*Se.jumpTime*.5&&a&&(t.jump(),this.done=s),s.action===cs&&r<i*.2+.5&&(t.slide(),t.slideEnd(),this.done=s)}};var Bi=Math.PI*2,Ni=()=>Math.random()*2-1;function Ge(n,t,e,i=1){let s=n.sampleRate,r=Math.floor(s*t),a=n.createBuffer(i,r,s);for(let o=0;o<i;o++){let l=a.getChannelData(o),c=e(s,o),h=0;for(let d=0;d<r;d++)l[d]=c(d/s,d),h=Math.max(h,Math.abs(l[d]));let u=Math.min(r,200);for(let d=0;d<u;d++)l[r-1-d]*=d/u;if(h>0)for(let d=0;d<r;d++)l[d]/=h}return a}function hs(n){let t=0,e=0;return(i,s,r)=>{let a=2*Math.sin(Math.PI*Math.min(s,n/6.5)/n);t+=a*e;let o=i-t-r*e;return e+=a*o,{l:t,b:e,h:o}}}function Md(n){let t={};t.kick=Ge(n,.42,()=>{let r=0;return a=>{let o=46+190*Math.exp(-a*42)+60*Math.exp(-a*12);return r+=Bi*o/n.sampleRate,Math.tanh((Math.sin(r)*Math.exp(-a*7.5)+Ni()*Math.exp(-a*420)*.5)*2.6)}}),t.softkick=Ge(n,.4,()=>{let r=0;return a=>(r+=Bi*(44+80*Math.exp(-a*30))/n.sampleRate,Math.sin(r)*Math.exp(-a*9))}),t.clap=Ge(n,.36,r=>{let a=hs(r);return o=>{let l=0;for(let h of[0,.011,.023])o>=h&&(l=Math.max(l,Math.exp(-(o-h)*130)));l=Math.max(l,o>.032?Math.exp(-(o-.032)*17)*.75:0);let c=a(Ni(),1500,.55);return Math.tanh((c.b+c.h*.25)*l*2.4)}},2),t.snare=Ge(n,.28,r=>{let a=hs(r),o=0;return l=>(o+=Bi*(185+120*Math.exp(-l*50))/r,Math.tanh(Math.sin(o)*Math.exp(-l*24)*.9+a(Ni(),3800,.8).h*Math.exp(-l*19)*.8))});let e=(r,a)=>{let o=hs(r),l=[3120,4170,5320,6410,7730,8890];return c=>{let h=0;for(let u of l)h+=Math.sign(Math.sin(Bi*u*c));return o(h*.12+Ni()*.75,7200,.7).h*Math.exp(-c*a)}};t.hat=Ge(n,.09,r=>e(r,62)),t.openhat=Ge(n,.3,r=>e(r,13)),t.crash=Ge(n,1.9,r=>e(r,2.3),2),t.bell=Ge(n,.42,r=>{let a=hs(r),o=hs(r);return l=>{let c=Math.sign(Math.sin(Bi*554.4*l))+Math.sign(Math.sin(Bi*831.6*1.003*l))*.8,h=a(c,1650,.5),u=o(c,900,.8);return Math.tanh((h.b*.9+u.b*.55)*(Math.exp(-l*40)*1.1+Math.exp(-l*9)*.75)*1.7)}}),t.impact=Ge(n,1.7,r=>{let a=hs(r),o=0;return l=>(o+=Bi*(28+95*Math.exp(-l*7))/r,Math.tanh(Math.sin(o)*Math.exp(-l*2.4)*2.2+a(Ni(),300+5200*Math.exp(-l*9),.9).l*Math.exp(-l*5)*1.6))},2),t.crunch=Ge(n,.5,r=>{let a=hs(r),o=0;return(l,c)=>(c%Math.floor(3+l*70)===0&&(o=Ni()),Math.tanh(a(o,900+4200*Math.exp(-l*14),.7).l*Math.exp(-l*9)*3.2))},2),t.glass=Ge(n,.55,r=>{let a=hs(r),o=Array.from({length:11},()=>[1900+Math.random()*6200,Math.random()*.07,14+Math.random()*26]);return l=>{let c=0;for(let[h,u,d]of o)l>u&&(c+=Math.sin(Bi*h*(l-u))*Math.exp(-(l-u)*d)*.22);return c+a(Ni(),4600,.9).h*Math.exp(-l*34)*.55}},2),t.whoosh=Ge(n,.42,r=>{let a=hs(r);return o=>{let l=o/.42,c=Math.sin(Math.PI*Math.pow(l,.55))**2;return a(Ni(),380+3400*Math.sin(Math.PI*Math.pow(l,.6)),.42).b*c}}),t.riser=Ge(n,1.1,r=>{let a=hs(r);return o=>a(Ni(),300+7e3*(o/1.1)**2,.35).b*(o/1.1)**2},2),t.tom=Ge(n,.36,()=>{let r=0;return a=>(r+=Bi*(118+95*Math.exp(-a*26))/n.sampleRate,Math.tanh(Math.sin(r)*Math.exp(-a*12)*1.5+Ni()*Math.exp(-a*260)*.5))}),t.rim=Ge(n,.09,()=>r=>(Math.sin(Bi*1720*r)+Math.sin(Bi*2310*r)*.6)*Math.exp(-r*85)+Ni()*Math.exp(-r*500)*.4);let i=r=>()=>{let a=0;return(o,l)=>(l%r===0&&(a=Ni()>0?1:-1),a)};t.chipnoise=Ge(n,.2,()=>{let r=i(5)();return(a,o)=>r(a,o)*Math.exp(-a*20)}),t.chiphat=Ge(n,.05,()=>{let r=i(2)();return(a,o)=>r(a,o)*Math.exp(-a*75)}),t.marimba=Ge(n,.8,()=>r=>Math.sin(Bi*440*r)*Math.exp(-r*7)+Math.sin(Bi*1760*r)*Math.exp(-r*26)*.4+Math.sin(Bi*4350*r)*Math.exp(-r*70)*.16);let s=(r,a,o,l)=>{let c=Math.round(r/a),h=new Float32Array(c),u=0;for(let f=0;f<c;f++)u+=(Ni()-u)*l,h[f]=u;let d=0;return()=>{let f=h[d],p=h[(d+1)%c];return h[d]=(f+p)*.5*o,d=(d+1)%c,f}};return t.oud=Ge(n,1.1,r=>{let a=s(r,220,.994,.55),o=s(r,220.9,.994,.45);return l=>Math.tanh((a()+o())*1.5)*Math.exp(-l*1.6)}),t.chug=Ge(n,.3,r=>{let a=s(r,82.41,.975,.8),o=s(r,123.6,.975,.8),l=s(r,164.8,.97,.7),c=hs(r);return h=>c(Math.tanh((a()+o()+l()*.7)*9),2700,.9).l*Math.exp(-h*7)}),t.noise=Ge(n,2,()=>()=>Ni()),t}function wd(n,t=1.9){let e=Math.floor(n.sampleRate*t),i=n.createBuffer(2,e,n.sampleRate);for(let s=0;s<2;s++){let r=i.getChannelData(s),a=0;for(let o=0;o<e;o++){let l=o/e;a+=(Ni()-a)*(.75-.55*l),r[o]=a*(1-l)**2.6*(o<600?o/600:1)}}return i}function eh(n,t){let e=n.createWaveShaper(),i=new Float32Array(1025);for(let s=0;s<1025;s++){let r=s/512-1;i[s]=Math.tanh(r*t+.08*r*r*t)}return e.curve=i,e.oversample="2x",e}var Qs=n=>440*2**((n-69)/12);var tn="9...9...9...9...",bs="....9.......9...",Ed={coast:{name:"GOLDEN HOUR LOOP",key:33,bpm:122,lead:2.1,gain:1,scale:[0,3,5,7,10],drums:{k:tn,s:bs,h:"5.7.5.7.5.7.5.75",o:"..6...6...6...6.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,null,0,0,12,null,0,null,0,null,0,0,12,null,0,10,0,null,0,0,12,null,0,null,0,null,0,0,12,null,7,10],hookVoice:"supersaw",hooks:{A:[12,null,null,null,null,null,10,null,7,null,null,null,3,null,5,null,7,null,null,null,null,null,5,null,3,null,null,null,2,null,3,null],B:[15,null,null,14,null,null,12,null,null,null,10,null,12,null,null,null,7,null,null,10,null,null,12,null,null,null,14,null,10,null,null,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:.9,arpVoice:"pluck",arp:[0,1,2,3,2,1,0,2]},reef:{name:"BLUE HOUR ROLLERS",key:29,bpm:172,push:.4,lead:.95,gain:1,scale:[0,3,5,7,10],drums:{k:"9.........8.....",s:bs,h:"7.5.6.5.7.5.6.57",p:".......3.2.....3",od:{k:"9.....7...8....."}},snare:"snare",perc:"rim",bassVoice:"reese",bassLen:5,bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,3,null,0,null,null,null,null,null,0,null,null,null,-5,null,null,null,-2,null],hookVoice:"keys",hooks:{A:[14,null,null,null,12,null,null,10,null,null,7,null,null,null,null,null,10,null,null,null,7,null,null,5,null,null,3,null,null,null,null,null],B:[7,null,null,10,null,null,14,null,null,null,null,null,15,null,14,null,10,null,null,7,null,null,12,null,null,null,null,null,null,null,10,null]},chords:[[0,"m9"],[-4,"M9"],[-2,"M"],[-5,"m9"]],pad:1.2,arpVoice:"soft",arp:[2,0,3,1]},dune:{name:"SERPENT ROAD",key:30,bpm:144,lead:1.75,gain:1,scale:[0,1,4,5,7],drums:{k:"9.....7...8.....",s:"........9.......",h:"7.5.7.5.7.5575.5",p:"8..55.6.8.5.6.55",od:{k:"9..9..7...8..9.."}},snare:"clap",perc:"tom",bassVoice:"808",bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,null,null,0,null,null,null,null,null,1,null,null,null,0,null,null,null,4,null],hookVoice:"oud",hooks:{A:[12,null,13,12,null,null,10,null,8,null,7,null,5,4,null,null,5,null,7,null,8,7,5,null,4,null,1,null,0,null,null,null],B:[0,null,4,null,5,null,7,null,8,7,8,null,10,null,8,null,7,null,null,8,7,5,4,null,5,4,1,null,0,null,null,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[0,"5"]],pad:.7,arpVoice:"oud",arp:[0,1,2,1]},frost:{name:"NORTHERN ENGINE",key:30,bpm:138,lead:2.4,gain:1,scale:[0,3,5,7,10],drums:{k:tn,s:bs,h:"3.5.3.5.3.5.3.5.",o:"..8...8...8...8."},snare:"clap",bassVoice:"saw",bass:[null,null,0,0,null,null,0,0,null,null,0,0,null,null,0,12,null,null,0,0,null,null,0,0,null,null,0,0,null,null,12,0],hookVoice:"supersaw",hooks:{A:[7,null,null,7,null,null,10,null,null,12,null,null,10,null,7,null,8,null,null,8,null,null,7,null,null,5,null,null,3,null,5,null],B:[12,null,null,12,null,null,14,null,null,15,null,null,14,null,12,null,10,null,null,10,null,null,12,null,null,7,null,null,8,null,10,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:1.1,arpVoice:"pluck",arp:[0,2,3,1,2,3,0,3]},candy:{name:"LEVEL SUGAR",key:36,bpm:156,lead:2.7,gain:.9,scale:[0,2,4,7,9],drums:{k:"9...9...9...9.7.",s:bs,h:"6.4.6.4.6.4.6.44",od:{k:"9.9.9.9.9.9.9.9."}},snare:"chipnoise",hat:"chiphat",bassVoice:"pulse",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,7,0,null,12,null,0,null,12,null,0,null,12,null,7,null,12,null],hookVoice:"chip",hooks:{A:[12,null,16,null,19,null,16,null,21,null,19,null,16,14,12,null,14,null,17,null,21,null,17,null,19,null,17,16,14,null,null,null],B:[24,null,23,null,19,null,16,null,21,null,null,19,null,null,16,null,17,null,21,null,24,null,21,null,23,null,21,19,17,null,14,null]},chords:[[0,"M"],[-5,"M"],[-3,"m"],[5,"M"]],arpVoice:"chip",arp:[0,1,2,3],arpMin:0},haunt:{name:"MIDNIGHT MANSION",key:31,bpm:124,swing:.34,lead:1.8,gain:1,scale:[0,3,5,7,11],drums:{k:tn,s:"....8.......8..4",h:"7.457.457.457.45",p:"..5...5...5...5.",od:{s:"....9..5....9.55"}},snare:"snare",perc:"rim",bassVoice:"upright",bass:[0,null,null,null,7,null,null,null,3,null,null,null,7,null,null,null,0,null,null,null,7,null,null,6,5,null,null,null,7,null,10,null],hookVoice:"brass",hooks:{A:[7,null,null,6,7,null,3,null,null,null,0,null,2,3,null,null,5,null,null,4,5,null,2,null,null,null,-1,null,0,null,null,null],B:[12,null,11,12,null,null,7,null,8,null,7,8,null,null,3,null,5,null,3,5,null,null,2,null,3,null,2,-1,0,null,null,null]},chords:[[0,"m"],[5,"m"],[-5,"7"],[0,"m"]],compVoice:"organ",comp:"..7...7...7..57.",arpVoice:"organ",arp:[3,2,1,2],arpMin:.6},caldera:{name:"MOLTEN THRONE",key:28,bpm:160,lead:1.9,gain:.72,scale:[0,3,5,7,10],drums:{k:"9.7.9.779.7.9.77",s:bs,h:"8...8...8...8...",o:"....3.......3...",od:{k:"9797979797979797"}},snare:"snare",bassVoice:"pick",bass:[0,null,0,0,null,0,null,0,0,null,0,null,0,0,null,0,0,null,0,0,null,0,null,0,0,null,0,null,3,null,1,null],hookVoice:"guitar",hooks:{A:[12,null,null,null,15,null,14,null,12,null,null,null,7,null,null,null,8,null,null,null,10,null,8,null,7,null,null,null,3,null,1,null],B:[0,7,12,7,15,7,12,7,0,7,12,7,14,7,12,7,1,8,13,8,15,8,13,8,3,10,15,10,17,15,14,10]},chords:[[0,"5"],[0,"5"],[-4,"5"],[1,"5"]],compVoice:"chug",comp:"9.69.6.69.6.96.6",arpVoice:null},canopy:{name:"ROOTS OF THE SUN",key:33,bpm:126,lead:1.6,gain:1,scale:[0,3,5,7,10],drums:{k:tn,s:"............7...",h:"4564456445644564",p:"8..6..7...6.7.5.",o:"..5...5...5...5.",od:{s:bs}},snare:"clap",perc:"tom",perc2:["rim","7..7...7..7.7..."],bassVoice:"round",bass:[0,null,null,0,null,null,0,null,null,null,7,null,null,10,null,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,3,null,null],hookVoice:"marimba",hooks:{A:[12,null,null,10,null,7,null,null,10,null,12,null,null,7,null,null,12,null,null,10,null,14,null,null,12,null,10,null,7,null,5,null],B:[0,null,7,null,12,7,null,10,null,7,null,5,7,null,3,null,0,null,7,null,12,7,null,15,null,14,null,12,10,null,7,null]},chords:[[0,"m"],[0,"m"],[5,"M"],[3,"M"]],pad:.7,arpVoice:"marimba",arp:[0,2,1,3,2]},cloud:{name:"SKY HIGH DRIFT",key:33,bpm:156,lead:2.2,gain:.95,scale:[0,3,5,7,10],drums:{k:tn,s:bs,h:"..7...7...7...7.",o:"..5...5...5...5.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,10,12],hookVoice:"supersaw",hooks:{A:[12,null,12,null,14,null,15,null,null,null,14,null,12,null,10,null,12,null,null,null,7,null,null,null,10,null,12,null,14,null,15,null],B:[19,null,17,null,15,null,14,null,15,null,17,null,19,null,null,null,22,null,19,null,17,null,15,null,14,null,12,null,14,null,null,null]},chords:[[0,"m"],[-4,"M"],[-2,"M"],[3,"M"]],pad:.8,arpVoice:"pluck",arp:[0,1,2,3,2,1,2,3]},lunar:{name:"LOW ORBIT BOOGIE",key:29,bpm:118,lead:1.9,gain:1,scale:[0,3,5,7,10],drums:{k:tn,s:bs,h:"5.7.5.7.5.7.5.7.",o:"..8...8...8...8.",p:"...5.....5..5...",od:{k:"9...9...9...9.9."}},snare:"clap",perc:"rim",bassVoice:"round",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,10,0,null,12,null,0,null,12,null,3,null,15,null,5,null,17,null],hookVoice:"keys",hooks:{A:[12,null,null,10,12,null,15,null,null,null,12,null,10,null,7,null,10,null,null,7,null,5,null,3,null,null,5,null,7,null,null,null],B:[15,null,15,null,17,null,15,null,12,null,null,null,10,null,12,null,15,null,15,null,19,null,17,null,15,null,12,null,10,null,null,null]},chords:[[0,"m9"],[5,"M9"],[3,"M9"],[-2,"M"]],compVoice:"stab",comp:"..7..7....7..7..",arpVoice:"soft",arp:[0,2,1,3],arpMin:.3},sakura:{name:"PETAL FREEWAY",key:34,bpm:112,lead:1.8,gain:1,scale:[0,2,4,7,9],drums:{k:"9.....7.9.......",s:bs,h:"6.5.6.5.6.5.6.56",o:"..............6.",od:{k:"9.....7.9.7....."}},snare:"snare",bassVoice:"round",bass:[0,null,null,0,null,null,7,null,12,null,null,7,null,null,5,null,0,null,null,0,null,null,7,null,9,null,null,7,null,5,4,null],hookVoice:"keys",hooks:{A:[16,null,null,14,null,null,12,null,14,null,16,null,19,null,null,null,21,null,null,19,null,null,16,null,14,null,12,null,14,null,null,null],B:[12,null,14,null,16,null,null,19,null,null,16,null,14,null,12,null,9,null,12,null,14,null,null,16,null,null,14,null,12,null,null,null]},chords:[[0,"M9"],[-3,"m9"],[5,"M9"],[7,"7"]],pad:.9,arpVoice:"pluck",arp:[0,2,1,3,2,1],arpMin:.25},rust:{name:"IRON LUNG",key:28,bpm:136,push:.3,lead:1.5,gain:.9,scale:[0,1,3,7,10],drums:{k:"9.....9.9.....7.",s:"....9..5....9...",h:"7.5.7.5.7.5.7.57",p:"...6.......6..6.",od:{k:"9..9..9.9..9..7.",s:"....9..5.5..9.55"}},snare:"snare",perc:"tom",bassVoice:"reese",bassLen:3,bass:[0,null,null,0,null,null,0,null,null,null,1,null,null,null,3,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,null,-5,null],hookVoice:"stab",hooks:{A:[12,null,null,12,null,null,13,null,null,null,12,null,10,null,null,null,7,null,null,7,null,null,8,null,null,null,7,null,3,null,null,null],B:[0,null,12,null,0,null,13,null,0,null,15,null,13,null,12,null,0,null,12,null,0,null,10,null,0,null,8,null,7,null,3,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[-2,"5"]],compVoice:"chug",comp:"9..9..9...9..9..",arpVoice:null},hexcore:{name:"REACTOR HYMN",key:28,bpm:140,lead:1.35,gain:1,scale:[0,3,5,7,10],drums:{k:tn,s:"....6.......6...",h:"4.4.4.4.4.4.4.44",o:"..9...9...9...9.",p:"...5..5....5..5."},snare:"clap",perc:"rim",bassVoice:"rumble",bass:[null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,1,0],hookVoice:"acid",hooks:{A:[0,null,0,12,null,0,3,null,0,0,null,12,0,null,1,null,0,null,0,12,null,0,3,null,0,7,null,12,10,null,1,null],B:[12,0,null,0,15,null,0,12,null,0,0,null,13,null,0,null,12,0,null,0,15,null,0,18,null,12,0,null,13,null,1,0]},chords:[[0,"m"],[0,"m"],[1,"M"],[0,"m"]],pad:.5,arpVoice:null,compVoice:"stab",comp:"...6..6.....6..."},storm:{name:"EYE OF THE STORM",key:29,bpm:140,lead:1.5,gain:1.05,scale:[0,1,3,7,8],drums:{k:"9.........9.....",s:"........9.......",h:"6.4.6.4.6.4.6.46",p:"......5.......5.",od:{k:"9.....9...9.9...",s:"........9.....5."}},snare:"snare",perc:"rim",bassVoice:"reese",bassLen:2,bass:[0,null,0,0,null,0,null,0,0,null,null,0,12,null,0,null,0,null,0,0,null,1,null,1,0,null,null,0,13,null,12,null],hookVoice:"acid",hooks:{A:[12,null,null,null,13,null,12,null,null,null,8,null,7,null,null,null,12,null,null,null,15,null,13,null,null,null,12,null,8,null,7,null],B:[0,null,12,null,0,12,null,13,0,null,15,null,13,null,12,null,0,null,12,null,0,12,null,8,0,null,7,null,8,null,1,null]},chords:[[0,"m"],[0,"m"],[1,"M"],[-4,"M"]],pad:.6,compVoice:"stab",comp:"9.....9...9.....",arpVoice:null},savanna:{name:"RED SUN STRUT",key:31,bpm:108,swing:.2,lead:1.7,gain:1,scale:[0,3,5,7,10],drums:{k:"9.....9...9.....",s:"....8.......8...",h:"7.5.7557.5.7557.",p:"..6..6.6..6..6.6",o:"......5.......5.",od:{k:"9..9..9...9..9.."}},snare:"clap",perc:"tom",perc2:["rim","7.7..7.7.7..7..."],bassVoice:"round",bass:[0,null,null,0,null,null,7,null,10,null,12,null,10,null,7,null,0,null,null,0,null,null,5,null,7,null,10,null,7,null,3,null],hookVoice:"brass",hooks:{A:[12,null,12,null,15,null,12,null,10,null,7,null,10,null,null,null,12,null,12,null,17,null,15,null,12,null,10,null,12,null,null,null],B:[7,null,10,12,null,10,null,7,null,5,7,null,3,null,0,null,7,null,10,12,null,15,null,17,null,15,12,null,10,null,7,null]},chords:[[0,"m"],[5,"M"],[0,"m"],[-2,"M"]],compVoice:"stab",comp:"..7..7.7..7..7..",arpVoice:"marimba",arp:[0,2,1,3,2,1],arpMin:.2},vapor:{name:"FOOD COURT FOREVER",key:34,bpm:118,lead:1.8,gain:1,scale:[0,2,4,7,9],drums:{k:tn,s:bs,h:"..7...7...7...7.",o:"..6...6...6...6.",p:"...5......5.....",od:{k:"9...9...9...9.9."}},snare:"clap",perc:"rim",bassVoice:"round",bass:[0,null,12,null,null,12,0,null,10,null,12,null,null,7,9,null,0,null,12,null,null,12,0,null,5,null,7,null,9,null,12,null],hookVoice:"keys",hooks:{A:[16,null,null,14,16,null,19,null,null,null,16,null,14,null,12,null,14,null,null,12,14,null,16,null,null,null,12,null,9,null,null,null],B:[19,null,21,null,19,null,16,null,14,null,16,null,19,null,null,null,21,null,23,null,21,null,19,null,16,null,14,null,12,null,null,null]},chords:[[0,"M9"],[-3,"m9"],[2,"m9"],[7,"7"]],compVoice:"stab",comp:"..7...7..7..7...",pad:.8,arpVoice:"pluck",arp:[0,1,2,3,2,1],arpMin:.3},swamp:{name:"GATOR GAS",key:28,bpm:104,swing:.32,lead:1.6,gain:.95,scale:[0,3,5,7,10],drums:{k:"9.....9.9.......",s:"....9.......9..5",h:"7.57.57.57.57.57",p:"..........6.....",od:{k:"9..9..9.9..9...."}},snare:"snare",perc:"tom",bassVoice:"upright",bass:[0,null,null,0,3,null,5,null,6,null,7,null,null,null,5,null,0,null,null,0,3,null,5,null,7,null,10,null,7,null,5,null],hookVoice:"guitar",hooks:{A:[12,null,null,10,12,null,15,null,12,null,10,null,7,null,null,null,10,null,null,7,10,null,12,null,10,null,7,null,5,null,3,null],B:[0,null,3,null,5,6,7,null,null,null,10,null,7,null,5,null,3,null,5,null,3,null,0,null,-2,null,0,null,null,null,null,null]},chords:[[0,"7"],[5,"7"],[0,"7"],[7,"7"]],compVoice:"chug",comp:"9..9..9.9..9..9.",arpVoice:"organ",arp:[0,1,2,3],arpMin:.6}};var H=null,nr={meridian:{name:"DEAD STAR DRIFT",key:30,bpm:144,riffs:{A:[0,H,H,0,H,H,3,H,0,H,-2,H,0,H,H,7,0,H,H,0,H,H,5,H,3,H,2,H,-2,H,H,H],B:[7,H,7,H,H,5,H,3,H,H,5,H,3,H,2,H,0,H,0,H,H,3,H,2,H,H,-2,H,0,H,H,H],C:[12,H,H,10,H,H,7,H,8,H,7,H,5,H,3,H,5,H,H,3,H,H,2,H,3,H,2,H,0,H,-2,H]},chords:{A:[0,0,-4,-2],B:[0,3,-4,-2],C:[-4,-2,0,0]}},prism:{name:"AURORA SLIP",key:33,bpm:140,riffs:{A:[7,H,H,3,H,H,5,H,H,7,H,H,10,H,7,H,5,H,H,3,H,H,0,H,H,2,H,H,3,H,H,H],B:[0,H,H,7,H,H,12,H,H,10,H,H,7,H,5,H,3,H,H,7,H,H,10,H,H,7,H,H,5,H,2,H],C:[15,H,14,H,12,H,H,7,H,H,10,H,12,H,H,H,14,H,12,H,10,H,H,5,H,H,7,H,3,H,H,H]},chords:{A:[0,-4,3,-2],B:[-4,-2,0,3],C:[5,0,-4,-2]}},blackline:{name:"ZERO LIGHT",key:29,bpm:152,riffs:{A:[0,H,H,H,0,H,0,H,H,H,6,H,5,H,H,H,0,H,H,H,0,H,0,H,H,H,3,H,-1,H,H,H],B:[12,H,0,H,11,H,0,H,7,H,0,H,6,H,5,H,12,H,0,H,11,H,0,H,7,H,0,H,3,H,2,H],C:[0,3,H,0,H,5,H,0,H,6,H,5,H,3,H,H,0,3,H,0,H,7,H,0,H,6,H,5,H,3,2,H]},chords:{A:[0,0,0,-1],B:[0,0,-4,-5],C:[5,5,0,-1]}},...Ed},Td=[0,3,5,7,10],F0={m:[0,3,7,12],M:[0,4,7,12],5:[0,7,12,19],7:[0,4,7,10],m9:[0,3,10,14],M9:[0,4,11,14]},ao=Object.fromEntries(Object.entries(nr).map(([n,t])=>[n,t.name])),B0="AABACCBADUCCBACA",z0="AABACCBADUBBCCAB",An=4,H0={A:"x...x...x...x...",B:"x...x..x..x.x...",C:"x..x..x...x.x..x"},G0=(n,t)=>n.map(e=>{if(e===null)return null;let i=Math.floor(e/12),s=(e%12+12)%12,r=t.findIndex(a=>a>=s);return r<0&&(r=t.length),r+1<t.length?i*12+t[r+1]:(i+1)*12+t[(r+1)%t.length]}),V0={A:[0,3,6,10,14],B:[0,2,6,8,11,14],C:[0,3,6,8,10,13]},oo=1024,ro=class{constructor(t,e,i,s){Object.assign(this,{ctx:t,S:e,intensity:0,od:0,style:"menu",on:!1,beats:[],step:0,nextT:0,tempo:144,speed:0}),this.song=nr.meridian;let r=(d,f)=>{let p=t.createGain();return p.gain.value=d,p.connect(f),p};this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=900,this.filter.Q.value=.6,this.out=r(1,i),this.trim=r(1,this.out),this.filter.connect(this.trim),this.duck=r(1,this.filter),this.L={drums:r(.9,this.filter),perc:r(0,this.filter),bass:r(.6,this.duck),bell:r(0,this.duck),pad:r(.2,this.duck),arp:r(0,this.duck),lead:r(0,this.duck)},this.rev=r(.5,s);for(let d of["bell","pad","lead","arp"])this.L[d].connect(this.rev);this.clap=r(.22,s),this.L.perc.connect(this.clap),this.sub=t.createOscillator(),this.sub.type="sine",this.sub.frequency.value=46,this.saw=t.createOscillator(),this.saw.type="sawtooth",this.saw.frequency.value=46;let a=r(.22,this.bassEnv=r(0,this.drive=eh(t,3.4)));this.sub.connect(this.bassEnv),this.saw.connect(a),this.bassLP=t.createBiquadFilter(),this.bassLP.type="lowpass",this.bassLP.frequency.value=420,this.drive.connect(this.bassLP),this.bassLP.connect(this.L.bass),this.sub.start(),this.saw.start();let o=eh(t,7),l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=3600,this.amp=t.createGain(),this.amp.connect(o),o.connect(l),l.connect(r(.3,this.L.bell));let c=new Float32Array(24),h=new Float32Array(24);for(let d=1;d<24;d++)c[d]=2/(d*Math.PI)*Math.sin(d*Math.PI*.25);this.thin=t.createPeriodicWave(h,c);let u=new Float32Array(9);for(let[d,f]of[[1,1],[2,.7],[3,.45],[4,.35],[6,.2],[8,.16]])u[d]=f;this.organ=t.createPeriodicWave(new Float32Array(9),u)}setSong(t){this.song=nr[t]||nr.meridian}secOf(t,e){return this.boss?Math.floor(t/An)%2?"B":"C":e[Math.floor(t/An)%e.length]}hookC(t){return t._c||=[...G0(t.hooks.A.slice(0,16),t.scale||Td),...t.hooks.B.slice(16)]}get key(){return this.song.key}get scale(){return this.song.scale||Td}travel(t){let e=this.ctx.currentTime;this.setSong(t),this.step=0,this.nextT=e+.06,this.beats.length=0,this.arrived=!0,this.bassEnv.gain.cancelScheduledValues(e),this.bassEnv.gain.setTargetAtTime(0,e,.02)}start(t,{restart:e=!0}={}){let i=this.ctx.currentTime;this.style=t,(e||!this.on)&&(this.step=0,this.nextT=i+.04,this.beats.length=0,this.arrived=!1),this.on=!0,this.out.gain.cancelScheduledValues(i),this.out.gain.setTargetAtTime(1,i,.02),this.mix(.05)}stop(t=.5){let e=this.ctx.currentTime;this.on=!1,this.filter.frequency.cancelScheduledValues(e),this.filter.frequency.setTargetAtTime(90,e,t*.35),this.out.gain.setTargetAtTime(0,e+t*.5,t*.3),this.bassEnv.gain.cancelScheduledValues(e),this.bassEnv.gain.setTargetAtTime(0,e,.08),this.sub.frequency.setTargetAtTime(20,e,.2)}muffle(t){this.muffled=t,this.mix(.08)}dip(){let t=this.ctx.currentTime,e=60/(this.tempo||120);this.dipUntil=t+e,this.filter.frequency.cancelScheduledValues(t),this.filter.frequency.setTargetAtTime(240,t,.015),setTimeout(()=>this.mix(.15),e*1e3+20)}set(t,e,i,s=8){this.intensity=t,this.od=e,this.speed=i,this.layer=s}mix(t=.25){let e=this.ctx.currentTime,i=this.intensity,s=this.od,r=this.L,a=this.style,o=a!=="menu"&&a!=="zen"?s>.5?8:this.layer??8:8,l=p=>o>=p?1:0,c=new Map([[r.bass,.35+.65*l(2)],[r.bell,.3+.7*l(3)],[r.arp,.1+.9*l(4)],[r.pad,.5+.5*l(5)],[r.lead,l(6)]]),h=o<(this.lastLayer??8);this.lastLayer=o;let u=(p,y)=>{let g=c.get(p)??1;p.gain.setTargetAtTime(y*g,e,g<1&&h?.05:t)},d=(p,y)=>Math.min(1,Math.max(0,(i-p)/(y-p))),f=18e3;a==="menu"?(u(r.drums,.45),u(r.perc,.5),u(r.bass,.22),u(r.bell,.42),u(r.pad,.3),u(r.arp,.1),u(r.lead,0),f=2100):a==="zen"?(u(r.drums,.4),u(r.perc,.26),u(r.bass,.2),u(r.bell,.16),u(r.pad,.75),u(r.arp,.62),u(r.lead,s*.22),f=3800+s*9e3):this.song.drums?(u(r.drums,.62),u(r.perc,.72+.2*d(0,.5)),u(r.bass,.34+s*.04),u(r.bell,.6+.1*d(0,.5)),u(r.pad,.34+.12*d(.2,.8)),u(r.arp,.3+.3*d(.1,.6)),u(r.lead,.25*d(.5,1)+s*.4+.14*l(6)),f=11e3+7e3*Math.max(d(0,.4),s)):(u(r.drums,.58+.1*d(0,.4)),u(r.perc,.55+.55*d(.03,.4)+s*.1),u(r.bass,.25+.08*d(.1,.8)+s*.04),u(r.bell,.46+.3*d(0,.35)),u(r.pad,.16+.34*d(.25,.8)+s*.14),u(r.arp,.5*d(.25,.6)+s*.16),u(r.lead,.42*d(.65,1)+s*.5+.16*l(6)),f=5200+12e3*Math.max(d(0,.3),s)),a!=="menu"&&a!=="zen"&&(f*=.42+.58*Math.min(1,Math.max(0,this.speed||0))),e<(this.dipUntil||0)&&(f=240),this.trim.gain.setTargetAtTime(this.song.gain||1,e,.03),this.muffled&&(f=420),u(this.rev,this.muffled?.04:.5),u(this.clap,this.muffled?.02:.22),this.filter.frequency.setTargetAtTime(f,e,t),this.bassLP.frequency.setTargetAtTime(380+500*i+900*s,e,t)}tick(t=.14){if(!this.on)return;let e=this.ctx.currentTime;for(this.nextT<e-.3&&(this.nextT=e+.02),e-(this.lastMix||0)>.1&&(this.lastMix=e,this.mix());this.nextT<e+t;)this.tempo=this.style==="zen"?this.song.drums?this.song.bpm*.86:118:this.song.bpm+(this.style==="menu"?-8:(this.speed*20+this.od*5)*(this.song.push??1)+(this.boss?6:0)+(this.boss&&this.rage?8:0)),this.song.drums?this.playGenre(this.step,this.nextT):this.play(this.step,this.nextT),this.step++,this.nextT+=15/this.tempo}one(t,e,i,s,{rate:r=1,pan:a=0}={}){let o=this.ctx.createBufferSource(),l=this.ctx.createGain();if(o.buffer=t,o.playbackRate.value=r,l.gain.value=i,o.connect(l),a){let c=this.ctx.createStereoPanner();c.pan.value=a,l.connect(c),c.connect(s)}else l.connect(s);o.start(e)}tone(t,e,i,s,r,a,{cut:o=3e3,q:l=1,det:c=0,att:h=.004,sweep:u=1}={}){let d=this.ctx,f=d.createOscillator(),p=d.createGain(),y=d.createBiquadFilter();typeof t=="string"?f.type=t:f.setPeriodicWave(t),f.frequency.value=Qs(e),f.detune.value=c,y.type="lowpass",y.Q.value=l,y.frequency.setValueAtTime(o*u,i),y.frequency.exponentialRampToValueAtTime(Math.max(80,o),i+s*.6),p.gain.setValueAtTime(0,i),p.gain.linearRampToValueAtTime(r,i+h),p.gain.setTargetAtTime(0,i+s*.55,s*.2),f.connect(y),y.connect(p),p.connect(a),f.start(i),f.stop(i+s*1.6)}play(t,e){let{S:i,L:s,song:r}=this,a=this.intensity,o=this.od>.5||this.boss,l=this.style==="menu",c=this.style==="zen",h=t%16,u=Math.floor(t/16),d=l||c?"A":this.secOf(u,B0),f=u%An,p=15/this.tempo,y=d==="D",g=d==="U",m=y||g?"A":d;if(g){this.build(t,e,f,h,p);return}let b=r.riffs[m],x=r.chords[m][u%4],_=r.key,M=f===An-1&&h>=8&&!l&&!c&&!o&&!y,S=u%4===3;if(y||c?h%8===0:o?h%4===0||h===14&&u%2:H0[m][h]==="x"&&!M){this.one(c||l||y?i.softkick:i.kick,e,c?.8:.95,s.drums);let R=this.duck.gain;R.cancelScheduledValues(e),R.setValueAtTime(c?.75:.34,e),R.linearRampToValueAtTime(1,e+p*3.1),this.beats.push(e)}f===0&&h===0&&(u>0||this.arrived)&&!c&&this.one(i.crash,e,l?.15:.34,s.drums),(h===4||h===12)&&!y&&this.one(i.clap,e,c?.3:.85,s.perc),M&&this.one(i.snare,e,.3+(h-8)*.07,s.perc,{rate:1+(h-8)*.035}),u%8===7&&h===0&&!l&&!c&&this.one(i.riser,e,.2,s.drums,{rate:1.1*this.tempo/240});let E=h%2?p*.08:0;if((y?h%2===0:h%2===0||a>.25&&(h*7+u)%5<2||o)&&this.one(i.hat,e+E,(h%4===2?.34:.18)*(.85+Math.random()*.3),s.perc,{pan:h%4===1?-.3:.18,rate:.96+Math.random()*.08}),h%4===2&&(a>.15||l)&&this.one(i.openhat,e,c?.08:.22,s.perc,{rate:1.05}),a>.5&&S&&h>=12&&this.one(i.hat,e+p/2,.2,s.perc,{rate:1.1,pan:.35}),!M&&(c||y?h===0||h===10&&!y:V0[m].includes(h)||o&&h%4===2)){let R=h===14&&u%2?12:h===10&&a>.3&&u%4===1?7:0,D=_+x+R,k=Qs(D),z=this.bassEnv.gain,I=p*(c?7:2.6);for(let P of[this.sub,this.saw])P.frequency.cancelScheduledValues(e),P.frequency.setTargetAtTime(k,e,h===0?.004:.018);z.cancelScheduledValues(e),z.setTargetAtTime(c?.5:.92,e,.004),z.setTargetAtTime(0,e+I*.6,I*.3)}let C=b[t%32];if(C!==H&&!(l&&u%4===3&&h>8)){let R=2**((_+24+C+12-73)/12);if(s.bell.gain.value>.01&&(this.one(i.bell,e,.62,s.bell,{rate:R,pan:-.06}),this.one(i.bell,e+p*3,.13,s.bell,{rate:R,pan:.5}),a>.45&&f>=An/2&&this.one(i.bell,e,.2,s.bell,{rate:R*2,pan:.2})),o||(a>.7||this.layer>=6)&&!c)for(let D of[-13,0,12])this.tone("sawtooth",_+36+C,e,p*2.4,.15,s.lead,{det:D,cut:2600+a*2500,sweep:2.2,q:3})}if(h===0){let R=[0,5,-5].includes(x)?3:4,D=p*15;for(let[k,z]of[0,R,7,12].entries())for(let I of[-9,8])this.tone("sawtooth",_+24+x+z,e,D,y?.19:.085,s.pad,{det:I+k,cut:c?1300:900+a*900,att:D*.2,q:1.5})}if(a>.28||c||o||l){let R=[0,5,-5].includes(x)?3:4,D=[0,7,12,R+12,7,12,R,19][(t*3+u%2*2)%8];(c?h%2===0:(h*5+u)%8!==3)&&this.tone(c?"triangle":"square",_+36+x+D+(c?12:0),e+E,p*(c?3:1.2),c?.34:.13,s.arp,{cut:900+2600*a+(c?900:0),sweep:2,q:4})}}voice(t,e,i,s,r,a){let o=15/this.tempo,l=s*o,c=this.intensity,h=(u,d,f)=>this.one(this.S[u],i,r*f,a,{rate:2**((e-d)/12)});switch(t){case"supersaw":for(let u of[-16,-6,7,15])this.tone("sawtooth",e,i,l*1.1,r*.2,a,{det:u,cut:2600+c*3500,sweep:1.5,q:.8,att:.01});break;case"pluck":this.tone("sawtooth",e,i,o*1.5,r*.42,a,{cut:700+c*900,sweep:4.5,q:3});break;case"soft":this.tone("triangle",e,i,o*3,r*.5,a,{cut:2600});break;case"keys":this.tone("sine",e,i,o*5,r*.62,a,{cut:6e3}),this.tone("triangle",e+12,i,o*2,r*.2,a,{cut:5e3}),this.tone("sine",e+24,i,o,r*.12,a,{cut:9e3});break;case"chip":this.tone(this.thin,e,i,Math.min(l,o*1.5),r*.5,a,{cut:9e3,q:.3,att:.001});break;case"brass":for(let u of[-8,7])this.tone("sawtooth",e,i,l*.9,r*.36,a,{det:u,cut:1900,sweep:.5,q:1.4,att:.022});this.tone("square",e,i,l*.8,r*.1,a,{cut:1400,att:.02});break;case"organ":this.tone(this.organ,e,i,Math.min(l,o*2),r*.34,a,{cut:4200,q:.4});break;case"stab":for(let u of[-10,9])this.tone("sawtooth",e,i,o*1.4,r*.24,a,{det:u,cut:900,sweep:3,q:3});break;case"acid":this.tone("sawtooth",e,i,o*1.7,r*.42,a,{cut:260+c*700+420*(1+Math.sin(this.step*.11)),sweep:4.2,q:13});break;case"guitar":for(let u of[-5,4])this.tone("sawtooth",e,i,l*1.2,r*.5,this.amp,{det:u,cut:5200,q:.5});break;case"chug":h("chug",40,.5);break;case"oud":h("oud",57,.75);break;case"marimba":h("marimba",69,.85);break}}bassNote(t,e,i,s,r){let a=15/this.tempo,o=this.L.bass,l=s*a;if(t==="808"){let c=Qs(e),h=this.bassEnv.gain;for(let u of[this.sub,this.saw])u.frequency.cancelScheduledValues(i),u.frequency.setTargetAtTime(c,i,.012);h.cancelScheduledValues(i),h.setTargetAtTime(r,i,.004),h.setTargetAtTime(0,i+a*2.4,a*1.4);return}if(t==="saw")this.tone("sawtooth",e,i,a*1.1,r*.95,o,{cut:420+this.intensity*500,sweep:3,q:2}),this.tone("sine",e,i,a*1.2,r*.8,o);else if(t==="reese"){for(let c of[-18,17])this.tone("sawtooth",e+12,i,l,r*.5,o,{det:c,cut:360+this.intensity*300,q:1});this.tone("sine",e,i,l,r*1.1,o)}else t==="pulse"?this.tone("triangle",e,i,a*1.6,r*1.5,o,{cut:5e3}):t==="upright"?(this.tone("triangle",e,i,a*3.2,r*1.3,o,{cut:700,sweep:2.5}),this.tone("sine",e,i,a*3,r*.8,o)):t==="pick"?(this.tone("sawtooth",e,i,a*1.1,r*.9,o,{cut:900,sweep:2}),this.tone("sine",e,i,a*1.2,r*.6,o)):t==="round"?(this.tone("sine",e,i,a*2.6,r*1.5,o,{cut:900}),this.tone("triangle",e+12,i,a*1.2,r*.35,o,{cut:800})):t==="rumble"&&(this.tone("sine",e,i,a,r*1.2,o,{cut:300}),this.tone("sawtooth",e,i,a*.9,r*.4,o,{cut:240,q:2}))}playGenre(t,e){let{S:i,L:s,song:r}=this,a=this.intensity,o=this.od>.5||this.boss,l=this.style==="menu",c=this.style==="zen",h=t%16,u=Math.floor(t/16),d=15/this.tempo,f=e+(h%2?d*(r.swing||0):0),p=r.key,y=l||c?"A":this.secOf(u,z0),g=y==="D";if(y==="U"){this.build(t,e,u%An,h,d,r);return}let m=o&&r.drums.od?{...r.drums,...r.drums.od}:r.drums,b=I=>I&&I[h]!=="."?+I[h]/9:0,x=(I,P)=>{let O=1;for(;O<8&&I[(P+O)%32]===null;)O++;return O},_=u%4===3&&h>=12&&!l&&!c,M=g?0:b(m.k);if(M&&!(c&&h%8)&&(this.one(c||l?i.softkick:i.kick,f,.95*M,s.drums),h%4===0&&this.beats.push(f),M>.8)){let I=this.duck.gain;I.cancelScheduledValues(f),I.setValueAtTime(c?.8:.45,f),I.linearRampToValueAtTime(1,f+d*2.8)}h===0&&u%8===0&&(u||this.arrived)&&!c&&this.one(i.crash,f,l?.12:.32,s.drums);let S=g?0:b(m.s);_&&!g&&(S=Math.max(S,.4+(h-12)*.12)),S&&this.one(i[r.snare],f,S*(c?.35:.85),s.perc),(S=b(m.h)*(g?h%4===2?.7:0:1))&&this.one(i[r.hat||"hat"],f,S*.42*(.88+Math.random()*.24),s.perc,{pan:h%4===1?-.3:.2,rate:.96+Math.random()*.08}),(S=b(m.o))&&!g&&this.one(i.openhat,f,S*.3,s.perc,{rate:1.05}),(S=b(m.p))&&r.perc&&!g&&this.one(i[r.perc],f,S*.62,s.perc,{rate:[1,1.34,.89,1.12][(h*5+u)%4],pan:Math.sin(h*2.1)*.5}),r.perc2&&!g&&(S=b(r.perc2[1]))&&this.one(i[r.perc2[0]],f,S*.36,s.perc,{pan:.35});let[v,E]=r.chords[y==="C"?(u+2)%4:u%4],C=F0[E],R=t%32,D=y==="B"?r.hooks.B:y==="C"?this.hookC(r):r.hooks.A,k=g?h===0?0:null:r.bass[R];if(k!==null&&!(c&&h%4)&&this.bassNote(r.bassVoice,p+v+k,f,r.bassLen||x(r.bass,R),.6),h===0&&(r.pad||c||g))for(let[I,P]of C.entries())for(let O of[-9,8])this.tone("sawtooth",p+24+v+P,f,d*15,.14*(r.pad||.8)*(g?1.6:1),s.pad,{det:O+I,cut:1e3+a*1200,att:d*2.5,q:.9});if(r.comp&&!g&&(S=b(r.comp))&&!(c&&h%4))if(r.compVoice==="chug")this.voice("chug",p+12+v,f,1,S*(l?.5:1),s.pad);else for(let I of C.slice(0,3))this.voice(r.compVoice,p+24+v+I,f,1,S*.62,s.pad);let z=D[R];if(z!==null){let I=p+24+z+(r.key<33?12:0)+(g?12:0),P=x(D,R);if(g){this.voice("soft",I,f,P,.5*r.lead,s.bell),this.voice("soft",I,f+d*6,P,.16*r.lead,s.bell);return}if(this.voice(r.hookVoice,I,f,P,.62*r.lead,s.bell),r.hookVoice!=="guitar"&&this.voice(r.hookVoice,I,f+d*3,Math.min(P,2),.13*r.lead,s.bell),o||a>.7||this.layer>=6&&!c&&!l)for(let O of[-12,11])this.tone("sawtooth",I+12,f,d*Math.min(P,3),.11,s.lead,{det:O,cut:2600+a*2500,sweep:2,q:2})}if(r.arpVoice&&(a>(r.arpMin??.08)||c||l)&&!(c&&h%2)){let I=C[r.arp[t%r.arp.length]];this.voice(r.arpVoice,p+36+v+I,f,1,h%4===0?.85:.62,s.arp)}}build(t,e,i,s,r,a=null){let{S:o,L:l}=this,c=this.song.key,h=a?a.chords[0][0]:this.song.chords.A[0];if(i===An-1&&s>=14)return;i===0&&s===0&&this.one(o.riser,e,.3,l.drums,{rate:.95*this.tempo/240}),s%(i<2?4:2)===0&&(this.one(o.kick,e,.8,l.drums),this.beats.push(e));let u=[4,2,1,1][i],d=i*16+s;if(s%u===0&&this.one(o[a?.snare||"snare"],e,.22+d/64*.6,l.perc,{rate:1+d/64*.25}),s%2===0&&this.tone("sawtooth",c+12+h,e,r*1.2,.2+i*.05,l.bass,{cut:300+d*30,q:3}),s===0)for(let f of[0,7,12])this.tone("sawtooth",c+24+h+f,e,r*15,.06,l.pad,{cut:600+i*900,att:r*6,q:2})}pulse(){let t=this.ctx.currentTime;for(;this.beats.length>1&&this.beats[1]<=t;)this.beats.shift();let e=this.beats[0];return e!==void 0&&e<=t?Math.exp(-(t-e)*7.5):0}};var Vt=(n,t,e,i,s,r=null,a=!1)=>({id:n,name:t,desc:e,goal:i,value:s,reward:r,secret:a}),Rn=[Vt("ignition","IGNITION","Activate OVERDRIVE",1,n=>n.overdrives,["trail","helix"]),Vt("warm","WARMED UP","Reach a x3 multiplier",3,n=>n.maxMult,["orb","shard"]),Vt("close","TOO CLOSE","5 near misses in one run",5,n=>n.near,["fx","shards"]),Vt("escape","ESCAPE VELOCITY","Travel 1,500 m in one run",1500,n=>n.dist,["env","hexcore"]),Vt("clean","CLEAN LINE","4 perfect sequences in one run",4,n=>n.perfect,["orb","halo"]),Vt("wreck","WRECKING LIGHT","Smash 12 hazards in one OVERDRIVE",12,n=>n.bestSmash,["od","fracture"]),Vt("overclock","OVERCLOCKED","Reach a x6 multiplier",6,n=>n.maxMult,["trail","ribbon"]),Vt("horizon","EVENT HORIZON","Travel 4,000 m in one run",4e3,n=>n.dist,["env","prism"]),Vt("razor","RAZOR","15 near misses in one run",15,n=>n.near,["trail","pulse"]),Vt("wish","DEATH WISH","4 near misses back to back",4,n=>n.bestNearStreak,["fx","rings"]),Vt("chain","CHAIN REACTION","4 OVERDRIVES in one run",4,n=>n.overdrives,["od","singularity"]),Vt("untouched","UNTOUCHED","3,000 m without taking a hit",3e3,n=>n.mode==="zen"?0:n.cleanDist,["trail","spectrum"]),Vt("seven","SEVEN FIGURES","Score 1,000,000 in Classic",1e6,n=>n.mode==="classic"?n.score:0,["env","blackline"]),Vt("clock","AGAINST THE CLOCK","Score 750,000 in Time Attack",75e4,n=>n.mode==="time"?n.score:0,["fx","pixels"]),Vt("flow","FLOW STATE","Collect 300 orbs in one Zen run",300,n=>n.mode==="zen"?n.orbs:0,["orb","cube"]),Vt("driver","DAILY DRIVER","Finish a Daily Challenge run",1,n=>n.mode==="daily"&&n.finished?1:0,["orb","delta"]),Vt("again","ONE MORE TIME","Beat your own Daily best on the same day",1,n=>n.mode==="daily"&&n.finished&&n.prevDaily>0&&n.score>n.prevDaily?1:0,["trail","comet"]),Vt("terminal","TERMINAL VELOCITY","Travel 8,000 m in one run",8e3,n=>n.dist,["od","whiteout"]),Vt("barrier","SOUND BARRIER","Hit 1,235 km/h",1235,n=>n.maxSpeed,["paint","chrome"]),Vt("cold","COLD RUN","Travel 2,500 m without OVERDRIVE",2500,n=>n.overdrives||n.mode==="zen"?0:n.dist,["paint","frost"]),Vt("redline","REDLINE","Reach the maximum x8 multiplier",8,n=>n.maxMult,["paint","inferno"]),Vt("jumper","WORLD HOPPER","Visit 4 worlds in one run",4,n=>n.worlds,["trail","prismatic"]),Vt("voyager","VOYAGER","Visit 8 worlds in one run",8,n=>n.worlds,["orb","star"]),Vt("campaign","CAMPAIGN",`Finish all ${me.length} levels`,me.length,(n,t)=>me.filter((e,i)=>Wi.some(s=>t.levels[i]?.[s]?.stars?.[0])).length,["paint","gold"]),Vt("ace","ACE","Earn all three stars on a Hard level",1,(n,t)=>Object.values(t.levels).some(e=>e.hard?.stars?.every(Boolean))?1:0,["paint","carbon"]),Vt("tourist","GRAND TOUR",`Race in all ${Object.keys(Jt).length} worlds`,Object.keys(Jt).length,(n,t)=>t.envs.length,["od","solar"]),Vt("slayer","GIANT SLAYER","Bring down a boss",1,n=>n.bosses||0,["paint","tiger"]),Vt("titan","TITAN FALL","Bring down two bosses in one run",2,n=>n.bosses||0,["paint","royal"]),Vt("showtime","SHOWTIME","Clear 6 events in one run",6,n=>n.events||0,["paint","sunset"]),Vt("powertrip","POWER TRIP","Collect 6 power-ups in one run",6,n=>n.powers||0,["paint","circuit"]),Vt("hunter","MONSTER HUNTER","Bring down six different bosses",6,(n,t)=>new Set([...t.bossKinds||[],...n.bossKinds||[]]).size,["paint","holo"]),Vt("pilot","TEST PILOT","Finish 5 levels",5,(n,t)=>me.filter((e,i)=>Wi.some(s=>t.levels[i]?.[s]?.stars?.[0])).length,["craft","dart"]),Vt("collector","COLLECTOR","Collect 2,000 energy in total",2e3,(n,t)=>t.totals.orbs+(n.orbs||0),["craft","manta"]),Vt("ironclad","IRONCLAD","Finish a level on Hard",1,(n,t)=>Object.values(t.levels).some(e=>e.hard?.stars?.[0])?1:0,["craft","bulwark"]),Vt("rival","RIVAL","Beat a ghost to the finish line",1,n=>n.ghostBeat?1:0,["craft","phantom"]),Vt("remixer","REMIXER","Clear 5 Remix levels in a row",5,(n,t)=>Math.max(t.remix?.best||0,n.remixStreak||0),["craft","comet"]),Vt("ironweek","IRON WEEK","Earn gold in a Weekly Gauntlet",1,(n,t)=>t.weeklyGold||n.mode==="weekly"&&n.medals>=3?1:0,["paint","aurora"]),Vt("combo","COMBO BREAKER","Clear a named hazard combo without a hit",1,n=>n.combos||0,["kit","fins"]),Vt("clutch","CLUTCH PLAYER","Land a clutch moment: a perfect at full combo",1,n=>n.clutch||0,["kit","wing"]),Vt("roller","HIGH ROLLER","Collect 25 triple orbs in one run",25,n=>n.triples||0,["kit","boosters"]),Vt("tightrope","TIGHTROPE","Cross a narrow bridge without a hit",1,n=>n.cleared?.bridge||0,["kit","canards"]),Vt("medic","FIELD REPAIR","Pick up a shield repair",1,n=>n.repairs||0),Vt("lightsout","LIGHTS OUT","Clear a blackout without a hit",1,n=>n.cleared?.blackout||0,null,!0),Vt("ducking","NO DUCKING","Finish a level without sliding once",1,n=>n.mode==="level"&&n.finished&&!n.slides?1:0,["kit","blades"],!0),Vt("pacifist","PACIFIST","Finish a level without using OVERDRIVE",1,n=>n.mode==="level"&&n.finished&&!n.overdrives?1:0,null,!0),Vt("owl","NIGHT OWL","Race through a whole night on an endless run (10,000 m)",1e4,n=>n.mode==="level"||n.mode==="remix"?0:n.dist,null,!0),Vt("upside","UPSIDE DOWN","Clear a gravity flip and a mirror world in one run",2,n=>Math.min(1,n.cleared?.flip||0)+Math.min(1,n.cleared?.mirror||0),null,!0)],Ns={stock:["STOCK","Dark hull, lit in your world's colours","#10131c","#19e3ff","#ff2f9a",-1],crimson:["CRIMSON","Race red with white stripes","#d1122f","#ffffff","#2a0309",1],cobalt:["COBALT","Deep blue, ice-blue stripes","#1c4fe6","#4ff3ff","#070d26",1],volt:["VOLT","Hazard yellow, hot pink lines","#ffd21a","#ff2a7a","#1a1404",1],toxic:["TOXIC","Acid green and violet","#4dff3a","#b000ff","#06160a",1],pearl:["PEARL","Gloss white, magenta trim","#eef1f8","#ff3fa8","#9aa3b8",0],ember:["EMBER","Burnt orange over gunmetal","#ff6a14","#ffe08a","#22252c",1],chrome:["CHROME","Polished mirror finish","#cfd8e6","#19e3ff","#2b3240",4],frost:["FROST","Glacier fade, nose to tail","#e9fbff","#7fe6ff","#2a7dff",2],inferno:["INFERNO","Yellow-hot nose, red-hot tail","#ffd23a","#ffffff","#ff1a1a",2],gold:["GOLD","Solid gold, no compromise","#ffb81f","#ffffff","#5a3a00",4],carbon:["CARBON","Woven carbon, red pinstripe","#16181d","#ff2a2a","#0a0b0e",7],tiger:["TIGER","Orange and black stripes","#ff7a12","#ffe36a","#0d0806",5],royal:["ROYAL","Purple with gold trim","#6a1cff","#ffc93a","#1a0640",1],sunset:["SUNSET","Pink to orange fade","#ff3fa8","#fff1a8","#ff9a1a",2],circuit:["CIRCUIT","Black, with live circuitry","#0b0d13","#2bff9a","#0b0d13",6],holo:["HOLO","Shifts through every colour","#ffffff","#ffffff","#ffffff",3],aurora:["AURORA","Northern lights, green to violet","#2bff9a","#ffffff","#7a35ff",2]},zi={paint:{name:"PAINT",items:Object.fromEntries(Object.entries(Ns).map(([n,t])=>[n,[t[0],t[1]]]))},craft:{name:"CRAFT",items:Object.fromEntries(Object.entries(qc).map(([n,t])=>[n,[t.name,t.desc]]))},kit:{name:"BODY KIT",items:{stock:["STOCK","The craft as it was built"],fins:["TALL FINS","Twin tail fins, raked back"],wing:["SPOILER","A rear wing on twin struts"],boosters:["BOOSTERS","Two outboard engines, burning"],canards:["CANARDS","Glowing foreplanes at the nose"],blades:["BLADES","Wingtip fins edged in light"]}},env:{name:"WORLD",items:Object.fromEntries(Object.values(Jt).map(n=>[n.id,[n.name,n.desc]]))},trail:{name:"TRAIL",items:{ion:["ION","Twin engine wash"],helix:["HELIX","Two strands, one path"],ribbon:["RIBBON","A wide sheet of light"],pulse:["PULSE","Chevrons off each wingtip"],spectrum:["SPECTRUM","Four-line light staff"],comet:["COMET","Burning triple plume"],prismatic:["PRISMATIC","Every colour at once"]}},fx:{name:"IMPACT FX",items:{sparks:["SPARKS","Hot streaks"],shards:["SHARDS","Broken glass"],rings:["RINGS","Sonic ripples"],pixels:["PIXELS","Voxel scatter"]}},orb:{name:"ENERGY",items:{orb:["ORB","Standard issue"],shard:["SHARD","Cut crystal"],halo:["HALO","Hex rings"],cube:["CUBE","Perfect solids"],delta:["DELTA","Tetrahedra"],star:["STAR","Spiked sparks"]}},od:{name:"OVERDRIVE",items:{hyperlight:["HYPERLIGHT","Everything turns to light"],fracture:["FRACTURE","Reality splinters at the edges"],singularity:["SINGULARITY","Space bends around you"],whiteout:["WHITEOUT","Colour itself burns away"],solar:["SOLAR","Ride the flare"]}}},Ad={};for(let n of Rn)n.reward&&(Ad[n.reward.join(":")]=n);var Yr=(n,t)=>Ad[`${n}:${t}`]||null,lo=class{constructor(t){this.save=t}get d(){return this.save.data}viaPortal(t,e){return t==="env"&&e!=="meridian"&&!Yr(t,e)}has(t,e){if(this.viaPortal(t,e))return this.d.envs.includes(e);let i=Yr(t,e);return!i||!!this.d.ach[i.id]}isNew(t,e){return(!!Yr(t,e)||this.viaPortal(t,e))&&this.has(t,e)&&!this.d.seen.includes(`${t}:${e}`)}get newCount(){let t=0;for(let e in zi)for(let i in zi[e].items)this.isNew(e,i)&&t++;return t}markSeen(t){for(let e in zi[t].items)this.isNew(t,e)&&this.d.seen.push(`${t}:${e}`)}snapshot(t,e,i=!1){let s=t.stats,r=this.d.daily[ls()];return{...s,medals:t.mode.id==="weekly"?Vc(t.dist):0,bestSmash:Math.max(s.bestSmash,t.odSmash),score:Math.floor(t.score),dist:t.dist,time:t.time,mode:t.mode.id,diff:t.mode.diff,env:e,route:t.visited,finished:i,prevDaily:r?r.score:0}}check(t){let e=[];for(let i of Rn)!this.d.ach[i.id]&&i.value(t,this.d)>=i.goal&&(this.d.ach[i.id]=new Date().toISOString(),e.push(i));return e.length&&this.save.write(),e}next(t){let e=null;for(let i of Rn){if(this.d.ach[i.id])continue;let s=Math.min(1,i.value(t,this.d)/i.goal);(!e||s>e.pct)&&(e={a:i,pct:s,value:Math.min(i.goal,i.value(t,this.d))})}return e}commit(t){let e=this.d,i=e.totals,s=_n(t.mode,t.diff),r=e.best[s]||{score:0,dist:0,time:0,combo:0,speed:0};i.runs++,i.time+=t.time;for(let h of["dist","orbs","prisms","near","perfect","smashes","overdrives","hits","score"])i[h]+=t[h];for(let h of["maxCombo","maxMult","maxSpeed","bestSmash","bestNearStreak"])i[h]=Math.max(i[h],t[h]);let a=t.score>r.score,o=r.score;if(t.mode==="daily"){let h=ls(),u=e.daily[h]||{score:0,dist:0,runs:0};o=u.score,a=t.score>u.score,e.daily[h]={score:Math.max(u.score,t.score),dist:Math.max(u.dist,t.dist),runs:u.runs+1};let d=Object.keys(e.daily).sort();for(;d.length>60;)delete e.daily[d.shift()]}let l=0,c=0;if(t.mode==="weekly"){let h=js(),u=e.weekly[h]||{score:0,dist:0,runs:0,medals:0};l=Vc(t.dist),o=u.score,a=t.score>u.score,c=Zn.slice(u.medals,l).reduce((f,p)=>f+p,0),e.weekly[h]={score:Math.max(u.score,t.score),dist:Math.max(u.dist,t.dist),runs:u.runs+1,medals:Math.max(u.medals,l)},l>=3&&(e.weeklyGold=!0);let d=Object.keys(e.weekly).sort();for(;d.length>26;)delete e.weekly[d.shift()]}return t.mode==="level"||t.mode==="remix"?(this.save.write(),{isBest:!1,previous:0}):(e.best[s]={score:Math.max(r.score,t.score),dist:Math.max(r.dist,t.dist),time:Math.max(r.time,t.time),combo:Math.max(r.combo,t.maxCombo),speed:Math.max(r.speed,t.maxSpeed)},this.save.write(),{isBest:a,previous:o,medals:l,medalFlux:c})}commitLevel(t,{i:e,diff:i},s){this.commit(t);let r=this.d.levels[e]||={},a=r[i]||{stars:[!1,!1,!1],score:0},o=s.finished,l=[o,o&&s.stats.orbs>=s.gen.orbTotal*ad,o&&s.stats.hits===0],c=a.stars.map((u,d)=>u||l[d]),h=c.filter(Boolean).length-a.stars.filter(Boolean).length;return r[i]={stars:c,score:o?Math.max(a.score,t.score):a.score},this.save.write(),{i:e,diff:i,got:l,stars:c,isBest:o&&t.score>a.score,previous:a.score,bonus:h*150*(1+Wi.indexOf(i)),next:o&&e+1<me.length?e+1:null}}levelBest(t,e){return{score:this.d.levels[t]?.[e]?.score||0,dist:0}}levelOpen(t){return t===0||Wi.some(e=>this.d.levels[t-1]?.[e]?.stars?.[0])}nextLevel(t){let e=me.findIndex((i,s)=>this.levelOpen(s)&&!this.d.levels[s]?.[t]?.stars?.[0]);return e>=0?e:me.length-1}levelsDone(){return me.filter((t,e)=>Wi.some(i=>this.d.levels[e]?.[i]?.stars?.[0])).length}allStars(){return me.every((t,e)=>[0,1,2].every(i=>Wi.some(s=>this.d.levels[e]?.[s]?.stars?.[i])))}starsHeld(){let t=0;return me.forEach((e,i)=>{for(let s=0;s<3;s++)Wi.some(r=>this.d.levels[i]?.[r]?.stars?.[s])&&t++}),t}starCount(){let t=0;for(let e in this.d.levels)for(let i in this.d.levels[e])t+=this.d.levels[e][i].stars.filter(Boolean).length;return t}bestFor(t){return t==="daily"?this.d.daily[ls()]||{score:0,dist:0,runs:0}:t==="weekly"?this.d.weekly[js()]||{score:0,dist:0,runs:0,medals:0}:this.d.best[t]||{score:0,dist:0}}};var Kd=0,Ch=1,Zd=2;var ga=1,Jd=2,Tr=3,Ui=0,ti=1,xe=2,Bn=0,Ar=1,Vs=2,Ph=3,Ih=4,jd=5;var zn=100,Qd=101,tf=102,ef=103,sf=104,nf=200,rf=201,af=202,of=203,Lh=204,Dh=205,lf=206,cf=207,hf=208,uf=209,df=210,ff=211,pf=212,mf=213,gf=214,Lo=0,Do=1,No=2,yr=3,Oo=4,ko=5,Uo=6,Fo=7,Nh=0,vf=1,xf=2,Ts=0,Oh=1,kh=2,Uh=3,Fh=4,Bh=5,zh=6,Hh=7;var Gh=300,Hn=301,Rr=302,ul=303,dl=304,Bo=1e3,Ms=1001,zo=1002,ci=1003,yf=1004;var va=1005;var hi=1006,fl=1007;var Ws=1008;var Ji=1009,Vh=1010,Wh=1011,Cr=1012,pl=1013,ms=1014,gs=1015,ji=1016,ml=1017,gl=1018,Gn=1020,$h=35902,qh=35899,Xh=1021,Yh=1022,vs=1023,Hs=1026,$s=1027,Kh=1028,vl=1029,dn=1030,xl=1031;var yl=1033,xa=33776,ya=33777,_a=33778,ba=33779,_l=35840,bl=35841,Sl=35842,Ml=35843,wl=36196,El=37492,Tl=37496,Al=37488,Rl=37489,Sa=37490,Cl=37491,Pl=37808,Il=37809,Ll=37810,Dl=37811,Nl=37812,Ol=37813,kl=37814,Ul=37815,Fl=37816,Bl=37817,zl=37818,Hl=37819,Gl=37820,Vl=37821,Wl=36492,$l=36494,ql=36495,Xl=36283,Yl=36284,Ma=36285,Kl=36286;var ta=2300,Ho=2301,Po=2302,Mh=2303,wh=2400,Eh=2401,Th=2402;var _f=3200;var Zh=0,bf=1,qs="",Ki="srgb",Dn="srgb-linear",ea="linear",Me="srgb";var Io=7680;var Sf=519,Mf=512,wf=513,Ef=514,Jh=515,Tf=516,Af=517,jh=518,Qh=519,Rf=35044,Vn=35048;var tu="300 es",ss=2e3,ia=2001;function W0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function $0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cf(){let n=sa("canvas");return n.style.display="block",n}var Rd={},_r=null;function eu(...n){let t="THREE."+n.shift();_r?_r("log",t,...n):console.log(t,...n)}function Pf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=Pf(n);let t="THREE."+n.shift();if(_r)_r("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=Pf(n);let t="THREE."+n.shift();if(_r)_r("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Qr(...n){let t=n.join(" ");t in Rd||(Rd[t]=!0,Ht(...n))}function If(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Lf={[Lo]:Lo,[No]:Uo,[Oo]:Oo,[yr]:ko,[Do]:Do,[Uo]:No,[Fo]:Fo,[ko]:yr},ws=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ih=Math.PI/180,Go=180/Math.PI;function wa(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mi[n&255]+Mi[n>>8&255]+Mi[n>>16&255]+Mi[n>>24&255]+"-"+Mi[t&255]+Mi[t>>8&255]+"-"+Mi[t>>16&15|64]+Mi[t>>24&255]+"-"+Mi[e&63|128]+Mi[e>>8&255]+"-"+Mi[e>>16&255]+Mi[e>>24&255]+Mi[i&255]+Mi[i>>8&255]+Mi[i>>16&255]+Mi[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function q0(n,t){return(n%t+t)%t}function sh(n,t,e){return(1-e)*n+e*t}function Df(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function iu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function X0(n,t){if(t.constructor===Float32Array)return n;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Y0(n,t){if(t.constructor===Float32Array)return n;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var $t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*y;g<0&&(d=-d,f=-f,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),x=Math.sin(b);m=Math.sin(m*b)/x,o=Math.sin(o*b)/x,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nh.copy(this).projectOnVector(t),this.sub(nh)}reflect(t){return this.sub(nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new B,Cd=new rs,qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],y=s[0],g=s[3],m=s[6],b=s[1],x=s[4],_=s[7],M=s[2],S=s[5],v=s[8];return r[0]=a*y+o*b+l*M,r[3]=a*g+o*x+l*S,r[6]=a*m+o*_+l*v,r[1]=c*y+h*b+u*M,r[4]=c*g+h*x+u*S,r[7]=c*m+h*_+u*v,r[2]=d*y+f*b+p*M,r[5]=d*g+f*x+p*S,r[8]=d*m+f*_+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rh.makeScale(t,e)),this}rotate(t){return Qr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rh.makeRotation(-t)),this}translate(t,e){return Qr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rh=new qt,Pd=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function K0(){let n={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qs?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dn]:{primaries:t,whitePoint:i,transfer:ea,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ki},outputColorSpaceConfig:{drawingBufferColorSpace:Ki}},[Ki]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ki}}}),n}var he=K0();function zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,Vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{rr===void 0&&(rr=sa("canvas")),rr.width=t.width,rr.height=t.height;let s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=rr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zs(e[i]/255)*255):e[i]=zs(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Z0=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=wa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ah(s[a].image)):r.push(ah(s[a]))}else r=ah(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ah(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var J0=0,oh=new B,Hi=class n extends ws{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ms,s=Ms,r=hi,a=Ws,o=vs,l=Ji,c=n.DEFAULT_ANISOTROPY,h=qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=wa(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bo:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bo:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hi.DEFAULT_IMAGE=null;Hi.DEFAULT_MAPPING=Gh;Hi.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,_=(f+1)/2,M=(m+1)/2,S=(h+d)/4,v=(u+y)/4,E=(p+g)/4;return x>_&&x>M?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=S/i,r=v/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=E/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=v/r,s=E/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-y)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends ws{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Hi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends Wo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},na=class extends Hi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $o=class extends Hi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var De=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,y,g)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),a=1/ar.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d+y*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j0,t,Q0)}lookAt(t,e,i){let s=this.elements;return Xi.subVectors(t,e),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),en.crossVectors(i,Xi),en.lengthSq()===0&&(Math.abs(i.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),en.crossVectors(i,Xi)),en.normalize(),co.crossVectors(Xi,en),s[0]=en.x,s[4]=co.x,s[8]=Xi.x,s[1]=en.y,s[5]=co.y,s[9]=Xi.y,s[2]=en.z,s[6]=co.z,s[10]=Xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],y=i[6],g=i[10],m=i[14],b=i[3],x=i[7],_=i[11],M=i[15],S=s[0],v=s[4],E=s[8],C=s[12],R=s[1],D=s[5],k=s[9],z=s[13],I=s[2],P=s[6],O=s[10],G=s[14],Z=s[3],q=s[7],Y=s[11],et=s[15];return r[0]=a*S+o*R+l*I+c*Z,r[4]=a*v+o*D+l*P+c*q,r[8]=a*E+o*k+l*O+c*Y,r[12]=a*C+o*z+l*G+c*et,r[1]=h*S+u*R+d*I+f*Z,r[5]=h*v+u*D+d*P+f*q,r[9]=h*E+u*k+d*O+f*Y,r[13]=h*C+u*z+d*G+f*et,r[2]=p*S+y*R+g*I+m*Z,r[6]=p*v+y*D+g*P+m*q,r[10]=p*E+y*k+g*O+m*Y,r[14]=p*C+y*z+g*G+m*et,r[3]=b*S+x*R+_*I+M*Z,r[7]=b*v+x*D+_*P+M*q,r[11]=b*E+x*k+_*O+M*Y,r[15]=b*C+x*z+_*G+M*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],y=t[7],g=t[11],m=t[15],b=l*f-c*d,x=o*f-c*u,_=o*d-l*u,M=a*f-c*h,S=a*d-l*h,v=a*u-o*h;return e*(y*b-g*x+m*_)-i*(p*b-g*M+m*S)+s*(p*x-y*M+m*v)-r*(p*_-y*S+g*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],y=t[13],g=t[14],m=t[15],b=e*o-i*a,x=e*l-s*a,_=e*c-r*a,M=i*l-s*o,S=i*c-r*o,v=s*c-r*l,E=h*y-u*p,C=h*g-d*p,R=h*m-f*p,D=u*g-d*y,k=u*m-f*y,z=d*m-f*g,I=b*z-x*k+_*D+M*R-S*C+v*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/I;return t[0]=(o*z-l*k+c*D)*P,t[1]=(s*k-i*z-r*D)*P,t[2]=(y*v-g*S+m*M)*P,t[3]=(d*S-u*v-f*M)*P,t[4]=(l*R-a*z-c*C)*P,t[5]=(e*z-s*R+r*C)*P,t[6]=(g*_-p*v-m*x)*P,t[7]=(h*v-d*_+f*x)*P,t[8]=(a*k-o*R+c*E)*P,t[9]=(i*R-e*k-r*E)*P,t[10]=(p*S-y*_+m*b)*P,t[11]=(u*_-h*S-f*b)*P,t[12]=(o*C-a*D-l*E)*P,t[13]=(e*D-i*C+s*E)*P,t[14]=(y*x-p*M-g*b)*P,t[15]=(h*M-u*x+d*b)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,g=a*u,m=o*u,b=l*c,x=l*h,_=l*u,M=i.x,S=i.y,v=i.z;return s[0]=(1-(y+m))*M,s[1]=(f+_)*M,s[2]=(p-x)*M,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+m))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(p+x)*v,s[9]=(g-b)*v,s[10]=(1-(d+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),l=ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),us.copy(this);let c=1/a,h=1/o,u=1/l;return us.elements[0]*=c,us.elements[1]*=c,us.elements[2]*=c,us.elements[4]*=h,us.elements[5]*=h,us.elements[6]*=h,us.elements[8]*=u,us.elements[9]*=u,us.elements[10]*=u,e.setFromRotationMatrix(us),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ss,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===ss)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ia)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ss,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===ss)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===ia)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ar=new B,us=new De,j0=new B(0,0,0),Q0=new B(1,1,1),en=new B,co=new B,Xi=new B,Ld=new De,Dd=new rs,Es=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tm=0,Nd=new B,or=new rs,Os=new De,ho=new B,Kr=new B,em=new B,im=new rs,Od=new B(1,0,0),kd=new B(0,1,0),Ud=new B(0,0,1),Fd={type:"added"},sm={type:"removed"},lr={type:"childadded",child:null},lh={type:"childremoved",child:null},as=class n extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Es,i=new rs,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new qt}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(Od,t)}rotateY(t){return this.rotateOnAxis(kd,t)}rotateZ(t){return this.rotateOnAxis(Ud,t)}translateOnAxis(t,e){return Nd.copy(t).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Od,t)}translateY(t){return this.translateOnAxis(kd,t)}translateZ(t){return this.translateOnAxis(Ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Os.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ho.copy(t):ho.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Os.lookAt(Kr,ho,this.up):Os.lookAt(ho,Kr,this.up),this.quaternion.setFromRotationMatrix(Os),s&&(Os.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Os),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),lr.child=t,this.dispatchEvent(lr),lr.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sm),lh.child=t,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Os.multiply(t.parent.matrixWorld)),t.applyMatrix4(Os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};as.DEFAULT_UP=new B(0,1,0);as.DEFAULT_MATRIX_AUTO_UPDATE=!0;as.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ns=class extends as{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ns,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ns,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ns,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ns;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},uo={h:0,s:0,l:0};function ch(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var dt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ki){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=q0(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ch(a,r,t+1/3),this.g=ch(a,r,t),this.b=ch(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Ki){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ki){let i=Nf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ki){return he.workingToColorSpace(wi.copy(this),t),Math.round(ue(wi.r*255,0,255))*65536+Math.round(ue(wi.g*255,0,255))*256+Math.round(ue(wi.b*255,0,255))}getHexString(t=Ki){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(wi.copy(this),e);let i=wi.r,s=wi.g,r=wi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(wi.copy(this),e),t.r=wi.r,t.g=wi.g,t.b=wi.b,t}getStyle(t=Ki){he.workingToColorSpace(wi.copy(this),t);let e=wi.r,i=wi.g,s=wi.b;return t!==Ki?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(sn),this.setHSL(sn.h+t,sn.s+e,sn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(sn),t.getHSL(uo);let i=sh(sn.h,uo.h,e),s=sh(sn.s,uo.s,e),r=sh(sn.l,uo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new dt;dt.NAMES=Nf;var Nn=class extends as{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ds=new B,ks=new B,hh=new B,Us=new B,cr=new B,hr=new B,Bd=new B,uh=new B,dh=new B,fh=new B,ph=new ge,mh=new ge,gh=new ge,on=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ds.subVectors(t,e),s.cross(ds);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ds.subVectors(s,e),ks.subVectors(i,e),hh.subVectors(t,e);let a=ds.dot(ds),o=ds.dot(ks),l=ds.dot(hh),c=ks.dot(ks),h=ks.dot(hh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Us)===null?!1:Us.x>=0&&Us.y>=0&&Us.x+Us.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Us.x),l.addScaledVector(a,Us.y),l.addScaledVector(o,Us.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(t,e),mh.fromBufferAttribute(t,i),gh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ph,r.x),a.addScaledVector(mh,r.y),a.addScaledVector(gh,r.z),a}static isFrontFacing(t,e,i,s){return ds.subVectors(i,e),ks.subVectors(t,e),ds.cross(ks).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ds.subVectors(this.c,this.b),ks.subVectors(this.a,this.b),ds.cross(ks).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;cr.subVectors(s,i),hr.subVectors(r,i),uh.subVectors(t,i);let l=cr.dot(uh),c=hr.dot(uh);if(l<=0&&c<=0)return e.copy(i);dh.subVectors(t,s);let h=cr.dot(dh),u=hr.dot(dh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(cr,a);fh.subVectors(t,r);let f=cr.dot(fh),p=hr.dot(fh);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(hr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Bd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Bd,o);let m=1/(g+y+d);return a=y*m,o=d*m,e.copy(i).addScaledVector(cr,a).addScaledVector(hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ln=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fs):fs.fromBufferAttribute(r,a),fs.applyMatrix4(t.matrixWorld),this.expandByPoint(fs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fo.copy(i.boundingBox)),fo.applyMatrix4(t.matrixWorld),this.union(fo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fs),fs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),po.subVectors(this.max,Zr),ur.subVectors(t.a,Zr),dr.subVectors(t.b,Zr),fr.subVectors(t.c,Zr),nn.subVectors(dr,ur),rn.subVectors(fr,dr),Cn.subVectors(ur,fr);let e=[0,-nn.z,nn.y,0,-rn.z,rn.y,0,-Cn.z,Cn.y,nn.z,0,-nn.x,rn.z,0,-rn.x,Cn.z,0,-Cn.x,-nn.y,nn.x,0,-rn.y,rn.x,0,-Cn.y,Cn.x,0];return!vh(e,ur,dr,fr,po)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,ur,dr,fr,po))?!1:(mo.crossVectors(nn,rn),e=[mo.x,mo.y,mo.z],vh(e,ur,dr,fr,po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fs=[new B,new B,new B,new B,new B,new B,new B,new B],fs=new B,fo=new ln,ur=new B,dr=new B,fr=new B,nn=new B,rn=new B,Cn=new B,Zr=new B,po=new B,mo=new B,Pn=new B;function vh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Pn.fromArray(n,r);let o=s.x*Math.abs(Pn.x)+s.y*Math.abs(Pn.y)+s.z*Math.abs(Pn.z),l=t.dot(Pn),c=e.dot(Pn),h=i.dot(Pn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ke=new B,go=new $t,rm=0,Ve=class extends ws{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=gs,this.version=0,this._normalizationScale=t!==void 0?iu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):X0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Y0(t,this.array)}};var aa=class extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var oa=class extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},am=new ln,Jr=new B,xh=new B,Mr=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):am.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(xh)),this.expandByPoint(Jr.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},om=0,is=new De,yh=new as,pr=new B,Yi=new ln,jr=new ln,li=new B,Ae=class n extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(W0(t)?oa:aa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return is.makeRotationFromQuaternion(t),this.applyMatrix4(is),this}rotateX(t){return is.makeRotationX(t),this.applyMatrix4(is),this}rotateY(t){return is.makeRotationY(t),this.applyMatrix4(is),this}rotateZ(t){return is.makeRotationZ(t),this.applyMatrix4(is),this}translate(t,e,i){return is.makeTranslation(t,e,i),this.applyMatrix4(is),this}scale(t,e,i){return is.makeScale(t,e,i),this.applyMatrix4(is),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Yi.setFromBufferAttribute(r),this.morphTargetsRelative?(li.addVectors(this.boundingBox.min,Yi.min),this.boundingBox.expandByPoint(li),li.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint(li)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Yi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(li.addVectors(Yi.min,jr.min),Yi.expandByPoint(li),li.addVectors(Yi.max,jr.max),Yi.expandByPoint(li)):(Yi.expandByPoint(jr.min),Yi.expandByPoint(jr.max))}Yi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)li.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)li.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(t,c),li.add(pr)),s=Math.max(s,i.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new B,l[C]=new B;let h=new B,u=new B,d=new B,f=new $t,p=new $t,y=new $t,g=new B,m=new B;function b(C,R,D){c[C]=c[R]=c[D]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),y.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let k=1/(p.x*y.y-y.x*p.y);isFinite(k)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(k),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(k),o[C].add(g),o[R].add(g),o[D].add(g),l[C].add(m),l[R].add(m),l[D].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,R=x.length;C<R;++C){let D=x[C],k=D.start,z=D.count;for(let I=k,P=k+z;I<P;I+=3)b(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new B,M=new B,S=new B,v=new B;function E(C){S.fromBufferAttribute(s,C),v.copy(S);let R=o[C];_.copy(R),_.sub(S.multiplyScalar(S.dot(R))).normalize(),M.crossVectors(v,R);let k=M.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,k)}for(let C=0,R=i.count;C<R;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ve(d,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _h=new B,lm=new B,cm=new qt,ps=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=_h.subVectors(i,e).cross(lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(_h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||cm.getNormalMatrix(t),s=this.coplanarPoint(_h).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hm=0,On=class extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=wa(),this.name="",this.type="Material",this.blending=Ar,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Dh,this.blendEquation=zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ps().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bs=new B,bh=new B,vo=new B,xo=new B,qo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bs.copy(this.origin).addScaledVector(this.direction,e),Bs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bh.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),xo.copy(this.origin).sub(bh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vo),o=xo.dot(this.direction),l=-xo.dot(vo),c=xo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bh).addScaledVector(vo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Bs.subVectors(t.center,this.origin);let i=Bs.dot(this.direction),s=Bs.dot(Bs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=i.x-a.x,b=i.y-a.y,x=i.z-a.z,_=Math.abs(l),M=Math.abs(c),S=Math.abs(h),v,E,C,R,D,k,z,I,P,O,G,Z;if(_>=M&&_>=S?(C=l,k=u,P=p,Z=m,l>=0?(v=c,E=h,R=d,D=f,z=y,I=g,O=b,G=x):(v=h,E=c,R=f,D=d,z=g,I=y,O=x,G=b)):M>=S?(C=c,k=d,P=y,Z=b,c>=0?(v=h,E=l,R=f,D=u,z=g,I=p,O=x,G=m):(v=l,E=h,R=u,D=f,z=p,I=g,O=m,G=x)):(C=h,k=f,P=g,Z=x,h>=0?(v=l,E=c,R=u,D=d,z=p,I=y,O=m,G=b):(v=c,E=l,R=d,D=u,z=y,I=p,O=b,G=m)),C===0)return null;let q=v/C,Y=E/C,et=1/C,gt=R-q*k,Lt=D-Y*k,J=z-q*P,vt=I-Y*P,Et=O-q*Z,Bt=G-Y*Z,yt=Et*vt-Bt*J,Yt=gt*Bt-Lt*Et,ze=J*Lt-vt*gt;if(s){if(yt<0||Yt<0||ze<0)return null}else if((yt<0||Yt<0||ze<0)&&(yt>0||Yt>0||ze>0))return null;let zt=yt+Yt+ze;if(zt===0)return null;let ye=et*(yt*k+Yt*P+ze*Z);return(zt>0?ye<0:ye>0)?null:this.at(ye/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xo=class extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zd=new De,In=new qo,yo=new Mr,Hd=new B,_o=new B,bo=new B,So=new B,Sh=new B,Mo=new B,Gd=new B,wo=new B,gi=class extends as{constructor(t=new Ae,e=new Xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Sh.fromBufferAttribute(u,t),a?Mo.addScaledVector(Sh,h):Mo.addScaledVector(Sh.sub(e),h))}e.add(Mo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),In.copy(t.ray).recast(t.near),!(yo.containsPoint(In.origin)===!1&&(In.intersectSphere(yo,Hd)===null||In.origin.distanceToSquared(Hd)>(t.far-t.near)**2))&&(zd.copy(r).invert(),In.copy(t.ray).applyMatrix4(zd),!(i.boundingBox!==null&&In.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,In)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,M=x;_<M;_+=3){let S=o.getX(_),v=o.getX(_+1),E=o.getX(_+2);s=Eo(this,m,t,i,c,h,u,S,v,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let b=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);s=Eo(this,a,t,i,c,h,u,b,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,M=x;_<M;_+=3){let S=_,v=_+1,E=_+2;s=Eo(this,m,t,i,c,h,u,S,v,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let b=g,x=g+1,_=g+2;s=Eo(this,a,t,i,c,h,u,b,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function um(n,t,e,i,s,r,a,o){let l;if(t.side===ti?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ui,o),l===null)return null;wo.copy(o),wo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(wo);return c<e.near||c>e.far?null:{distance:c,point:wo.clone(),object:n}}function Eo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,_o),n.getVertexPosition(l,bo),n.getVertexPosition(c,So);let h=um(n,t,e,i,_o,bo,So,Gd);if(h){let u=new B;on.getBarycoord(Gd,_o,bo,So,u),s&&(h.uv=on.getInterpolatedAttribute(s,o,l,c,u,new $t)),r&&(h.uv1=on.getInterpolatedAttribute(r,o,l,c,u,new $t)),a&&(h.normal=on.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};on.getNormal(_o,bo,So,d.normal),h.face=d,h.barycoord=u}return h}var Yo=class extends Hi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ci,h=ci,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends Ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ln=new Mr,dm=new $t(.5,.5),To=new B,kn=class{constructor(t=new ps,e=new ps,i=new ps,s=new ps,r=new ps,a=new ps){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ss,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],b=r[12],x=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-a,f-h,m-p,M-b).normalize(),s[1].setComponents(c+a,f+h,m+p,M+b).normalize(),s[2].setComponents(c+o,f+u,m+y,M+x).normalize(),s[3].setComponents(c-o,f-u,m-y,M-x).normalize(),i)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,f-d,m-g,M-_).normalize();else if(s[4].setComponents(c-l,f-d,m-g,M-_).normalize(),e===ss)s[5].setComponents(c+l,f+d,m+g,M+_).normalize();else if(e===ia)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ln.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ln.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ln)}intersectsSprite(t){Ln.center.set(0,0,0);let e=dm.distanceTo(t.center);return Ln.radius=.7071067811865476+e,Ln.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ln)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(To.x=s.normal.x>0?t.max.x:t.min.x,To.y=s.normal.y>0?t.max.y:t.min.y,To.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vd=new De,Ko=class n{constructor(){this.coordinateSystem=ss,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new kn),i[s].setFromProjectionMatrix(Vd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new kn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var la=class extends Hi{constructor(t=[],e=Hn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Gs=class extends Hi{constructor(t,e,i=ms,s,r,a,o=ci,l=ci,c,h=Hs,u=1){if(h!==Hs&&h!==$s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends Gs{constructor(t,e=ms,i=Hn,s,r,a=ci,o=ci,l,c=Hs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends Hi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Je=class n extends Ae{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function p(y,g,m,b,x,_,M,S,v,E,C){let R=_/v,D=M/E,k=_/2,z=M/2,I=S/2,P=v+1,O=E+1,G=0,Z=0,q=new B;for(let Y=0;Y<O;Y++){let et=Y*D-z;for(let gt=0;gt<P;gt++){let Lt=gt*R-k;q[y]=Lt*b,q[g]=et*x,q[m]=I,c.push(q.x,q.y,q.z),q[y]=0,q[g]=0,q[m]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(gt/v),u.push(1-Y/E),G+=1}}for(let Y=0;Y<E;Y++)for(let et=0;et<v;et++){let gt=d+et+P*Y,Lt=d+et+P*(Y+1),J=d+(et+1)+P*(Y+1),vt=d+(et+1)+P*Y;l.push(gt,Lt,vt),l.push(Lt,J,vt),Z+=6}o.addGroup(f,Z,C),f+=Z,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ua=class n extends Ae{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new $t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vi=class n extends Ae{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=i/2,m=0;b(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(f,2));function b(){let _=new B,M=new B,S=0,v=(e-t)/i;for(let E=0;E<=r;E++){let C=[],R=E/r,D=R*(e-t)+t;for(let k=0;k<=s;k++){let z=k/s,I=z*l+o,P=Math.sin(I),O=Math.cos(I);M.x=D*P,M.y=-R*i+g,M.z=D*O,u.push(M.x,M.y,M.z),_.set(P,v,O).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-R),C.push(p++)}y.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let R=y[C][E],D=y[C+1][E],k=y[C+1][E+1],z=y[C][E+1];(t>0||C!==0)&&(h.push(R,D,z),S+=3),(e>0||C!==r-1)&&(h.push(D,k,z),S+=3)}c.addGroup(m,S,0),m+=S}function x(_){let M=p,S=new $t,v=new B,E=0,C=_===!0?t:e,R=_===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let D=p;for(let k=0;k<=s;k++){let I=k/s*l+o,P=Math.cos(I),O=Math.sin(I);v.x=C*O,v.y=g*R,v.z=C*P,u.push(v.x,v.y,v.z),d.push(0,R,0),S.x=P*.5+.5,S.y=O*.5*R+.5,f.push(S.x,S.y),p++}for(let k=0;k<s;k++){let z=M+k,I=D+k;_===!0?h.push(I,I+1,z):h.push(I+1,I,z),E+=3}c.addGroup(m,E,_===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ti=class n extends vi{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Un=class n extends Ae{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let x=new B,_=new B,M=new B;for(let S=0;S<e.length;S+=3)f(e[S+0],x),f(e[S+1],_),f(e[S+2],M),l(x,_,M,b)}function l(b,x,_,M){let S=M+1,v=[];for(let E=0;E<=S;E++){v[E]=[];let C=b.clone().lerp(_,E/S),R=x.clone().lerp(_,E/S),D=S-E;for(let k=0;k<=D;k++)k===0&&E===S?v[E][k]=C:v[E][k]=C.clone().lerp(R,k/D)}for(let E=0;E<S;E++)for(let C=0;C<2*(S-E)-1;C++){let R=Math.floor(C/2);C%2===0?(d(v[E][R+1]),d(v[E+1][R]),d(v[E][R])):(d(v[E][R+1]),d(v[E+1][R+1]),d(v[E+1][R]))}}function c(b){let x=new B;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(b),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let b=new B;for(let x=0;x<r.length;x+=3){b.x=r[x+0],b.y=r[x+1],b.z=r[x+2];let _=g(b)/2/Math.PI+.5,M=m(b)/Math.PI+.5;a.push(_,1-M)}p(),u()}function u(){for(let b=0;b<a.length;b+=6){let x=a[b+0],_=a[b+2],M=a[b+4],S=Math.max(x,_,M),v=Math.min(x,_,M);S>.9&&v<.1&&(x<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),M<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,x){let _=b*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function p(){let b=new B,x=new B,_=new B,M=new B,S=new $t,v=new $t,E=new $t;for(let C=0,R=0;C<r.length;C+=9,R+=6){b.set(r[C+0],r[C+1],r[C+2]),x.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),S.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),M.copy(b).add(x).add(_).divideScalar(3);let D=g(M);y(S,R+0,b,D),y(v,R+2,x,D),y(E,R+4,_,D)}}function y(b,x,_,M){M<0&&b.x===1&&(a[x]=b.x-1),_.x===0&&_.z===0&&(a[x]=M/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},da=class n extends Un{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Gi=class n extends Un{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var je=class n extends Un{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Qe=class n extends Ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let b=m*d-a;for(let x=0;x<c;x++){let _=x*u-r;p.push(_,-b,0),y.push(0,0,1),g.push(x/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let x=b+c*m,_=b+c*(m+1),M=b+1+c*(m+1),S=b+1+c*m;f.push(x,_,S),f.push(_,M,S)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ki=class n extends Ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,d=new B,f=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let b=[],x=m/i,_=a+x*o,M=t*Math.cos(_),S=Math.sqrt(t*t-M*M),v=0;m===0&&a===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let C=E/e,R=s+C*r;u.x=-S*Math.cos(R),u.y=M,u.z=S*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(C+v,1-x),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){let x=h[m][b+1],_=h[m][b],M=h[m+1][b],S=h[m+1][b+1];(m!==0||a>0)&&f.push(x,_,S),(m!==i-1||l<Math.PI)&&f.push(_,M,S)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fa=class n extends Un{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Pe=class n extends Ae{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new B,f=new B,p=new B;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let m=0;m<=s;m++){let b=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(b),f.y=(t+e*Math.cos(g))*Math.sin(b),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,b=(s+1)*(y-1)+g-1,x=(s+1)*(y-1)+g,_=(s+1)*y+g;l.push(m,b,_),l.push(b,x,_)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Wn(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Wd(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Wd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ri(n){let t={};for(let e=0;e<n.length;e++){let i=Wn(n[e]);for(let s in i)t[s]=i[s]}return t}function Wd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function fm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function su(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Of={clone:Wn,merge:Ri},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wn(t.uniforms),this.uniformsGroups=fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new dt().setHex(s.value);break;case"v2":this.uniforms[i].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new De().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zo=class extends Ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jo=class extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jo=class extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ao(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var cn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{s:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break s;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends cn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eh:r=t,o=2*e-i;break;case Th:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:a=t,l=2*i-e;break;case Th:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,b=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,x=(-1-f)*g+(1.5+f)*y+.5*p,_=f*g-f*y;for(let M=0;M!==o;++M)r[M]=m*a[h+M]+b*a[c+M]+x*a[l+M]+_*a[u+M];return r}},tl=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},el=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},il=class extends cn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=f*d+p*2,b=u[m],x=u[m+1],_=t*d+p*2,M=h[_],S=h[_+1],v=vm(i,e,b,M,s);r[p]=kf(v,y,x,S,g)}return r}};function kf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function gm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function vm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=kf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=gm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ao(t.settings)&&(i.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case Ho:e=this.InterpolantFactoryMethodLinear;break;case Po:e=this.InterpolantFactoryMethodSmooth;break;case Mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ao(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ao(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&$0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Po,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let y=e[u+p];if(y!==e[d+p]||y!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $d(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function qd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Zi.prototype.ValueTypeName="";Zi.prototype.TimeBufferType=Float32Array;Zi.prototype.ValueBufferType=Float32Array;Zi.prototype.DefaultInterpolation=Ho;var hn=class extends Zi{constructor(t,e,i){super(t,e,i)}};hn.prototype.ValueTypeName="bool";hn.prototype.ValueBufferType=Array;hn.prototype.DefaultInterpolation=ta;hn.prototype.InterpolantFactoryMethodLinear=void 0;hn.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Zi{constructor(t,e,i,s){super(t,e,i,s)}};sl.prototype.ValueTypeName="color";var nl=class extends Zi{constructor(t,e,i,s){super(t,e,i,s)}};nl.prototype.ValueTypeName="number";var rl=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)rs.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends Zi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var un=class extends Zi{constructor(t,e,i){super(t,e,i)}};un.prototype.ValueTypeName="string";un.prototype.ValueBufferType=Array;un.prototype.DefaultInterpolation=ta;un.prototype.InterpolantFactoryMethodLinear=void 0;un.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Zi{constructor(t,e,i,s){super(t,e,i,s)}};al.prototype.ValueTypeName="vector";var ol=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uf=new ol,ll=class{constructor(t){this.manager=t!==void 0?t:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=new B,Co=new rs,Ss=new B,Fn=class extends as{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ss,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ro,Co,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,Ss.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ro,Co,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,Ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},an=new B,Xd=new $t,Yd=new $t,Oi=class extends Fn{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ih*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){an.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(an.x,an.y).multiplyScalar(-t/an.z),an.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(an.x,an.y).multiplyScalar(-t/an.z)}getViewSize(t,e){return this.getViewBounds(t,Xd,Yd),e.subVectors(Yd,Xd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ih*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cl=class extends Fn{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ma=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gr=-90,vr=1,Er=class extends as{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oi(gr,vr,t,e);s.layers=this.layers,this.add(s);let r=new Oi(gr,vr,t,e);r.layers=this.layers,this.add(r);let a=new Oi(gr,vr,t,e);a.layers=this.layers,this.add(a);let o=new Oi(gr,vr,t,e);o.layers=this.layers,this.add(o);let l=new Oi(gr,vr,t,e);l.layers=this.layers,this.add(l);let c=new Oi(gr,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ss)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},hl=class extends Oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nu="\\[\\]\\.:\\/",xm=new RegExp("["+nu+"]","g"),ru="[^"+nu+"]",ym="[^"+nu.replace("\\.","")+"]",_m=/((?:WC+[\/:])*)/.source.replace("WC",ru),bm=/(WCOD+)?/.source.replace("WCOD",ym),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),wm=new RegExp("^"+_m+bm+Sm+Mm+"$"),Em=["material","materials","bones","map"],Ah=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(t){let e=wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Em.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Ah;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G_=new Float32Array(1);var Rh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function au(n,t,e,i){let s=Tm(i);switch(e){case Xh:return n*t;case Kh:return n*t/s.components*s.byteLength;case vl:return n*t/s.components*s.byteLength;case dn:return n*t*2/s.components*s.byteLength;case xl:return n*t*2/s.components*s.byteLength;case Yh:return n*t*3/s.components*s.byteLength;case vs:return n*t*4/s.components*s.byteLength;case yl:return n*t*4/s.components*s.byteLength;case xa:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _a:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bl:case Ml:return Math.max(n,16)*Math.max(t,8)/4;case _l:case Sl:return Math.max(n,8)*Math.max(t,8)/2;case wl:case El:case Al:case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tl:case Sa:case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wl:case $l:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xl:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ma:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tm(n){switch(n){case Ji:case Vh:return{byteLength:1,components:1};case Cr:case Wh:case ji:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case ms:case pl:case gs:return{byteLength:4,components:1};case $h:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Nm(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],y=u[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let y=u[f];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Km=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Lg=`uniform sampler2D dfgLUT;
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
}`,Dg=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,n1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y1=`float getShadowMask() {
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
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,S1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,w1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O1=`uniform sampler2D t2D;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform float backgroundBlurriness;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`#include <common>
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
}`,H1=`#if DEPTH_PACKING == 3200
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
}`,G1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`uniform float scale;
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
}`,X1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,K1=`uniform vec3 diffuse;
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
}`,Z1=`#define LAMBERT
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
}`,J1=`#define LAMBERT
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
}`,j1=`#define MATCAP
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
}`,Q1=`#define MATCAP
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
}`,tv=`#define NORMAL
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
}`,ev=`#define NORMAL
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
}`,iv=`#define PHONG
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
}`,sv=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,rv=`#define STANDARD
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
}`,av=`#define TOON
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
}`,ov=`#define TOON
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
}`,lv=`uniform float size;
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 color;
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
}`,dv=`uniform float rotation;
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
}`,fv=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Om,alphahash_pars_fragment:km,alphamap_fragment:Um,alphamap_pars_fragment:Fm,alphatest_fragment:Bm,alphatest_pars_fragment:zm,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Vm,batching_vertex:Wm,begin_vertex:$m,beginnormal_vertex:qm,bsdfs:Xm,iridescence_fragment:Ym,bumpmap_pars_fragment:Km,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Qm,color_fragment:tg,color_pars_fragment:eg,color_pars_vertex:ig,color_vertex:sg,common:ng,defaultnormal_vertex:rg,displacementmap_pars_vertex:ag,displacementmap_vertex:og,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:dg,envmap_common_pars_fragment:fg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Tg,envmap_vertex:gg,fog_vertex:vg,fog_pars_vertex:xg,fog_fragment:yg,fog_pars_fragment:_g,gradientmap_pars_fragment:bg,lightmap_pars_fragment:Sg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:wg,lights_pars_begin:Eg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ng,lights_fragment_end:Og,lightprobes_pars_fragment:kg,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:zg,map_fragment:Hg,map_pars_fragment:Gg,map_particle_fragment:Vg,map_particle_pars_fragment:Wg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:qg,morphinstance_vertex:Xg,morphcolor_vertex:Yg,morphnormal_vertex:Kg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:jg,normal_fragment_maps:Qg,normal_pars_fragment:t1,normal_pars_vertex:e1,normal_vertex:i1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:n1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:a1,iridescence_pars_fragment:o1,opaque_fragment:l1,packing:c1,premultiplied_alpha_fragment:h1,project_vertex:u1,dithering_fragment:d1,dithering_pars_fragment:f1,roughnessmap_fragment:p1,roughnessmap_pars_fragment:m1,shadowmap_pars_fragment:g1,shadowmap_pars_vertex:v1,shadowmap_vertex:x1,shadowmask_pars_fragment:y1,skinbase_vertex:_1,skinning_pars_vertex:b1,skinning_vertex:S1,skinnormal_vertex:M1,specularmap_fragment:w1,specularmap_pars_fragment:E1,tonemapping_fragment:T1,tonemapping_pars_fragment:A1,transmission_fragment:R1,transmission_pars_fragment:C1,uv_pars_fragment:P1,uv_pars_vertex:I1,uv_vertex:L1,worldpos_vertex:D1,background_vert:N1,background_frag:O1,backgroundCube_vert:k1,backgroundCube_frag:U1,cube_vert:F1,cube_frag:B1,depth_vert:z1,depth_frag:H1,distance_vert:G1,distance_frag:V1,equirect_vert:W1,equirect_frag:$1,linedashed_vert:q1,linedashed_frag:X1,meshbasic_vert:Y1,meshbasic_frag:K1,meshlambert_vert:Z1,meshlambert_frag:J1,meshmatcap_vert:j1,meshmatcap_frag:Q1,meshnormal_vert:tv,meshnormal_frag:ev,meshphong_vert:iv,meshphong_frag:sv,meshphysical_vert:nv,meshphysical_frag:rv,meshtoon_vert:av,meshtoon_frag:ov,points_vert:lv,points_frag:cv,shadow_vert:hv,shadow_frag:uv,sprite_vert:dv,sprite_frag:fv},bt={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Rs={basic:{uniforms:Ri([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Ri([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Ri([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Ri([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Ri([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new dt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Ri([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Ri([bt.points,bt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Ri([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Ri([bt.common,bt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Ri([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Ri([bt.sprite,bt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Ri([bt.common,bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Ri([bt.lights,bt.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Rs.physical={uniforms:Ri([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Zl={r:0,b:0,g:0},pv=new De,ap=new qt;ap.set(-1,0,0,0,1,0,0,0,1);function mv(n,t,e,i,s,r){let a=new dt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let x=b.isScene===!0?b.background:null;if(x&&x.isTexture){let _=b.backgroundBlurriness>0;x=t.get(x,_)}return x}function p(b){let x=!1,_=f(b);_===null?g(a,o):_&&_.isColor&&(g(_,1),x=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,x){let _=f(x);_&&_.isCubeTexture?(c===void 0&&(c=new gi(new Je(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Wn(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pv.makeRotationFromEuler(x.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ap),c.material.toneMapped=he.getTransfer(_.colorSpace)!==Me,(h!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new gi(new Qe(2,2),new Ai({name:"BackgroundMaterial",uniforms:Wn(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==Me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,x){b.getRGB(Zl,su(n)),e.buffers.color.setClear(Zl.r,Zl.g,Zl.b,x,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),o=x,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:p,addToRenderList:y,dispose:m}}function gv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(D,k,z,I,P){let O=!1,G=u(D,I,z,k);r!==G&&(r=G,c(r.object)),O=f(D,I,z,P),O&&p(D,I,z,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(D,k,z,I),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,k,z,I){let P=I.wireframe===!0,O=i[k.id];O===void 0&&(O={},i[k.id]=O);let G=D.isInstancedMesh===!0?D.id:0,Z=O[G];Z===void 0&&(Z={},O[G]=Z);let q=Z[z.id];q===void 0&&(q={},Z[z.id]=q);let Y=q[P];return Y===void 0&&(Y=d(l()),q[P]=Y),Y}function d(D){let k=[],z=[],I=[];for(let P=0;P<e;P++)k[P]=0,z[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,k,z,I){let P=r.attributes,O=k.attributes,G=0,Z=z.getAttributes();for(let q in Z)if(Z[q].location>=0){let et=P[q],gt=O[q];if(gt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(gt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(gt=D.instanceColor)),et===void 0||et.attribute!==gt||gt&&et.data!==gt.data)return!0;G++}return r.attributesNum!==G||r.index!==I}function p(D,k,z,I){let P={},O=k.attributes,G=0,Z=z.getAttributes();for(let q in Z)if(Z[q].location>=0){let et=O[q];et===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));let gt={};gt.attribute=et,et&&et.data&&(gt.data=et.data),P[q]=gt,G++}r.attributes=P,r.attributesNum=G,r.index=I}function y(){let D=r.newAttributes;for(let k=0,z=D.length;k<z;k++)D[k]=0}function g(D){m(D,0)}function m(D,k){let z=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;z[D]=1,I[D]===0&&(n.enableVertexAttribArray(D),I[D]=1),P[D]!==k&&(n.vertexAttribDivisor(D,k),P[D]=k)}function b(){let D=r.newAttributes,k=r.enabledAttributes;for(let z=0,I=k.length;z<I;z++)k[z]!==D[z]&&(n.disableVertexAttribArray(z),k[z]=0)}function x(D,k,z,I,P,O,G){G===!0?n.vertexAttribIPointer(D,k,z,P,O):n.vertexAttribPointer(D,k,z,I,P,O)}function _(D,k,z,I){y();let P=I.attributes,O=z.getAttributes(),G=k.defaultAttributeValues;for(let Z in O){let q=O[Z];if(q.location>=0){let Y=P[Z];if(Y===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){let et=Y.normalized,gt=Y.itemSize,Lt=t.get(Y);if(Lt===void 0)continue;let J=Lt.buffer,vt=Lt.type,Et=Lt.bytesPerElement,Bt=vt===n.INT||vt===n.UNSIGNED_INT||Y.gpuType===pl;if(Y.isInterleavedBufferAttribute){let yt=Y.data,Yt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,ze=Y.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let zt=0;zt<q.locationSize;zt++)m(q.location+zt,yt.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let zt=0;zt<q.locationSize;zt++)g(q.location+zt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let zt=0;zt<q.locationSize;zt++)x(q.location+zt,gt/q.locationSize,vt,et,Yt*Et,(ze+gt/q.locationSize*zt)*Et,Bt)}else{if(Y.isInstancedBufferAttribute){for(let yt=0;yt<q.locationSize;yt++)m(q.location+yt,Y.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let yt=0;yt<q.locationSize;yt++)g(q.location+yt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let yt=0;yt<q.locationSize;yt++)x(q.location+yt,gt/q.locationSize,vt,et,gt*Et,gt/q.locationSize*yt*Et,Bt)}}else if(G!==void 0){let et=G[Z];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(q.location,et);break;case 3:n.vertexAttrib3fv(q.location,et);break;case 4:n.vertexAttrib4fv(q.location,et);break;default:n.vertexAttrib1fv(q.location,et)}}}}b()}function M(){C();for(let D in i){let k=i[D];for(let z in k){let I=k[z];for(let P in I){let O=I[P];for(let G in O)h(O[G].object),delete O[G];delete I[P]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let k=i[D.id];for(let z in k){let I=k[z];for(let P in I){let O=I[P];for(let G in O)h(O[G].object),delete O[G];delete I[P]}}delete i[D.id]}function v(D){for(let k in i){let z=i[k];for(let I in z){let P=z[I];if(P[D.id]===void 0)continue;let O=P[D.id];for(let G in O)h(O[G].object),delete O[G];delete P[D.id]}}}function E(D){for(let k in i){let z=i[k],I=D.isInstancedMesh===!0?D.id:0,P=z[I];if(P!==void 0){for(let O in P){let G=P[O];for(let Z in G)h(G[Z].object),delete G[Z];delete P[O]}delete z[I],Object.keys(z).length===0&&delete i[k]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function vv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==vs&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ji&&v!==gs&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:_,maxSamples:M,samples:S}}function yv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ps,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,x=b*4,_=m.clippingState||null;l.value=_,_=h(p,d,x,f);for(let M=0;M!==x;++M)_[M]=e[M];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,_=f;x!==y;++x,_+=4)a.copy(u[x]).applyMatrix4(b,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Aa=class extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:Wn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:Bn});r.uniforms.tEquirect.value=e;let a=new gi(s,r),o=e.minFilter;return e.minFilter===Ws&&(e.minFilter=hi),new Er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ff=256,_v=3,bv=20,op=256,lp=16,Sv=3,Mv=new B,wv=new dt,jl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Er(1,10,null),this._boxMesh=new gi(new Je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Mv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(wv));let g=new Er(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ff,Df(t))}_fromTexture(t,e){t.mapping===Hn||t.mapping===Rr?this._setSize(t.image.length===0?Ff:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Bf(t,!1,!1),i=Math.log2(t)-_v;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Hn||t.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ev(),this._integrationMaterial=Tv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Sv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(op*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Av());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Bf(n,t,e){return new Aa(n,{minFilter:Ws,generateMipmaps:t,type:ji,colorSpace:Dn,depthBuffer:e})}function Ra(n,t,e){return new Ai({name:n,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:ti,blending:Bn,depthTest:!1,depthWrite:!1})}function Ev(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${op}u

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
	`)}function Tv(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lp}},`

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
	`)}function Av(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bv}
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
	`)}function zf(){return Ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(){return Ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Rv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ul||f===dl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new Aa(p.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ul||f===dl,y=f===Hn||f===Rr;if(p||y){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new jl(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return p&&b&&b.height>0||y&&b&&l(b)?(i===null&&(i=new jl(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ul?d.mapping=Hn:f===dl&&(d.mapping=Rr),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Cv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Qr("WebGLRenderer: "+i+" extension not supported."),s}}}function Pv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function u(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=y!==null?y.array.length:g.array.length/3-1,x=g.count>=65535?oa:aa,_=new x(Math.ceil(b/3)*6,1),M=_.array;if(y!==null){let v=y.array;m=y.version;for(let E=0,C=0;E<b;E+=3){let R=v[E+0],D=v[E+1],k=v[E+2];M[C++]=R,M[C++]=D,M[C++]=D,M[C++]=k,M[C++]=k,M[C++]=R}}else{m=g.version;for(let v=0,E=0;v<b;v+=3){let C=v+0,R=v+1,D=v+2;M[E++]=C,M[E++]=R,M[E++]=R,M[E++]=D,M[E++]=D,M[E++]=C}}_.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,_)}function d(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Iv(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Dv(n,t,e){let i=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;f===!0&&(x=1),p===!0&&(x=2),y===!0&&(x=3);let _=o.attributes.position.count*x,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*M*4*u),v=new na(S,_,M,u);v.type=gs,v.needsUpdate=!0;let E=x*4;for(let R=0;R<u;R++){let D=g[R],k=m[R],z=b[R],I=_*M*4*R;for(let P=0;P<D.count;P++){let O=P*E;f===!0&&(s.fromBufferAttribute(D,P),S[I+O+0]=s.x,S[I+O+1]=s.y,S[I+O+2]=s.z,S[I+O+3]=0),p===!0&&(s.fromBufferAttribute(k,P),S[I+O+4]=s.x,S[I+O+5]=s.y,S[I+O+6]=s.z,S[I+O+7]=0),y===!0&&(s.fromBufferAttribute(z,P),S[I+O+8]=s.x,S[I+O+9]=s.y,S[I+O+10]=s.z,S[I+O+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new $t(_,M)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Nv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ov={[Oh]:"LINEAR_TONE_MAPPING",[kh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Fh]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[Bh]:"CUSTOM_TONE_MAPPING"};function kv(n,t,e,i,s,r){let a=new Ei(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ae;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new gi(h,u),f=new cl(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,b=null,x=[],_=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let v=0;v<x.length;v++){let E=x[v];E.setSize&&E.setSize(M,S)}},this.setEffects=function(M){x=M,_=x.length>0&&x[0].isRenderPass===!0;let S=a.width,v=a.height;x.length>0&&o===null&&(o=new Ei(S,v,{type:ji,depthBuffer:!1,stencilBuffer:!1}),l=new Ei(S,v,{type:ji,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&x.some(C=>C.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Gs(S,v),r===!0&&(c.format=$s,c.type=Gn)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let C=0;C<x.length;C++){let R=x[C];R.setSize&&R.setSize(S,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,S){if(g||M.toneMapping===Ts&&x.length===0)return!1;if(b=S,S!==null){let v=S.width,E=S.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return _===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Ts,!0},this.hasRenderPass=function(){return _},this.end=function(M,S){M.toneMapping=m,g=!0;let v=a,E=o;for(let C=0;C<x.length;C++){let R=x[C];R.enabled!==!1&&(R.render(M,E,v,S),R.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(p!==M.outputColorSpace||y!==M.toneMapping){p=M.outputColorSpace,y=M.toneMapping,u.defines={},he.getTransfer(p)===Me&&(u.defines.SRGB_TRANSFER="");let C=Ov[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(b),M.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var cp=new Hi,hp=new Gs(1,1),up=new ca(1),dp=new na,fp=new $o,pp=new la,Gf=[],Vf=[],Wf=new Float32Array(16),$f=new Float32Array(9),qf=new Float32Array(4);function Ir(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ei(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ii(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function tc(n,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Uv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;n.uniform2fv(this.addr,t),ii(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ei(e,t))return;n.uniform3fv(this.addr,t),ii(e,t)}}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;n.uniform4fv(this.addr,t),ii(e,t)}}function Hv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;qf.set(i),n.uniformMatrix2fv(this.addr,!1,qf),ii(e,i)}}function Gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;$f.set(i),n.uniformMatrix3fv(this.addr,!1,$f),ii(e,i)}}function Vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;Wf.set(i),n.uniformMatrix4fv(this.addr,!1,Wf),ii(e,i)}}function Wv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;n.uniform2iv(this.addr,t),ii(e,t)}}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;n.uniform3iv(this.addr,t),ii(e,t)}}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;n.uniform4iv(this.addr,t),ii(e,t)}}function Yv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;n.uniform2uiv(this.addr,t),ii(e,t)}}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;n.uniform3uiv(this.addr,t),ii(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;n.uniform4uiv(this.addr,t),ii(e,t)}}function ec(n){return n.version===0&&(n.compareFunction=Qh,n.needsUpdate=!0),n}function jv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ec(hp):r=cp,e.setTexture2D(t||r,s)}function Qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fp,s)}function tx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ec(up):r=pp,e.setTextureCube(t||r,s)}function ex(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||dp,s)}function ix(n){switch(n){case 5126:return Uv;case 35664:return Fv;case 35665:return Bv;case 35666:return zv;case 35674:return Hv;case 35675:return Gv;case 35676:return Vv;case 5124:case 35670:return Wv;case 35667:case 35671:return $v;case 35668:case 35672:return qv;case 35669:case 35673:return Xv;case 5125:return Yv;case 36294:return Kv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}function sx(n,t){n.uniform1fv(this.addr,t)}function nx(n,t){let e=Ir(t,this.size,2);n.uniform2fv(this.addr,e)}function rx(n,t){let e=Ir(t,this.size,3);n.uniform3fv(this.addr,e)}function ax(n,t){let e=Ir(t,this.size,4);n.uniform4fv(this.addr,e)}function ox(n,t){let e=Ir(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lx(n,t){let e=Ir(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cx(n,t){let e=Ir(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hx(n,t){n.uniform1iv(this.addr,t)}function ux(n,t){n.uniform2iv(this.addr,t)}function dx(n,t){n.uniform3iv(this.addr,t)}function fx(n,t){n.uniform4iv(this.addr,t)}function px(n,t){n.uniform1uiv(this.addr,t)}function mx(n,t){n.uniform2uiv(this.addr,t)}function gx(n,t){n.uniform3uiv(this.addr,t)}function vx(n,t){n.uniform4uiv(this.addr,t)}function xx(n,t,e){let i=this.cache,s=t.length,r=tc(e,s);ei(i,r)||(n.uniform1iv(this.addr,r),ii(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ec(hp):a=cp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yx(n,t,e){let i=this.cache,s=t.length,r=tc(e,s);ei(i,r)||(n.uniform1iv(this.addr,r),ii(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fp,r[a])}function _x(n,t,e){let i=this.cache,s=t.length,r=tc(e,s);ei(i,r)||(n.uniform1iv(this.addr,r),ii(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ec(up):a=pp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function bx(n,t,e){let i=this.cache,s=t.length,r=tc(e,s);ei(i,r)||(n.uniform1iv(this.addr,r),ii(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dp,r[a])}function Sx(n){switch(n){case 5126:return sx;case 35664:return nx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return bx}}var cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ix(e.type)}},hu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Xf(n,t){n.seq.push(t),n.map[t.id]=t}function Mx(n,t,e){let i=n.name,s=i.length;for(ou.lastIndex=0;;){let r=ou.exec(i),a=ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xf(e,c===void 0?new cu(o,n,t):new hu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new uu(o),Xf(e,u)),e=u}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Mx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Yf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wx=37297,Ex=0;function Tx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Kf=new qt;function Ax(n){he._getMatrix(Kf,he.workingColorSpace,n);let t=`mat3( ${Kf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case ea:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Zf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Tx(n.getShaderSource(t),o)}else return r}function Rx(n,t){let e=Ax(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cx={[Oh]:"Linear",[kh]:"Reinhard",[Uh]:"Cineon",[Fh]:"ACESFilmic",[zh]:"AgX",[Hh]:"Neutral",[Bh]:"Custom"};function Px(n,t){let e=Cx[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new B;function Ix(){he.getLuminanceCoefficients(Jl);let n=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function Dx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Nx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ta(n){return n!==""}function Jf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(n){return n.replace(Ox,kx)}function kx(n,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return du(e)}var Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(n){return n.replace(Ux,Fx)}function Fx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Bx={[ga]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function zx(n){return Bx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hx={[Rr]:"ENVMAP_MODE_REFRACTION"};function Gx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Hx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vx={[Nh]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function Wx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Vx[n.combine]||"ENVMAP_BLENDING_NONE"}function $x(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=zx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gx(e),u=Wx(e),d=Lx(e),f=Dx(r),p=s.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ta).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ta).join(`
`),g.length>0&&(g+=`
`)):(y=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),g=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ts?"#define TONE_MAPPING":"",e.toneMapping!==Ts?ae.tonemapping_pars_fragment:"",e.toneMapping!==Ts?Px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Rx("linearToOutputTexel",e.outputColorSpace),Ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),a=du(a),a=Jf(a,e),a=jf(a,e),o=du(o),o=Jf(o,e),o=jf(o,e),a=Qf(a),o=Qf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+y+a,x=m+g+o,_=Yf(s,s.VERTEX_SHADER,b),M=Yf(s,s.FRAGMENT_SHADER,x);s.attachShader(p,_),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(M)||"",I=D.trim(),P=k.trim(),O=z.trim(),G=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,M);else{let q=Zf(s,_,"vertex"),Y=Zf(s,M,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+q+`
`+Y)}else I!==""?Ht("WebGLProgram: Program Info Log:",I):(P===""||O==="")&&(Z=!1);Z&&(R.diagnostics={runnable:G,programLog:I,vertexShader:{log:P,prefix:y},fragmentShader:{log:O,prefix:g}})}s.deleteShader(_),s.deleteShader(M),v=new Pr(s,p),E=Nx(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,wx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ex++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=M,this}var qx=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pu(t),e.set(t,i)),i}},pu=class{constructor(t){this.id=qx++,this.code=t,this.usedTimes=0}};function Xx(n){return n===dn||n===Sa||n===Ma}function Yx(n,t,e,i,s,r){let a=new ra,o=new fu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,E,C,R,D,k){let z=R.fog,I=D.geometry,P=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||P,O),Z=d[v.type],q=i.precision;v.precision!==null&&(q=i.getMaxPrecision(v.precision),q!==v.precision&&Ht("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,et=Y!==void 0?Y.length:0,gt=0;I.morphAttributes.position!==void 0&&(gt=1),I.morphAttributes.normal!==void 0&&(gt=2),I.morphAttributes.color!==void 0&&(gt=3);let Lt,J,vt,Et;if(Z){let _t=Rs[Z];Lt=_t.vertexShader,J=_t.fragmentShader}else{Lt=v.vertexShader,J=v.fragmentShader;let _t=o.getVertexShaderStage(v),Ee=o.getFragmentShaderStage(v);o.update(v,_t,Ee),vt=_t.id,Et=Ee.id}let Bt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Yt=D.isInstancedMesh===!0,ze=D.isBatchedMesh===!0,zt=!!v.map,ye=!!v.matcap,ve=!!G,ne=ve&&G.isPMREMTexture===!0,At=!!v.aoMap,oe=!!v.lightMap,Dt=!!v.bumpMap&&v.wireframe===!1,te=!!v.normalMap,Li=!!v.displacementMap,He=!!v.emissiveMap,ni=!!v.metalnessMap,di=!!v.roughnessMap,ri=v.anisotropy>0,F=v.clearcoat>0,yi=v.diffuseRoughness>0,fe=v.dispersion>0,Te=v.retroreflectivity>0,at=v.iridescence>0,ke=v.sheen>0,kt=v.transmission>0,Gt=ri&&!!v.anisotropyMap,A=F&&!!v.clearcoatMap,w=F&&!!v.clearcoatNormalMap,W=F&&!!v.clearcoatRoughnessMap,nt=yi&&!!v.diffuseRoughnessMap,it=at&&!!v.iridescenceMap,lt=at&&!!v.iridescenceThicknessMap,pt=ke&&!!v.sheenColorMap,j=ke&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ht=!!v.specularColorMap,L=!!v.specularIntensityMap,tt=kt&&!!v.transmissionMap,K=kt&&!!v.thicknessMap,ut=!!v.gradientMap,ot=!!v.alphaMap,ct=v.alphaTest>0,Nt=!!v.alphaHash,re=!!v.extensions,rt=Ts;v.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(rt=n.toneMapping);let Ut=ne?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ee={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Lt,fragmentShader:J,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:Et,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:ze,batchingColor:ze&&D._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&D.instanceColor!==null,instancingMorph:Yt&&D.morphTexture!==null,outputColorSpace:Bt===null?n.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:ye,envMap:ve,envMapMode:ve&&G.mapping,envMapPMREM:ne,envMapMaxLod:ne?Ut.length-1:null,envMapSize:ne?Ut[0].width:null,aoMap:At,lightMap:oe,bumpMap:Dt,normalMap:te,displacementMap:Li,emissiveMap:He,normalMapObjectSpace:te&&v.normalMapType===bf,normalMapTangentSpace:te&&v.normalMapType===Zh,packedNormalMap:te&&v.normalMapType===Zh&&Xx(v.normalMap.format),metalnessMap:ni,roughnessMap:di,anisotropy:ri,anisotropyMap:Gt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:yi,diffuseRoughnessMap:nt,dispersion:fe,retroreflection:Te,iridescence:at,iridescenceMap:it,iridescenceThicknessMap:lt,sheen:ke,sheenColorMap:pt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ht,specularIntensityMap:L,transmission:kt,transmissionMap:tt,thicknessMap:K,gradientMap:ut,opaque:v.transparent===!1&&v.blending===Ar&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:ct,alphaHash:Nt,combine:v.combine,mapUv:zt&&f(v.map.channel),aoMapUv:At&&f(v.aoMap.channel),lightMapUv:oe&&f(v.lightMap.channel),bumpMapUv:Dt&&f(v.bumpMap.channel),normalMapUv:te&&f(v.normalMap.channel),displacementMapUv:Li&&f(v.displacementMap.channel),emissiveMapUv:He&&f(v.emissiveMap.channel),metalnessMapUv:ni&&f(v.metalnessMap.channel),roughnessMapUv:di&&f(v.roughnessMap.channel),anisotropyMapUv:Gt&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:ht&&f(v.specularColorMap.channel),specularIntensityMapUv:L&&f(v.specularIntensityMap.channel),transmissionMapUv:tt&&f(v.transmissionMap.channel),thicknessMapUv:K&&f(v.thicknessMap.channel),alphaMapUv:ot&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(te||ri),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(zt||ot),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:gt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&he.getTransfer(v.map.colorSpace)===Me,decodeVideoTextureEmissive:He&&v.emissiveMap.isVideoTexture===!0&&he.getTransfer(v.emissiveMap.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xe,flipSided:v.side===ti,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:re&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&v.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function y(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)E.push(C),E.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(E,v),m(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function g(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function m(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let E=d[v.type],C;if(E){let R=Rs[E];C=Of.clone(R.uniforms)}else C=v.uniforms;return C}function x(v,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new $x(n,E,v,s),c.push(C),h.set(E,C)),C}function _(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:b,acquireProgram:x,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:S}}function Kx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Zx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ep(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ip(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,g,m){let b=n[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},n[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=a(d),b.groupOrder=y,b.renderOrder=d.renderOrder,b.z=g,b.group=m),t++,b}function l(d,f,p,y,g,m,b){b.reversedDepth===!0&&(g=-g);let x=o(d,f,p,y,g,m);p.transmission>0?i.push(x):p.transparent===!0?s.push(x):e.push(x)}function c(d,f,p,y,g,m){let b=o(d,f,p,y,g,m);p.transmission>0?i.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(d,f){e.length>1&&e.sort(d||Zx),i.length>1&&i.sort(f||ep),s.length>1&&s.sort(f||ep)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Jx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ip,n.set(i,[a])):s>=r.length?(a=new ip,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function jx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new dt};break;case"SpotLight":e={position:new B,direction:new B,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Qx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ty=0;function ey(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function iy(n){let t=new jx,e=Qx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new De,a=new De;function o(c){let h=0,u=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,p=0,y=0,g=0,m=0,b=0,x=0,_=0,M=0,S=0,v=0,E=0,C=0,R=0;c.sort(ey);for(let k=0,z=c.length;k<z;k++){let I=c[k],P=I.color,O=I.intensity,G=I.distance,Z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===dn?Z=I.shadow.map.texture:Z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=P.r*O,u+=P.g*O,d+=P.b*O;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],O);R++}else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,et=e.get(I);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=et,i.sunShadowMap[p]=Z;let gt=Y.getViewportCount();for(let Lt=0;Lt<gt;Lt++)i.sunShadowMatrix[y+Lt]=Y.getMatrix(Lt),i.sunShadowCascade[y+Lt]=Y._cascadeData[Lt];y+=gt,p++}i.sun[f]=q,f++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,et=e.get(I);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,i.directionalShadow[g]=et,i.directionalShadowMap[g]=Z,i.directionalShadowMatrix[g]=I.shadow.matrix,M++}i.directional[g]=q,g++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(P).multiplyScalar(O),q.distance=G,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[b]=q;let Y=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,Y.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[b]=Y.matrix,I.castShadow){let et=e.get(I);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,i.spotShadow[b]=et,i.spotShadowMap[b]=Z,v++}b++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(P).multiplyScalar(O),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=q,x++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let Y=I.shadow,et=e.get(I);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,et.shadowCameraNear=Y.camera.near,et.shadowCameraFar=Y.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=I.shadow.matrix,S++}i.point[m]=q,m++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(O),q.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[_]=q,_++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==b||D.rectAreaLength!==x||D.hemiLength!==_||D.numSunShadows!==p||D.numDirectionalShadows!==M||D.numPointShadows!==S||D.numSpotShadows!==v||D.numSpotMaps!==E||D.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=b,i.rectArea.length=x,i.point.length=m,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,D.sunLength=f,D.directionalLength=g,D.pointLength=m,D.spotLength=b,D.rectAreaLength=x,D.hemiLength=_,D.numSunShadows=p,D.numDirectionalShadows=M,D.numPointShadows=S,D.numSpotShadows=v,D.numSpotMaps=E,D.numLightProbes=R,i.version=ty++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let b=0,x=c.length;b<x;b++){let _=c[b];if(_.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(_.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function sp(n){let t=new iy(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new sp(n),t.set(s,[o])):r>=a.length?(o=new sp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`,ay=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],oy=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],np=new De,Ea=new B,lu=new B;function ly(n,t,e){let i=new kn,s=new $t,r=new $t,a=new ge,o=new Jo,l=new jo,c={},h=e.maxTextureSize,u={[Ui]:ti,[ti]:Ui,[xe]:xe},d=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:ny,fragmentShader:ry}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ae;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new gi(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let m=this.type;this.render=function(S,v,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Jd&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ga);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Bn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=m!==this.type;z&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(P=>P.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,P=S.length;I<P;I++){let O=S[I],G=O.shadow;if(G===void 0){Ht("WebGLShadowMap:",O,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Z=G.getFrameExtents();s.multiply(Z),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Tr){if(O.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ei(s.x,s.y,{format:dn,type:ji,minFilter:hi,magFilter:hi,generateMipmaps:!1}),G.map.texture.name=O.name+".shadowMap",G.map.depthTexture=new Gs(s.x,s.y,gs),G.map.depthTexture.name=O.name+".shadowMapDepth",G.map.depthTexture.format=Hs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ci,G.map.depthTexture.magFilter=ci}else O.isPointLight?(G.map=new Aa(s.x),G.map.depthTexture=new ca(s.x,ms)):(G.map=new Ei(s.x,s.y),G.map.depthTexture=new Gs(s.x,s.y,ms)),G.map.depthTexture.name=O.name+".shadowMap",G.map.depthTexture.format=Hs,this.type===ga?(G.map.depthTexture.compareFunction=q?jh:Jh,G.map.depthTexture.minFilter=hi,G.map.depthTexture.magFilter=hi):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ci,G.map.depthTexture.magFilter=ci);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();O.isPointLight!==!0&&G.updateMatrices(O,E);let et=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let gt=0;gt<Y;gt++){let Lt=G.getCamera(gt);if(O.isPointLight){let J=G.camera,vt=G.matrix,Et=O.distance||J.far;Et!==J.far&&(J.far=Et,J.updateProjectionMatrix()),Ea.setFromMatrixPosition(O.matrixWorld),J.position.copy(Ea),lu.copy(J.position),lu.add(ay[gt]),J.up.copy(oy[gt]),J.lookAt(lu),J.updateMatrixWorld(),vt.makeTranslation(-Ea.x,-Ea.y,-Ea.z),np.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(np,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,gt),n.clear();else{gt===0&&(n.setRenderTarget(G.map),n.clear());let J=G.getViewport(gt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(a)}i=G.getFrustum(gt),_(v,E,Lt,O,et,this.type)}G.isPointLightShadow!==!0&&this.type===Tr&&b(G,E),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(C,R,D)};function b(S,v){let E=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ei(s.x,s.y,{format:dn,type:ji}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,E,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,E,f,y,null)}function x(S,v,E,C){let R=null,D=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=E.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=R.uuid,z=v.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let P=I[z];P===void 0&&(P=R.clone(),I[z]=P,v.addEventListener("dispose",M)),R=P}if(R.visible=v.visible,R.wireframe=v.wireframe,C===Tr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=n.properties.get(R);k.light=E}return R}function _(S,v,E,C,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Tr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let I=t.update(S),P=S.material;if(Array.isArray(P)){let O=I.groups;for(let G=0,Z=O.length;G<Z;G++){let q=O[G],Y=P[q.materialIndex];if(Y&&Y.visible){let et=x(S,Y,C,D);S.onBeforeShadow(n,S,v,E,I,et,q),n.renderBufferDirect(E,null,I,et,S,q),S.onAfterShadow(n,S,v,E,I,et,q)}}}else if(P.visible){let O=x(S,P,C,D);S.onBeforeShadow(n,S,v,E,I,O,null),n.renderBufferDirect(E,null,I,O,S,null),S.onAfterShadow(n,S,v,E,I,O,null)}}let z=S.children;for(let I=0,P=z.length;I<P;I++)_(z[I],v,E,C,R,D)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let C=c[E],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function cy(n,t){function e(){let L=!1,tt=new ge,K=null,ut=new ge(0,0,0,0);return{setMask:function(ot){K!==ot&&!L&&(n.colorMask(ot,ot,ot,ot),K=ot)},setLocked:function(ot){L=ot},setClear:function(ot,ct,Nt,re,rt){rt===!0&&(ot*=re,ct*=re,Nt*=re),tt.set(ot,ct,Nt,re),ut.equals(tt)===!1&&(n.clearColor(ot,ct,Nt,re),ut.copy(tt))},reset:function(){L=!1,K=null,ut.set(-1,0,0,0)}}}function i(){let L=!1,tt=!1,K=null,ut=null,ot=null;return{setReversed:function(ct){if(tt!==ct){let Nt=t.get("EXT_clip_control");ct?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),tt=ct;let re=ot;ot=null,this.setClear(re)}},getReversed:function(){return tt},setTest:function(ct){ct?yt(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(ct){K!==ct&&!L&&(n.depthMask(ct),K=ct)},setFunc:function(ct){if(tt&&(ct=Lf[ct]),ut!==ct){switch(ct){case Lo:n.depthFunc(n.NEVER);break;case Do:n.depthFunc(n.ALWAYS);break;case No:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Oo:n.depthFunc(n.EQUAL);break;case ko:n.depthFunc(n.GEQUAL);break;case Uo:n.depthFunc(n.GREATER);break;case Fo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=ct}},setLocked:function(ct){L=ct},setClear:function(ct){ot!==ct&&(ot=ct,tt&&(ct=1-ct),n.clearDepth(ct))},reset:function(){L=!1,K=null,ut=null,ot=null,tt=!1}}}function s(){let L=!1,tt=null,K=null,ut=null,ot=null,ct=null,Nt=null,re=null,rt=null;return{setTest:function(Ut){L||(Ut?yt(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(Ut){tt!==Ut&&!L&&(n.stencilMask(Ut),tt=Ut)},setFunc:function(Ut,ee,_t){(K!==Ut||ut!==ee||ot!==_t)&&(n.stencilFunc(Ut,ee,_t),K=Ut,ut=ee,ot=_t)},setOp:function(Ut,ee,_t){(ct!==Ut||Nt!==ee||re!==_t)&&(n.stencilOp(Ut,ee,_t),ct=Ut,Nt=ee,re=_t)},setLocked:function(Ut){L=Ut},setClear:function(Ut){rt!==Ut&&(n.clearStencil(Ut),rt=Ut)},reset:function(){L=!1,tt=null,K=null,ut=null,ot=null,ct=null,Nt=null,re=null,rt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,g=!1,m=null,b=null,x=null,_=null,M=null,S=null,v=null,E=new dt(0,0,0),C=0,R=!1,D=null,k=null,z=null,I=null,P=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=Z>=2);let Y=null,et={},gt=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),J=new ge().fromArray(gt),vt=new ge().fromArray(Lt);function Et(L,tt,K,ut){let ot=new Uint8Array(4),ct=n.createTexture();n.bindTexture(L,ct),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<K;Nt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(tt+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return ct}let Bt={};Bt[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Bt[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Bt[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(yr),Dt(!1),te(Ch),yt(n.CULL_FACE),At(Bn);function yt(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Yt(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function ze(L,tt){return d[L]!==tt?(n.bindFramebuffer(L,tt),d[L]=tt,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=tt),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=tt),!0):!1}function zt(L,tt){let K=p,ut=!1;if(L){K=f.get(tt),K===void 0&&(K=[],f.set(tt,K));let ot=L.textures;if(K.length!==ot.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Nt=ot.length;ct<Nt;ct++)K[ct]=n.COLOR_ATTACHMENT0+ct;K.length=ot.length,ut=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ut=!0);ut&&n.drawBuffers(K)}function ye(L){return y!==L?(n.useProgram(L),y=L,!0):!1}let ve={[zn]:n.FUNC_ADD,[Qd]:n.FUNC_SUBTRACT,[tf]:n.FUNC_REVERSE_SUBTRACT};ve[ef]=n.MIN,ve[sf]=n.MAX;let ne={[nf]:n.ZERO,[rf]:n.ONE,[af]:n.SRC_COLOR,[Lh]:n.SRC_ALPHA,[df]:n.SRC_ALPHA_SATURATE,[hf]:n.DST_COLOR,[lf]:n.DST_ALPHA,[of]:n.ONE_MINUS_SRC_COLOR,[Dh]:n.ONE_MINUS_SRC_ALPHA,[uf]:n.ONE_MINUS_DST_COLOR,[cf]:n.ONE_MINUS_DST_ALPHA,[ff]:n.CONSTANT_COLOR,[pf]:n.ONE_MINUS_CONSTANT_COLOR,[mf]:n.CONSTANT_ALPHA,[gf]:n.ONE_MINUS_CONSTANT_ALPHA};function At(L,tt,K,ut,ot,ct,Nt,re,rt,Ut){if(L===Bn){g===!0&&(Yt(n.BLEND),g=!1);return}if(g===!1&&(yt(n.BLEND),g=!0),L!==jd){if(L!==m||Ut!==R){if((b!==zn||M!==zn)&&(n.blendEquation(n.FUNC_ADD),b=zn,M=zn),Ut)switch(L){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vs:n.blendFunc(n.ONE,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ph:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",L);break}x=null,_=null,S=null,v=null,E.set(0,0,0),C=0,m=L,R=Ut}return}ot=ot||tt,ct=ct||K,Nt=Nt||ut,(tt!==b||ot!==M)&&(n.blendEquationSeparate(ve[tt],ve[ot]),b=tt,M=ot),(K!==x||ut!==_||ct!==S||Nt!==v)&&(n.blendFuncSeparate(ne[K],ne[ut],ne[ct],ne[Nt]),x=K,_=ut,S=ct,v=Nt),(re.equals(E)===!1||rt!==C)&&(n.blendColor(re.r,re.g,re.b,rt),E.copy(re),C=rt),m=L,R=!1}function oe(L,tt){L.side===xe?Yt(n.CULL_FACE):yt(n.CULL_FACE);let K=L.side===ti;tt&&(K=!K),Dt(K),L.blending===Ar&&L.transparent===!1?At(Bn):At(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ut=L.stencilWrite;o.setTest(ut),ut&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),He(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(L){D!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),D=L)}function te(L){L!==Kd?(yt(n.CULL_FACE),L!==k&&(L===Ch?n.cullFace(n.BACK):L===Zd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),k=L}function Li(L){L!==z&&(G&&n.lineWidth(L),z=L)}function He(L,tt,K){L?(yt(n.POLYGON_OFFSET_FILL),(I!==tt||P!==K)&&(I=tt,P=K,a.getReversed()&&(tt=-tt,K=-K),n.polygonOffset(tt,K))):Yt(n.POLYGON_OFFSET_FILL)}function ni(L){L?yt(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function di(L){L===void 0&&(L=n.TEXTURE0+O-1),Y!==L&&(n.activeTexture(L),Y=L)}function ri(L,tt,K){K===void 0&&(Y===null?K=n.TEXTURE0+O-1:K=Y);let ut=et[K];ut===void 0&&(ut={type:void 0,texture:void 0},et[K]=ut),(ut.type!==L||ut.texture!==tt)&&(Y!==K&&(n.activeTexture(K),Y=K),n.bindTexture(L,tt||Bt[L]),ut.type=L,ut.texture=tt)}function F(){let L=et[Y];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function yi(){try{n.compressedTexImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function fe(){try{n.compressedTexImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Te(){try{n.texSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function at(){try{n.texSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function ke(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Gt(){try{n.texStorage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function A(){try{n.texStorage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function w(){try{n.texImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function W(){try{n.texImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function nt(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function it(L,tt){u[L]!==tt&&(n.pixelStorei(L,tt),u[L]=tt)}function lt(L){J.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function pt(L){vt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),vt.copy(L))}function j(L,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let ut=K.get(L);ut===void 0&&(ut=n.getUniformBlockIndex(tt,L.name),n.uniformBlockBinding(tt,ut,ut),K.set(L,ut))}function Q(L,tt,K){let ot=c.get(tt).get(L);l[ot]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,ot,K),l[ot]=K)}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,et={},d={},l={},f=new WeakMap,p=[],y=null,g=!1,m=null,b=null,x=null,_=null,M=null,S=null,v=null,E=new dt(0,0,0),C=0,R=!1,D=null,k=null,z=null,I=null,P=null,J.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Yt,bindFramebuffer:ze,drawBuffers:zt,useProgram:ye,setBlending:At,setMaterial:oe,setFlipSided:Dt,setCullFace:te,setLineWidth:Li,setPolygonOffset:He,setScissorTest:ni,activeTexture:di,bindTexture:ri,unbindTexture:F,compressedTexImage2D:yi,compressedTexImage3D:fe,texImage2D:w,texImage3D:W,pixelStorei:it,getParameter:nt,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:Gt,texStorage3D:A,texSubImage2D:Te,texSubImage3D:at,compressedTexSubImage2D:ke,compressedTexSubImage3D:kt,scissor:lt,viewport:pt,reset:ht}}function hy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,w){return g?new OffscreenCanvas(A,w):sa("canvas")}function b(A,w,W){let nt=1,it=Gt(A);if((it.width>W||it.height>W)&&(nt=W/Math.max(it.width,it.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(nt*it.width),pt=Math.floor(nt*it.height);d===void 0&&(d=m(lt,pt));let j=w?m(lt,pt):d;return j.width=lt,j.height=pt,j.getContext("2d").drawImage(A,0,0,lt,pt),Ht("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+lt+"x"+pt+")."),j}else return"data"in A&&Ht("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function x(A){return A.generateMipmaps}function _(A){n.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,w,W,nt,it,lt=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pt;nt&&(pt=t.get("EXT_texture_norm16"),pt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===n.RED&&(W===n.FLOAT&&(j=n.R32F),W===n.HALF_FLOAT&&(j=n.R16F),W===n.UNSIGNED_BYTE&&(j=n.R8),W===n.UNSIGNED_SHORT&&pt&&(j=pt.R16_EXT),W===n.SHORT&&pt&&(j=pt.R16_SNORM_EXT)),w===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.R8UI),W===n.UNSIGNED_SHORT&&(j=n.R16UI),W===n.UNSIGNED_INT&&(j=n.R32UI),W===n.BYTE&&(j=n.R8I),W===n.SHORT&&(j=n.R16I),W===n.INT&&(j=n.R32I)),w===n.RG&&(W===n.FLOAT&&(j=n.RG32F),W===n.HALF_FLOAT&&(j=n.RG16F),W===n.UNSIGNED_BYTE&&(j=n.RG8),W===n.UNSIGNED_SHORT&&pt&&(j=pt.RG16_EXT),W===n.SHORT&&pt&&(j=pt.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RG8UI),W===n.UNSIGNED_SHORT&&(j=n.RG16UI),W===n.UNSIGNED_INT&&(j=n.RG32UI),W===n.BYTE&&(j=n.RG8I),W===n.SHORT&&(j=n.RG16I),W===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RGB8UI),W===n.UNSIGNED_SHORT&&(j=n.RGB16UI),W===n.UNSIGNED_INT&&(j=n.RGB32UI),W===n.BYTE&&(j=n.RGB8I),W===n.SHORT&&(j=n.RGB16I),W===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),W===n.UNSIGNED_INT&&(j=n.RGBA32UI),W===n.BYTE&&(j=n.RGBA8I),W===n.SHORT&&(j=n.RGBA16I),W===n.INT&&(j=n.RGBA32I)),w===n.RGB&&(W===n.UNSIGNED_SHORT&&pt&&(j=pt.RGB16_EXT),W===n.SHORT&&pt&&(j=pt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),w===n.RGBA){let Q=lt?ea:he.getTransfer(it);W===n.FLOAT&&(j=n.RGBA32F),W===n.HALF_FLOAT&&(j=n.RGBA16F),W===n.UNSIGNED_BYTE&&(j=Q===Me?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&pt&&(j=pt.RGBA16_EXT),W===n.SHORT&&pt&&(j=pt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(A,w){let W;return A?w===null||w===ms||w===Gn?W=n.DEPTH24_STENCIL8:w===gs?W=n.DEPTH32F_STENCIL8:w===Cr&&(W=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ms||w===Gn?W=n.DEPTH_COMPONENT24:w===gs?W=n.DEPTH_COMPONENT32F:w===Cr&&(W=n.DEPTH_COMPONENT16),W}function E(A,w){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==ci&&A.minFilter!==hi?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function C(A){let w=new WeakRef(A);i.get(A).__ref=w,p.add(w),y.register(A,w,w)}function R(A){let w=i.get(A).__ref;w!==void 0&&(p.delete(w),y.unregister(w))}function D(A){z(A.target)}function k(A){I(A.target)}function z(A){A.removeEventListener("dispose",D),R(A),O(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function I(A){A.removeEventListener("dispose",k),R(A),Z(A)}function P(){for(let A of p){let w=A.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):z(w))}p.clear(),u.clear()}function O(A){let w=i.get(A);if(w.__webglInit===void 0)return;let W=A.source,nt=f.get(W);if(nt){let it=nt[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&G(A),Object.keys(nt).length===0&&f.delete(W)}i.remove(A)}function G(A){let w=i.get(A);n.deleteTexture(w.__webglTexture);let W=A.source,nt=f.get(W);delete nt[w.__cacheKey],a.memory.textures--}function Z(A){let w=i.get(A);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A&&z(W),A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let lt=0;lt<w.__webglFramebuffer[it].length;lt++)n.deleteFramebuffer(w.__webglFramebuffer[it][lt]);else n.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)n.deleteFramebuffer(w.__webglFramebuffer[it]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let nt=A.textures;for(let it=0,lt=nt.length;it<lt;it++){let pt=i.get(nt[it]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(nt[it])}i.remove(A)}let q=0;function Y(){q=0}function et(){return q}function gt(A){q=A}function Lt(){let A=q;return A>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function J(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.mipmapsAutoUpdate),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function vt(A,w){let W=i.get(A);if(A.isVideoTexture&&ke(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let nt=A.image;if(nt===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(W,A,w);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+w)}function Et(A,w){let W=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){oe(W,A,w);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+w)}function Bt(A,w){let W=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){oe(W,A,w);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+w)}function yt(A,w){let W=i.get(A);if(A.version>0&&W.__version!==A.version){Dt(W,A,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+w)}let Yt={[Bo]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[zo]:n.MIRRORED_REPEAT},ze={[ci]:n.NEAREST,[yf]:n.NEAREST_MIPMAP_NEAREST,[va]:n.NEAREST_MIPMAP_LINEAR,[hi]:n.LINEAR,[fl]:n.LINEAR_MIPMAP_NEAREST,[Ws]:n.LINEAR_MIPMAP_LINEAR},zt={[Mf]:n.NEVER,[Qh]:n.ALWAYS,[wf]:n.LESS,[Jh]:n.LEQUAL,[Ef]:n.EQUAL,[jh]:n.GEQUAL,[Tf]:n.GREATER,[Af]:n.NOTEQUAL};function ye(A,w){if(w.type===gs&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===hi||w.magFilter===fl||w.magFilter===va||w.magFilter===Ws||w.minFilter===hi||w.minFilter===fl||w.minFilter===va||w.minFilter===Ws)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Yt[w.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Yt[w.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Yt[w.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ze[w.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ze[w.minFilter]),w.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,zt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ci||w.minFilter!==va&&w.minFilter!==Ws||w.type===gs&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ve(A,w){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",D),C(w));let nt=w.source,it=f.get(nt);it===void 0&&(it={},f.set(nt,it));let lt=J(w);if(lt!==A.__cacheKey){it[lt]===void 0&&(it[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[lt].usedTimes++;let pt=it[A.__cacheKey];pt!==void 0&&(it[A.__cacheKey].usedTimes--,pt.usedTimes===0&&G(w)),A.__cacheKey=lt,A.__webglTexture=it[lt].texture}return W}function ne(A,w,W){return Math.floor(Math.floor(A/W)/w)}function At(A,w,W,nt){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,W,nt,w.data);else{lt.sort((L,tt)=>L.start-tt.start);let pt=0;for(let L=1;L<lt.length;L++){let tt=lt[pt],K=lt[L],ut=tt.start+tt.count,ot=ne(K.start,w.width,4),ct=ne(tt.start,w.width,4);K.start<=ut+1&&ot===ct&&ne(K.start+K.count-1,w.width,4)===ot?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++pt,lt[pt]=K)}lt.length=pt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let L=0,tt=lt.length;L<tt;L++){let K=lt[L],ut=Math.floor(K.start/4),ot=Math.ceil(K.count/4),ct=ut%w.width,Nt=Math.floor(ut/w.width),re=ot,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(n.TEXTURE_2D,0,ct,Nt,re,rt,W,nt,w.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function oe(A,w,W){let nt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=n.TEXTURE_3D);let it=ve(A,w),lt=w.source;e.bindTexture(nt,A.__webglTexture,n.TEXTURE0+W);let pt=i.get(lt);if(lt.version!==pt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let rt=he.getPrimaries(he.workingColorSpace),Ut=w.colorSpace===qs?null:he.getPrimaries(w.colorSpace),ee=w.colorSpace===qs||rt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=b(w.image,!1,s.maxTextureSize);Q=kt(w,Q);let ht=r.convert(w.format,w.colorSpace),L=r.convert(w.type),tt=S(w.internalFormat,ht,L,w.normalized,w.colorSpace,w.isVideoTexture);ye(nt,w);let K,ut=w.mipmaps,ot=w.isVideoTexture!==!0,ct=pt.__version===void 0||it===!0,Nt=lt.dataReady,re=E(w,Q);if(w.isDepthTexture)tt=v(w.format===$s,w.type),ct&&(ot?e.texStorage2D(n.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,tt,Q.width,Q.height,0,ht,L,null));else if(w.isDataTexture)if(ut.length>0){ot&&ct&&e.texStorage2D(n.TEXTURE_2D,re,tt,ut[0].width,ut[0].height);for(let rt=0,Ut=ut.length;rt<Ut;rt++)K=ut[rt],ot?Nt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,K.width,K.height,ht,L,K.data):e.texImage2D(n.TEXTURE_2D,rt,tt,K.width,K.height,0,ht,L,K.data);w.generateMipmaps=!1}else ot?(ct&&e.texStorage2D(n.TEXTURE_2D,re,tt,Q.width,Q.height),Nt&&At(w,Q,ht,L)):e.texImage2D(n.TEXTURE_2D,0,tt,Q.width,Q.height,0,ht,L,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ot&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,tt,ut[0].width,ut[0].height,Q.depth);for(let rt=0,Ut=ut.length;rt<Ut;rt++)if(K=ut[rt],w.format!==vs)if(ht!==null)if(ot){if(Nt)if(w.layerUpdates.size>0){let ee=au(K.width,K.height,w.format,w.type);for(let _t of w.layerUpdates){let Ee=K.data.subarray(_t*ee/K.data.BYTES_PER_ELEMENT,(_t+1)*ee/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,_t,K.width,K.height,1,ht,Ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,Q.depth,ht,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,tt,K.width,K.height,Q.depth,0,K.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,Q.depth,ht,L,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,tt,K.width,K.height,Q.depth,0,ht,L,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ot&&ct&&e.texStorage2D(n.TEXTURE_2D,re,tt,ut[0].width,ut[0].height);for(let rt=0,Ut=ut.length;rt<Ut;rt++)K=ut[rt],w.format!==vs?ht!==null?ot?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,K.width,K.height,ht,K.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,tt,K.width,K.height,0,K.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Nt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,K.width,K.height,ht,L,K.data):e.texImage2D(n.TEXTURE_2D,rt,tt,K.width,K.height,0,ht,L,K.data)}else if(w.isDataArrayTexture)if(ot){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,tt,Q.width,Q.height,Q.depth),Nt)if(w.layerUpdates.size>0){let rt=au(Q.width,Q.height,w.format,w.type);for(let Ut of w.layerUpdates){let ee=Q.data.subarray(Ut*rt/Q.data.BYTES_PER_ELEMENT,(Ut+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ut,Q.width,Q.height,1,ht,L,ee)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,L,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,ht,L,Q.data);else if(w.isData3DTexture)ot?(ct&&e.texStorage3D(n.TEXTURE_3D,re,tt,Q.width,Q.height,Q.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,L,Q.data)):e.texImage3D(n.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,ht,L,Q.data);else if(w.isFramebufferTexture){if(ct)if(ot)e.texStorage2D(n.TEXTURE_2D,re,tt,Q.width,Q.height);else{let rt=Q.width,Ut=Q.height;for(let ee=0;ee<re;ee++)e.texImage2D(n.TEXTURE_2D,ee,tt,rt,Ut,0,ht,L,null),rt>>=1,Ut>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let rt=n.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),Q.parentNode!==rt){rt.appendChild(Q),u.add(w),rt.onpaint=Ut=>{let ee=Ut.changedElements;for(let _t of u)ee.includes(_t.image)&&(_t.needsUpdate=!0)},rt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let ee=n.RGBA,_t=n.RGBA,Ee=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ee,_t,Ee,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&ct){let rt=Gt(ut[0]);e.texStorage2D(n.TEXTURE_2D,re,tt,rt.width,rt.height)}for(let rt=0,Ut=ut.length;rt<Ut;rt++)K=ut[rt],ot?Nt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ht,L,K):e.texImage2D(n.TEXTURE_2D,rt,tt,ht,L,K);w.generateMipmaps=!1}else if(ot){if(ct){let rt=Gt(Q);e.texStorage2D(n.TEXTURE_2D,re,tt,rt.width,rt.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,L,Q)}else e.texImage2D(n.TEXTURE_2D,0,tt,ht,L,Q);x(w)&&w.mipmapsAutoUpdate===!0&&_(nt),pt.__version=lt.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Dt(A,w,W){if(w.image.length!==6)return;let nt=ve(A,w),it=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+W);let lt=i.get(it);if(it.version!==lt.__version||nt===!0){e.activeTexture(n.TEXTURE0+W);let pt=he.getPrimaries(he.workingColorSpace),j=w.colorSpace===qs?null:he.getPrimaries(w.colorSpace),Q=w.colorSpace===qs||pt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ht=w.isCompressedTexture||w.image[0].isCompressedTexture,L=w.image[0]&&w.image[0].isDataTexture,tt=[];for(let _t=0;_t<6;_t++)!ht&&!L?tt[_t]=b(w.image[_t],!0,s.maxCubemapSize):tt[_t]=L?w.image[_t].image:w.image[_t],tt[_t]=kt(w,tt[_t]);let K=tt[0],ut=r.convert(w.format,w.colorSpace),ot=r.convert(w.type),ct=S(w.internalFormat,ut,ot,w.normalized,w.colorSpace),Nt=w.isVideoTexture!==!0,re=lt.__version===void 0||nt===!0,rt=it.dataReady,Ut=E(w,K);ye(n.TEXTURE_CUBE_MAP,w);let ee;if(w.isDepthTexture){if(ct=v(w.format===$s,w.type),re)if(Nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ct,K.width,K.height);else for(let _t=0;_t<6;_t++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ct,K.width,K.height,0,ut,ot,null)}else if(ht){Nt&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,ct,K.width,K.height);for(let _t=0;_t<6;_t++){ee=tt[_t].mipmaps;for(let Ee=0;Ee<ee.length;Ee++){let ai=ee[Ee];w.format!==vs?ut!==null?Nt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ee,0,0,ai.width,ai.height,ut,ai.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ee,ct,ai.width,ai.height,0,ai.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ee,0,0,ai.width,ai.height,ut,ot,ai.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ee,ct,ai.width,ai.height,0,ut,ot,ai.data)}}}else{if(ee=w.mipmaps,Nt&&re){ee.length>0&&Ut++;let _t=Gt(tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,ct,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(L){Nt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,tt[_t].width,tt[_t].height,ut,ot,tt[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ct,tt[_t].width,tt[_t].height,0,ut,ot,tt[_t].data);for(let Ee=0;Ee<ee.length;Ee++){let Xs=ee[Ee].image[_t].image;Nt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ee+1,0,0,Xs.width,Xs.height,ut,ot,Xs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ee+1,ct,Xs.width,Xs.height,0,ut,ot,Xs.data)}}else{Nt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ut,ot,tt[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ct,ut,ot,tt[_t]);for(let Ee=0;Ee<ee.length;Ee++){let ai=ee[Ee];Nt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ee+1,0,0,ut,ot,ai.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ee+1,ct,ut,ot,ai.image[_t])}}}x(w)&&w.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),lt.__version=it.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function te(A,w,W,nt,it,lt){let pt=r.convert(W.format,W.colorSpace),j=r.convert(W.type),Q=S(W.internalFormat,pt,j,W.normalized,W.colorSpace),ht=i.get(w),L=i.get(W);if(L.__renderTarget=w,!ht.__hasExternalTextures){let tt=Math.max(1,w.width>>lt),K=Math.max(1,w.height>>lt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,lt,Q,tt,K,w.depth,0,pt,j,null):e.texImage2D(it,lt,Q,tt,K,0,pt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),at(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,it,L.__webglTexture,0,Te(w)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,it,L.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Li(A,w,W){if(n.bindRenderbuffer(n.RENDERBUFFER,A),w.depthBuffer){let nt=w.depthTexture,it=nt&&nt.isDepthTexture?nt.type:null,lt=v(w.stencilBuffer,it),pt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;at(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(w),lt,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(w),lt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,lt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,A)}else{let nt=w.textures;for(let it=0;it<nt.length;it++){let lt=nt[it],pt=r.convert(lt.format,lt.colorSpace),j=r.convert(lt.type),Q=S(lt.internalFormat,pt,j,lt.normalized,lt.colorSpace);at(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(w),Q,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(w),Q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Q,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(A,w,W){let nt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(w.depthTexture);it.__renderTarget=w;let lt=nt?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||lt.width!==w.width||lt.height!==w.height)&&(lt.width=w.width,lt.height=w.height,w.depthTexture.needsUpdate=!0),nt?yt(w.depthTexture,0):vt(w.depthTexture,0);let pt=it.__webglTexture,j=Te(w),Q=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ht=w.depthTexture.format===$s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Hs)at(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,Q,pt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ht,Q,pt,0);else if(w.depthTexture.format===$s)at(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,Q,pt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ht,Q,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ni(A){let w=i.get(A),W=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),nt){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,nt.removeEventListener("dispose",it)};nt.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=nt}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)He(w.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?He(w.__webglFramebuffer[0],A,0):He(w.__webglFramebuffer,A,0);else if(W){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]===void 0)w.__webglDepthbuffer[nt]=n.createRenderbuffer(),Li(w.__webglDepthbuffer[nt],A,!1);else{let it=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Li(w.__webglDepthbuffer,A,!1);else{let it=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function di(A,w,W){let nt=i.get(A);w!==void 0&&te(nt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&ni(A)}function ri(A){let w=A.texture,W=i.get(A),nt=i.get(w);A.addEventListener("dispose",k),C(A);let it=A.textures,lt=A.isWebGLCubeRenderTarget===!0,pt=it.length>1;if(pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=w.version,a.memory.textures++),lt){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<w.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=n.createFramebuffer()}else W.__webglFramebuffer[j]=n.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)W.__webglFramebuffer[j]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(pt)for(let j=0,Q=it.length;j<Q;j++){let ht=i.get(it[j]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&at(A)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){let Q=it[j];W.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let ht=r.convert(Q.format,Q.colorSpace),L=r.convert(Q.type),tt=S(Q.internalFormat,ht,L,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),K=Te(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,tt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,W.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Li(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),ye(n.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)te(W.__webglFramebuffer[j][Q],A,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else te(W.__webglFramebuffer[j],A,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);x(w)?_(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let j=0,Q=it.length;j<Q;j++){let ht=it[j],L=i.get(ht),tt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(tt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,L.__webglTexture),ye(tt,ht),te(W.__webglFramebuffer,A,ht,n.COLOR_ATTACHMENT0+j,tt,0),x(ht)&&_(tt)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,nt.__webglTexture),ye(j,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)te(W.__webglFramebuffer[Q],A,w,n.COLOR_ATTACHMENT0,j,Q);else te(W.__webglFramebuffer,A,w,n.COLOR_ATTACHMENT0,j,0);x(w)?_(j):w.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ni(A)}function F(A){let w=A.textures;for(let W=0,nt=w.length;W<nt;W++){let it=w[W];if(x(it)&&it.mipmapsAutoUpdate===!0){let lt=M(A),pt=i.get(it).__webglTexture;e.bindTexture(lt,pt),_(lt),e.unbindTexture()}}}let yi=[];function fe(A){if(A.samples>0){if(at(A)===!1){let w=A.textures,W=A.width,nt=A.height,it=n.COLOR_BUFFER_BIT,lt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=i.get(A),j=w.length>1;if(j)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pt.__webglColorRenderbuffer[ht]);let L=i.get(w[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,W,nt,0,0,W,nt,it,n.NEAREST),l===!0&&(yi.length=0,yi.push(n.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&yi.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,pt.__webglColorRenderbuffer[ht]);let L=i.get(w[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,L,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let w=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Te(A){return Math.min(s.maxSamples,A.samples)}function at(A){let w=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ke(A){let w=a.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function kt(A,w){let W=A.colorSpace,nt=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==Dn&&W!==qs&&(he.getTransfer(W)===Me?(nt!==vs||it!==Ji)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",W)),w}function Gt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=Y,this.getTextureUnits=et,this.setTextureUnits=gt,this.setTexture2D=vt,this.setTexture2DArray=Et,this.setTexture3D=Bt,this.setTextureCube=yt,this.rebindTextures=di,this.setupRenderTarget=ri,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ni,this.setupFrameBufferTexture=te,this.useMultisampledRTT=at,this.dispose=P}function uy(n,t){function e(i,s=qs){let r,a=he.getTransfer(s);if(i===Ji)return n.UNSIGNED_BYTE;if(i===ml)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vh)return n.BYTE;if(i===Wh)return n.SHORT;if(i===Cr)return n.UNSIGNED_SHORT;if(i===pl)return n.INT;if(i===ms)return n.UNSIGNED_INT;if(i===gs)return n.FLOAT;if(i===ji)return n.HALF_FLOAT;if(i===Xh)return n.ALPHA;if(i===Yh)return n.RGB;if(i===vs)return n.RGBA;if(i===Hs)return n.DEPTH_COMPONENT;if(i===$s)return n.DEPTH_STENCIL;if(i===Kh)return n.RED;if(i===vl)return n.RED_INTEGER;if(i===dn)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===yl)return n.RGBA_INTEGER;if(i===xa||i===ya||i===_a||i===ba)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===bl||i===Sl||i===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wl||i===El||i===Tl||i===Al||i===Rl||i===Sa||i===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wl||i===El)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Al)return r.COMPRESSED_R11_EAC;if(i===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Sa)return r.COMPRESSED_RG11_EAC;if(i===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Ol||i===kl||i===Ul||i===Fl||i===Bl||i===zl||i===Hl||i===Gl||i===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Il)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ol)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===$l||i===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wl)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xl||i===Yl||i===Ma||i===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ai({vertexShader:dy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gi(new Qe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends ws{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new mu,m={},b=e.getContextAttributes(),x=null,_=null,M=[],S=[],v=new $t,E=null,C=null,R=new Oi;R.viewport=new ge;let D=new Oi;D.viewport=new ge;let k=[R,D],z=new hl,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let vt=M[J];return vt===void 0&&(vt=new Sr,M[J]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(J){let vt=M[J];return vt===void 0&&(vt=new Sr,M[J]=vt),vt.getGripSpace()},this.getHand=function(J){let vt=M[J];return vt===void 0&&(vt=new Sr,M[J]=vt),vt.getHandSpace()};function O(J){let vt=S.indexOf(J.inputSource);if(vt===-1)return;let Et=M[vt];Et!==void 0&&(Et.update(J.inputSource,J.frame,c||a),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<M.length;J++){let vt=S[J];vt!==null&&(S[J]=null,M[J].disconnect(vt))}I=null,P=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(x),f=null,d=null,u=null,s=null,_=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),b.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Bt=null,yt=null;b.depth&&(yt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?$s:Hs,Bt=b.stencil?Gn:ms);let Yt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ei(d.textureWidth,d.textureHeight,{format:vs,type:Ji,depthTexture:new Gs(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ei(f.framebufferWidth,f.framebufferHeight,{format:vs,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(J){for(let vt=0;vt<J.removed.length;vt++){let Et=J.removed[vt],Bt=S.indexOf(Et);Bt>=0&&(S[Bt]=null,M[Bt].disconnect(Et))}for(let vt=0;vt<J.added.length;vt++){let Et=J.added[vt],Bt=S.indexOf(Et);if(Bt===-1){for(let Yt=0;Yt<M.length;Yt++)if(Yt>=S.length){S.push(Et),Bt=Yt;break}else if(S[Yt]===null){S[Yt]=Et,Bt=Yt;break}if(Bt===-1)break}let yt=M[Bt];yt&&yt.connect(Et)}}function q(J,vt){vt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(vt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let vt=J.near,Et=J.far;g.texture!==null&&(g.depthNear>0&&(vt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),z.near=D.near=R.near=vt,z.far=D.far=R.far=Et,(I!==z.near||P!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,P=z.far),z.layers.mask=J.layers.mask|6,R.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;let Bt=J.parent,yt=z.cameras;q(z,Bt);for(let Yt=0;Yt<yt.length;Yt++)q(yt[Yt],Bt);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),Y(J,z,Bt)};function Y(J,vt,Et){Et===null?J.matrix.copy(vt.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(vt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(vt.projectionMatrix),J.projectionMatrixInverse.copy(vt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Go*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(J){return m[J]};let et=null;function gt(J,vt){if(h=vt.getViewerPose(c||a),p=vt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Bt=!1;Et.length!==z.cameras.length&&(z.cameras.length=0,Bt=!0);for(let zt=0;zt<Et.length;zt++){let ye=Et[zt],ve=null;if(f!==null)ve=f.getViewport(ye);else{let At=u.getViewSubImage(d,ye);ve=At.viewport,zt===0&&(t.setRenderTargetTextures(_,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(_))}let ne=k[zt];ne===void 0&&(ne=new Oi,ne.layers.enable(zt),ne.viewport=new ge,k[zt]=ne),ne.matrix.fromArray(ye.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ye.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ve.x,ve.y,ve.width,ve.height),zt===0&&(z.matrix.copy(ne.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Bt===!0&&z.cameras.push(ne)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let zt=u.getDepthInformation(Et[0]);zt&&zt.isValid&&zt.texture&&g.init(zt,s.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let zt=0;zt<Et.length;zt++){let ye=Et[zt].camera;if(ye){let ve=m[ye];ve||(ve=new ha,m[ye]=ve);let ne=u.getCameraImage(ye);ve.sourceTexture=ne}}}}for(let Et=0;Et<M.length;Et++){let Bt=S[Et],yt=M[Et];Bt!==null&&yt!==void 0&&yt.update(Bt,vt,c||a)}et&&et(J,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),p=null}let Lt=new rp;Lt.setAnimationLoop(gt),this.setAnimationLoop=function(J){et=J},this.dispose=function(){}}},py=new De,mp=new qt;mp.set(-1,0,0,0,1,0,0,0,1);function my(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,su(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,x,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,x):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ti&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ti&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),x=b.envMap,_=b.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(_)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(mp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ti&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gy(n,t,e,i){let s={},r={};function a(b,x){let _=x.program;i.uniformBlockBinding(b,_,s[b.id])}function o(b,x){let _=s[b.id];_===void 0&&(p(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",g));let M=x.program;i.updateUBOMapping(b,M);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let x=n.createBuffer(),_=b.__size,M=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,_,M),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(b){let x=s[b.id],_=b.uniforms,M=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,v=_.length;S<v;S++){let E=_[S];if(Array.isArray(E))for(let C=0,R=E.length;C<R;C++)h(E[C],S,C,M);else h(E,S,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,x,_,M){if(d(b,x,_,M)===!0){let S=b.__offset,v=b.value;if(Array.isArray(v)){let E=0;for(let C=0;C<v.length;C++){let R=v[C],D=y(R,!0);u(R,b.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,b.__data)}}function u(b,x,_){typeof b=="number"||typeof b=="boolean"?x[_]=b:b.isMatrix3?(x[_]=b.elements[0],x[_+1]=b.elements[1],x[_+2]=b.elements[2],x[_+3]=0,x[_+4]=b.elements[3],x[_+5]=b.elements[4],x[_+6]=b.elements[5],x[_+7]=0,x[_+8]=b.elements[6],x[_+9]=b.elements[7],x[_+10]=b.elements[8],x[_+11]=0):ArrayBuffer.isView(b)?x.set(b.subarray(0,x.length-_),_):b.toArray(x,_)}function d(b,x,_,M){let S=b.value,v=x+"_"+_;if(Array.isArray(S)){M[v]===void 0&&(M[v]=[]);let E=M[v],C=!1;for(let R=0;R<S.length;R++)f(S[R],E,R)===!0&&(C=!0);return C}return f(S,M,v)}function f(b,x,_){if(x[_]===void 0)return typeof b=="number"||typeof b=="boolean"?x[_]=b:ArrayBuffer.isView(b)?x[_]=b.slice():x[_]=b.clone(),!0;{let M=x[_];if(typeof b=="number"||typeof b=="boolean"){if(M!==b)return x[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(M.equals(b)===!1)return M.copy(b),!0}}return!1}function p(b){let x=b.uniforms,_=0,M=16;for(let v=0,E=x.length;v<E;v++){let C=Array.isArray(x[v])?x[v]:[x[v]];for(let R=0,D=C.length;R<D;R++){let k=C[R],z=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(x[v])||Array.isArray(k.value),P=_;for(let G=0,Z=z.length;G<Z;G++){let q=z[G],Y=y(q,I),et=_%M,gt=et%Y.boundary,Lt=et+gt;_+=gt,Lt!==0&&M-Lt<Y.storage&&(_+=M-Lt),G===0&&(P=_),_+=Y.storage}let O=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new O((_-P)/Float32Array.BYTES_PER_ELEMENT),k.__offset=P}}let S=_%M;return S>0&&(_+=M-S),b.__size=_,b.__cache={},this}function y(b,x){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",b),x===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(b){let x=b.target;x.removeEventListener("dispose",g),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),As=null;function xy(){return As===null&&(As=new Yo(vy,16,16,dn,ji),As.name="DFG_LUT",As.minFilter=hi,As.magFilter=hi,As.wrapS=Ms,As.wrapT=Ms,As.generateMipmaps=!1,As.needsUpdate=!0),As}var Ql=class{constructor(t={}){let{canvas:e=Cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ji}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=f,g=new Set([yl,xl,vl]),m=new Set([Ji,ms,Cr,Gn,ml,gl]),b=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,S=null,v=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,k=null,z=null,I=null,P=null;this._outputColorSpace=Ki;let O=0,G=0,Z=null,q=-1,Y=null,et=new ge,gt=new ge,Lt=null,J=new dt(0),vt=0,Et=e.width,Bt=e.height,yt=1,Yt=null,ze=null,zt=new ge(0,0,Et,Bt),ye=new ge(0,0,Et,Bt),ve=!1,ne=new kn,At=new Ko,oe=!1,Dt=!1,te=new De,Li=new B,He=new ge,ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},di=!1;function ri(){return Z===null?yt:1}let F=i;function yi(T,N){return e.getContext(T,N)}let fe,Te,at,ke,kt,Gt,A,w,W,nt,it,lt,pt,j,Q,ht,L,tt,K,ut,ot,ct,Nt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",_t,!1),F===null){let N="webgl2";if(F=yi(N,T),F===null)throw yi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(T){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Wt("WebGLRenderer: "+T.message),T}function re(){fe=new Cv(F),fe.init(),ot=new uy(F,fe),Te=new xv(F,fe,t,ot),at=new cy(F,fe),Te.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),z=F.createFramebuffer(),I=F.createFramebuffer(),P=F.createFramebuffer(),ke=new Lv(F),kt=new Kx,Gt=new hy(F,fe,at,kt,Te,ot,ke),A=new Rv(R),w=new Nm(F),ct=new gv(F,w),W=new Pv(F,w,ke,ct),nt=new Nv(F,W,w,ct,ke),tt=new Dv(F,Te,Gt),Q=new yv(kt),it=new Yx(R,A,fe,Te,ct,Q),lt=new my(R,kt),pt=new Jx,j=new sy(fe),L=new mv(R,A,at,nt,p,l),ht=new ly(R,nt,Te),Nt=new gy(F,ke,Te,at),K=new vv(F,fe,ke),ut=new Iv(F,fe,ke),ke.programs=it.programs,R.capabilities=Te,R.extensions=fe,R.properties=kt,R.renderLists=pt,R.shadowMap=ht,R.state=at,R.info=ke}y!==Ji&&(C=new kv(y,e.width,e.height,o,s,r));let rt=new gu(R,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(T){T!==void 0&&(yt=T,this.setSize(Et,Bt,!1))},this.getSize=function(T){return T.set(Et,Bt)},this.setSize=function(T,N,X=!0){if(rt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=T,Bt=N,e.width=Math.floor(T*yt),e.height=Math.floor(N*yt),X===!0&&(e.style.width=T+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Et*yt,Bt*yt).floor()},this.setDrawingBufferSize=function(T,N,X){Et=T,Bt=N,yt=X,e.width=Math.floor(T*X),e.height=Math.floor(N*X),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(y===Ji){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(et)},this.getViewport=function(T){return T.copy(zt)},this.setViewport=function(T,N,X,V){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,N,X,V),at.viewport(et.copy(zt).multiplyScalar(ri()).round())},this.getScissor=function(T){return T.copy(ye)},this.setScissor=function(T,N,X,V){T.isVector4?ye.set(T.x,T.y,T.z,T.w):ye.set(T,N,X,V),at.scissor(gt.copy(ye).multiplyScalar(ri()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(T){at.setScissorTest(ve=T)},this.setOpaqueSort=function(T){Yt=T},this.setTransparentSort=function(T){ze=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,X=!0){let V=0;if(T){let $=!1;if(Z!==null){let mt=Z.texture.format;$=g.has(mt)}if($){let mt=Z.texture.type,Rt=m.has(mt),ft=L.getClearColor(),St=L.getClearAlpha(),It=ft.r,Kt=ft.g,le=ft.b;Rt?(b[0]=It,b[1]=Kt,b[2]=le,b[3]=St,F.clearBufferuiv(F.COLOR,0,b)):(x[0]=It,x[1]=Kt,x[2]=le,x[3]=St,F.clearBufferiv(F.COLOR,0,x))}else V|=F.COLOR_BUFFER_BIT}N&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),L.dispose(),pt.dispose(),j.dispose(),Gt.dispose(),kt.dispose(),A.dispose(),nt.dispose(),W.dispose(),ct.dispose(),Nt.dispose(),it.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Xu),rt.removeEventListener("sessionend",Yu),mn.stop()};function Ut(T){T.preventDefault(),eu("WebGLRenderer: Context Lost."),D=!0}function ee(){eu("WebGLRenderer: Context Restored."),D=!1;let T=ke.autoReset,N=ht.enabled,X=ht.autoUpdate,V=ht.needsUpdate,$=ht.type;re(),ke.autoReset=T,ht.enabled=N,ht.autoUpdate=X,ht.needsUpdate=V,ht.type=$}function _t(T){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ee(T){let N=T.target;N.removeEventListener("dispose",Ee),ai(N)}function ai(T){Xs(T),kt.remove(T)}function Xs(T){let N=kt.get(T).programs;N!==void 0&&(N.forEach(function(X){it.releaseProgram(X)}),T.isShaderMaterial&&it.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,X,V,$,mt){N===null&&(N=ni);let Rt=$.isMesh&&$.matrixWorld.determinantAffine()<0,ft=_0(T,N,X,V,$);at.setMaterial(V,Rt);let St=X.index,It=1;if(V.wireframe===!0){if(St=W.getWireframeAttribute(X),St===void 0)return;It=2}let Kt=X.drawRange,le=X.attributes.position,Ct=Kt.start*It,ce=(Kt.start+Kt.count)*It;mt!==null&&(Ct=Math.max(Ct,mt.start*It),ce=Math.min(ce,(mt.start+mt.count)*It)),St!==null?(Ct=Math.max(Ct,0),ce=Math.min(ce,St.count)):le!=null&&(Ct=Math.max(Ct,0),ce=Math.min(ce,le.count));let $e=ce-Ct;if($e<0||$e===1/0)return;ct.setup($,V,ft,X,St);let Ie,Ce=K;if(St!==null&&(Ie=w.get(St),Ce=ut,Ce.setIndex(Ie)),$.isMesh)V.wireframe===!0?(at.setLineWidth(V.wireframeLinewidth*ri()),Ce.setMode(F.LINES)):Ce.setMode(F.TRIANGLES);else if($.isLine){let _i=V.linewidth;_i===void 0&&(_i=1),at.setLineWidth(_i*ri()),$.isLineSegments?Ce.setMode(F.LINES):$.isLineLoop?Ce.setMode(F.LINE_LOOP):Ce.setMode(F.LINE_STRIP)}else $.isPoints?Ce.setMode(F.POINTS):$.isSprite&&Ce.setMode(F.TRIANGLES);if($.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Ce.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let _i=$._multiDrawStarts,Pt=$._multiDrawCounts,Di=$._multiDrawCount,_e=St?w.get(St).bytesPerElement:1,gn=kt.get(V).currentProgram.getUniforms();for(let bi=0;bi<Di;bi++)gn.setValue(F,"_gl_DrawID",bi),Ce.render(_i[bi]/_e,Pt[bi])}else if($.isInstancedMesh)Ce.renderInstances(Ct,$e,$.count);else if(X.isInstancedBufferGeometry){let _i=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Pt=Math.min(X.instanceCount,_i);Ce.renderInstances(Ct,$e,Pt)}else Ce.render(Ct,$e)};function qu(T,N,X,V){k!==null&&T.isNodeMaterial&&k.setObject(V,T),oe===!0&&Q.setState(T,X,!1),T.transparent===!0&&T.side===xe&&T.forceSinglePass===!1?(T.side=ti,T.needsUpdate=!0,Gr(T,N,V),T.side=Ui,T.needsUpdate=!0,Gr(T,N,V),T.side=xe):Gr(T,N,V)}this.compile=function(T,N,X=null){X===null&&(X=T),k!==null&&k.renderStart(T,N,X),S=j.get(X),S.init(N),E.push(S),X.traverseVisible(function($){$.isLight&&$.layers.test(N.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),T!==X&&T.traverseVisible(function($){$.isLight&&$.layers.test(N.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Dt=this.localClippingEnabled,oe=Q.init(this.clippingPlanes,Dt),oe===!0&&Q.setGlobalState(this.clippingPlanes,N),k!==null&&ht.render(S.state.shadowsArray,X,N);let V=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let mt=$.material;if(mt)if(Array.isArray(mt))for(let Rt=0;Rt<mt.length;Rt++){let ft=mt[Rt];qu(ft,X,N,$),V.add(ft)}else qu(mt,X,N,$),V.add(mt)}),S=E.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(T,N,X=null){let V=this.compile(T,N,X);return new Promise($=>{function mt(){if(V.forEach(function(Rt){let St=kt.get(Rt).currentProgram;(St===void 0||St.isReady())&&V.delete(Rt)}),V.size===0){$(T);return}setTimeout(mt,10)}fe.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Bc=null;function x0(T){Bc&&Bc(T)}function Xu(){mn.stop()}function Yu(){mn.start()}let mn=new rp;mn.setAnimationLoop(x0),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(T){Bc=T,rt.setAnimationLoop(T),T===null?mn.stop():mn.start()},rt.addEventListener("sessionstart",Xu),rt.addEventListener("sessionend",Yu),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(T,N);let X=rt.enabled===!0&&rt.isPresenting===!0,V=C!==null&&(Z===null||X)&&C.begin(R,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,N,Z),S=j.get(T,E.length),S.init(N),S.state.textureUnits=Gt.getTextureUnits(),E.push(S),te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?At.setFromArrayCamera(N):ne.setFromProjectionMatrix(te,ss,N.reversedDepth),Dt=this.localClippingEnabled,oe=Q.init(this.clippingPlanes,Dt),M=pt.get(T,v.length),M.init(),v.push(M),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&zc(Rt,N,-1/0,R.sortObjects)}zc(T,N,0,R.sortObjects),M.finish(),k!==null&&k.updateLights(S.state.lightsArray),R.sortObjects===!0&&M.sort(Yt,ze),di=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,di&&L.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Q.beginShadows();let $=S.state.shadowsArray;if(ht.render($,T,N),oe===!0&&Q.endShadows(),(V&&C.hasRenderPass())===!1){let Rt=M.opaque,ft=M.transmissive;if(S.setupLights(),N.isArrayCamera){let St=N.cameras;if(ft.length>0)for(let It=0,Kt=St.length;It<Kt;It++){let le=St[It];Zu(Rt,ft,T,le)}di&&L.render(T);for(let It=0,Kt=St.length;It<Kt;It++){let le=St[It];Ku(M,T,le,le.viewport)}}else ft.length>0&&Zu(Rt,ft,T,N),di&&L.render(T),Ku(M,T,N)}Z!==null&&G===0&&(Gt.updateMultisampleRenderTarget(Z),Gt.updateRenderTargetMipmap(Z)),V&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,N),ct.resetDefaultState(),q=-1,Y=null,E.pop(),E.length>0?(S=E[E.length-1],Gt.setTextureUnits(S.state.textureUnits),oe===!0&&Q.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,k!==null&&k.renderEnd()};function zc(T,N,X,V){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Rt=N.isArrayCamera?At:ne;if(!T.frustumCulled||T.intersectsFrustum(Rt)){V&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(te);let ft=nt.update(T),St=T.material;St.visible&&M.push(T,ft,St,X,He.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Rt=N.isArrayCamera?At:ne;if(!T.frustumCulled||T.intersectsFrustum(Rt)){let ft=nt.update(T),St=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),He.copy(ft.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(te)),Array.isArray(St)){let It=ft.groups;for(let Kt=0,le=It.length;Kt<le;Kt++){let Ct=It[Kt],ce=St[Ct.materialIndex];ce&&ce.visible&&M.push(T,ft,ce,X,He.z,Ct,N)}}else St.visible&&M.push(T,ft,St,X,He.z,null,N)}}}let mt=T.children;for(let Rt=0,ft=mt.length;Rt<ft;Rt++)zc(mt[Rt],N,X,V)}function Ku(T,N,X,V){let{opaque:$,transmissive:mt,transparent:Rt}=T;S.setupLightsView(X),oe===!0&&Q.setGlobalState(R.clippingPlanes,X),V&&at.viewport(et.copy(V)),$.length>0&&Xa($,N,X),mt.length>0&&Xa(mt,N,X),Rt.length>0&&Xa(Rt,N,X),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Zu(T,N,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Ct=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Ei(1,1,{generateMipmaps:!0,type:Ct?ji:Ji,minFilter:Ws,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let mt=S.state.transmissionRenderTarget[V.id],Rt=V.viewport||et;mt.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),St=R.getActiveCubeFace(),It=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(J),vt=R.getClearAlpha(),vt<1&&R.setClearColor(16777215,.5),R.clear(),di&&L.render(X);let Kt=R.toneMapping;R.toneMapping=Ts;let le=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),oe===!0&&Q.setGlobalState(R.clippingPlanes,V),Xa(T,X,V),Gt.updateMultisampleRenderTarget(mt),Gt.updateRenderTargetMipmap(mt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ce=0,$e=N.length;ce<$e;ce++){let Ie=N[ce],{object:Ce,geometry:_i,material:Pt,group:Di}=Ie;if(Pt.side===xe&&Ce.layers.test(V.layers)){let _e=Pt.side;Pt.side=ti,Pt.needsUpdate=!0,Ju(Ce,X,V,_i,Pt,Di),Pt.side=_e,Pt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Gt.updateMultisampleRenderTarget(mt),Gt.updateRenderTargetMipmap(mt))}R.setRenderTarget(ft,St,It),R.setClearColor(J,vt),le!==void 0&&(V.viewport=le),R.toneMapping=Kt}function Xa(T,N,X){let V=N.isScene===!0?N.overrideMaterial:null;for(let $=0,mt=T.length;$<mt;$++){let Rt=T[$],{object:ft,geometry:St,group:It}=Rt,Kt=Rt.material;Kt.allowOverride===!0&&V!==null&&(Kt=V),ft.layers.test(X.layers)&&Ju(ft,N,X,St,Kt,It)}}function Ju(T,N,X,V,$,mt){k!==null&&$.isNodeMaterial&&k.setObject(T,$),T.onBeforeRender(R,N,X,V,$,mt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(R,N,X,V,T,mt),$.transparent===!0&&$.side===xe&&$.forceSinglePass===!1?($.side=ti,$.needsUpdate=!0,R.renderBufferDirect(X,N,V,$,T,mt),$.side=Ui,$.needsUpdate=!0,R.renderBufferDirect(X,N,V,$,T,mt),$.side=xe):R.renderBufferDirect(X,N,V,$,T,mt),T.onAfterRender(R,N,X,V,$,mt)}function ju(T){let N=0;for(let X of T)X.texture!==null&&N++;return N}function Gr(T,N,X){N.isScene!==!0&&(N=ni);let V=kt.get(T),$=S.state.lights,mt=S.state.shadowsArray,Rt=$.state.version,ft=it.getParameters(T,$.state,mt,N,X,S.state.lightProbeGridArray),St=it.getProgramCacheKey(ft),It=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let Kt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=A.get(T.envMap||V.environment,Kt),V.envMapRotation=V.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,It===void 0&&(T.addEventListener("dispose",Ee),It=new Map,V.programs=It,V.programVariants=new Map);let le=It.get(St);if(le!==void 0){if(V.currentProgram===le&&V.lightsStateVersion===Rt)return td(T,ft),le}else ft.uniforms=it.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,X,ft),T.onBeforeCompile(ft,R),le=it.acquireProgram(ft,St),It.set(St,le),V.uniforms=ft.uniforms;let Ct=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=Q.uniform),td(T,ft),V.needsLights=S0(T),V.lightsStateVersion=Rt,V.needsLights&&(Ct.ambientLightColor.value=$.state.ambient,Ct.lightProbe.value=$.state.probe,Ct.sunLights.value=$.state.sun,Ct.sunLightShadows.value=$.state.sunShadow,Ct.directionalLights.value=$.state.directional,Ct.directionalLightShadows.value=$.state.directionalShadow,Ct.spotLights.value=$.state.spot,Ct.spotLightShadows.value=$.state.spotShadow,Ct.rectAreaLights.value=$.state.rectArea,Ct.ltc_1.value=$.state.rectAreaLTC1,Ct.ltc_2.value=$.state.rectAreaLTC2,Ct.pointLights.value=$.state.point,Ct.pointLightShadows.value=$.state.pointShadow,Ct.hemisphereLights.value=$.state.hemi,Ct.sunShadowMatrix.value=$.state.sunShadowMatrix,Ct.sunShadowCascade.value=$.state.sunShadowCascade,Ct.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ct.spotLightMatrix.value=$.state.spotLightMatrix,Ct.spotLightMap.value=$.state.spotLightMap,Ct.pointShadowMatrix.value=$.state.pointShadowMatrix),V.numLightProbeGrids=ju(S.state.lightProbeGridArray),V.currentProgram=le,V.uniformsList=null,le}function y0(T,N,X,V,$){let mt=kt.get(T),Rt=mt.currentProgram.id+","+V+","+$,ft=mt.programVariants.get(Rt);return ft===void 0?(ft=Gr(T,N,X),mt.programVariants.set(Rt,ft)):(mt.currentProgram=ft,mt.uniformsList=null,mt.outputColorSpace=V,mt.toneMapping=$),ft}function Qu(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Pr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function td(T,N){let X=kt.get(T);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function _0(T,N,X,V,$){N.isScene!==!0&&(N=ni),Gt.resetTextureUnits();let mt=N.fog,Rt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,ft=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:he.workingColorSpace,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,It=A.get(V.envMap||Rt,St),Kt=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,le=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ct=!!X.morphAttributes.position,ce=!!X.morphAttributes.normal,$e=!!X.morphAttributes.color,Ie=Ts;V.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ie=R.toneMapping);let Ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_i=Ce!==void 0?Ce.length:0,Pt=kt.get(V),Di=S.state.lights;if(oe===!0&&(Dt===!0||T!==Y)){let Fe=T===Y&&V.id===q;Q.setState(V,T,Fe)}let _e=!1,gn=!1;V.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Di.state.version||$.isBatchedMesh&&Pt.batching===!1||!$.isBatchedMesh&&Pt.batching===!0||$.isBatchedMesh&&Pt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Pt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Pt.instancing===!1||!$.isInstancedMesh&&Pt.instancing===!0||$.isSkinnedMesh&&Pt.skinning===!1||!$.isSkinnedMesh&&Pt.skinning===!0||$.isInstancedMesh&&Pt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Pt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Pt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Pt.instancingMorph===!1&&$.morphTexture!==null||Pt.envMap!==It||V.fog===!0&&Pt.fog!==mt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Q.numPlanes||Pt.numIntersection!==Q.numIntersection)||Pt.vertexAlphas!==Kt||Pt.vertexTangents!==le||Pt.morphTargets!==Ct||Pt.morphNormals!==ce||Pt.morphColors!==$e||Pt.morphTargetsCount!==_i||Pt.numLightProbeGrids!==ju(S.state.lightProbeGridArray)?_e=!0:(Pt.outputColorSpace!==ft||Pt.toneMapping!==Ie)&&(gn=!0):(_e=!0,Pt.__version=V.version);let bi=Pt.currentProgram;(_e===!0||gn===!0)&&(bi=gn===!0?y0(V,N,$,ft,Ie):Gr(V,N,$),k&&V.isNodeMaterial&&k.onUpdateProgram(V,bi,Pt));let Ya=!1,Ys=!1,vn=!1,pe=bi.getUniforms(),fi=Pt.uniforms;if(at.useProgram(bi.program)&&(Ya=!0,Ys=!0,vn=!0),V.id!==q&&(q=V.id,Ys=!0),Ya||Y!==T){at.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),pe.setValue(F,"projectionMatrix",T.projectionMatrix),pe.setValue(F,"viewMatrix",T.matrixWorldInverse);let oi=pe.map.cameraPosition;oi!==void 0&&oi.setValue(F,Li.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&pe.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pe.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,Ys=!0,vn=!0)}if(Pt.needsLights&&(Di.state.sunShadowMap.length>0&&pe.setValue(F,"sunShadowMap",Di.state.sunShadowMap,Gt),Di.state.directionalShadowMap.length>0&&pe.setValue(F,"directionalShadowMap",Di.state.directionalShadowMap,Gt),Di.state.spotShadowMap.length>0&&pe.setValue(F,"spotShadowMap",Di.state.spotShadowMap,Gt),Di.state.pointShadowMap.length>0&&pe.setValue(F,"pointShadowMap",Di.state.pointShadowMap,Gt)),$.isSkinnedMesh){pe.setOptional(F,$,"bindMatrix"),pe.setOptional(F,$,"bindMatrixInverse");let Fe=$.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),pe.setValue(F,"boneTexture",Fe.boneTexture,Gt))}$.isBatchedMesh&&(pe.setOptional(F,$,"batchingTexture"),pe.setValue(F,"batchingTexture",$._matricesTexture,Gt),pe.setOptional(F,$,"batchingIdTexture"),pe.setValue(F,"batchingIdTexture",$._indirectTexture,Gt),pe.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&pe.setValue(F,"batchingColorTexture",$._colorsTexture,Gt));let os=X.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&tt.update($,X,bi),(Ys||Pt.receiveShadow!==$.receiveShadow)&&(Pt.receiveShadow=$.receiveShadow,pe.setValue(F,"receiveShadow",$.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(fi.envMapIntensity.value=N.environmentIntensity),fi.dfgLUT!==void 0&&(fi.dfgLUT.value=xy()),Ys){if(pe.setValue(F,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&b0(fi,vn),mt&&V.fog===!0&&lt.refreshFogUniforms(fi,mt),lt.refreshMaterialUniforms(fi,V,yt,Bt,S.state.transmissionRenderTarget[T.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Fe=_,oi=0;for(let Ls of S.state.lightProbeGridArray)Ls.texture!==null&&(Fe.textures[oi]=Ls.texture,Fe.min[oi]=Ls.boundingBox.min,Fe.max[oi]=Ls.boundingBox.max,Fe.resolution[oi]=Ls.resolution,oi++);for(let Ls in Fe)Fe[Ls].length=oi;fi.probesSH.value=Fe.textures,fi.probesMin.value=Fe.min,fi.probesMax.value=Fe.max,fi.probesResolution.value=Fe.resolution}Pr.upload(F,Qu(Pt),fi,Gt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Pr.upload(F,Qu(Pt),fi,Gt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pe.setValue(F,"center",$.center),pe.setValue(F,"modelViewMatrix",$.modelViewMatrix),pe.setValue(F,"normalMatrix",$.normalMatrix),pe.setValue(F,"modelMatrix",$.matrixWorld),V.uniformsGroups!==void 0){let Fe=V.uniformsGroups;for(let oi=0,Ls=Fe.length;oi<Ls;oi++){let id=Fe[oi];Nt.update(id,bi),Nt.bind(id,bi)}}return bi}function b0(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function S0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,N,X){let V=kt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),kt.get(T.texture).__webglTexture=N,kt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let X=kt.get(T);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,X=0){Z=T,O=N,G=X;let V=null,$=!1,mt=!1;if(T){let ft=kt.get(T);if(ft.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),et.copy(T.viewport),gt.copy(T.scissor),Lt=T.scissorTest,at.viewport(et),at.scissor(gt),at.setScissorTest(Lt),q=-1;return}else if(ft.__webglFramebuffer===void 0)Gt.setupRenderTarget(T);else if(ft.__hasExternalTextures)Gt.rebindTextures(T,kt.get(T.texture).__webglTexture,kt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Kt=T.depthTexture;if(ft.__boundDepthTexture!==Kt){if(Kt!==null&&kt.has(Kt)&&(T.width!==Kt.image.width||T.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(T)}}let St=T.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(mt=!0);let It=kt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(It[N])?V=It[N][X]:V=It[N],$=!0):T.samples>0&&Gt.useMultisampledRTT(T)===!1?V=kt.get(T).__webglMultisampledFramebuffer:Array.isArray(It)?V=It[X]:V=It,et.copy(T.viewport),gt.copy(T.scissor),Lt=T.scissorTest}else et.copy(zt).multiplyScalar(yt).floor(),gt.copy(ye).multiplyScalar(yt).floor(),Lt=ve;if(X!==0&&(V=z),at.bindFramebuffer(F.FRAMEBUFFER,V)&&at.drawBuffers(T,V),at.viewport(et),at.scissor(gt),at.setScissorTest(Lt),$){let ft=kt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,X)}else if(mt){let ft=N;for(let St=0;St<T.textures.length;St++){let It=kt.get(T.textures[St]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+St,It.__webglTexture,X,ft)}}else if(T!==null&&X!==0){let ft=kt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,X)}q=-1};function ed(T){let N=kt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Te.textureFormatReadable(T.format),N.__typeReadable=Te.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,X,V,$,mt,Rt,ft=0){if(!(T&&T.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt],Array.isArray(St)&&(St=St[0])),St){at.bindFramebuffer(F.FRAMEBUFFER,St);try{let It=T.textures[ft],Kt=It.format,le=It.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Ct=ed(It);if(Ct.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-V&&X>=0&&X<=T.height-$&&F.readPixels(N,X,V,$,ot.convert(Kt),ot.convert(le),mt)}finally{let It=Z!==null?kt.get(Z).__webglFramebuffer:null;at.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(T,N,X,V,$,mt,Rt,ft=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt],Array.isArray(St)&&(St=St[0])),St)if(N>=0&&N<=T.width-V&&X>=0&&X<=T.height-$){at.bindFramebuffer(F.FRAMEBUFFER,St);let It=T.textures[ft],Kt=It.format,le=It.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Ct=ed(It);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ce),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(N,X,V,$,ot.convert(Kt),ot.convert(le),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let $e=Z!==null?kt.get(Z).__webglFramebuffer:null;at.bindFramebuffer(F.FRAMEBUFFER,$e);let Ie=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await If(F,Ie,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ce),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ce),F.deleteSync(Ie),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,X=0){let V=Math.pow(2,-X),$=Math.floor(T.image.width*V),mt=Math.floor(T.image.height*V),Rt=N!==null?N.x:0,ft=N!==null?N.y:0;Gt.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Rt,ft,$,mt),at.unbindTexture()},this.copyTextureToTexture=function(T,N,X=null,V=null,$=0,mt=0){let Rt,ft,St,It,Kt,le,Ct,ce,$e,Ie=T.isCompressedTexture?T.mipmaps[mt]:T.image;if(X!==null)Rt=X.max.x-X.min.x,ft=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,Kt=X.min.y,le=X.isBox3?X.min.z:0;else{let pe=Math.pow(2,-$);Rt=Math.floor(Ie.width*pe),ft=Math.floor(Ie.height*pe),T.isDataArrayTexture?St=Ie.depth:T.isData3DTexture?St=Math.floor(Ie.depth*pe):St=1,It=0,Kt=0,le=0}V!==null?(Ct=V.x,ce=V.y,$e=V.z):(Ct=0,ce=0,$e=0);let Ce=ot.convert(N.format),_i=ot.convert(N.type),Pt;N.isData3DTexture?(Gt.setTexture3D(N,0),Pt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Gt.setTexture2DArray(N,0),Pt=F.TEXTURE_2D_ARRAY):(Gt.setTexture2D(N,0),Pt=F.TEXTURE_2D),at.activeTexture(F.TEXTURE0),at.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),at.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),at.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let Di=at.getParameter(F.UNPACK_ROW_LENGTH),_e=at.getParameter(F.UNPACK_IMAGE_HEIGHT),gn=at.getParameter(F.UNPACK_SKIP_PIXELS),bi=at.getParameter(F.UNPACK_SKIP_ROWS),Ya=at.getParameter(F.UNPACK_SKIP_IMAGES);at.pixelStorei(F.UNPACK_ROW_LENGTH,Ie.width),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ie.height),at.pixelStorei(F.UNPACK_SKIP_PIXELS,It),at.pixelStorei(F.UNPACK_SKIP_ROWS,Kt),at.pixelStorei(F.UNPACK_SKIP_IMAGES,le);let Ys=T.isDataArrayTexture||T.isData3DTexture,vn=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let pe=kt.get(T),fi=kt.get(N),os=kt.get(pe.__renderTarget),Fe=kt.get(fi.__renderTarget);at.bindFramebuffer(F.READ_FRAMEBUFFER,os.__webglFramebuffer),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let oi=0;oi<St;oi++)Ys&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(T).__webglTexture,$,le+oi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(N).__webglTexture,mt,$e+oi)),F.blitFramebuffer(It,Kt,It+Rt,Kt+ft,Ct,ce,Ct+Rt,ce+ft,F.DEPTH_BUFFER_BIT,F.NEAREST);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||kt.has(T)){let pe=kt.get(T),fi=kt.get(N);at.bindFramebuffer(F.READ_FRAMEBUFFER,I),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,P);for(let os=0;os<St;os++)Ys?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pe.__webglTexture,$,le+os):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pe.__webglTexture,$),vn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fi.__webglTexture,mt,$e+os):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fi.__webglTexture,mt),$!==0?F.blitFramebuffer(It,Kt,It+Rt,Kt+ft,Ct,ce,Ct+Rt,ce+ft,F.COLOR_BUFFER_BIT,F.NEAREST):vn?F.copyTexSubImage3D(Pt,mt,Ct,ce,$e+os,It,Kt,Rt,ft):F.copyTexSubImage2D(Pt,mt,Ct,ce,It,Kt,Rt,ft);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else vn?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Pt,mt,Ct,ce,$e,Rt,ft,St,Ce,_i,Ie.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Pt,mt,Ct,ce,$e,Rt,ft,St,Ce,Ie.data):F.texSubImage3D(Pt,mt,Ct,ce,$e,Rt,ft,St,Ce,_i,Ie):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,Ct,ce,Rt,ft,Ce,_i,Ie.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,Ct,ce,Ie.width,Ie.height,Ce,Ie.data):F.texSubImage2D(F.TEXTURE_2D,mt,Ct,ce,Rt,ft,Ce,_i,Ie);at.pixelStorei(F.UNPACK_ROW_LENGTH,Di),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_e),at.pixelStorei(F.UNPACK_SKIP_PIXELS,gn),at.pixelStorei(F.UNPACK_SKIP_ROWS,bi),at.pixelStorei(F.UNPACK_SKIP_IMAGES,Ya),mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Pt),at.unbindTexture()},this.initRenderTarget=function(T){kt.get(T).__webglFramebuffer===void 0&&Gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Gt.setTextureCube(T,0):T.isData3DTexture?Gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Gt.setTexture2DArray(T,0):Gt.setTexture2D(T,0),at.unbindTexture()},this.resetState=function(){O=0,G=0,Z=null,at.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Ot={uTime:{value:0},uDist:{value:0},uCurve:{value:new $t},uA:{value:new dt},uB:{value:new dt},uC:{value:new dt},uFog:{value:new dt},uOD:{value:0},uSpeed:{value:0},uTwist:{value:new ge(0,1,0,0)},uHill:{value:0},uFlip:{value:0},uDark:{value:0},uGloom:{value:0},uGrade:{value:new B(1,1,1)},uBridge:{value:new $t(-1,-1)},uLevel:{value:0},uBeat:{value:0},uWarn:{value:0},uCalm:{value:0},uCB:{value:0},uSmash:{value:new $t(-1e9,-1e9)},uHC:{value:0},uSun:{value:new B(0,1,0)},uSunC:{value:new dt},uAmb:{value:new dt}},ic=`
  uniform float uTime, uDist, uOD, uSpeed, uBeat, uWarn, uLevel, uCalm, uCB;
  uniform vec3 uA, uB, uC, uFog;
  float hash(float n){ return fract(sin(n*127.1)*43758.5453); }
  float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x), mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x), f.y); }
`,yy=`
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
`,_y=`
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
`,vu=0;function vp(n){vu=1;try{return n()}finally{vu=0}}function gp({vs:n,fs:t,uniforms:e={},mirror:i=!1,...s}){return new Ai({uniforms:{...Ot,uMirror:{value:i?-1:1},uLit:{value:vu},...e},vertexShader:ic+yy+n,fragmentShader:ic+_y+t,side:i?xe:Ui,...s})}var Be={transparent:!0,depthWrite:!1,blending:Vs},xu=new Set;function Zt(n,t,e,{reflect:i=!0,order:s=2}={}){let r=new gi(t,gp(e));if(r.frustumCulled=!1,r.renderOrder=s,n.add(r),i){let a=new gi(t,gp({...e,mirror:!0}));a.frustumCulled=!1,a.renderOrder=s-10,n.add(a),r.userData.mirror=a,xu.add(a)}return r}var Ue=class{constructor(t,e,i,s=!0){let r=this.geo=new ma;r.index=t.index;for(let a in t.attributes)r.setAttribute(a,t.attributes[a]);this.max=i,this.n=0,this.a={};for(let[a,o]of Object.entries(e)){let l=new wr(new Float32Array(i*o),o);s&&l.setUsage(Vn),r.setAttribute(a,l),this.a[a]=l}r.instanceCount=0}reset(){this.n=0}set(t,e,i,s,r,a){let o=this.a[t],l=e*o.itemSize,c=o.array;c[l]=i,o.itemSize>1&&(c[l+1]=s),o.itemSize>2&&(c[l+2]=r),o.itemSize>3&&(c[l+3]=a)}next(){return this.n<this.max?this.n++:-1}commit(){this.geo.instanceCount=this.n;for(let t in this.a){let e=this.a[t];e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}}};function Qi(n){let t=n.index?n.toNonIndexed():n;t.computeVertexNormals();let e=t.attributes.position.count,i=new Float32Array(e*3);for(let s=0;s<e;s++)i[s*3+s%3]=1;return t.setAttribute("bary",new Ve(i,3)),t}var se=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i));var by="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",yu=(n,t,e={})=>new Ai({vertexShader:by,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,...e}),sc=class{constructor(t){this.r=t,this.scene=new Nn,this.cam=new Fn,this.quad=new gi(new Qe(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e=()=>({value:null});this.down=yu(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c = min(max(texture2D(tex, vUv + o*px).rgb, vec3(0.)), vec3(24.)); return first > .5 ? c/(1. + .6*max(c.r, max(c.g, c.b))) : c; } // tame lone bright pixels, or the glow twinkles
      void main(){
        vec3 c = s(vec2(0))*.25 + (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125
               + (s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;
        if(first > .5){ float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.35, 1.1, l); }
        gl_FragColor = vec4(c, 1.);
      }`,{tex:e(),px:{value:new $t},first:{value:0}}),this.up=yu(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float gain;
      vec3 s(vec2 o){ return texture2D(tex, vUv + o*px).rgb; }
      void main(){
        vec3 c = s(vec2(0))*4. + (s(vec2(-1,0))+s(vec2(1,0))+s(vec2(0,-1))+s(vec2(0,1)))*2.
               + s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1));
        gl_FragColor = vec4(c/16.*gain, 1.);
      }`,{tex:e(),px:{value:new $t},gain:{value:1}},{blending:Vs,transparent:!0}),this.u={uCRT:{value:1},tex:e(),bloom:e(),uBloom:{value:.9},uBlur:{value:0},uChroma:{value:0},uCenter:{value:new $t(.5,.55)},uFlash:{value:new ge(1,1,1,0)},uVig:{value:1},uHurt:{value:0},uTime:{value:0},uAspect:{value:1.7},uShock:{value:new ge(.5,.4,0,0)},uOD:{value:0},uStyle:{value:0},uTint:{value:new dt},uSat:{value:1},uFade:{value:1},uWarp:{value:0},uRain:{value:0},uDmg:{value:0},uWet:{value:0},uDark:{value:0},uMirX:{value:0},uNova:{value:0},uCalm:{value:0},uFilter:{value:0}},this.comp=yu(`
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
      }`,this.u,{defines:{SAMPLES:8}}),this.mips=[],this.bloomOn=!0}configure({samples:t,msaa:e,bloom:i}){this.comp.defines.SAMPLES=t,this.comp.needsUpdate=!0,this.msaa=e,this.bloomOn=i,this.w&&this.resize(this.w,this.h,!0)}resize(t,e,i){if(t=Math.max(2,Math.round(t)),e=Math.max(2,Math.round(e)),!i&&t===this.w&&e===this.h)return;this.w=t,this.h=e,this.rt?.dispose(),this.mips.forEach(o=>o.dispose()),this.mips=[];let s={type:ji,minFilter:hi,magFilter:hi};this.rt=new Ei(t,e,{...s,samples:this.msaa,depthBuffer:!0});let r=t,a=e;for(let o=0;o<6;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.mips.push(new Ei(r,a,{...s,depthBuffer:!1}));this.u.uAspect.value=t/e}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e){let i=this.r;if(i.autoClear=!0,i.setRenderTarget(this.rt),i.render(t,e),this.bloomOn){let r=this.rt,a=this.down.uniforms,o=this.up.uniforms;this.mips.forEach((l,c)=>{a.tex.value=r.texture,a.px.value.set(1/r.width,1/r.height),a.first.value=c?0:1,this.draw(this.down,l),r=l}),i.autoClear=!1;for(let l=this.mips.length-1;l>0;l--){let c=this.mips[l];o.tex.value=c.texture,o.px.value.set(1/c.width,1/c.height),o.gain.value=.82,this.draw(this.up,this.mips[l-1])}i.autoClear=!0}this.u.tex.value=this.rt.texture,this.u.bloom.value=this.mips[0].texture;let s=this.u.uBloom.value;this.bloomOn||(this.u.uBloom.value=0),this.draw(this.comp,null),this.u.uBloom.value=s}};var nc=`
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
`;var Dr=n=>{let t=n.index?n.toNonIndexed():n;return t.computeVertexNormals(),t},Lr=n=>Dr(n.translate(0,.5,0)),xp=(n,t=12)=>new Pe(.42,.08,6,t,n);function Sy(){let n=[],e=s=>[s,.34*Math.sin(s*2.3)-.62*s*s*s,.17*Math.sin(Math.PI*Math.min(1,s*.92+.08))];for(let s=0;s<5;s++){let[r,a,o]=e(s/5),[l,c,h]=e((s+1)/5);for(let u of[-1,1])n.push(r,a,0,l,c,0,l,c-h*.5,u*h,r,a,0,l,c-h*.5,u*h,r,a-o*.5,u*o)}let i=new Ae;return i.setAttribute("position",new Qt(n,3)),i.computeVertexNormals(),i}var My={box:()=>Lr(new Je(1,1,1)),cyl:()=>Lr(new vi(.42,.5,1,7)),rod:()=>Lr(new vi(.5,.5,1,10)),hex:()=>Lr(new vi(.5,.5,1,6)),cone:()=>Lr(new Ti(.5,1,8)),pyr:()=>Lr(new Ti(.7071,1,4).rotateY(Math.PI/4)),dome:()=>Dr(new ki(.5,12,5,0,Math.PI*2,0,Math.PI/2).scale(1,2,1)),ball:()=>Dr(new Gi(.5,2)),gem:()=>Dr(new je(.5)),ring:()=>Dr(xp(Math.PI*2,18)),arch:()=>Dr(xp(Math.PI)),frond:Sy},si=class{constructor(){this.lists={}}add(t,e,i,s,r,a,{yaw:o=0,tilt:l=0,sway:c=0,spin:h=0,bob:u=0,glow:d=0,stripe:f=0,ph:p=e*1.7+s*.37}={}){(this.lists[t]||=[]).push([e,i,s,o,r,a,d,c,h,u,l,f,p])}build(t,e){for(let i in this.lists){let s=this.lists[i],r=new Ue(My[i](),{iPos:4,iSize:4,iCol:4,iMove:4,iPh:1},s.length,!1);s.forEach(([a,o,l,c,h,u,d,f,p,y,g,m,b],x)=>{r.set("iPh",x,b),r.set("iPos",x,a,o,l,c),r.set("iSize",x,h[0],h[1],h[2],m),r.set("iCol",x,u[0],u[1],u[2],d),r.set("iMove",x,f,p,y,g)}),r.n=s.length,r.commit(),Zt(t,r.geo,{uniforms:{uLoop:{value:e},uSmash:Ot.uSmash,uSun:Ot.uSun,uSunC:Ot.uSunC,uAmb:Ot.uAmb},side:i==="frond"?xe:Ui,vs:wy,fs:Ey},{reflect:!1,order:1})}}},wy=`
  attribute vec4 iPos, iSize, iCol, iMove; attribute float iPh; uniform float uLoop; uniform vec2 uSmash; varying vec3 vN, vL; varying vec4 vC; varying float vSt;
  void main(){
    float z = mod(iPos.z + uDist, uLoop) - uLoop + 40., ph = iPh;
    vec3 q = position*iSize.xyz, n = normal/iSize.xyz; float c = cos(iMove.w), s = sin(iMove.w); mat2 t = mat2(c,s,-s,c); q.xy = t*q.xy; n.xy = t*n.xy;
    float a = iPos.w + uTime*iMove.y; c = cos(a); s = sin(a); mat2 y = mat2(c,s,-s,c); q.xz = y*q.xz; n.xz = y*n.xz;
    float lift = q.y*q.y/max(iSize.y*iSize.y, 1.); q.x += sin(uTime*1.3 + ph)*iMove.x*min(lift, 1.5); q.y += sin(uTime*.9 + ph)*iMove.z;
    // OVERDRIVE smashes the scenery near the road: a prop whose last pass of the shock front (28 m ahead of the
    // craft) fell inside the run of road driven in OVERDRIVE (uSmash) is flung up and out, tumbling, then gone.
    // It stands again the next time the scenery loops round.
    vec3 off = vec3(0.);
    float pass = uDist - mod(uDist - (uLoop - 68. - iPos.z), uLoop);
    if (abs(iPos.x) < 21. && iSize.y < 9. && pass >= uSmash.x && pass <= uSmash.y) {
      float e = uDist - pass, sd = sign(iPos.x + .001), spin = e*(.05 + .03*hash(ph));
      c = cos(spin); s = sin(spin); mat2 r = mat2(c,s,-s,c); q.yz = r*q.yz; n.yz = r*n.yz; q.xy = r*q.xy; n.xy = r*n.xy;
      off = vec3(sd*e*(.35 + .25*hash(ph + 3.)), e*.6 - e*e*.0045, -e*.25);
      q *= 1. - smoothstep(70., 120., e);
    }
    vN = n; vL = position; vC = iCol; vSt = iSize.w; gl_Position = place(vec3(iPos.xy, z) + q + off);
  }`,Ey=`
  varying vec3 vN, vL; varying vec4 vC; varying float vSt; uniform vec3 uSun, uSunC, uAmb;
  void main(){
    vec3 n = normalize(vN), col = vC.rgb; if(!gl_FrontFacing) n = -n;
    if(vSt > .5){ float k = fract(vL.y*vSt + atan(vL.z, vL.x)*.159); col = mix(col, vec3(.80,.80,.76), mix(.5, smoothstep(.46,.52,k)*smoothstep(1.,.94,k), near(50., 140.))); }
    float l = max(0., dot(n, uSun)*.6 + .4);
    vec3 c = col*(uAmb*(.75 + .25*n.y) + uSunC*l*l) + vC.rgb*vC.w;
    gl_FragColor = vec4(fog(c, 235.), 1.);
  }`;var U=(n,t,e)=>[n,t,e],Xt=(n,t,e=.2)=>{let i=n.range(1-e,1+e);return[t[0]*i,t[1]*i,t[2]*i]},rc={coast:{sky:4,a:"#4fe3ff",b:"#ff8a3c",c:"#ffc46b",fog:[.42,.13,.085],sun:[[.15,.45,-.9],[.95,.5,.28],[.24,.17,.26]],air:{color:[1,.7,.4],size:.07,fall:-.2,drift:.8,alpha:.35}},reef:{sky:5,a:"#4ff0ff",b:"#3ad6b8",c:"#ffd27a",fog:[.012,.135,.185],sun:[[.2,1,.1],[.42,.75,.72],[.1,.23,.28]],air:{color:[.6,.95,1],size:.16,fall:-2.4,drift:.7,alpha:.35,ring:1}},dune:{sky:6,a:"#6fe9ff",b:"#ffb35c",c:"#ff8f4a",fog:[.4,.205,.09],sun:[[-.45,.6,-.5],[.95,.62,.34],[.24,.17,.15]],air:{color:[.9,.62,.35],size:.07,fall:.2,drift:7,alpha:.4}},frost:{sky:7,a:"#7fe8ff",b:"#8fb8ff",c:"#d8ecff",fog:[.27,.36,.49],sun:[[.4,.6,-.5],[.52,.52,.58],[.22,.28,.4]],air:{color:[.92,.96,1],size:.13,fall:3.2,drift:1.8,alpha:.75}},candy:{sky:8,a:"#5ff5ff",b:"#8dffb0",c:"#ffe27a",fog:[.17,.35,.36],sun:[[-.3,.8,.5],[.62,.6,.55],[.26,.26,.34]],air:{color:[1,.95,.7],size:.12,fall:.8,drift:1.2,alpha:.5}},haunt:{sky:9,a:"#8dffcf",b:"#8ae05a",c:"#ffae4a",fog:[.034,.072,.052],sun:[[.35,.7,-.6],[.26,.36,.26],[.05,.075,.1]],air:{color:[.75,1,.45],size:.1,fall:-.3,drift:1,alpha:.7}},caldera:{sky:10,a:"#ffc48a",b:"#ff7a2a",c:"#ffb04a",fog:[.155,.036,.014],sun:[[0,.25,-1],[.75,.25,.1],[.11,.07,.08]],air:{color:[1,.45,.1],size:.1,fall:-3.2,drift:1.6,alpha:.9}},cloud:{sky:12,a:"#5fe8ff",b:"#7fb8ff",c:"#ffd88a",fog:[.085,.15,.3],sun:[[.35,.75,-.5],[.8,.74,.62],[.22,.27,.4]],air:{color:[1,1,1],size:.22,fall:.3,drift:3.2,alpha:.22}},lunar:{sky:13,a:"#8fe9ff",b:"#a6b4ff",c:"#ffd27a",fog:[.016,.018,.03],sun:[[-.6,.45,-.4],[.95,.95,.9],[.07,.08,.12]],air:{color:[.8,.85,1],size:.06,fall:-.15,drift:.4,alpha:.3}},sakura:{sky:14,a:"#7ff0ff",b:"#ff8fc0",c:"#ffc27a",fog:[.36,.17,.2],sun:[[.1,.3,-.95],[.95,.62,.55],[.22,.16,.24]],air:{color:[1,.62,.78],size:.14,fall:1.1,drift:2.4,alpha:.8}},rust:{sky:15,a:"#6fe6ff",b:"#ff9a3c",c:"#ffcf6a",fog:[.17,.085,.04],sun:[[.3,.5,-.8],[.8,.46,.22],[.12,.09,.08]],air:{color:[1,.55,.2],size:.08,fall:-1.2,drift:1.4,alpha:.75}},storm:{sky:16,a:"#7fe8ff",b:"#ffe14a",c:"#d8e2ff",fog:[.06,.07,.1],sun:[[-.2,.7,-.6],[.42,.46,.58],[.1,.11,.15]],air:{color:[.75,.82,1],size:.06,fall:9,drift:3,alpha:.55}},savanna:{sky:17,a:"#6fe9ff",b:"#ff8a3a",c:"#ffd06a",fog:[.38,.14,.05],sun:[[0,.22,-1],[1,.52,.22],[.22,.13,.11]],air:{color:[1,.7,.35],size:.06,fall:-.1,drift:2.2,alpha:.3}},vapor:{sky:18,a:"#5ff0ff",b:"#ff8ee0",c:"#b89cff",fog:[.34,.2,.42],sun:[[.3,.6,-.7],[.8,.62,.78],[.3,.24,.38]],air:{color:[1,.8,1],size:.1,fall:-.15,drift:.6,alpha:.35}},swamp:{sky:19,a:"#7fffc8",b:"#9dff3a",c:"#ffcf5a",fog:[.035,.075,.035],sun:[[.3,.5,-.7],[.3,.42,.22],[.06,.1,.06]],air:{color:[.7,1,.3],size:.09,fall:-.6,drift:.7,alpha:.8}},canopy:{sky:11,a:"#7dffd8",b:"#b6e04a",c:"#ffe08a",fog:[.13,.19,.065],sun:[[.3,.8,-.45],[.6,.56,.28],[.1,.16,.1]],air:{color:[.9,1,.5],size:.09,fall:-.2,drift:.8,alpha:.65}}};function yp(n,t,e,i,s){let r=t.range(-.22,.22),a=[e-Math.sin(r)*s,Math.cos(r)*s];n.add("cyl",e,0,i,[.55,s,.55],Xt(t,U(.17,.085,.05)),{tilt:r});for(let o=0,l=t.next()*6;o<8;o++){let c=t.range(3.4,4.6);n.add("frond",a[0],a[1]-.1,i,[c,c*.8,c],Xt(t,U(.045,.16,.085),.35),{yaw:l+o*.785,sway:.25})}}function Ty(n,t,e,i,s){let r=Xt(t,U(.035,.115,.095),.3);n.add("cyl",e,0,i,[s*.08,s*.3,s*.08],U(.07,.04,.03));for(let a=0;a<3;a++){let o=s*(.48-a*.12),l=s*(.14+a*.24);n.add("cone",e,l,i,[o,s*.42,o],r,{yaw:a}),n.add("cone",e,l+s*.2,i,[o*.56,s*.235,o*.56],U(.55,.63,.72),{yaw:a})}}function Ay(n,t,e,i,s){let r=U(.03,.034,.036),a=t.range(-.12,.12);n.add("cyl",e,0,i,[.8,s*.62,.8],r,{tilt:a});for(let o=0;o<6;o++){let l=s*t.range(.28,.6),c=s*t.range(.25,.5);n.add("cyl",e-Math.sin(a)*l,l,i,[.3,c,.3],r,{tilt:t.range(.5,1.15)*(o%2?1:-1),yaw:t.range(-1,1)})}}function Ry(n,t,e,i,s){n.add("cyl",e,0,i,[s*.11,s,s*.11],Xt(t,U(.085,.062,.036)));for(let r=0;r<4;r++)n.add("ball",e+t.range(-.2,.2)*s,s*t.range(.78,1.08),i+t.range(-.2,.2)*s,[s*t.range(.45,.7),s*t.range(.22,.34),s*t.range(.45,.7)],Xt(t,U(.045,.13,.035),.4));for(let r=0;r<2;r++)n.add("rod",e+t.range(-.25,.25)*s,s*.35,i,[.12,s*.5,.12],U(.05,.12,.03),{sway:.5})}function _u(n,t,e,i,s){let r=U(.085,.125,.075),a=U(.13,.16,.09),o={ph:t+e,sway:0},l=Math.PI/2;n.add("ball",t,7*i,e,[5.2*i,5.6*i,11*i],r,o),n.add("ball",t,6.2*i,e+.5*i,[4.6*i,4.4*i,9.4*i],a,o);for(let[c,h]of[[-1.6,-3.2],[1.6,-3.2],[-1.6,3.4],[1.6,3.4]])n.add("cyl",t+c*i,0,e+h*i,[1.9*i,6.4*i,1.9*i],r,o);n.add("cyl",t,8*i,e+3.6*i,[1.7*i,11.5*i,1.7*i],r,{...o,tilt:-.55,yaw:l,sway:.06}),n.add("ball",t,17.4*i,e+10.4*i,[1.9*i,1.7*i,3.6*i],r,{...o,sway:.06}),n.add("ball",t+.55*i,17.9*i,e+11.6*i,[.35*i,.35*i,.35*i],U(.9,.8,.3),{...o,glow:.4,sway:.06}),n.add("ball",t-.55*i,17.9*i,e+11.6*i,[.35*i,.35*i,.35*i],U(.9,.8,.3),{...o,glow:.4,sway:.06}),n.add("cone",t,6.6*i,e-4.6*i,[2.8*i,14*i,2.8*i],r,{...o,tilt:1.42,yaw:l});for(let c=0;c<5;c++)n.add("pyr",t,9.1*i-Math.abs(c-2)*.4*i,e+(c-2)*2.2*i,[.9*i,1.3*i,.9*i],U(.35,.16,.06),o)}function _p(n,t,e,i,s){let r=U(.035,.085,.13),a={bob:1.2,ph:t+i};n.add("ball",t,e,i,[7*s,6*s,22*s],r,a),n.add("ball",t,e-.9*s,i+2*s,[6*s,5*s,17*s],U(.16,.24,.27),a),n.add("ball",t,e+.4*s,i-11*s,[2.4*s,2.2*s,9*s],r,a);for(let o of[-1,1])n.add("ball",t+o*2.4*s,e+.5*s,i-15*s,[5*s,.6*s,2.4*s],r,a),n.add("ball",t+o*4.4*s,e-1.6*s,i+4*s,[5*s,.6*s,2.2*s],r,a)}var Tt=(n,t)=>{for(let e=0;e<n;e++)t(e%2?1:-1,e/n,e)},bp={coast(n){let t=new de(101),e=640,i=new si;Tt(46,(s,r)=>yp(i,t,s*t.range(9.5,13),r*e+t.range(-3,3),t.range(8,13))),Tt(30,(s,r)=>{if(s>0)yp(i,t,t.range(18,60),r*e,t.range(8,15));else{let a=t.range(6,22);i.add("dome",-t.range(55,150),-.5,r*e,[a*1.5,a*t.range(.3,.9),a],Xt(t,U(.13,.07,.1)))}});for(let s=0;s<7;s++){let r=t.range(30,60);i.add("dome",t.range(95,150),-1,s*92,[r,r*t.range(.35,.6),r*1.4],Xt(t,U(.12,.085,.075)))}for(let s=0;s<6;s++){let r=t.range(34,52),a=s*106+40,o=t.range(9,14),l=t.range(12,26);i.add("box",r,0,a,[o,l,o],U(.36,.22,.2));for(let c=2.4;c<l;c+=3)i.add("box",r,c,a,[o*1.06,.8,o*1.06],U(.9,.46,.16),{glow:.25})}for(let s=0;s<6;s++){let r=-t.range(26,70),a=s*107+20,o={bob:.25};i.add("ball",r,.3,a,[2.4,1.6,7],U(.5,.45,.42),o),i.add("rod",r,.5,a,[.15,8,.15],U(.4,.3,.2),o),i.add("pyr",r,1.8,a+1.2,[.2,6,4.4],U(.85,.65,.5),o)}Tt(32,(s,r,a)=>{a%4<2&&(i.add("rod",s*8,0,r*e,[.12,2.2,.12],U(.4,.3,.25)),i.add("cone",s*8,1.9,r*e,[2.6,.9,2.6],a%8<4?U(.75,.32,.08):U(.06,.42,.5)))}),i.build(n,e)},reef(n){let t=new de(103),e=600,i=new si,s=[U(.62,.2,.1),U(.55,.38,.08),U(.1,.42,.34),U(.2,.22,.52)];Tt(150,(r,a)=>{let o=r*t.range(8.6,34),l=a*e+t.range(-4,4),c=t.pick(s),h=t.range(1,4.6),u=t.int(0,3);if(u===0)for(let d=0;d<5;d++)i.add("cone",o,0,l,[h*.22,h*t.range(.7,1.2),h*.22],Xt(t,c),{tilt:t.range(-.7,.7),yaw:t.next()*6});else if(u===1)i.add("dome",o,0,l,[h,h*.55,h],Xt(t,c));else if(u===2)i.add("cyl",o,0,l,[h*.2,h*.6,h*.2],Xt(t,c)),i.add("ball",o,h*.65,l,[h*1.2,h*.25,h*1.2],Xt(t,c));else for(let d=0;d<3;d++)i.add("cyl",o+d*.5,0,l+d%2*.6,[.5,h*t.range(.5,1),.5],Xt(t,c))}),Tt(70,(r,a)=>{let o=r*t.range(9.5,46),l=t.range(6,19);for(let c=0;c<2;c++)i.add("cone",o+c*.8,0,a*e+c,[.6,l*(1-c*.2),.25],Xt(t,U(.05,.22,.1)),{sway:2.2})}),Tt(44,(r,a)=>{let o=t.range(6,20);i.add("dome",r*t.range(34,110),-1,a*e,[o,o*t.range(.6,1.8),o],Xt(t,U(.06,.12,.15)))}),Tt(26,(r,a)=>{let o=r*t.range(8,34),l=t.range(7,20),c=a*e,h=t.range(1.4,3.6),u=t.chance(.5)?U(.3,.75,.85):U(.75,.55,.85),d=o+c;i.add("dome",o,l,c,[h,h*.7,h],u,{glow:.35,bob:1.4,ph:d});for(let f=0;f<5;f++)i.add("cone",o+Math.cos(f*1.26)*h*.28,l+.05,c+Math.sin(f*1.26)*h*.28,[.16,h*1.4,.16],u,{tilt:Math.PI,glow:.2,bob:1.4,ph:d})});for(let r=0;r<8;r++){let a=(r%2?1:-1)*t.range(10,24),o=t.range(5,13),l=r*75,c=t.pick([U(.9,.55,.1),U(.75,.8,.85)]);for(let h=0;h<12;h++)i.add("gem",a+t.range(-4,4),o+t.range(-1.6,1.6),l+t.range(-5,5),[.22,.5,1.1],c,{bob:.8})}for(let r=0;r<2;r++)i.add("arch",0,-1,r*300+90,[38,36,30],U(.085,.15,.16));_p(i,-34,24,220,1.5),_p(i,46,30,500,1.9),i.build(n,e)},dune(n){let t=new de(107),e=640,i=new si,s=U(.42,.24,.11);for(let[r,a,o]of[[-78,60,70],[92,190,92],[-110,330,110],[70,470,60],[-64,560,44]])i.add("pyr",r,-1,a,[o,o*.64,o],U(.4,.22,.1)),i.add("pyr",r,o*.5-1,a,[o*.222,o*.145,o*.222],U(.85,.6,.2),{glow:.2});Tt(56,(r,a,o)=>{let l=r*t.range(10.5,15),c=a*e,h=t.chance(.35)?t.range(2,5):9;i.add("box",l,0,c,[2.2,.8,2.2],Xt(t,s)),i.add("rod",l,.8,c,[1.5,h,1.5],Xt(t,s,.1)),h===9&&(i.add("box",l,9.8,c,[2.3,.9,2.3],Xt(t,s)),o%4<2&&i.add("box",l,10.7,c+e/56,[2,1.1,e/28+2],Xt(t,s)))}),Tt(14,(r,a)=>{let o=r*t.range(18,26),l=a*e+12;i.add("box",o,0,l,[2,15,2],U(.34,.19,.09)),i.add("pyr",o,15,l,[2,2.2,2],U(.9,.62,.2),{glow:.3})}),Tt(40,(r,a)=>{let o=t.range(18,50);i.add("dome",r*t.range(40,120),-2,a*e,[o,t.range(4,12),o*.8],Xt(t,U(.36,.19,.085),.1),{yaw:t.next()*3})}),Tt(34,(r,a)=>{let o=r*t.range(8.4,30),l=a*e+5,c=t.range(2,4),h=Xt(t,U(.09,.16,.07));i.add("cyl",o,0,l,[.7,c,.7],h);for(let u of[-1,1])i.add("cyl",o,c*.45,l,[.4,1,.4],h,{tilt:u*1.5}),i.add("cyl",o+u*.95,c*.45,l,[.4,c*.4,.4],h)});for(let r of[0,320]){for(let a of[-1,1])i.add("box",a*14,0,r,[6,19,7],U(.38,.21,.1)),i.add("box",a*14,19,r,[7,1.6,8],s),i.add("box",a*14,4,r+3.6,[2.4,9,.5],U(.95,.55,.15),{glow:.25});i.add("box",0,17,r,[24,4,5],U(.38,.21,.1)),i.add("ball",0,23,r,[4,4,1],U(1,.65,.2),{glow:.5})}i.build(n,e)},frost(n){let t=new de(109),e=640,i=new si,s=U(.46,.55,.66),r=U(1,.62,.22);Tt(110,(a,o)=>Ty(i,t,a*(t.chance(.5)?t.range(10.5,22):t.range(24,75)),o*e+t.range(-3,3),t.range(7,19))),Tt(60,(a,o)=>{let l=t.range(3,20);i.add("dome",a*(6.6+l/2+t.range(0,60)),-.4,o*e,[l,l*t.range(.12,.3),l*1.2],Xt(t,s,.1))}),Tt(34,(a,o)=>{let l=a*t.range(8.5,14),c=t.range(2,6);for(let h=0;h<3;h++)i.add("cone",l+h*.6,0,o*e+4,[c*.22,c*(1-h*.28),c*.22],U(.22,.48,.66),{tilt:(h-1)*.3,glow:.15})});for(let a=0;a<10;a++){let o=a%2?1:-1,l=o*t.range(19,30),c=a*64+20;i.add("box",l,0,c,[7,4,8],U(.16,.085,.05)),i.add("pyr",l,4,c,[9.6,4.4,10.6],U(.6,.68,.78)),i.add("box",l+2,6,c,[1,3,1],U(.2,.14,.12));for(let h of[-2,2])i.add("box",l-o*3.55,1.3,c+h,[.2,1.4,1.4],r,{glow:.8}),i.add("box",l+h,1.3,c+4.05,[1.3,1.4,.2],r,{glow:.8})}Tt(40,(a,o)=>{i.add("rod",a*7.6,0,o*e,[.16,2.4,.16],U(.12,.08,.06)),i.add("ball",a*7.6,2.5,o*e,[.5,.5,.5],U(1,.7,.3),{glow:.9})});for(let a=0;a<5;a++)i.add("cone",(a%2?1:-1)*t.range(80,130),-3,a*128,[80,t.range(45,75),80],U(.2,.26,.36));i.build(n,e)},candy(n){let t=new de(113),e=600,i=new si,s=[U(.1,.5,.3),U(.68,.46,.08),U(.1,.34,.62),U(.62,.22,.1),U(.5,.5,.52)],r=U(.75,.75,.7);Tt(60,(a,o)=>{let l=a*t.range(9,26),c=o*e,h=t.range(4,12),u=t.range(2.4,5.4),d=h+u*.4;i.add("rod",l,0,c,[.3,h,.3],r),i.add("ball",l,d,c,[u,u,u*.34],t.pick(s)),i.add("ring",l,d,c,[u*.72,u*.72,u*.95],r),i.add("ball",l,d,c,[u*.24,u*.24,u*.42],r)}),Tt(40,(a,o,l)=>{let c=a*8.6,h=o*e+6,u=4.4,d=l%4<2?s[3]:s[0];i.add("rod",c,0,h,[.5,u,.5],d,{stripe:5}),i.add("arch",c+a*.85,u,h,[2.02,2.3,1.6],d,{stripe:3})}),Tt(70,(a,o)=>{let l=t.range(2,7);i.add("dome",a*t.range(13,60),0,o*e+3,[l,l*.85,l],Xt(t,t.pick(s),.15))}),Tt(22,(a,o)=>{let l=a*t.range(24,46),c=o*e,h=t.range(7,13);i.add("ring",l,h*.46,c,[h,h,h*1.1],U(.48,.27,.11)),i.add("ring",l,h*.46,c+.3,[h*1.01,h*1.01,h*.95],t.pick(s))}),Tt(16,(a,o)=>{let l=a*t.range(42,85),c=o*e,h=t.range(12,22);i.add("cone",l,h*1.5,c,[h,h*1.5,h],U(.46,.27,.11),{tilt:Math.PI}),i.add("ball",l,h*1.6,c,[h*1.1,h,h*1.1],U(.62,.6,.5)),i.add("ball",l,h*2.15,c,[h*.85,h*.8,h*.85],t.pick(s)),i.add("ball",l,h*2.65,c,[h*.2,h*.2,h*.2],U(.7,.12,.08))});for(let a of[80,380])i.add("arch",0,0,a,[30,34,20],s[3],{stripe:4});i.build(n,e)},haunt(n){let t=new de(127),e=640,i=new si,s=U(.03,.034,.045),r=U(.022,.024,.036),a=U(1,.62,.12);Tt(64,(o,l)=>Ay(i,t,o*t.range(10,34),l*e+t.range(-3,3),t.range(8,17))),Tt(90,(o,l)=>{let c=o*t.range(7.6,20),h=l*e+2,u=t.range(1,2.2),d=Xt(t,U(.11,.13,.13)),f=t.range(-.18,.18);t.chance(.6)?i.add("box",c,0,h,[1.2,u,.35],d,{tilt:f}):(i.add("box",c,0,h,[.35,u*1.4,.3],d,{tilt:f}),i.add("box",c-Math.sin(f)*u,u*.85,h,[1.3,.35,.3],d,{tilt:f}))}),Tt(40,(o,l)=>{let c=o*t.range(7.8,16),h=l*e+7,u=t.range(.9,1.9);i.add("ball",c,u*.4,h,[u,u*.8,u],U(.7,.24,.03),{glow:.2}),i.add("cyl",c,u*.72,h,[u*.16,u*.3,u*.16],U(.06,.12,.04));for(let d of[-.2,.2])i.add("gem",c+d*u,u*.48,h+u*.45,[u*.2,u*.2,u*.16],a,{glow:1});i.add("box",c,u*.18,h+u*.43,[u*.5,u*.1,u*.12],a,{glow:1})});for(let[o,l,c]of[[-46,110,1],[50,300,1.25],[-58,470,1.4],[42,600,.9]]){i.add("box",o,0,l,[22*c,15*c,14*c],s),i.add("pyr",o,15*c,l,[25*c,9*c,17*c],r);for(let h of[-1,1]){let u=o+h*12*c;i.add("box",u,0,l,[6*c,23*c,6*c],s),i.add("pyr",u,23*c,l,[7.4*c,12*c,7.4*c],r);for(let d=0;d<3;d++)i.add("box",u,(4+d*6.5)*c,l+3.05*c,[1.5*c,2.8*c,.2],a,{glow:.55})}for(let h=0;h<8;h++)t.chance(.7)&&i.add("box",o+(h%4-1.5)*4.4*c,(3+(h>>2)*6)*c,l+7.05*c,[1.8*c,3*c,.2],a,{glow:.5})}Tt(20,(o,l)=>{let c=o*t.range(9,24),h=t.range(3.5,8.5),u=l*e+12,d=t.range(1.6,2.8),f=U(.5,.7,.62),p={bob:1.1,glow:.2,ph:c+u};i.add("ball",c,h,u,[d,d,d],f,p),i.add("rod",c,h-d*.85,u,[d*.98,d*.85,d*.98],f,p);for(let y=0;y<4;y++){let g=y/4*Math.PI*2+.4;i.add("cone",c+Math.cos(g)*d*.3,h-d*.85,u+Math.sin(g)*d*.3,[d*.42,d*.38,d*.42],f,{...p,tilt:Math.PI})}for(let y of[-.2,.2])i.add("ball",c+y*d,h+d*.08,u+d*.44,[d*.17,d*.26,d*.12],U(.01,.01,.02),{bob:1.1,ph:c+u});i.add("ball",c,h-d*.22,u+d*.45,[d*.14,d*.18,d*.1],U(.01,.01,.02),{bob:1.1,ph:c+u})});for(let o of[-1,1]){for(let l=0;l<e;l+=5)i.add("rod",o*6.9,0,l,[.1,1.5,.1],s),i.add("cone",o*6.9,1.5,l,[.24,.4,.24],s);for(let l=0;l<e;l+=40)i.add("box",o*6.9,1.1,l,[.08,.08,40],s)}i.build(n,e)},caldera(n){let t=new de(131),e=600,i=new si,s=U(.075,.055,.058),r=U(1,.3,.03),a=U(.05,.034,.036);Tt(120,(o,l)=>{let c=o*t.range(9,20),h=l*e+t.range(-2,2),u=t.range(2,11);for(let d=0;d<3;d++)i.add("hex",c+o*d*1.6,0,h+d%2*1.5,[1.9,u*t.range(.6,1.3),1.9],Xt(t,s,.35))}),Tt(46,(o,l)=>{let c=t.range(14,44),h=t.range(8,18);i.add("cone",o*t.range(26,62),-1,l*e,[h,c,h],Xt(t,U(.06,.042,.045),.3),{tilt:t.range(-.15,.15),yaw:t.next()*6})});for(let[o,l,c]of[[-105,80,90],[120,250,110],[-120,430,105]])i.add("cone",o,-2,l,[c,c*.6,c],a),i.add("cone",o,c*.4,l,[c*.33,c*.205,c*.33],r,{glow:.4});Tt(26,(o,l)=>{let c=o*t.range(12,30),h=l*e,u=t.range(8,20);i.add("box",c,0,h,[5,u,3],Xt(t,s)),i.add("box",c,0,h+1.4,[1.4,u*.98,.5],r,{glow:.75}),i.add("dome",c,-.1,h+2.5,[5,.5,5],r,{glow:.6})}),Tt(50,(o,l)=>{let c=t.range(.8,3.2);i.add("gem",o*t.range(8,30),c*.2,l*e+5,[c,c*1.2,c],Xt(t,s,.3),{yaw:t.next()*6,tilt:t.next()})});for(let o of[50,250,450])for(let l of[-1,1])i.add("cone",l*13,-1,o,[7,26,7],s,{tilt:l*.32}),i.add("cone",l*15,-1,o+8,[5,17,5],s,{tilt:l*.3});i.build(n,e)},canopy(n){let t=new de(137),e=640,i=new si,s=U(.2,.19,.13);Tt(60,(r,a)=>Ry(i,t,r*t.range(15,46),a*e+t.range(-3,3),t.range(14,30))),Tt(110,(r,a)=>{let o=r*t.range(8.4,15),l=a*e,c=t.range(1.4,2.6),h=t.next()*6;for(let u=0;u<5;u++)i.add("frond",o,.2,l,[c,c*1.1,c],Xt(t,U(.055,.19,.045),.35),{yaw:h+u*1.26,sway:.2})}),Tt(44,(r,a)=>{let o=r*t.range(9.5,26),l=a*e+6,c=t.range(1.4,6.5);i.add("cyl",o,0,l,[c*.2,c,c*.2],U(.42,.4,.28)),i.add("dome",o,c*.9,l,[c*1.05,c*.45,c*1.05],t.pick([U(.6,.32,.06),U(.12,.5,.44),U(.55,.16,.07)]),{glow:.12})});for(let[r,a,o]of[[-50,130,1],[58,330,1.3],[-62,520,1.5]]){for(let l=0;l<6;l++)i.add("box",r,l*4*o,a,[(34-l*5)*o,4*o,(34-l*5)*o],Xt(t,s,.12));i.add("box",r,24*o,a,[7*o,5*o,7*o],s),i.add("box",r,25*o,a+3.55*o,[2*o,3.4*o,.2],U(.9,.75,.2),{glow:.6});for(let l=0;l<12;l++)i.add("box",r,l*2*o,a+(18.4-l*1.28)*o,[5*o,2*o,1.3*o],U(.27,.25,.17))}for(let r of[20,340]){for(let a of[-1,1])i.add("box",a*10.5,0,r,[3.4,11,3.4],s),i.add("box",a*10.5,5.5,r+1.75,[1.4,2.4,.2],U(.15,.8,.6),{glow:.4});i.add("box",0,11,r,[26,2.6,4],s),i.add("box",0,13.6,r,[12,2,3.4],s);for(let a=0;a<9;a++){let o=2+a%3*.6;i.add("rod",(a-4)*2.6,11-o,r+1.6,[.12,o,.12],U(.05,.14,.035))}}_u(i,-27,240,1.15,-1),_u(i,31,440,1.35,1),_u(i,25,70,.75,1),i.build(n,e)},cloud(n){let t=new de(139),e=640,i=new si,s=U(.13,.15,.21),r=U(.16,.42,.14),a=U(.3,.24,.22);Tt(70,(o,l)=>{let c=t.range(4,12);i.add("ball",o*t.range(9,40),t.range(-2.5,.5),l*e+t.range(-4,4),[c*1.6,c*.5,c],Xt(t,s,.08))}),Tt(18,(o,l,c)=>{let h=o*t.range(26,70),u=t.range(10,30),d=l*e,f=t.range(8,18),p={bob:1.4,ph:h+d};i.add("cone",h,u-f*1.3,d,[f,f*1.3,f],Xt(t,a),{...p,tilt:Math.PI}),i.add("dome",h,u-.2,d,[f*1.04,f*.12,f*1.04],r,p);for(let y=0;y<3;y++){let g=t.next()*6,m=t.range(0,f*.3);i.add("cyl",h+Math.cos(g)*m,u,d+Math.sin(g)*m,[.5,f*.35,.5],U(.2,.12,.07),p),i.add("ball",h+Math.cos(g)*m,u+f*.4,d+Math.sin(g)*m,[f*.3,f*.24,f*.3],Xt(t,U(.12,.36,.1),.2),p)}c%3===0&&(i.add("box",h,u,d,[f*.3,f*.25,f*.3],U(.75,.7,.62),p),i.add("pyr",h,u+f*.25,d,[f*.42,f*.2,f*.42],U(.55,.16,.1),p))}),Tt(14,(o,l)=>{let c=o*t.range(16,44),h=t.range(12,26),u=l*e+20,d=t.range(4,6),f=t.pick([U(.8,.2,.12),U(.95,.6,.1),U(.15,.45,.8),U(.6,.2,.6)]),p={bob:1.6,ph:c*3+u};i.add("ball",c,h,u,[d,d*1.15,d],f,{...p,stripe:6}),i.add("cone",c,h-d*.95,u,[d*.5,d*.4,d*.5],f,{...p,tilt:Math.PI}),i.add("box",c,h-d*1.45,u,[1,.9,1],U(.35,.22,.12),p)});for(let o=0;o<9;o++){let l=t.range(40,90);i.add("ball",(o%2?1:-1)*t.range(90,160),t.range(-8,4),o*72,[l*1.4,l*.4,l],U(.17,.2,.27))}for(let o of[60,380])i.add("ring",0,12,o,[34,34,18],U(.85,.75,.45),{glow:.15}),i.add("ring",0,12,o,[30,30,10],U(.3,.7,.95),{glow:.35});Tt(30,(o,l)=>{i.add("rod",o*7.8,-1,l*e,[.18,2.8,.18],U(.85,.82,.75)),i.add("ball",o*7.8,1.9,l*e,[.6,.6,.6],U(1,.85,.5),{glow:.8,bob:.2})}),i.build(n,e)},lunar(n){let t=new de(149),e=640,i=new si,s=U(.18,.18,.2),r=U(.07,.07,.085),a=U(.5,.85,1);Tt(60,(o,l)=>{let c=o*t.range(10,60),h=l*e,u=t.range(4,16);i.add("dome",c,-.1,h,[u,u*.07,u],Xt(t,s,.1)),i.add("dome",c,-.05,h,[u*.78,u*.072,u*.78],r)}),Tt(60,(o,l)=>{let c=t.range(.8,3);i.add("gem",o*t.range(8,30),c*.25,l*e+3,[c,c*.8,c],Xt(t,s,.25),{yaw:t.next()*6,tilt:t.next()})});for(let o=0;o<6;o++){let l=o%2?1:-1,c=l*t.range(20,34),h=o*106+30,u=t.range(8,13);i.add("dome",c,0,h,[u,u*.45,u],U(.55,.58,.62)),i.add("dome",c,0,h,[u*.7,u*.62,u*.7],U(.25,.45,.6),{glow:.35}),i.add("rod",c-l*u*.5,1,h,[1.4,1.4,14],U(.6,.6,.64),{tilt:Math.PI/2});for(let d=0;d<6;d++){let f=d/6*6.28;i.add("box",c+Math.cos(f)*u*.5,1,h+Math.sin(f)*u*.5,[1.2,.6,1.2],a,{glow:.9})}i.add("rod",c+l*6,0,h+8,[.25,9,.25],U(.6,.6,.62)),i.add("dome",c+l*6,9,h+8,[3.5,.8,3.5],U(.8,.8,.82),{tilt:.6,spin:.4})}for(let[o,l]of[[-48,200],[54,520]]){i.add("box",o,0,l,[14,1,14],U(.22,.22,.24)),i.add("rod",o,1,l,[3.4,26,3.4],U(.82,.82,.85)),i.add("cone",o,27,l,[3.4,7,3.4],U(.8,.22,.12));for(let c=0;c<4;c++)i.add("pyr",o+Math.cos(c*1.57)*2.2,1,l+Math.sin(c*1.57)*2.2,[1.4,6,.3],U(.8,.22,.12),{yaw:c*1.57});for(let c=0;c<5;c++)i.add("box",o+4,c*5.5+1,l,[.4,.5,.4],U(1,.2,.15),{glow:1});i.add("box",o+4,0,l,[1.2,28,1.2],U(.35,.35,.38))}Tt(40,(o,l,c)=>{i.add("rod",o*7.6,0,l*e,[.14,1.6,.14],U(.5,.5,.55)),i.add("box",o*7.6,1.6,l*e,[.4,.4,.4],c%4?a:U(1,.3,.2),{glow:1})});for(let o=0;o<6;o++){let l=t.range(60,120);i.add("dome",(o%2?1:-1)*t.range(110,170),-2,o*110,[l,l*t.range(.25,.45),l*1.3],U(.17,.17,.19))}Tt(6,(o,l)=>{let c=o*t.range(14,30),h=l*e+50;i.add("box",c,.8,h,[2.6,1,3.6],U(.75,.74,.7)),i.add("dome",c,1.8,h+.6,[1.6,.6,1.4],U(.3,.55,.7),{glow:.3});for(let u of[-1,1])for(let d of[-1,1])i.add("ring",c+u*1.5,.55,h+d*1.3,[1.1,1.1,.8],U(.15,.15,.16),{yaw:Math.PI/2})}),i.build(n,e)},sakura(n){let t=new de(151),e=640,i=new si,s=U(.62,.08,.05),r=U(.16,.08,.07),a=[U(.95,.52,.66),U(.85,.4,.58),U(.98,.7,.78)],o=(l,c,h)=>{let u=t.range(-.2,.2);i.add("cyl",l,0,c,[h*.09,h*.75,h*.09],r,{tilt:u});for(let d=0;d<6;d++)i.add("ball",l-Math.sin(u)*h*.7+t.range(-.35,.35)*h,h*t.range(.65,.95),c+t.range(-.3,.3)*h,[h*t.range(.3,.5),h*t.range(.22,.32),h*t.range(.3,.5)],Xt(t,t.pick(a),.1),{sway:.15})};Tt(64,(l,c)=>o(l*t.range(10,40),c*e+t.range(-3,3),t.range(6,11))),Tt(70,(l,c)=>{let h=l*t.range(8.6,30),u=c*e;for(let d=0;d<4;d++)i.add("rod",h+d*.45,0,u+d%2*.4,[.22,t.range(5,11),.22],Xt(t,U(.16,.36,.1)),{sway:.4})});for(let l of[20,180,340,500]){for(let c of[-1,1])i.add("cyl",c*9.5,0,l,[1.1,11,1.1],s),i.add("box",c*9.5,0,l,[1.6,.8,1.6],U(.1,.08,.08));i.add("box",0,8,l,[21,.8,.8],s),i.add("box",0,10.6,l,[25,1,1.4],U(.08,.06,.06)),i.add("box",0,10,l,[23,.7,1.1],s),i.add("box",0,8.8,l+.5,[2.4,1.6,.2],U(.9,.75,.3),{glow:.3})}for(let[l,c,h]of[[-46,110,1],[52,300,1.2],[-58,470,1.4],[44,610,1]]){for(let u=0;u<5;u++){let d=(12-u*1.6)*h,f=u*5.6*h;i.add("box",l,f,c,[d*.7,4*h,d*.7],U(.55,.42,.32)),i.add("pyr",l,f+3.6*h,c,[d*1.25,2.2*h,d*1.25],U(.12,.1,.12)),i.add("box",l,f+1.2*h,c+d*.36,[d*.4,1.4*h,.2],U(1,.7,.35),{glow:.55})}i.add("rod",l,28*h,c,[.3,6*h,.3],U(.7,.55,.2))}Tt(36,(l,c)=>{let h=l*8,u=c*e+9;i.add("box",h,0,u,[.9,.6,.9],U(.4,.4,.42)),i.add("rod",h,.6,u,[.4,1,.4],U(.4,.4,.42)),i.add("box",h,1.6,u,[.8,.7,.8],U(1,.66,.3),{glow:.9}),i.add("pyr",h,2.3,u,[1.3,.6,1.3],U(.35,.35,.38))}),Tt(16,(l,c)=>{let h=l*t.range(14,30),u=t.range(5,9),d=c*e+30;i.add("rod",h,u,d,[.02,3,.02],U(.1,.1,.1)),i.add("ball",h,u-.6,d,[1.1,1.5,1.1],U(1,.42,.2),{glow:.8,bob:.3})});for(let l=0;l<5;l++){let c=t.range(70,110);i.add("cone",(l%2?1:-1)*t.range(100,160),-2,l*128,[c,c*.45,c],U(.3,.16,.24))}i.build(n,e)},rust(n){let t=new de(157),e=640,i=new si,s=U(.16,.1,.08),r=U(.22,.2,.21),a=U(1,.42,.08),o=U(.85,.6,.05);for(let l=0;l<10;l++){let c=l%2?1:-1,h=c*t.range(30,70),u=l*64+10,d=t.range(30,55);i.add("cyl",h,0,u,[5,d,5],Xt(t,s)),i.add("cyl",h,d,u,[4.4,.8,4.4],a,{glow:.8});for(let f=1;f<4;f++)i.add("rod",h,d*f/4,u,[5.4,.6,5.4],o);i.add("box",h,d+.5,u,[.5,.5,.5],U(1,.15,.1),{glow:1})}Tt(36,(l,c)=>{let h=l*t.range(12,30),u=c*e,d=t.int(1,3);for(let f=0;f<d;f++)i.add("box",h+t.range(-.4,.4),f*2.6,u,[2.4,2.6,6],t.pick([U(.45,.1,.06),U(.08,.2,.35),U(.5,.32,.06),U(.12,.28,.14)]),{stripe:3})}),Tt(60,(l,c)=>{let h=t.range(1,3.5);i.add(t.pick(["gem","box","cyl"]),l*t.range(8.5,22),0,c*e+4,[h,h*.8,h*1.3],Xt(t,t.pick([s,r]),.3),{yaw:t.next()*6,tilt:t.range(-.5,.5)})});for(let[l,c]of[[-26,90],[30,300],[-30,500]]){let h=Math.sign(l);i.add("box",l,0,c,[3,34,3],o,{stripe:2}),i.add("box",l-h*12,34,c,[36,2.4,2.4],o),i.add("box",l+h*6,32,c,[6,4,4],r),i.add("rod",l-h*22,18,c,[.15,16,.15],U(.1,.1,.1)),i.add("box",l-h*22,15,c,[3.5,3,3.5],U(.3,.3,.32),{bob:.6})}for(let l of[40,250,460]){for(let c of[-1,1])i.add("box",c*10,0,l,[1.4,9,1.4],r);i.add("rod",0,9.6,l,[1.6,22,1.6],s,{tilt:Math.PI/2}),i.add("rod",0,8.4,l+2,[1,22,1],U(.3,.32,.2),{tilt:Math.PI/2});for(let c of[-6,0,6])i.add("box",c,8.8,l-1,[.5,.5,.5],a,{glow:1})}Tt(10,(l,c)=>{let h=l*t.range(24,40),u=c*e+32;i.add("box",h,0,u,[12,7,10],s),i.add("box",h-l*6.05,.5,u,[.2,5,6],a,{glow:.9})}),Tt(40,(l,c,h)=>{i.add("rod",l*7.4,0,c*e,[.3,1.4,.3],h%2?o:U(.1,.1,.1))}),i.build(n,e)},storm(n){let t=new de(163),e=640,i=new si,s=U(.035,.06,.04),r=U(.3,.32,.36),a=U(1,.85,.2);Tt(26,(o,l)=>{let c=o*t.range(16,46),h=l*e+t.range(-6,6),u=t.range(14,24),d={spin:t.range(2.5,4)*(t.chance(.5)?1:-1)};i.add("rod",c,0,h,[.5,u,.5],r),i.add("ring",c,u*.72,h,[5,u*.45,5],U(.75,.78,.82),d),i.add("ring",c,u*.72,h,[5,u*.45,5],U(.62,.66,.72),{...d,yaw:1.57}),i.add("ball",c,u,h,[.6,.6,.6],U(1,.12,.08),{glow:1})});for(let o=0;o<6;o++){let l=o%2?1:-1,c=l*24,h=o*107+30;for(let u of[-1.6,1.6])i.add("box",c+u,0,h,[.35,22,.35],r,{tilt:-u*.05});for(let u of[13,18])i.add("box",c,u,h,[9,.4,.4],r);for(let u of[-4,4])i.add("gem",c+u,12.4,h,[.5,1.2,.5],a,{glow:.8})}Tt(48,(o,l)=>{let c=t.range(8,30);i.add("dome",o*t.range(14,120),-.6,l*e,[c,c*t.range(.08,.22),c*1.3],Xt(t,s,.3))}),Tt(60,(o,l)=>{let c=o*t.range(8,16),h=t.range(.5,1.4);for(let u=0;u<3;u++)i.add("cone",c+u*.3,0,l*e,[.18,h,.18],U(.1,.13,.06),{sway:1.6,tilt:(u-1)*.25})});for(let[o,l]of[[-60,150],[70,420]])i.add("cyl",o,0,l,[6,30,6],U(.18,.18,.22)),i.add("ball",o,31,l,[8,5,8],r),i.add("ring",o,31,l,[12,12,2],a,{glow:.9,spin:1.2});Tt(24,(o,l,c)=>{i.add("rod",o*7.6,0,l*e,[.2,3.4,.2],r),i.add("box",o*7.6,3.4,l*e,[.3,.3,.3],c%3?a:U(1,.15,.1),{glow:1})}),i.build(n,e)},savanna(n){let t=new de(167),e=640,i=new si,s=U(.1,.06,.035),r=U(.1,.14,.035),a=U(.42,.24,.08),o=U(.2,.17,.16);Tt(40,(h,u)=>{let d=h*(t.chance(.6)?t.range(10,24):t.range(30,90)),f=u*e+t.range(-4,4),p=t.range(5,10),y=t.range(-.25,.25);i.add("cyl",d,0,f,[.6,p,.6],s,{tilt:y});let g=d-Math.sin(y)*p;i.add("ball",g,p,f,[p*1.3,p*.22,p*1.1],Xt(t,r,.3)),i.add("ball",g+p*.3,p*1.06,f+1,[p*.8,p*.16,p*.7],Xt(t,r,.3))});let l=(h,u,d)=>{let f={ph:h+u},p=U(.55,.32,.08);for(let[y,g]of[[-.5,-1],[.5,-1],[-.5,1],[.5,1]])i.add("rod",h+y*d,0,u+g*d,[.35*d,3.6*d,.35*d],p,f);i.add("ball",h,4.1*d,u,[1.6*d,1.5*d,3*d],p,{...f,stripe:0}),i.add("rod",h,4.2*d,u+1.2*d,[.45*d,4.6*d,.45*d],p,{...f,tilt:0,yaw:0}),i.add("ball",h,8.9*d,u+1.6*d,[.7*d,.7*d,1.5*d],p,f);for(let y=0;y<5;y++)i.add("ball",h+(y%2-.5)*.7*d,(3.6+y*.25)*d,u+(y-2)*.55*d,[.45*d,.4*d,.45*d],U(.2,.1,.03),f)},c=(h,u,d)=>{let f={ph:h+u,bob:.08};i.add("ball",h,3.4*d,u,[3.4*d,3*d,4.6*d],o,f);for(let[p,y]of[[-.9,-1.3],[.9,-1.3],[-.9,1.3],[.9,1.3]])i.add("cyl",h+p*d,0,u+y*d,[1*d,2.6*d,1*d],o,f);i.add("ball",h,4.2*d,u+2.6*d,[1.8*d,1.8*d,1.6*d],o,f);for(let p of[-1,1])i.add("ball",h+p*1.2*d,4.2*d,u+2.3*d,[1.6*d,2*d,.3*d],o,f);i.add("cone",h,1.2*d,u+3.2*d,[.6*d,2.8*d,.6*d],o,{...f,sway:.15});for(let p of[-.5,.5])i.add("cone",h+p*d,3.4*d,u+3.3*d,[.2*d,1.2*d,.2*d],U(.8,.75,.6),{...f,tilt:Math.PI*.7})};l(-18,60,1.2),l(-21,66,1),l(24,300,1.3),l(-30,470,1.1),c(28,150,1.4),c(-34,380,1.6),c(36,560,1.2),Tt(36,(h,u)=>{let d=h*t.range(9,40),f=t.range(2,6);i.add("cone",d,0,u*e+9,[f*.6,f,f*.6],Xt(t,U(.36,.17,.07),.15))}),Tt(120,(h,u)=>{let d=h*t.range(7.6,30),f=t.range(.5,1.3);i.add("cone",d,0,u*e,[.6,f,.6],Xt(t,U(.42,.3,.08),.25),{sway:.4})});for(let h=0;h<6;h++){let u=h%2?1:-1,d=u*t.range(20,34),f=h*106+50;i.add("cyl",d,0,f,[5,2.6,5],a),i.add("cone",d,2.6,f,[6.4,3.4,6.4],U(.48,.34,.12)),i.add("box",d-u*2.4,0,f,[.3,1.6,1.1],U(1,.5,.15),{glow:.6})}Tt(10,(h,u)=>{let d=t.range(20,40);i.add("dome",h*t.range(70,130),-1,u*e,[d,d*.5,d],U(.3,.13,.06))}),i.build(n,e)},vapor(n){let t=new de(173),e=600,i=new si,s=U(.72,.66,.74),r=U(.85,.42,.68),a=U(.25,.62,.66),o=U(.52,.42,.85);Tt(40,(l,c,h)=>{let u=l*10.5,d=c*e;i.add("box",u,0,d,[1.8,.6,1.8],s),i.add("rod",u,.6,d,[1.2,8,1.2],s,{stripe:0}),i.add("box",u,8.6,d,[1.9,.6,1.9],s),h%2&&i.add("box",u,9.2,d+e/40,[1.4,.8,e/20+1.4],h%4<2?r:a)});for(let[l,c,h]of[[-30,80,1],[34,260,1.3],[-38,430,1.5],[30,560,.9]]){i.add("box",l,0,c,[9*h,6*h,9*h],s),i.add("cyl",l,6*h,c,[3.2*h,4*h,3.2*h],s),i.add("ball",l,13*h,c,[7.5*h,9*h,8*h],s),i.add("ball",l,16.5*h,c-.6*h,[8*h,5*h,8.5*h],U(.64,.58,.68)),i.add("cone",l,11.6*h,c+4.1*h,[1.2*h,2.6*h,1.4*h],s,{tilt:.2});for(let u of[-1.4,1.4])i.add("box",l+u*h,13.6*h,c+3.6*h,[2*h,.5*h,.4],U(.02,.02,.04));i.add("box",l,13.6*h,c+3.7*h,[5.2*h,.25*h,.4],U(.02,.02,.04))}Tt(30,(l,c)=>{let h=l*t.range(13,30),u=c*e+7,d=t.range(7,11);i.add("cyl",h,0,u,[.5,d,.5],U(.62,.45,.6));for(let f=0;f<7;f++)i.add("frond",h,d-.1,u,[3.6,3,3.6],f%2?a:U(.35,.7,.62),{yaw:f*.9,sway:.2})}),Tt(36,(l,c)=>{let h=t.range(1.4,3.6);i.add(t.pick(["gem","ring","box","pyr"]),l*t.range(12,40),t.range(6,22),c*e,[h,h,h],t.pick([r,a,o]),{glow:.35,spin:t.range(-1,1),bob:1.2})}),Tt(20,(l,c)=>{let h=l*t.range(40,90),u=t.range(10,40);i.add("box",h,0,c*e,[12,u,12],t.pick([r,o,a,s]),{stripe:0});for(let d=3;d<u;d+=4)i.add("box",h,d,c*e,[12.2,.4,12.2],U(1,.8,1),{glow:.5})}),Tt(40,(l,c,h)=>i.add("ball",l*7.6,.3,c*e,[.6,.6,.6],h%2?r:a,{glow:.8})),i.build(n,e)},swamp(n){let t=new de(179),e=640,i=new si,s=U(.06,.045,.03),r=U(.12,.16,.08),a=U(.55,1,.15),o=U(.3,.16,.06);Tt(60,(l,c)=>{let h=l*t.range(10,40),u=c*e+t.range(-4,4),d=t.range(8,16);i.add("cone",h,0,u,[d*.28,d*.3,d*.28],s),i.add("cyl",h,0,u,[d*.12,d,d*.12],s),i.add("ball",h,d,u,[d*.8,d*.3,d*.8],Xt(t,U(.05,.1,.04),.3));for(let f=0;f<4;f++)i.add("cone",h+t.range(-.3,.3)*d,d*.92,u+t.range(-.3,.3)*d,[.6,d*.4,.6],r,{tilt:Math.PI,sway:.6})}),Tt(50,(l,c,h)=>{let u=l*t.range(8,20),d=c*e+3,f=t.range(-.4,.4);i.add("cyl",u,0,d,[1.1,1.5,1.1],h%3?o:U(.6,.45,.05),{tilt:f}),i.add("dome",u+.8,0,d+.8,[2.4,.2,2.4],a,{glow:.9})});for(let l=0;l<8;l++){let c=l%2?1:-1,h=c*t.range(20,36),u=l*80+20;for(let[d,f]of[[-2,-2],[2,-2],[-2,2],[2,2]])i.add("rod",h+d,0,u+f,[.3,3,.3],s);i.add("box",h,3,u,[6,4,6],Xt(t,U(.11,.08,.05))),i.add("pyr",h,7,u,[7.5,2.4,7.5],U(.16,.1,.06)),i.add("box",h-c*3.05,4.4,u,[.2,1.2,1.2],U(1,.7,.2),{glow:.8})}Tt(46,(l,c)=>i.add("ball",l*t.range(8,30),t.range(1,5),c*e+t.range(0,10),[.22,.22,.22],a,{glow:1,bob:.8})),Tt(70,(l,c)=>{let h=t.range(1,3);i.add("dome",l*t.range(8,26),-.05,c*e,[h,.15,h],Xt(t,U(.08,.2,.05),.3))});for(let l of[100,420]){for(let c of[-1,1])i.add("box",c*12,0,l,[1.6,10,1.6],o);i.add("rod",0,10.4,l,[2.2,26,2.2],o,{tilt:Math.PI/2}),i.add("cone",3,7.2,l,[.6,3,.6],a,{glow:1,tilt:Math.PI})}Tt(40,(l,c)=>{i.add("rod",l*7.4,0,c*e,[.25,1.6,.25],s)}),i.build(n,e)}};var Cy=new Je(1,1,1),ac=n=>new dt(n),bu={meridian:{sky:0,a:"#19e3ff",b:"#ff2fa8",c:"#7b3cff",fog:"#0a0620"},hexcore:{sky:1,a:"#7d6bff",b:"#18d8ff",c:"#ff2fa8",fog:"#07051c"},prism:{sky:2,a:"#a56bff",b:"#ff46b8",c:"#22dcff",fog:"#0b0824"},blackline:{sky:3,a:"#dfe9ff",b:"#ff2f9a",c:"#8f9cc8",fog:"#06070d"},...rc},wp={};for(let n in bu){let t=bu[n];wp[n]={sky:t.sky,tint:Jt[n].tint,a:ac(t.a),b:ac(t.b),c:ac(t.c),fog:Array.isArray(t.fog)?new dt().setRGB(...t.fog):ac(t.fog)}}var lc=n=>wp[n],Ep=`
  uniform float uLoop;
  float scroll(float z){ return mod(z + uDist, uLoop) - uLoop + 40.; }   // recycled once behind the camera
`;function Py(n){let t={value:0},e=new gi(new ki(900,32,20),new Ai({uniforms:{...Ot,uSky:t},side:ti,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position = p.xyww; }",fragmentShader:`${ic} varying vec3 vD; uniform float uSky, uFlip, uDark, uGloom, uHC; uniform vec3 uGrade; ${nc}
      void main(){ vec3 d = normalize(vD); d.y = mix(d.y, -d.y, uFlip); d = normalize(d + vec3(0., 1e-3, 0.)); vec3 c = sky(d, uSky, uA, uB, uC, uFog)*(1. - uDark*.93)*(1. - uGloom*.68)*(1. - uHC*.72)*uGrade;
        c += (uA*.5+vec3(.3))*exp(-abs(d.y)*22.)*uOD*.4*smoothstep(0.,.3,-d.z); gl_FragColor = vec4(c, 1.); }`}));return e.frustumCulled=!1,e.renderOrder=-100,n.add(e),t}function Iy(n){let t=new Qe(1,1,40,110);t.rotateX(-Math.PI/2);let e={uStyle:{value:0},uPlayer:{value:0},uGloss:{value:1},uPB:{value:-1}};return{mesh:Zt(n,t,{uniforms:e,transparent:!0,vs:"varying vec3 vW; void main(){ float s = .5 - position.z; s = s*s; vec3 w = vec3(position.x*420., 0., 24. - s*480.); w.x *= mix(.4,1.,s); vW = w; gl_Position = place(w); }",fs:`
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
      }`},{reflect:!1,order:0}),u:e}}function Ly(n,t){let e=new Qe(1,1),i=new Ue(e,{i0:4},t,!1),s=new de(4);for(let o=0;o<t;o++){let l=s.range(-.25,Math.PI+.25),c=s.range(6.5,26);i.set("i0",o,Math.cos(l)*c,Math.max(.3,Math.sin(l)*c*.7+.6),s.range(0,260),s.next())}i.n=t,i.commit();let r={value:4},a={value:0};return Zt(n,i.geo,{uniforms:{uLen:r,uAmt:a},...Be,side:xe,vs:`attribute vec4 i0; uniform float uLen; varying vec2 vU; varying float vS;
      void main(){ vU = uv; vS = i0.w; float z = mod(i0.z + uDist*(1.15 + i0.w*.5), 260.) - 240.;
        vec2 side = normalize(vec2(-i0.y + 1.5, i0.x)); vec3 w = vec3(i0.xy + side*position.x*(.025 + .03*i0.w), z + position.y*uLen*(.5 + i0.w));
        gl_Position = place(w); }`,fs:`varying vec2 vU; varying float vS; uniform float uAmt;
      void main(){ float a = smoothstep(0.,.5,vU.y)*smoothstep(1.,.5,vU.y)*smoothstep(200.,60.,vDepth);
        vec3 c = vS < .55 ? uA : (vS < .85 ? vec3(.9,.95,1.) : uB); gl_FragColor = vec4(c*a*uAmt*(.35+uOD*1.1), 1.); }`},{reflect:!1,order:6}),{len:r,amt:a}}function Dy(n,t){let e=new Ue(new Qe(1,1),{i0:4},t,!1),i=new de(8);for(let a=0;a<t;a++)e.set("i0",a,i.next(),i.next(),i.next(),i.next());e.n=t,e.commit();let s={uTint:{value:new dt},uAir:{value:new ge},uRing:{value:0}};return{mesh:Zt(n,e.geo,{uniforms:s,transparent:!0,depthWrite:!1,side:xe,vs:`attribute vec4 i0; uniform vec4 uAir; varying vec2 vU; varying float vA;
      void main(){ vU = uv*2.-1.; float z = mod(i0.z*130. + uDist*.85, 130.) - 122., k = .6 + i0.w*.8;
        vec3 w = vec3(mod(i0.x*90. + uTime*uAir.z*k, 90.) - 45. + sin(uTime*1.1 + i0.w*40.)*.6, mod(i0.y*26. - uTime*uAir.y*k, 26.), z);
        w.x += (w.x < 0. ? -6.2 : 6.2)*smoothstep(8.,0.,abs(w.x));           // keep the racing line clear
        vA = smoothstep(122.,70.,-z)*smoothstep(-2.,10.,-z)*smoothstep(0.,2.,w.y)*smoothstep(26.,20.,w.y);
        vec3 e = normalize(cross(vec3(0.,1.,0.), cameraPosition - w)); float sz = max(uAir.x*k, -z*.0022);
        gl_Position = place(w + e*position.x*sz*2. + vec3(0.,position.y*sz*2.,0.)); }`,fs:`varying vec2 vU; varying float vA; uniform vec3 uTint; uniform vec4 uAir; uniform float uRing;
      void main(){ float r = length(vU), a = mix(smoothstep(1.,.2,r), smoothstep(.3,.1,abs(r-.7)) + .15*step(r,.7), uRing); gl_FragColor = vec4(uTint, a*vA*uAir.w*(1.-uOD*.5)); }`},{reflect:!1,order:6}),u:s}}var Ny=`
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
  }`,Oy=Ep+`
  attribute vec4 iPos, iInfo; attribute vec3 iSize; varying vec3 vP, vS, vN; varying vec4 vI;
  void main(){ float sz = scroll(iPos.z), thin = iInfo.x > .5 && iInfo.x < 1.5 ? max(0., -sz)*.0034 : 0.;
    vec3 size = max(iSize, vec3(thin)); vI = iInfo; vI.z = min(1., (min(iSize.x, iSize.y) + .02)/max(min(size.x, size.y), .01)); // thin lights keep at least a pixel of width, dimmed to match
    vP = position; vS = size; vN = normal; float a = iPos.w, c = cos(a), s = sin(a);
    vec3 q = position*size; q.xy = mat2(c,s,-s,c)*q.xy;
    gl_Position = place(vec3(iPos.xy, 0.) + vec3(q.xy, q.z + sz)); }`;function oc(n,t,e){let i=new Ue(Cy,{iPos:4,iSize:3,iInfo:4},e.length,!1);e.forEach((s,r)=>{i.set("iPos",r,s[0],s[1],s[2],s[3]),i.set("iSize",r,s[4],s[5],s[6]),i.set("iInfo",r,s[7],s[8],0,0)}),i.n=e.length,i.commit(),Zt(n,i.geo,{uniforms:{uLoop:{value:t}},vs:Oy,fs:Ny},{order:1})}var ky={vs:Ep+`attribute vec4 iPos, iInfo; attribute vec3 iSize, bary; varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vB = bary; vSeed = iInfo.y; vH = position.y; float t = iPos.w + uTime*iInfo.z, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
      vec3 q = position*iSize; q.xz = m*q.xz; float k = iInfo.w, ck = cos(k), sk = sin(k); q.xy = mat2(ck,sk,-sk,ck)*q.xy;
      vN = normal; vN.xz = m*vN.xz; gl_Position = place(vec3(iPos.x, iPos.y + sin(uTime*.7 + iInfo.y*30.)*.6, scroll(iPos.z)) + q); }`,fs:`varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vec3 tint = vSeed < .4 ? uA : (vSeed < .75 ? uB : uC); vec3 w = fwidth(vB); vec3 l = smoothstep(vec3(0.), w*1.6 + .012, vB);
      float e = mix(.3, 1. - min(l.x, min(l.y, l.z)), near(40., 130.)); float li = .5 + .5*dot(normalize(vN), normalize(vec3(.5,.7,.6)));
      vec3 c = tint*(.05 + .42*li*li*li) + uC*.07*(1.-li) + mix(tint,vec3(1.),.35)*e*1.2 + tint*smoothstep(.5,0.,abs(vH))*.12*(1.+uBeat*.3);
      c = mix(vec3(dot(c, vec3(.3,.5,.2))), c, .65)*.45; gl_FragColor = vec4(fog(c, 255.), 1.); }`},Sp={meridian(n){let t=new de(11),e=640,i=[];for(let s=0;s<210;s++){let r=s%2?1:-1,a=t.weighted([[0,3],[1,3],[2,2]]),o=t.range(6,13),l=t.range(8,20),c=[t.range(8,26),t.range(22,58),t.range(50,125)][a],h=r*([t.range(17,24),t.range(34,52),t.range(66,120)][a]+o/2),u=s/210*e+t.range(-6,6),d=t.next();i.push([h,c/2,u,0,o,c,l,0,d]),a&&t.chance(.35)&&i.push([h,c+3.5,u,0,.35,7,.35,1,d]),a<2&&t.chance(.4)&&i.push([h-r*(o/2+.5),c*t.range(.4,.75),u,0,.7,c*.3,2.6,2,t.next()])}for(let s=0;s<e;s+=160)for(let[r,a,o,l,c]of[[-10.5,5.5,.16,.45,12],[10.5,5.5,-.16,.45,12],[0,11.6,0,18.4,.45],[0,12.6,0,13,.16]])i.push([r,a,s,o,l,c,.5,1,s%320?.1:.6]);for(let s=0;s<e;s+=16)for(let r of[-1,1])i.push([r*8.2,.9,s,0,.12,1.8,.12,1,s%64?.1:.6]);oc(n,e,i)},hexcore(n){let t=new de(23),e=480,i=[],s=15;for(let r=0;r<e;r+=24){let a=r%96===0;for(let o=0;o<6;o++){let l=o*Math.PI/3+Math.PI/2,c=Math.cos(l)*s,h=5.5+Math.sin(l)*s;if(i.push([c,h,r,l+Math.PI/2,s*1.16,a?.34:.16,a?.6:.2,1,a?.6:.1]),o!==3){for(let u=-1;u<=1;u++)if(t.chance(.8)){let d=l+Math.PI/2;i.push([c*1.1+Math.cos(d)*u*5.6,h+Math.sin(l)*1.5+Math.sin(d)*u*5.6,r+12,d,5.2,t.range(.5,2),21,3,t.next()])}}}}for(let r=0;r<e;r+=12)for(let a of[-1,1])i.push([a*8.4,.35,r,0,.3,.7,5,1,r%48?.9:.6]);oc(n,e,i)},prism(n){let t=new de(31),e=600,i=190,s=new Ue(Qi(new je(1)),{iPos:4,iSize:3,iInfo:4},i,!1);for(let a=0;a<i;a++){let o=a%2?1:-1,l=t.chance(.3),c=l?t.range(4,10):t.range(.7,2.6),h=c*t.range(1.8,4.2),u=!l&&t.chance(.35);s.set("iPos",a,o*(l?t.range(26,95):t.range(11,40)),u?t.range(9,30):h*t.range(.25,.8),a/i*e,t.next()*6),s.set("iSize",a,c,h,c),s.set("iInfo",a,0,t.next(),u?t.range(-.8,.8):0,t.range(-.35,.35))}s.n=i,s.commit(),Zt(n,s.geo,{uniforms:{uLoop:{value:e}},...ky},{order:1});let r=[];for(let a=0;a<e;a+=150)for(let o of[-1,1])r.push([o*6.3,8.2,a,o*.65,.3,19,.3,1,.1],[o*4.6,14,a+3,o*.65,.14,12,.14,1,.6]);for(let a=0;a<e;a+=15)for(let o of[-1,1])r.push([o*7.6,.5,a,.78,.42,.42,.42,1,.9]);oc(n,e,r)},blackline(n){let t=new de(47),e=600,i=[];for(let s=0;s<150;s++){let r=s%2?1:-1,a=t.range(10,80),o=t.range(1.2,3);i.push([r*t.range(13,80),a/2-2,s/150*e,t.chance(.2)?r*.3:0,o,a,t.range(8,26),3,t.chance(.07)?.6:.1])}for(let s=0;s<e;s+=50){let r=s%200===0,a=r?12:10,o=r?.6:.1;i.push([-a,7,s,0,.14,14,.14,1,o],[a,7,s,0,.14,14,.14,1,o],[0,14,s,0,a*2,.14,.14,1,o])}oc(n,e,i)},...bp},cc=class{constructor(t){this.scene=t,this.sky=Py(t),this.floor=Iy(t),this.streaks=Ly(t,160),this.air=Dy(t,420),this.groups={},this.id=null,this.target=lc("meridian"),this.curveT=0;for(let e in Sp){let i=this.groups[e]=new ns;Sp[e](i),i.visible=!1,t.add(i)}}set(t){if(this.id===t&&(this.variants?.[t]||null)===this.variant)return;if(this.id&&(this.groups[this.id].visible=!1),this.id=t,this.groups[t].visible=!0,this.variant=this.variants?.[t]||null,this.target=lc(t),this.variant==="neon"){let r=this.target;this.target={...r,a:r.c.clone(),b:r.a.clone(),c:r.b.clone(),fog:r.fog.clone().multiplyScalar(.55)}}let e=bu[t],i=e.air;this.sky.value=e.sky,this.floor.u.uStyle.value=e.sky,e.sun&&(Ot.uSun.value.set(...e.sun[0]).normalize(),Ot.uSunC.value.setRGB(...e.sun[1]),Ot.uAmb.value.setRGB(...e.sun[2])),i=(this.season==="snow"&&t==="meridian"?{color:[.92,.96,1],size:.085,fall:2.4,drift:1.4,alpha:.95}:null)||i,this.air.mesh.visible=!!i,i&&(this.air.u.uTint.value.setRGB(...i.color),this.air.u.uAir.value.set(i.size,i.fall,i.drift,i.alpha),this.air.u.uRing.value=i.ring||0),this.snap()}snap(){for(let[t,e]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]])Ot[t].value.copy(this.target[e])}update(t,{od:e,odPal:i,speed:s,playerX:r,curve:a,bend:o=1}){for(let[h,u]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]]){let d=Ot[h].value,f=this.target[u],p=1-Math.exp(-t*(e>.5?9:2.5));i&&e>.02?(Mp.copy(f).lerp(i[u],Math.min(1,e*1.1)),d.lerp(Mp,p)):d.lerp(f,p)}this.curveT+=t*.12*a*(.7+o*.3);let l=Ot.uCurve.value,c=this.curveT;l.x=se(l.x,(Math.sin(c*2.1)+Math.sin(c*1.27+1))*22e-5*a*o,2,t),l.y=se(l.y,(-16e-5+Math.sin(c*1.7)*13e-5*o)*a,2,t),this.floor.u.uPlayer.value=r,this.streaks.len.value=2+s*9+e*12,this.streaks.amt.value=Math.max(0,s*.8-.15)+e*.7}},Mp=new dt;var Uy=2.72,Fy=5.6,By=5.3,zy=2.85,Su=330,Mu=(n="")=>`varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow, uX;
  void main(){ vU = position.xy; vec3 w = vec3(uX, ${By.toFixed(2)}, uZ) + (position*vec3(${Uy}, ${Fy}, 1.)${n})*uGrow; vW = w; gl_Position = place(w); }`,hc=class{constructor(t){let e=()=>({value:new dt});this.sides=[-1,1].map(s=>{let r={uZ:{value:0},uGrow:{value:0},uOn:{value:0},uX:{value:s*zy},uK:{value:0},uPA:e(),uPB:e(),uPC:e(),uPF:e(),uTint:e()},a=Zt(t,new ua(1,48),{uniforms:r,depthWrite:!1,vs:Mu(),fs:`varying vec2 vU; varying vec3 vW; uniform float uK, uOn; uniform vec3 uPA, uPB, uPC, uPF, uTint; ${nc}
          void main(){ float r = length(vU); vec3 d = normalize(vec3(vU.x*.55, vU.y*.42 + .22, -1.)); d.xy += vU*.04*sin(r*9. - uTime*2.)*smoothstep(.35,1.,r);
            vec3 c = sky(normalize(d), uK, uPA, uPB, uPC, uPF)*1.2 + uTint*(pow(r,5.)*.6 + .04);
            gl_FragColor = vec4(c*(.72 + .28*uOn), 1.); }`},{reflect:!1,order:1.5}),o=Zt(t,new Pe(1,.07,8,72),{uniforms:r,vs:Mu(),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float a = atan(vU.y, vU.x), s = smoothstep(.1,.2,abs(fract(a*1.9099 + uTime*.35) - .5)); gl_FragColor = vec4(mix(uTint, vec3(1.), .35)*(.7 + s*.6 + uOn*.7), 1.); }`}),l=Zt(t,new Qe(2,2),{uniforms:r,...Be,vs:Mu(" + vec3(position.xy*vec2(1.7, 2.2), 0.)"),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float r = length(vU*vec2(1.62,1.54)), a = exp(-abs(r-1.)*5.)*step(1.,r)*smoothstep(1.55,1.1,r); gl_FragColor = vec4(uTint*a*(.22+.3*uOn)*arrive(), 1.); }`},{reflect:!1,order:5});return{u:r,meshes:[a,o,l]}});let i=this.frame={uZ:{value:0},uGrow:{value:0},uX:{value:0},uTint:e(),uTint2:e()};this.sides.push({u:null,meshes:[Zt(t,new Pe(1,.035,6,96),{uniforms:i,vs:"varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow; void main(){ vU = position.xy; vec3 w = vec3(0., 5., uZ) + position*vec3(9.6, 10.4, 12.)*uGrow; vW = w; gl_Position = place(w); }",fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint, uTint2;
        void main(){ gl_FragColor = vec4(mix(uFog, mix(mix(uTint, uTint2, smoothstep(-.35,.35,vU.x)), vec3(1.), .12)*.95, arrive()), 1.); }`},{reflect:!1})]}),this.show(!1)}show(t){for(let e of this.sides)for(let i of e.meshes)i.visible=t,i.userData.mirror&&(i.userData.mirror.visible=t&&this.reflect!==!1)}update(t,e,i,s){let r=t?t.s-e:1e9,a=r>-2&&r<Su;if(this.show(a),!a)return;let o=this.frame;o.uZ.value=-r,o.uGrow.value=Math.min(1,(Su-r)/60),o.uTint.value.set(i(t.worlds[0]).tint),o.uTint2.value.set(i(t.worlds[1]).tint),this.sides.forEach(({u:l},c)=>{if(!l)return;let h=i(t.worlds[c]);l.uZ.value=-r,l.uGrow.value=Math.min(1,(Su-r)/60),l.uK.value=h.sky,l.uTint.value.set(h.tint),l.uOn.value+=((s===c?1:0)-l.uOn.value)*.18,l.uPA.value.copy(h.a),l.uPB.value.copy(h.b),l.uPC.value.copy(h.c),l.uPF.value.copy(h.fog)})}};function Cs(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ae;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Tp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let p=Tp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Tp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ve(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let y=h.getComponent(d,p);o.setComponent(d+u,p,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Hy={magnet:()=>new Pe(.46,.17,5,12,Math.PI*1.2).rotateZ(-Math.PI*.1+Math.PI),double:()=>Cs([new je(.36).translate(-.3,0,0),new je(.36).translate(.3,0,0)]),warp:()=>Cs([new Ti(.42,.5,6).translate(0,.25,0).rotateX(Math.PI),new Ti(.42,.5,6).translate(0,.25,0)].map(n=>n.toNonIndexed())).translate(0,0,0),barrier:()=>new da(.5),charge:()=>new je(.4).scale(.6,1.5,.6),repair:()=>Cs([new Je(.75,.24,.24),new Je(.24,.75,.24)].map(n=>n.toNonIndexed()))},Ap={meridian:[0,"#3a2a6a","#ffd28a"],coast:[1,"#b0703c","#ffb35a"],reef:[2,"#e0607a","#ffd6a8"],dune:[3,"#b98a50","#4a2e14"],frost:[4,"#86bde6","#e4f6ff"],candy:[5,"#fff0f6","#ff3b7a"],haunt:[6,"#9aa0aa","#78d850"],caldera:[7,"#2a1410","#ff6a1a"],canopy:[8,"#9a9870","#5fb02a"],cloud:[9,"#e6ecf6","#ffc94a"],lunar:[10,"#c0c6d4","#ffcf6a"],sakura:[11,"#8e1c26","#ffcc55"],rust:[12,"#7a3a1a","#ffcc22"],hexcore:[13,"#2a2050","#ffd45c"],prism:[14,"#7a5ad0","#ff8ad8"],blackline:[15,"#c8cfe0","#ffffff"],storm:[16,"#3a4258","#ffe14a"],savanna:[17,"#a8642a","#f0c060"],vapor:[18,"#d8c8e8","#ff8ee0"],swamp:[19,"#3c4a22","#9dff3a"]},st=(n,t,e=0,i=0,s=0,r=0,a=0)=>{n=n.index?n.toNonIndexed():n,n.rotateX(r),n.rotateZ(a),n.translate(e,i,s),n.setAttribute("tone",new Qt(new Float32Array(n.attributes.position.count).fill(t),1));for(let o of Object.keys(n.attributes))["position","normal","tone"].includes(o)||n.deleteAttribute(o);return n},we=(n,t,e)=>new Je(n,t,e),Ci=(n,t,e,i=10)=>new vi(n,t,e,i),Pi=(n,t,e=10)=>new Ti(n,t,e),xi=(n,t=1)=>new Gi(n,t),dc={meridian:()=>[st(we(.7,.3,.7),0,0,.15),st(we(.07,1.5,.07),0,.15,1.05),st(xi(.12),2,.15,1.85),st(we(.5,.2,.05),2,-.1,.5,.36)],coast:()=>[st(Ci(.04,.04,1.2),3,0,.6),st(Pi(.8,.4,12),1,0,1.3),st(Pi(.81,.36,12),3,0,1.27)],reef:()=>[st(Pi(.16,1.1,6),1,0,.5,0,0,.35),st(Pi(.14,.9,6),1,.25,.4,.15,0,-.4),st(Pi(.12,.7,6),1,-.3,.3,-.1,.3,.6),st(xi(.1,0),2,.1,1.02)],dune:()=>[st(new Ti(.75,.9,4).rotateY(Math.PI/4),0,0,.45),st(new Ti(.18,.22,4).rotateY(Math.PI/4),2,0,.82)],frost:()=>[st(we(1.06,.22,1.06),3,0,.05),st(xi(.45,1).scale(1.1,.5,1),3,.1,.15),...[-.35,-.05,.3].map((n,t)=>st(Pi(.07,.4+t*.12,5),3,n,-.2-t*.06,.52,Math.PI))],candy:()=>[st(new ki(.42,12,6,0,Math.PI*2,0,Math.PI/2).scale(1,1.3,1),1),st(xi(.13),2,0,.62),st(Ci(.015,.015,.3,4),4,.05,.85,0,0,-.3)],haunt:()=>[st(new vi(.42,.42,.22,14,1,!1,-Math.PI/2,Math.PI),0,0,0,0,Math.PI/2,0),st(we(.84,.3,.22),0,0,0),st(we(.07,.6,.07),1,0,.75),st(we(.34,.07,.07),1,0,.88)],caldera:()=>[st(Pi(.22,1,5),0,-.25,.5,0,0,.25),st(Pi(.26,1.3,5),0,.15,.62,.1,0,-.15),st(Pi(.18,.7,5),0,.35,.35,-.2,.2,-.5),st(xi(.1,0),2,.02,1.25),st(xi(.08,0),2,-.38,.96)],canopy:()=>[st(xi(.45,0),1,-.15,.3),st(xi(.35,0),1,.25,.42,.1),st(xi(.3,0),1,0,.7,-.1),st(Pi(.04,.9,4),1,.4,-.2,.52,Math.PI)],cloud:()=>[st(new ki(.45,14,6,0,Math.PI*2,0,Math.PI/2),1),st(Ci(.02,.02,.5,4),1,0,.6),st(xi(.07),2,0,.88)],lunar:()=>[st(Ci(.05,.05,.6),0,0,.3),st(Pi(.5,.22,14),0,0,.72,0,Math.PI+.5),st(Ci(.02,.02,.4,4),4,0,.8,.05,.5),st(xi(.06),2,0,.95,.15)],sakura:()=>[st(new Ti(.8,.32,4).rotateY(Math.PI/4),4,0,.16),st(we(.5,.25,.5),0,0,.42),st(new Ti(.6,.26,4).rotateY(Math.PI/4),4,0,.66),st(Ci(.03,.03,.4,4),1,0,.95),st(xi(.07),2,0,1.17)],rust:()=>[st(Ci(.22,.26,.18),4,0,.09),st(Ci(.18,.18,.3,10),2,0,.33),st(new ki(.18,10,5,0,Math.PI*2,0,Math.PI/2),2,0,.48),st(we(.06,.06,.06),4,0,.66)],hexcore:()=>[st(Ci(.34,.4,.3,6),0,0,.15),st(new Pe(.28,.04,4,6),2,0,.45,0,Math.PI/2),st(Ci(.12,.12,.5,6),2,0,.55)],prism:()=>[st(new je(.3).scale(.8,2.4,.8),2,0,.6),st(new je(.2).scale(.8,2,.8),1,.3,.3,.1,0,-.5),st(new je(.18).scale(.8,2,.8),1,-.3,.25,-.1,0,.5)],blackline:()=>[st(we(1.02,.06,1.02),3,0,.03),st(we(.04,.5,.04),3,0,.3)],storm:()=>[st(Ci(.04,.06,1.3,6),0,0,.65),st(xi(.16,1),2,0,1.4),st(new Pe(.22,.025,4,12),2,0,1,0,Math.PI/2)],savanna:()=>[st(Ci(.38,.38,.25,12),0,0,.12),st(Pi(.7,.7,12),1,0,.6),st(Ci(.02,.02,.3,4),4,0,1.05)],vapor:()=>[st(we(.45,.2,.45),0,0,.1),st(Ci(.12,.14,.25,8),0,0,.32),st(xi(.3,2).scale(.9,1.1,1),0,0,.7),st(we(.5,.08,.06),4,0,.72,.28),st(new ki(.31,10,5,0,Math.PI*2,0,Math.PI/2.4),1,0,.75,-.03)],swamp:()=>[st(Ci(.32,.32,.7,12),0,0,.35),st(new Pe(.32,.03,4,14),1,0,.2,0,Math.PI/2),st(new Pe(.32,.03,4,14),1,0,.55,0,Math.PI/2),st(new ki(.3,12,4,0,Math.PI*2,0,Math.PI/2).scale(1,.35,1),2,0,.7),st(Pi(.07,.45,6),2,.2,.35,.3,Math.PI)]},fn=(n,t)=>new ki(n,12,4,0,Math.PI*2,0,Math.PI/2).scale(1,t/n,1),wu=n=>new vi(n,n,.02,16),ts=(n,t)=>Array.from({length:n},(e,i)=>t(i,i/n*Math.PI*2)),Rp={meridian:()=>[st(we(1.08,.02,.06),2,0,.01,.52),st(we(1.08,.02,.06),2,0,.01,-.52)],coast:()=>ts(7,(n,t)=>st(fn(.16+n%3*.05,.07),3,Math.cos(t)*.55,0,Math.sin(t)*.55)),reef:()=>[...ts(5,(n,t)=>st(Pi(.07,.35+n%2*.2,5),1,Math.cos(t)*.58,.15,Math.sin(t)*.58)),...ts(4,(n,t)=>st(xi(.05,0),2,Math.cos(t+.5)*.5,.5+n*.25,Math.sin(t+.5)*.5))],dune:()=>[st(fn(.62,.32).scale(1,1,.6),0,-.3,0,.15),st(fn(.5,.22).scale(1,1,.7),0,.35,0,-.2)],frost:()=>[st(fn(.6,.35).scale(1,1,.7),3,-.2,0,.3),st(fn(.45,.25),3,.4,0,-.25),st(fn(.3,.18),3,-.45,0,-.4)],candy:()=>ts(14,(n,t)=>st(we(.12,.04,.04),n%2?1:2,Math.cos(t*3.1)*(.35+n%4*.08),.02,Math.sin(t*2.3)*.6,0,t)),haunt:()=>[st(new Pe(.62,.05,4,18),2,0,.03,0,Math.PI/2),...ts(5,(n,t)=>st(we(.16,.1+n%2*.08,.14),0,Math.cos(t)*.62,.05,Math.sin(t)*.62,t,0))],caldera:()=>[st(wu(.7).scale(1,1,.75),2,0,.01),...ts(6,(n,t)=>st(Pi(.1,.22,5),0,Math.cos(t)*.68,.1,Math.sin(t)*.52))],canopy:()=>ts(5,(n,t)=>st(new Pe(.3,.035,4,8,Math.PI),1,Math.cos(t)*.5,0,Math.sin(t)*.5,0,0).rotateY(t)),cloud:()=>ts(6,(n,t)=>st(xi(.2+n%2*.08,1),3,Math.cos(t)*.55,.05,Math.sin(t)*.55)),lunar:()=>[st(new Pe(.66,.08,4,20),0,0,.02,0,Math.PI/2),...ts(4,(n,t)=>st(xi(.07,0),0,Math.cos(t+1)*.8,.03,Math.sin(t+1)*.8))],sakura:()=>ts(12,(n,t)=>st(fn(.07,.015).scale(1.6,1,1),n%3?3:1,Math.cos(t*2.7)*(.3+n%3*.13),.01,Math.sin(t*1.9)*.6)),rust:()=>[st(we(.4,.06,.25),4,-.45,.08,.35,0,.3),st(we(.3,.05,.3),0,.5,.06,-.3,0,-.25),st(Ci(.06,.06,.5,6),0,.3,.05,.5,0,Math.PI/2)],hexcore:()=>[st(new Pe(.62,.03,4,6),2,0,.02,0,Math.PI/2),st(new Pe(.45,.025,4,6),2,0,.02,0,Math.PI/2)],prism:()=>ts(5,(n,t)=>st(new je(.12).scale(.7,2.4,.7),2,Math.cos(t)*.62,.15,Math.sin(t)*.62,.3*Math.cos(t),.3*Math.sin(t))),blackline:()=>[st(we(1.12,.01,.02),3,0,.005,.56),st(we(1.12,.01,.02),3,0,.005,-.56),st(we(.02,.01,1.12),3,.56,.005),st(we(.02,.01,1.12),3,-.56,.005)],storm:()=>[st(wu(.75).scale(1,1,.8),4,0,.01),st(new Pe(.7,.02,4,20),2,0,.02,0,Math.PI/2)],savanna:()=>ts(6,(n,t)=>st(Pi(.09,.35+n%3*.12,4),1,Math.cos(t)*.6,.15,Math.sin(t)*.6,.2*Math.sin(t),.2*Math.cos(t))),vapor:()=>[st(we(1.12,.12,1.12),3,0,.06),st(we(1.16,.04,1.16),1,0,.12)],swamp:()=>[st(wu(.72).scale(1,1,.8),2,0,.01),...ts(3,(n,t)=>st(fn(.08,.06),2,Math.cos(t)*.45,.02,Math.sin(t)*.4))]},Cp=n=>{let t=Cs((Rp[n]||Rp.meridian)());return t.computeVertexNormals(),t},Pp=n=>{let t=(dc[n]||dc.meridian)(),e=[];for(let s of[-1,1]){e.push(st(we(1,7.6,1),0,s*6.7,3.8),...[1.2,3.4,5.6].map(r=>st(we(1.14,.2,1.14),2,s*6.7,r)));for(let r of t)e.push(r.clone().scale(1.7,1.7,1.7).translate(s*6.7,8.5,0))}e.push(st(we(14.6,1.1,1.2),0,0,8),st(we(13.4,.14,1.26),2,0,7.4),st(we(12.4,1.7,.12),5,0,6.1));let i=Cs(e);return i.computeVertexNormals(),i},Ip=n=>{let t=Cs((dc[n]||dc.meridian)());return t.computeVertexNormals(),t},$n=`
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
`,Lp=`
  attribute vec4 iPos; attribute vec4 iSize; varying vec3 vP, vS, vN; varying float vKind;
  void main(){ vP = position; vS = iSize.xyz; vN = normal; vKind = iSize.w;
    gl_Position = place(iPos.xyz + vec3(0., iSize.y*.5, -iSize.z*.5) + position*iSize.xyz); }`,uc={orb:()=>new Gi(.36,1),shard:()=>new je(.42).scale(.72,1.25,.72),cube:()=>new Je(.5,.5,.5).rotateX(.615).rotateZ(Math.PI/4),halo:()=>new Pe(.34,.085,4,6),delta:()=>new fa(.5),pumpkin:()=>{let n=new ki(.38,12,8),t=n.attributes.position,e=new B;for(let s=0;s<t.count;s++){e.fromBufferAttribute(t,s);let r=Math.atan2(e.z,e.x),a=1+.09*Math.cos(r*8);e.x*=a,e.z*=a,e.y*=.78,t.setXYZ(s,e.x,e.y,e.z)}let i=new vi(.035,.05,.16,5).translate(0,.33,0);return Cs([n.toNonIndexed(),i.toNonIndexed()].map(s=>(s.deleteAttribute("uv"),s)))},star:()=>{let n=new Gi(.2,0).attributes.position,t=[];for(let i=0;i<n.count;i+=3){let s=[0,1,2].map(a=>new B().fromBufferAttribute(n,i+a)),r=s[0].clone().add(s[1]).add(s[2]).normalize().multiplyScalar(.52);for(let a=0;a<3;a++)t.push(...s[a],...s[(a+1)%3],...r)}let e=new Ae;return e.setAttribute("position",new Qt(t,3)),e}},fc=class{constructor(t){this.skinU={uSkin:{value:0},uBody:{value:new dt},uTrim:{value:new dt}},this.setSkin("meridian");let e=new Je(1,1,1),i={iPos:4,iSize:4};this.solid=new Ue(e,i,120),Zt(t,this.solid.geo,{uniforms:this.skinU,vs:Lp,fs:$n+`varying vec3 vP, vS, vN; varying float vKind;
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
        }`}),this.field=new Ue(e,i,120),Zt(t,this.field.geo,{uniforms:this.skinU,transparent:!0,depthWrite:!1,side:xe,vs:Lp,fs:$n+`varying vec3 vP, vS, vN; varying float vKind;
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
        }`},{order:4}),this.ball=new Ue(Qi(new Gi(1,0)),{iPos:4,iSpin:4},40),Zt(t,this.ball.geo,{uniforms:this.skinU,vs:`attribute vec4 iPos, iSpin; attribute vec3 bary; varying vec3 vB, vN; varying float vK;
        void main(){ vB = bary; vK = iSpin.w; float a = iSpin.y, c = cos(a), s = sin(a); mat2 m = mat2(c,s,-s,c);
          vec3 q = position; q.yz = m*q.yz; vN = normal; vN.yz = m*vN.yz; q *= iSpin.x;
          if(iSpin.w > .5){ q.xy += position.xy*.0; } gl_Position = place(iPos.xyz + q); }`,fs:$n+`varying vec3 vB, vN; varying float vK;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.22,.0,length(vB-.3333));
          vec3 sk = mix(uBody*.75, skin(normalize(vN).xy*2.2 + normalize(vN).zz, 1. + normalize(vN).y, 2.), nr);
          vec3 c = mix(sk*(.3 + (.5+.5*n.y)*.5), HOT*.4, .2) + mix(HOT,vec3(1.),.3)*e*2.0 + HOT*core*(1.+uBeat*.3)*1.2*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mover=new Ue(Qi(new je(1)),{iPos:4},24),Zt(t,this.mover.geo,{uniforms:this.skinU,vs:`attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
        void main(){ vB = bary; float t = uTime*3.4 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*vec3(1.18,1.36,1.18); q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:$n+`varying vec3 vB, vN;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.25,.0,length(vB-.3333));
          vec3 sk = mix(uBody*.75, skin(normalize(vN).xy*2. + normalize(vN).zz, 1. + normalize(vN).y, 2.), nr);
          vec3 c = mix(sk*(.3 + (.5+.5*n.y)*.5), HOT*.45, .22) + mix(HOT,vec3(1.),.25)*e*2.2 + HOT*core*(1.+uBeat*.3)*1.4*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mark=new Ue(new Qe(1,1,1,24).rotateX(-Math.PI/2),i,240),Zt(t,this.mark.geo,{uniforms:this.skinU,...Be,vs:`attribute vec4 iPos, iSize; varying vec2 vP, vS; varying vec2 vK;
        void main(){ vP = position.xz*iSize.xz; vS = iSize.xz*.5; vK = vec2(iSize.w, iPos.w); gl_Position = place(vec3(iPos.x,.03,iPos.z) + position*vec3(iSize.x,1.,iSize.z)); }`,fs:$n+`varying vec2 vP, vS; varying vec2 vK;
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
          gl_FragColor = vec4(charged(c)*a*exp(-vDepth*vDepth/62500.), 1.); }`},{reflect:!1,order:3}),this.core=new Ue(Qi(uc.orb()),{iPos:4,iLook:4},260),this.coreMesh=Zt(t,this.core.geo,this.coreSpec={vs:`attribute vec4 iPos, iLook; attribute vec3 bary; varying vec3 vB, vN; varying vec4 vL;
        void main(){ vB = bary; vL = iLook; float t = uTime*2.6 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*iLook.x; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,uniforms:{uPump:this.pump={value:0}},fs:`varying vec3 vB, vN; varying vec4 vL; uniform float uPump;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float nr = near(35., 110.), e = mix(.35, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 tint = vL.y > 1.5 ? vec3(1.,.70,.12) : mix(vec3(.06,.72,1.), vec3(1.,.14,.62), vL.y); if(uPump > .5 && vL.y < 1.5) tint = mix(vec3(1.,.42,.04), vec3(1.,.2,.02), vL.y); tint = mix(tint, vec3(1.,.97,1.), uOD*.6);
          float f = mix(.75, .5+.5*normalize(vN).z, nr); vec3 c = tint*(.12 + f*f*.6) + mix(tint,vec3(1.),.25)*e*.6 + vec3(.12)*pow(max(f,0.),6.)*nr;
          gl_FragColor = vec4(fog(c*mix(.55, 1., near(60., 200.)), 290.), 1.); }`}),this.halo=new Ue(new Qe(1,1),{iPos:4,iLook:4},260),Zt(t,this.halo.geo,{...Be,side:xe,vs:`attribute vec4 iPos, iLook; varying vec2 vU; varying vec4 vL;
        void main(){ vU = uv*2.-1.; vL = iLook; gl_Position = place(iPos.xyz + vec3(position.xy*iLook.x*(2.1+uBeat*.2), .0)); }`,fs:`varying vec2 vU; varying vec4 vL;
        void main(){ float r = length(vU); float a = exp(-r*r*5.)*.20*near(60., 200.);
          if(vL.y > .5){ float an = atan(vU.y,vU.x)+uTime*1.5; a += smoothstep(.07,.0,abs(r-.72))*step(.3,fract(an*.955))*1.1; }
          vec3 tint = vL.y > 1.5 ? vec3(1.,.72,.15) : mix(vec3(.1,.75,1.), vec3(1.,.2,.8), vL.y); gl_FragColor = vec4(tint*a*smoothstep(1.,.8,r)*exp(-vDepth*vDepth/62500.)*(1.+uOD*.5), 1.); }`},{order:5}),this.ring=new Ue(new Pe(1,.07,6,32),{iPos:4,iCol:4},48),Zt(t,this.ring.geo,{...Be,side:xe,vs:`attribute vec4 iPos, iCol; varying vec4 vC; varying vec3 vP;
        void main(){ vC = iCol; vP = position; float s = iPos.w*(1. + .06*sin(uTime*7. + iCol.w*9.)); gl_Position = place(iPos.xyz + position*s); }`,fs:`varying vec4 vC; varying vec3 vP;
        void main(){ float an = atan(vP.y, vP.x), run = .55 + .45*sin(an*6. - uTime*9.*sign(vC.w - .5));
          gl_FragColor = vec4(vC.rgb*run*1.6*arrive()*(1. + uOD*.4), 1.); }`},{order:5}),this.pow=[...Mn,"repair"].map(s=>{let r=Hy[s](),a=new Ue(Qi(r.index?r.toNonIndexed():r),{iPos:4},8);return Zt(t,a.geo,{uniforms:{uPc:{value:new dt(s==="repair"?"#5dff8a":Si[s].tint)}},vs:`attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
          void main(){ vB = bary; float t = uTime*2.2 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
            vec3 q = position*1.25; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:`uniform vec3 uPc; varying vec3 vB, vN;
          void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), f = .5+.5*normalize(vN).z;
            vec3 c = uPc*(.25 + f*.7) + mix(uPc, vec3(1.), .5)*e*(1.4 + .6*sin(uTime*8.)) + vec3(.2)*pow(f, 8.);
            gl_FragColor = vec4(fog(c, 300.), 1.); }`},{reflect:!1,order:3}),a}),this.cage=new Ue(new Qe(1,1),{iPos:4,iCol:4},24),Zt(t,this.cage.geo,{...Be,side:xe,vs:`attribute vec4 iPos, iCol; varying vec2 vU; varying vec4 vC;
        void main(){ vU = uv*2.-1.; vC = iCol; gl_Position = place(iPos.xyz + vec3(position.xy*iPos.w, 0.)); }`,fs:`varying vec2 vU; varying vec4 vC;
        void main(){ float r = length(vU), an = atan(vU.y, vU.x);
          float ring = smoothstep(.05, .0, abs(r - .78))*step(.45, fract(an*1.273 + uTime*.9)) + smoothstep(.035, .0, abs(r - .62))*step(.5, fract(-an*.955 + uTime*1.4))*.8;
          float a = (exp(-r*r*4.)*.35 + ring*1.3)*smoothstep(1., .85, r)*(.85 + .15*sin(uTime*10.));
          gl_FragColor = vec4(vC.rgb*a*exp(-vDepth*vDepth/62500.), 1.); }`},{order:5}),this.powC=Mn.map(s=>new dt(Si[s].tint)),this.repC=new dt("#5dff8a"),this.top=new Ue(Ip("meridian"),{iPos:4,iSize:4},120),this.foot=new Ue(Cp("meridian"),{iPos:4,iSize:4},120);for(let s of[this.top,this.foot])Zt(t,s.geo,{uniforms:this.skinU,vs:`uniform float uSkin; attribute vec4 iPos, iSize; attribute float tone; varying vec3 vN; varying float vT, vY;
        void main(){ vN = normal; vT = tone; vY = position.y; vec3 p = position; float t = uTime + iPos.x*.7 + iPos.z*.13, k = iPos.w;
          // each world's toppers move in their own way (k = 1 for toppers, 0 for footings)
          if(k > .5){
            if(abs(uSkin - 5.) < .5){ float j = sin(t*7.); p.xz *= 1. + .1*j; p.y *= 1. - .12*j; }                                  // jelly
            else if(abs(uSkin - 6.) < .5) p.y += .15 + .12*sin(t*2.2);                                                                // a ghostly float
            else if(abs(uSkin - 9.) < .5 || abs(uSkin - 2.) < .5) p.y += .08*sin(t*1.7);                                            // bobbing
            else if(abs(uSkin - 14.) < .5 || abs(uSkin - 13.) < .5 || abs(uSkin - 10.) < .5){ float a = t*.9, c = cos(a), s = sin(a); p.xz = mat2(c,s,-s,c)*p.xz; } // turning
            else if(abs(uSkin - 8.) < .5 || abs(uSkin - 17.) < .5) p.x += p.y*.08*sin(t*1.3);                                       // swaying in the wind
          }
          gl_Position = place(iPos.xyz + p*iSize.xyz); }`,fs:$n+`varying vec3 vN; varying float vT, vY;
        void main(){ vec3 n = normalize(vN); float l = .45 + .55*max(0., dot(n, normalize(vec3(.3,.9,.5)))), nr = near(30., 200.);
          vec3 base = vT < .5 ? uBody : vT < 1.5 ? uTrim : vT < 2.5 ? uTrim : vT < 3.5 ? vec3(.95) : vec3(.03,.03,.04);
          vec3 c = base*l*.95 + (vT > 1.5 && vT < 2.5 ? uTrim*(1.3 + uBeat*.6) : vec3(0.)) + HOT*.12*smoothstep(.15,.0,vY)*nr;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`});this.gateU={uGateZ:{value:0}},this.gate=Zt(t,Pp("meridian"),{uniforms:{...this.skinU,...this.gateU},vs:"uniform float uGateZ; attribute float tone; varying vec3 vN, vQ; varying float vT; void main(){ vN = normal; vT = tone; vQ = position; gl_Position = place(position + vec3(0., 0., uGateZ)); }",fs:$n+`varying vec3 vN, vQ; varying float vT;
        void main(){ vec3 n = normalize(vN); float l = .45 + .55*max(0., dot(n, normalize(vec3(.3,.9,.5))));
          vec3 base = vT < .5 ? uBody : vT < 1.5 ? uTrim : vT < 2.5 ? uTrim : vT < 3.5 ? vec3(.95) : vT < 4.5 ? vec3(.03,.03,.04) : vec3(1.);
          vec3 c = base*l*.95 + (vT > 1.5 && vT < 2.5 ? uTrim*(1.4 + uBeat*.8) : vec3(0.));
          if(vT > 4.5){ float k = mod(floor(vQ.x*1.6) + floor((vQ.y - 5.25)*1.6), 2.); c = mix(vec3(.04), vec3(1.15), k) + uTrim*.25*(.5 + .5*sin(uTime*6. + vQ.x)); }
          gl_FragColor = vec4(mix(uFog, fog(c, 420.), arrive()), 1.); }`},{reflect:!1,order:2}),this.gate.visible=!1,this.y={y0:0,y1:0,k:1}}setSkin(t){let e=Ap[t]||Ap.meridian,i=this.skinU;if(this.skinId=t,i.uSkin.value=e[0],i.uBody.value.set(e[1]),i.uTrim.value.set(e[2]),this.gate&&(this.gate.geometry.dispose(),this.gate.geometry=Pp(t)),!!this.top)for(let[s,r]of[[this.top,Ip(t)],[this.foot,Cp(t)]]){let a=s.geo;for(let o of["position","normal","tone"])a.setAttribute(o,r.attributes[o]);a.index=null,a.setDrawRange(0,r.attributes.position.count)}}setOrb(t,e=null){let i=e==="halloween";this.pump.value=i?1:0;let s=Qi((i?uc.pumpkin:uc[t]||uc.orb)());for(let r in this.core.geo.attributes)this.core.a[r]||this.core.geo.deleteAttribute(r);for(let r in s.attributes)this.core.geo.setAttribute(r,s.attributes[r]);this.core.geo.setDrawRange(0,s.attributes.position.count)}update(t,e,i=null){let s=(x,_,M,S,v)=>i&&Math.abs(x-i.x)<S+2.2&&Math.abs(M-v/2-i.z)<v/2+2.6&&_<i.y+1.4,{solid:r,field:a,mover:o,mark:l,core:c,halo:h,ball:u}=this,d=this.y,f=this.top,p=this.foot,y=t.mode.length,g=y?y-t.dist:1e9;this.gate.visible=g<340&&g>-25&&!i,this.gateU.uGateZ.value=-g;for(let x of[r,a,o,l,c,h,u,f,p,this.cage,this.ring,...this.pow])x.reset();let m=(x,_,M,S,v,E,C,R,D)=>{let k=x.next();k>=0&&(x.set("iPos",k,_,M,S,v),x.set("iSize",k,E,C,R,D))};for(let x of t.gen.obstacles){if(x.dead)continue;let _=x.s-t.dist;if(_>335)break;let M=x.roll&&_>0?-_*(1+x.roll):-_,S=wn(x,_);so(x,_,d);let v=x.hw*2,E=d.y1-d.y0;if(!s(S,d.y0,M,x.hw,x.len)){if(x.type==="low"||x.type==="high")m(a,S,d.y0,M,0,v,E,x.len,x.type==="low"?3:4),m(l,S,0,M-x.len/2,1,v*1.1,1,5,x.type==="low"?1:2);else if(x.type==="mover"){let C=o.next();C>=0&&o.set("iPos",C,S,1.42,M-x.len/2,x.id),m(l,S,0,M-x.len/2,1,4.4,1,5,0)}else if(x.type==="roller"){let C=u.next();C>=0&&(u.set("iPos",C,S,1.45,M-x.len/2,0),u.set("iSpin",C,1.65,(t.dist+_*2)*-.6%6.2832,0,0)),m(l,S,0,-_-x.len/2,1,4.2,1,5,0)}else if(x.type==="pendulum"){let C=u.next();C>=0&&(u.set("iPos",C,S,1.6,M-x.len/2,0),u.set("iSpin",C,1.45,e*.6%6.2832,0,1)),m(r,S,3,M-x.len/2+.06,0,.12,9,.12,2),m(l,S,0,M-x.len/2,1,4.2,1,5,0)}else if(x.type==="laser")m(a,S,d.y0,M,0,v,E,x.len,3),m(a,S,.45,M,0,v,.08,.08,3),m(l,S,0,M-x.len/2,1,v*1.1,1,5,1);else if(x.type==="strike"){m(a,S,d.y0,M,0,v*.7,30,x.len,7);let C=Math.min(1,Math.max(0,(x.settle1*2-_)/(x.settle1*.35))),R=Math.min(Math.max(_,0),80);R>1&&C>0&&m(l,S,0,-_+R/2,C,v*1.02,1,R,7),m(l,S,0,M-x.len/2,1,v*1.3,1,x.len+3,0)}else if(x.type==="train"){m(r,S,0,M,0,v*.96,2.9,x.len,2),m(r,S,2.9,M-.4,0,v*.6,.25,x.len-.8,1),m(a,S-v*.28,1.05,M+.05,0,.42,.42,.1,3),m(a,S+v*.28,1.05,M+.05,0,.42,.42,.1,3);let C=Math.min(Math.max(_,0),90);C>1&&m(l,S,0,-_+C/2,.55+.45*Math.sin(e*16),v*1.02,1,C,7)}else if(x.type==="pit")m(r,S,0,M,0,v,.05,x.len,6),m(a,S,0,M,0,v,.42,.12,3),m(a,S,0,M-x.len+.12,0,v,.7,.12,3),m(l,S,0,M-x.len/2,1,v*1.1,1,5,1);else{if(E>.02&&m(r,S,d.y0,M,0,v,E,x.len,x.type==="popup"||x.type==="drop"||x.type==="riser"?1:x.type==="wall"||x.type==="crusher"?2:0),E>.3&&d.y0<.3&&x.type!=="wall"){let C=p.next();C>=0&&(p.set("iPos",C,S,0,M-x.len/2,0),p.set("iSize",C,v*1.08,1,x.len+.9,0))}if(E>.3&&x.type!=="wall"){let C=f.next(),R=Math.min(v,2.4)*.5;C>=0&&(f.set("iPos",C,S,d.y1-.02,M-x.len/2,1),f.set("iSize",C,R*1.9,R*1.5,Math.min(R*1.9,x.len*1.1),0))}E>.4&&m(l,S,0,M-x.len/2,1,4.2,1,x.len+4.5,0)}if(x.type==="riser"||x.type==="mover"||x.type==="popup"||x.type==="crusher"||x.type==="drop"||x.type==="roller"||x.type==="pendulum"||x.type==="laser"){let C=Math.min(9,t.speed*.14);m(l,x.x,0,M-x.len/2,Math.min(1,Math.max(0,(x.settle1*1.5-_)/(x.settle1*.4))),2,1,C,5)}}}let b=(x,_,M,S,v,E)=>{let C=this.ring.next();C>=0&&(this.ring.set("iPos",C,x,_,M,S),this.ring.set("iCol",C,v[0],v[1],v[2],E))};for(let x of t.gen.rails){let _=x.s-t.dist,M=x.end-t.dist;if(_>300)break;if(M<-6)continue;let S=-Math.max(_,-6),v=Math.min(M,300)-Math.max(_,-6);m(r,x.x,x.y-.16,S,0,.2,.12,v,1),m(a,x.x,x.y-.1,S,0,.26,.05,v,3);for(let E=Math.ceil((t.dist+Math.max(_,-6))/7)*7;E<x.end&&E<t.dist+300;E+=7)m(r,x.x,0,-(E-t.dist),0,.09,x.y-.16,.09,2)}for(let x of t.gen.teles){let _=x.s-t.dist;if(_>300)break;if(_<-6)continue;let M=x.id*.37%1,S=[.5+.5*Math.cos(6.283*M),.5+.5*Math.cos(6.283*(M+.33)),.5+.5*Math.cos(6.283*(M+.67))];b(ie(x.from),1.25,-_,1.05,S,1),b(ie(x.from),1.25,-_,.7,S,0),b(ie(x.to),1.25,-_,1.05,S,0),m(l,ie(x.from),0,-_+2,1,2.2,1,6,6),m(l,ie(x.to),0,-_-3,1,2.2,1,6,6)}for(let x of t.gen.phrases){let _=x.zone;if(!_||_.kind!=="magnet"||!_.side)continue;let M=_.a-t.dist,S=(_.b||_.a+400)-t.dist;if(M>300)break;if(!(S<-10))for(let v=Math.ceil((t.dist+Math.max(M,-8))/14)*14;v<t.dist+Math.min(S,300);v+=14)b(_.side*6.4,1.8,-(v-t.dist),1.6,[.3,.6,1],_.side>0?1:0)}for(let x of t.gen.pads){let _=x.s-t.dist;if(_>300)break;_>-4&&m(l,x.x,0,-_+1.6,x.got?.25:1,2.4,1,3.2,6)}for(let x of t.gen.orbs){if(x.got)continue;let _=x.s-t.dist;if(_>300)break;if(s(x.px,x.py-.4,-_,.4,.4))continue;let M=c.next();if(M<0)break;h.next();let S=(x.prism?1.9:1)*Math.min(1,(300-_)/40),v=x.prism?Math.sin(e*3+x.id)*.12:0,E=x.weak&&t.boss?.exposed===x.wave,C=x.weak?E?2.6+Math.sin(e*14)*.3:1:x.strike?1.7:x.triple?1.3:1,R=E||x.strike&&!x.weak||x.triple?2:x.prism?1:0;c.set("iPos",M,x.px,x.py+v,-_,x.id*.35),c.set("iLook",M,S*C,R,0,0),h.set("iPos",M,x.px,x.py+v,-_,0),h.set("iLook",M,S*C,R,0,0)}for(let x of t.gen.pows){if(x.got)continue;let _=x.s-t.dist;if(_>300)break;if(_<-3)continue;let M=Mn.indexOf(x.kind),S=this.pow[M],v=S.next(),E=this.cage.next(),C=Math.sin(e*3+x.id)*.15,R=this.powC[M];v>=0&&S.set("iPos",v,x.x,x.y+C,-_,x.id),E>=0&&(this.cage.set("iPos",E,x.x,x.y+C,-_,3.4),this.cage.set("iCol",E,R.r,R.g,R.b,0))}for(let x of t.gen.repairs){if(!x.live||x.got)continue;let _=x.s-t.dist;if(_>110)break;if(_<-3)continue;let M=this.pow[this.pow.length-1],S=M.next(),v=this.cage.next(),E=Math.sin(e*4+x.id)*.18,C=this.repC,R=Math.min(1,(110-_)/20);S>=0&&M.set("iPos",S,x.x,x.y+E-(1-R)*3,-_,x.id),v>=0&&(this.cage.set("iPos",v,x.x,x.y+E-(1-R)*3,-_,3.6*R),this.cage.set("iCol",v,C.r,C.g,C.b,0)),m(l,x.x,0,-_,1,2.4,1,3,0)}for(let x of t.gen.phrases){let _=x.risk;if(!_)continue;if(_.a-t.dist>330)break;if(_.b<t.dist-4)continue;let M=Math.max(_.a,t.dist-3),S=_.b-M;S>1&&m(l,ie(_.lane),0,-((M+_.b)/2-t.dist),1,2.1,1,S,8)}for(let x of[r,a,o,l,c,h,u,f,this.foot,this.cage,this.ring,...this.pow])x.commit()}};var Mt={ico:(n,t=1)=>new Gi(n,t),oct:n=>new je(n),ring:(n,t)=>new Pe(n,t,5,18),box:(n,t,e)=>new Je(n,t,e),cyl:(n,t,e,i=8)=>new vi(n,t,e,i),cone:(n,t,e=6)=>new Ti(n,t,e)},wt=(n,t,e=[0,0,0],i=0,s=0,r=0,a=0)=>({g:n,o:t,r:e,ax:i,sp:s,look:r,sway:Array.isArray(a)?a:[a*3,a%1]}),Gy=[{tint:"#ff2f9a",glow:"#ffd2ee",parts:[wt(Mt.ico(2.6,1),[0,0,0],[0,0,0],2,.4,2),wt(Mt.ring(5.4,.45),[0,0,0],[0,0,0],1,.7,1),wt(Mt.ring(7.2,.35),[0,0,0],[0,0,.5],1,-.45,1),...[[-1,1],[1,1],[-1,-1],[1,-1]].map(([n,t])=>wt(Mt.oct(1.5),[n*9.5,t*3.5,1],[0,0,0],2,1.6,0)),wt(Mt.box(22,.6,2.4),[0,-.2,1.5],[0,0,0],0,0,0),wt(Mt.box(.6,12,1.6),[0,0,1.5],[0,0,0],0,0,0)]},{tint:"#ff8a2a",glow:"#ffe3b0",parts:[wt(Mt.box(13,4.5,9),[0,0,0]),wt(Mt.box(9,2.6,7),[0,3.4,-.5]),wt(Mt.cone(5.5,3.5,4),[0,-1.2,5.8],[Math.PI/2,Math.PI/4,0],0,0,0),...[-1,1].map(n=>wt(Mt.cyl(.9,.9,9),[n*3,3.6,5],[Math.PI/2,0,0],0,0,1)),...[-1,1].map(n=>wt(Mt.cyl(2.6,2.6,2,10),[n*7.4,-1.6,0],[0,0,Math.PI/2],3,4,0)),wt(Mt.ico(1.4,1),[0,3.6,3.2],[0,0,0],2,.6,2)]},{tint:"#3dffb0",glow:"#d0fff0",parts:[wt(Mt.ico(4.2,1),[0,-1,0],[0,0,0],2,.2,0),...[-1,0,1].flatMap((n,t)=>[0,1,2,3].map(e=>wt(Mt.ico(1.6-e*.15,1),[n*(2.2+e*1.5),2+e*2.1,1+e*.6],[0,0,0],0,0,0,t*10+(e+1)*.22))),...[-1,0,1].map((n,t)=>wt(Mt.cone(1.4,3.2,5),[n*8.2,10.6,4],[Math.PI/2,0,0],0,0,2,t*10+.88)),...[-1,1].map(n=>wt(Mt.cone(1.6,5,4),[n*5,-2,-2],[0,0,n*2.2],0,0,1))]},{tint:"#6d8bff",glow:"#e2e8ff",parts:[wt(Mt.oct(1).scale(13,1.3,6),[0,0,0]),wt(Mt.oct(1).scale(5,1.9,4),[0,.7,1]),...[-1,1].map(n=>wt(Mt.oct(.9),[n*2.2,.9,3.6],[0,0,0],2,1.2,2)),...[-1,1].flatMap(n=>[0,1,2].map(t=>wt(Mt.box(2.6,.25,.35),[n*(4.5+t*1.6),.3,2.2-t*.6],[0,n*.35,0],0,0,1))),...[0,1,2,3,4].map(n=>wt(Mt.cone(.55-n*.08,2.6,4),[0,0,-6-n*2.3],[-Math.PI/2,0,0],0,0,n===4?1:0,[-n*.7,.15+n*.12])),...[-1,1].map(n=>wt(Mt.cone(1.2,4,4),[n*12.6,0,-1],[0,0,-n*Math.PI/2],0,0,0,30+n+.3))]},{tint:"#ffb43a",glow:"#fff0c8",parts:[wt(Mt.box(8,9,7),[0,0,0]),wt(Mt.box(9,1.4,7.6),[0,2.2,.4]),wt(Mt.box(3.2,2.4,1.2),[0,-2.4,3.6]),...[-1,1].map(n=>wt(Mt.box(2.2,.9,.6),[n*2,.9,3.7],[0,0,n*.2],0,0,2)),...[-2,-1,0,1,2].map(n=>wt(Mt.cone(.9,3-Math.abs(n)*.6,4),[n*1.8,5.6-Math.abs(n)*.3,0],[0,0,0],2,.8,1)),...[-1,1].flatMap(n=>[wt(Mt.box(4.2,4.6,4.2),[n*10,-2.5,2],[0,0,n*.2],0,0,0,40+(n+1)*5+.7),wt(Mt.box(4.4,1,1),[n*10,-.6,4.2],[0,0,n*.2],0,0,1,40+(n+1)*5+.7)])]},{tint:"#ff4b3a",glow:"#ffd9c8",parts:[wt(Mt.ico(2.2,1).scale(1.1,.9,1.5),[-9,0,3],[0,0,0],0,0,0,[.9,.9]),wt(Mt.cone(1.6,3.6,5),[-9,-.2,6],[Math.PI/2,0,0],0,0,0,[.9,.9]),...[-1,1].map(n=>wt(Mt.oct(.6),[-9+n*1.1,.8,5],[0,0,0],2,2,2,[.9,.9])),...[-1,1].map(n=>wt(Mt.cone(.5,3.4,4),[-9+n*1.5,2.3,1.6],[-.7,0,-n*.5],0,0,1,[.9,.9])),...[0,1,2,3,4,5,6,7].flatMap(n=>[wt(Mt.ico(1.9-n*.13,1),[-6.4+n*2.5,0,1-n*.3],[0,0,0],0,0,0,[-(n+1)*.8,.95]),wt(Mt.ring(1.95-n*.13,.22),[-6.4+n*2.5,0,1-n*.3],[0,Math.PI/2,0],3,1.5,1,[-(n+1)*.8,.95])])]},{tint:"#ffe14a",glow:"#fffbe0",parts:[wt(Mt.ico(2.4,1),[0,0,1],[0,0,0],2,1.4,2),...[[-4.6,.6,0,3.4],[4.6,.4,0,3.4],[-2.4,2.6,-1,3],[2.6,2.8,-1,3.2],[0,3.6,-1.6,3.4],[-7.6,-.6,-1,2.4],[7.6,-.4,-1,2.6],[0,-2.2,-2,3]].map(([n,t,e,i],s)=>wt(Mt.ico(i,1),[n,t,e],[0,0,0],2,.15+s*.03,0,50+s+.12)),wt(Mt.ring(6.6,.3),[0,.5,0],[Math.PI/2,0,0],1,.9,1),...[-6,-2,2,6].map((n,t)=>wt(Mt.cone(.6,5.5,4),[n,-5.2-t%2*1.2,.5],[Math.PI,0,(t-1.5)*.15],2,3,1,60+t+.2))]},{tint:"#ff8a3a",glow:"#ffe1b8",parts:[wt(Mt.box(9,6,13),[0,0,0]),wt(Mt.box(10,1.4,11),[0,3.4,-.5]),wt(Mt.box(6,4.6,4.6),[0,.6,8.2]),wt(Mt.cone(1.5,5.6,5),[0,2.6,11.6],[Math.PI/2-.5,0,0],0,0,1),wt(Mt.cone(.8,2.6,5),[0,4.2,9.6],[Math.PI/2-.9,0,0],0,0,1),...[-1,1].map(n=>wt(Mt.oct(.6),[n*2.2,1.6,10.5],[0,0,0],2,2,2)),...[-1,1].flatMap(n=>[-1,1].map(t=>wt(Mt.box(2.4,5.5,2.4),[n*3.6,-5,t*4.2],[0,0,0],0,0,0,[(n+t*2)*.8+70,.4]))),...[-1,1].map(n=>wt(Mt.box(.6,7.5,.6),[n*4.2,4.6,-3],[.35,0,n*.25],0,0,1))]},{tint:"#ff71ce",glow:"#e0fbff",parts:[wt(Mt.box(14,10,2.2),[0,0,-1.4]),wt(Mt.box(12.6,8.6,.4),[0,0,-.2],[0,0,0],0,0,1),wt(Mt.ico(2.6,1).scale(.85,1.05,.9),[0,.8,1.6]),wt(Mt.box(3.6,1.6,2.4),[0,-2.4,1.2]),...[-1,1].map(n=>wt(Mt.box(1.1,.35,.3),[n*1,1.3,3.8],[0,0,0],0,0,2)),...[0,1,2,3].map(n=>wt(Mt.cone(1.5,2.4,4),[Math.cos(n*1.571)*10,Math.sin(n*1.571)*7,1.5],[0,0,0],2,1.5,n%2,80+n*1.5+.35)),wt(Mt.ring(9.5,.2),[0,0,0],[0,0,0],1,.4,1),wt(Mt.box(2.4,3.6,2.4),[0,-6.6,-1.4])]},{tint:"#9dff3a",glow:"#eaffd0",parts:[wt(Mt.box(10,3,14),[0,0,0]),wt(Mt.box(9,1.6,9),[0,-2.6,2.6],[.35,0,0]),...[-1,1].map(n=>wt(Mt.box(3,2.2,3),[n*3.4,2.2,-3.4])),...[-1,1].map(n=>wt(Mt.oct(.9),[n*3.4,2.8,-1.8],[0,0,0],2,1,2)),...[-3.6,-1.2,1.2,3.6].flatMap(n=>[wt(Mt.cone(.5,1.6,4),[n,-1.8,6.6],[Math.PI,0,0],0,0,1),wt(Mt.cone(.5,1.6,4),[n*.9,-2.4,6.2],[.35,0,0],0,0,1)]),...[-1,0,1].map(n=>wt(Mt.cyl(1.1,1.1,2.6,8),[n*3,3.2+(n?0:.8),-5.5],[0,0,n*.4],2,.6,n?0:1,90+n+.15)),wt(Mt.cone(1.2,7,4),[0,-.4,-10.5],[-Math.PI/2,0,0],0,0,0,[2,.5])]},{tint:"#b46bff",glow:"#f4e8ff",parts:[wt(Mt.ico(3.4,1),[0,0,0],[0,0,0],2,.3,2),wt(Mt.ico(4.6,0),[0,0,-.6],[0,0,0],2,-.2,0),wt(Mt.ring(6.6,.4),[0,0,0],[0,0,0],1,.6,1),wt(Mt.ring(8.6,.32),[0,0,0],[Math.PI/2,0,0],3,.45,1),wt(Mt.ring(10.8,.26),[0,0,0],[.6,.6,0],2,-.35,1),...[0,1,2,3,4,5,6,7].map(n=>wt(Mt.oct(1.1+n%2*.4),[Math.cos(n*.785)*14,Math.sin(n*.785)*8,-1],[0,0,0],2,1.2+n*.1,n%2?1:0,100+n*1.3+.3)),...[-2,-1,0,1,2].map(n=>wt(Mt.cone(.9,4-Math.abs(n)*.8,4),[n*2.4,6.4-Math.abs(n)*.6,-1],[0,0,-n*.22],0,0,1)),...[-1,1].map(n=>wt(Mt.box(9,.5,3),[n*9,-3.6,-2],[0,0,n*.3])),wt(Mt.cone(2,6,5),[0,-7.4,-1],[Math.PI,0,0],2,.8,0)]}],Vy=`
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
  }`,Wy=`
  uniform vec3 uTint, uGlow; uniform float uHit, uHP, uRage, uWeak; varying vec3 vB, vN; varying float vLook;
  void main(){
    vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), n = .5+.5*normalize(vN).y;
    vec3 c = vec3(.035,.03,.05)*(.6+n) + uTint*e*(.9 + uBeat*.4);
    if(vLook > .5) c = uTint*(1.1 + .5*sin(uTime*6.)) + uGlow*e;
    if(vLook > 1.5) c = mix(uGlow, uTint, .35)*(1.6 + .8*sin(uTime*9.)) * (.4 + .6*uHP);
    // phase two: the hull glows red-hot along its seams and every light burns red
    vec3 hot = vec3(1.,.16,.05), pulse = hot*(1.2 + .8*sin(uTime*11.));
    c = mix(c, c*.5 + pulse*(e*1.6 + (vLook > .5 ? 1.1 : .12)), uRage);
    if(vLook > 1.5) c = mix(c, vec3(1.,.95,.9)*(2.2 + 1.6*sin(uTime*18.)), uWeak); // the weak spot is open: the eye burns white
    c += vec3(1.,.3,.2)*uWeak*e*(.6 + .6*sin(uTime*18.));
    c += vec3(1.)*uHit*1.6;
    gl_FragColor = vec4(fog(c, 520.), 1.);
  }`,pc=class{constructor(t){this.group=new ns,t.add(this.group),this.u={uBoss:{value:new ge(0,40,-400,0)},uHit:{value:0},uHP:{value:1},uRage:{value:0},uWeak:{value:0},uSpin:{value:0},uTint:{value:new dt},uGlow:{value:new dt}},this.models=Gy.map(i=>{let s=new ns;s.visible=!1,this.group.add(s);for(let r of i.parts){let a={...this.u,uPart:{value:new ge(r.ax,r.sp,1,r.look)},uOff:{value:new B(...r.o)},uRot:{value:new B(...r.r)},uSway:{value:new $t(...r.sway)}};Zt(s,Qi(r.g),{vs:Vy,fs:Wy,uniforms:a},{reflect:!1,order:2})}return{g:s,tint:new dt(i.tint),glow:new dt(i.glow)}}),this.kind=-1,this.t=0,this.state="off",this.pos=new B(0,40,-400),this.hit=0,this.beam=0;let e=new Je(1,1,1).translate(0,0,-.5);this.bu={uP0:{value:new B},uP1:{value:new B},uOn:{value:0}},Zt(this.group,e,{uniforms:this.bu,transparent:!0,depthWrite:!1,blending:Vs,vs:"uniform vec3 uP0, uP1; varying float vT; void main(){ vT = -position.z; vec3 p = mix(uP0, uP1, vT); p.xy += position.xy*mix(.5, 2.2, vT); gl_Position = place(p); }",fs:"uniform float uOn; varying float vT; void main(){ gl_FragColor = vec4(vec3(1.,.82,.3)*uOn*(1.2 - vT*.5), 1.); }"},{reflect:!1,order:6})}get z(){return this.pos.z}update(t,e,i){let s=e.boss;if(s&&this.state==="off"&&(this.kind=s.kind,this.state="in",this.t=0,this.pos.set(0,46,-420),this.models.forEach((c,h)=>{c.g.visible=h===s.kind}),this.u.uTint.value.copy(this.models[s.kind].tint),this.u.uGlow.value.copy(this.models[s.kind].glow)),this.state==="off")return null;this.t+=t,s&&this.state==="in"&&s.down&&(this.state="down"),!s&&this.state==="in"&&(this.state="out");let r=Math.sin(this.t*.7)*4+Math.sin(this.t*1.9)*1,a=11+Math.sin(this.t*1.3)*.7;if(this.state==="in"){let c=r*(1+(this.rage||0)*.8);this.pos.x=se(this.pos.x,c,2+(this.rage||0)*2,t),this.pos.y=se(this.pos.y,a,1.6,t),this.pos.z=se(this.pos.z,-68,1.3,t)}else this.state==="out"?(this.pos.y+=t*18,this.pos.z-=t*160,this.pos.z<-600&&this.off()):this.state==="down"&&(this.pos.y-=t*(6+this.t),this.pos.z+=t*30,this.u.uBoss.value.w+=t*1.5,this.pos.y<-14&&this.off());let o=s&&s.rage&&this.state==="in"?1:0;this.rage=se(this.rage||0,o,2.5,t),this.u.uSpin.value+=t*(1+this.rage*1.6),this.u.uRage.value=this.rage,this.hit=Math.max(0,this.hit-t*5),this.beam=Math.max(0,this.beam-t*4);let l=this.u;return l.uBoss.value.x=this.pos.x,l.uBoss.value.y=this.pos.y,l.uBoss.value.z=this.pos.z,this.state==="in"&&(l.uBoss.value.w=Math.sin(this.t*.9)*.12),l.uHit.value=this.hit,l.uHP.value=s?s.hp/s.max:0,l.uWeak.value=se(l.uWeak.value,s&&s.exposed!=null&&this.state==="in"?1:0,8,t),this.bu.uP0.value.set(i.x,i.y+.4,-1),this.bu.uP1.value.copy(this.pos),this.bu.uOn.value=this.beam,this.pos}struck(){this.hit=1,this.beam=1}off(){this.state="off",this.models.forEach(t=>{t.g.visible=!1}),this.u.uBoss.value.w=0,this.bu.uOn.value=0}};var Eu=320,mc=9,gc=36,vc=class{constructor(t){this.u={uAmt:{value:0},uP1:{value:new dt},uP2:{value:new dt},uRun:{value:0},uTier:{value:0}};let e=new vi(15,15,Eu,64,1,!0).rotateX(Math.PI/2).translate(0,2.5,-Eu/2);Zt(t,e,{...Be,side:ti,uniforms:this.u,vs:"varying vec3 vW; void main(){ vW = position; gl_Position = place(position); }",fs:`uniform float uAmt, uRun, uTier; uniform vec3 uP1, uP2; varying vec3 vW;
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
        }`.replace(/LEN/g,Eu.toFixed(1))},{reflect:!1,order:4}),this.rings=[];let i=new Pe(9.5,.16,3,6).rotateZ(Math.PI/6);for(let l=0;l<mc;l++){let c={...this.u,uZ:{value:-l*gc}};Zt(t,i,{...Be,uniforms:c,vs:`uniform float uZ, uTier, uRun; void main(){ float a = step(3.5, uTier)*(uRun*2. + uZ*.03); vec3 p = position; p.xy = mat2(cos(a), -sin(a), sin(a), cos(a))*p.xy;
          gl_Position = place(p + vec3(0., 3.2, uZ)); }`,fs:`uniform float uAmt, uZ, uTier, uRun; uniform vec3 uP1, uP2;
          void main(){ vec3 col = uTier > 3.5 ? .55 + .45*cos(6.283*(uZ*.01 + uRun*.3 + vec3(0.,.33,.67))) : uP1; float f = smoothstep(2., 20., -uZ)*smoothstep(${(mc*gc).toFixed(1)}, ${(mc*gc*.6).toFixed(1)}, -uZ);
            gl_FragColor = vec4(mix(col, vec3(1.), .3)*2.2*f*uAmt, 1.); }`},{reflect:!1,order:4}),this.rings.push(c.uZ)}this.au={uPos:{value:new B},uOd:{value:0},uBar:{value:0},uPop:{value:0},uP1:this.u.uP1},Zt(t,new Gi(1,3),{...Be,uniforms:this.au,vs:`uniform vec3 uPos; uniform float uPop; varying vec3 vN, vV, vP;
        void main(){ vP = position; vec3 w = uPos + position*vec3(1.55, 1.05, 2.0)*(1. + uPop*1.5); vN = normal;
          vec4 v = modelViewMatrix*vec4(w, 1.); vV = -v.xyz; gl_Position = place(w); }`,fs:`uniform float uOd, uBar, uPop; uniform vec3 uP1; varying vec3 vN, vV, vP;
        void main(){
          float fr = pow(1. - abs(dot(normalize(vN), normalize(vec3(0., .25, 1.)))), 2.2);
          vec2 g = vec2(atan(vP.z, vP.x)*3., vP.y*5.); vec2 c = fract(g) - .5; float cell = smoothstep(.36, .46, max(abs(c.x)*1.15 + abs(c.y)*.6, abs(c.y)*1.2));
          float wave = .6 + .4*sin(vP.y*9. - uTime*7.);
          vec3 od = mix(uP1, vec3(1.), .25)*fr*wave*uOd*1.1;
          vec3 bar = vec3(.25, 1., .6)*(fr*.6 + cell*fr*.9 + cell*.05)*uBar;
          gl_FragColor = vec4((od + bar)*(1. - uPop*.6), 1.);
        }`},{reflect:!1,order:6});let s=7,r=9,a=new Float32Array(s*r*6*3),o=new Float32Array(s*r*6*2);this.ag=new Ae,this.ag.setAttribute("position",new Ve(a,3).setUsage(Vn)),this.ag.setAttribute("fade",new Ve(o,2)),this.arcU={uArc:{value:0},uP1:this.u.uP1},this.arcN=s,this.arcS=r,this.arcT=0,Zt(t,this.ag,{...Be,side:xe,uniforms:this.arcU,vs:"attribute vec2 fade; varying vec2 vF; void main(){ vF = fade; gl_Position = place(position); }",fs:"uniform float uArc; uniform vec3 uP1; varying vec2 vF; void main(){ float x = abs(vF.y), core = smoothstep(.35, 0., x), glow = (1. - x)*(1. - x); gl_FragColor = vec4((mix(uP1, vec3(1.), .3)*glow*1.2 + vec3(1.)*core*1.6)*vF.x*uArc, 1.); }"},{reflect:!1,order:7}),this.bu={uBlast:{value:0},uR:{value:45},uNovaC:{value:0},uP1:this.u.uP1},Zt(t,new Pe(1,.06,4,48),{...Be,uniforms:this.bu,vs:`uniform float uBlast, uR; varying float vA; void main(){ float k = 1. - pow(1. - uBlast, 2.);
        vec3 p = position*(2.5 + k*9.); p.y = max(p.y, -.2); vA = 1. - uBlast; gl_Position = place(p + vec3(0., 1.4, -k*uR)); }`,fs:`uniform float uBlast, uNovaC; uniform vec3 uP1; varying float vA;
        void main(){ vec3 c = mix(mix(uP1, vec3(1.), .5), .6 + .4*cos(6.283*(uBlast*2. + vec3(0.,.33,.67))), uNovaC); gl_FragColor = vec4(c*3.*vA*step(.001, uBlast), 1.); }`},{reflect:!1,order:7}),this.blastT=0,this.run=0,this.amt=0,this.pop=0}blast(t,e){this.blastT=1,this.bu.uR.value=t,this.bu.uNovaC.value=e?1:0}arcs(t,e){let i=this.ag.attributes.position.array,s=this.ag.attributes.fade.array,r=this.arcN,a=this.arcS,o=0,l=0;for(let c=0;c<r;c++){let h=e&&Math.random()<.8,u=Math.random()*Math.PI*2,d=1.4+Math.random()*2.2,f=.05+Math.random()*.04,p=t.x+Math.cos(u)*.7,y=t.y+.45+Math.sin(u)*.35,g=(Math.random()-.3)*1.6,m=Math.cos(u)*d/a,b=Math.sin(u)*d/a*.8,x=(Math.random()-.5)*d/a;for(let _=0;_<a;_++){let M=p+m+(Math.random()-.5)*.38,S=Math.max(.05,y+b+(Math.random()-.5)*.38),v=g+x+(Math.random()-.5)*.25,E=-(S-y),C=M-p,R=Math.hypot(E,C)||1,D=E/R*f,k=C/R*f,z=h?1-_/a:0,I=[[p-D,y-k,g],[p+D,y+k,g],[M+D,S+k,v],[p-D,y-k,g],[M+D,S+k,v],[M-D,S-k,v]],P=[-1,1,1,-1,1,-1];for(let O=0;O<6;O++){let G=I[O];i[o++]=G[0],i[o++]=G[1],i[o++]=G[2],s[l++]=z,s[l++]=P[O]}p=M,y=S,g=v}}this.ag.attributes.position.needsUpdate=!0,this.ag.attributes.fade.needsUpdate=!0}update(t,e,i,s){let r=e.odBlend,a=e.odTier||0;this.u.uTier.value=a,this.arcU.uArc.value=se(this.arcU.uArc.value,e.od>0&&a>=1?1:0,8,t),this.arcU.uArc.value>.01&&(this.arcT-=t)<=0&&(this.arcT=.045,this.arcs(i,e.od>0)),this.blastT=Math.max(0,this.blastT-t*1.6),this.bu.uBlast.value=this.blastT>0?1-this.blastT:0,this.amt=se(this.amt,e.od>0?1:0,e.od>0?5:2.5,t),this.u.uAmt.value=this.amt*(.85+.15*Math.sin(this.run*40)),this.u.uP1.value.copy(s.a),this.u.uP2.value.copy(s.b),this.run+=t*(.8+r*1.6),this.u.uRun.value=this.run;for(let l of this.rings)l.value+=e.speed*t*1.25,l.value>4&&(l.value-=mc*gc);this.pop=Math.max(0,this.pop-t*2.5);let o=this.au;o.uPos.value.set(i.x,i.y+.45,.1),o.uOd.value=se(o.uOd.value,r,8,t),o.uBar.value=se(o.uBar.value,e.bubble?1:this.pop,10,t),o.uPop.value=this.pop>0?1-this.pop:0}burst(){this.pop=1}};function Ii(n,t=0,e=t){let i=[],s=[],r=([l,c,h,u,d,f=0])=>[[f,h,l],[f+c*.62,u+(h-u)*.62,l],[f+c,u,l],[f+c*.5,d,l],[f-c*.5,d,l],[f-c,u,l],[f-c*.62,u+(h-u)*.62,l]],a=(l,c,h,u)=>{i.push(...l,...c,...h),s.push(u,u,u)};for(let l=0;l<n.length-1;l++){let c=r(n[l]),h=r(n[l+1]);for(let u=0;u<7;u++){let d=(u+1)%7;a(c[u],h[u],h[d],t),a(c[u],h[d],c[d],t)}}let o=r(n[n.length-1]);for(let l=1;l<6;l++)a(o[0],o[l],o[l+1],e);return{pos:i,glow:s}}function Ne(n,t,e=0){let i=[],s=[],r=n.map(l=>[l[0],l[1]+t,l[2]]),a=n.map(l=>[l[0],l[1]-t,l[2]]),o=(l,c,h)=>{i.push(...l,...c,...h),s.push(e,e,e)};for(let l=1;l<n.length-1;l++)o(r[0],r[l],r[l+1]),o(a[0],a[l+1],a[l]);for(let l=0;l<n.length;l++){let c=(l+1)%n.length;o(r[l],a[l],a[c]),o(r[l],a[c],r[c])}return{pos:i,glow:s}}var Ca=(n,t=-.25,e=1.15,i=.15,s=.5)=>Ii([[t,.04,.34,.28,.22,n*s],[t+.4,i,.42,.28,.14,n*s],[e-.2,i,.4,.28,.16,n*s],[e,i*.73,.36,.28,.2,n*s]],0,1),Nr=(n,t,e,i,s,r=.45,a=.38)=>{let o=Ne([[0,0,e],[0,0,i],[s,0,i+.2],[s,0,i-.08]],.018);for(let l=0;l<o.pos.length;l+=3){let[c,h]=[o.pos[l],o.pos[l+1]];o.pos[l]=n*(t+c*r+h),o.pos[l+1]=a+c*.9}return o},Or=n=>{let t=new Ae;return t.setAttribute("position",new Qt(n.flatMap(e=>e.pos),3)),t.setAttribute("glow",new Qt(n.flatMap(e=>e.glow),1)),Qi(t)},Dp={vector:()=>kp(),dart:()=>{let n=[Ii([[-2.45,.02,.2,.17,.15],[-1.6,.12,.31,.21,.13],[-.4,.21,.44,.26,.1],[.7,.23,.43,.26,.12],[1.1,.17,.36,.27,.17]],0,1),Ii([[-1.25,.02,.33,.31,.3],[-.8,.1,.5,.4,.36],[-.1,.1,.52,.42,.36],[.35,.02,.44,.4,.36]],.55)];for(let t of[-1,1])n.push(Ne([[t*.2,.25,.35],[t*.98,.2,-.2],[t*1.04,.2,.08],[t*.24,.25,.85]],.022),Ne([[t*.95,.2,-.24],[t*1.06,.2,-.22],[t*1.08,.2,.1],[t*1,.2,.1]],.04,1),Ca(t,.1,1.15,.12),Nr(t,.36,.55,1.05,.5,.2));return Or(n)},manta:()=>{let n=[Ii([[-1.7,.04,.22,.2,.17],[-.9,.3,.36,.24,.12],[.3,.4,.4,.26,.1],[1.1,.3,.34,.26,.15]],0,1),Ii([[-.8,.02,.36,.34,.32],[-.35,.16,.54,.44,.38],[.25,.14,.55,.45,.38],[.7,.03,.46,.43,.38]],.55)];for(let t of[-1,1])n.push(Ne([[t*.3,.25,-1.2],[t*1.62,.17,.42],[t*1.5,.17,.9],[t*.35,.25,.95]],.03),Ne([[t*1.5,.17,.3],[t*1.66,.17,.42],[t*1.55,.17,.95],[t*1.47,.17,.92]],.045,1),Ne([[t*.4,.27,-1],[t*1.2,.21,.15],[t*1.12,.21,.2],[t*.38,.27,-.9]],.02,1),Ca(t,.05,1.12,.13),Nr(t,.42,.5,1,.36,.3));return Or(n)},bulwark:()=>{let n=[Ii([[-1.75,.22,.34,.28,.14],[-1.25,.46,.56,.34,.06],[.45,.52,.62,.34,.06],[1.12,.44,.56,.34,.1]],0,1),Ii([[-1.05,.02,.58,.56,.54],[-.65,.16,.76,.66,.58],[-.1,.16,.78,.68,.58],[.25,.03,.7,.66,.58]],.55)];for(let t of[-1,1])n.push(Ne([[t*.5,.32,-1.1],[t*.86,.3,-.6],[t*.9,.3,.9],[t*.52,.32,1]],.09),Ne([[t*.86,.33,-.55],[t*.93,.33,-.5],[t*.95,.33,.85],[t*.88,.33,.88]],.05,1),Ca(t,-.2,1.16,.2,.55),Nr(t,.3,.45,.95,.32,.15,.6));return Or(n)},phantom:()=>{let n=[Ii([[-.95,.02,.42,.4,.38],[-.5,.15,.6,.48,.38],[.2,.15,.6,.48,.38],[.7,.04,.5,.46,.38]],.55),Ii([[-.6,.1,.4,.34,.3],[.9,.12,.42,.34,.3],[1.1,.1,.38,.32,.3]],0,1)];for(let t of[-1,1])n.push(Ii([[-2,.02,.25,.22,.2,t*.55],[-1.3,.13,.36,.25,.12,t*.55],[.6,.17,.4,.26,.1,t*.55],[1.15,.13,.36,.27,.16,t*.55]],0,1),Ne([[t*.1,.3,-.5],[t*.5,.3,-.7],[t*.6,.3,.5],[t*.1,.3,.7]],.025),Ne([[t*.68,.24,-.3],[t*1.25,.2,.55],[t*1.2,.2,.85],[t*.68,.24,.75]],.022),Ne([[t*1.18,.2,.5],[t*1.28,.2,.56],[t*1.24,.2,.9],[t*1.16,.2,.86]],.04,1),Nr(t,.55,.5,1,.45,-.35,.4));return Or(n)},comet:()=>{let n=[Ii([[-2.1,.02,.22,.19,.16],[-1.3,.16,.36,.23,.12],[-.2,.26,.48,.28,.08],[.75,.3,.5,.28,.08],[1.18,.24,.44,.3,.12]],0,1),Ii([[-1,.02,.4,.38,.36],[-.55,.13,.58,.47,.4],[.05,.13,.6,.48,.4],[.55,.03,.5,.46,.4]],.55)];for(let t of[-1,1])n.push(Ne([[t*.28,.27,-.5],[t*1.3,.2,.85],[t*1.22,.2,1.1],[t*.3,.27,.95]],.025),Ne([[t*.3,.29,-.55],[t*1.33,.22,.82],[t*1.28,.22,.86],[t*.27,.29,-.45]],.03,1),Ca(t,-.4,1.18,.17),Nr(t,.38,.6,1.08,.55,.6));return Or(n)}},Np={fins:()=>{let n=[];for(let t of[-1,1])n.push(Nr(t,.22,.35,1.05,.95,.12,.45),Ne([[t*.24,1.28,.95],[t*.3,1.28,.98],[t*.3,.6,1.2],[t*.24,.6,1.16]],.02,1));return n},wing:()=>{let n=[Ne([[-1,.92,.82],[1,.92,.82],[.95,.92,1.2],[-.95,.92,1.2]],.035),Ne([[-1,.95,1.12],[1,.95,1.12],[1,.95,1.2],[-1,.95,1.2]],.02,1)];for(let t of[-1,1])n.push(Ii([[.95,.04,.92,.6,.4,t*.42],[1.1,.04,.92,.6,.4,t*.42]],0));return n},boosters:()=>{let n=[];for(let t of[-1,1])n.push(Ca(t,-.35,1.3,.17,.98),Ne([[t*.55,.3,.1],[t*.85,.3,.1],[t*.85,.3,.6],[t*.55,.3,.6]],.03));return n},canards:()=>{let n=[];for(let t of[-1,1])n.push(Ne([[t*.12,.33,-1.55],[t*.78,.3,-1.2],[t*.8,.3,-1.02],[t*.16,.33,-1.05]],.022),Ne([[t*.72,.31,-1.22],[t*.82,.31,-1.2],[t*.84,.31,-1.02],[t*.74,.31,-1.04]],.03,1));return n},blades:()=>{let n=[];for(let t of[-1,1])n.push(Ne([[t*1.12,-.15,-.2],[t*1.12,.75,.55],[t*1.12,.75,.85],[t*1.12,-.15,.8]].map(([e,i,s])=>[e,i,s]),.02),Ne([[t*1.13,.75,.5],[t*1.13,.8,.55],[t*1.13,.8,.9],[t*1.13,.75,.88]],.03,1));return n}},Tu=(n,t="stock")=>{let e=(Dp[n]||Dp.vector)();if(!Np[t])return e;let i=Or(Np[t]());return Cs([e,i].map(r=>r.index?r.toNonIndexed():r))||e};function kp(){let n=[Ii([[-1.95,.02,.2,.18,.16],[-1.2,.17,.34,.22,.12],[-.3,.3,.5,.28,.08],[.6,.32,.48,.28,.1],[1.05,.2,.38,.28,.16]],0,1),Ii([[-.95,.02,.38,.36,.34],[-.45,.13,.57,.46,.4],[.15,.13,.6,.48,.4],[.7,.03,.5,.46,.4]],.55)];for(let e of[-1,1])n.push(Ne([[e*.26,.27,-.75],[e*.95,.2,.45],[e*1.02,.2,.95],[e*.3,.27,.8]],.025),Ne([[e*.93,.2,.2],[e*1.06,.2,.5],[e*1.08,.2,1.25],[e*.98,.2,1.1]],.05,1),Ne([[e*.17,.27,-1.35],[e*.4,.23,-.95],[e*.2,.27,-.85]],.02,1),Ii([[-.25,.04,.34,.28,.22,e*.5],[.15,.15,.42,.28,.14,e*.5],[.95,.15,.4,.28,.16,e*.5],[1.15,.11,.36,.28,.2,e*.5]],0,1),(()=>{let i=Ne([[0,0,.35],[0,0,1.1],[.46,0,1.3],[.46,0,1.02]],.018);for(let s=0;s<i.pos.length;s+=3){let[r,a]=[i.pos[s],i.pos[s+1]];i.pos[s]=e*(.46+r*.45+a),i.pos[s+1]=.38+r*.9}return i})());let t=new Ae;return t.setAttribute("position",new Qt(n.flatMap(e=>e.pos),3)),t.setAttribute("glow",new Qt(n.flatMap(e=>e.glow),1)),Qi(t)}var Op={ion:{style:0,off:[-.5,.5],width:.16,len:1},helix:{style:1,off:[0,0],width:.13,len:1.2,helix:.62},ribbon:{style:2,off:[0],width:1,len:1.1},spectrum:{style:3,off:[-.95,-.32,.32,.95],width:.13,len:1.25},pulse:{style:4,off:[-1,1],width:.3,len:1.1},comet:{style:5,off:[-.5,0,.5],width:.42,len:1.5},prismatic:{style:6,off:[0],width:.85,len:1.4}},Ps=44,xc=class{constructor(t){this.group={x:0,y:0,roll:0,pitch:0,yaw:0,squash:1},this.m={value:new De},this.heat={value:0},this.vis={value:1},this.shield={value:0},this.fxU={uReady:{value:0},uDamage:{value:0},uBrake:{value:0},uWeather:{value:new B},uDecal:{value:0}},this.flameC={value:new dt},this.flameK={value:0},this.vt=0,this.pose="flyby",this.lastSpeed=0,this.brakeT=0;let e="uniform mat4 uM; vec3 ship(vec3 p){ return (uM*vec4(p,1.)).xyz; }";this.meshes=[],this.paint={uHull:{value:new dt},uS1:{value:new dt},uS2:{value:new dt},uPaint:{value:new B(-1,0,0)},uShow:{value:0}};let i=this.body=Zt(t,kp(),{uniforms:{uM:this.m,uHeat:this.heat,uVis:this.vis,uShield:this.shield,...this.paint,...this.fxU},side:xe,vs:e+`attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
        void main(){ vL = position; vB = bary; vG = glow; vN = mat3(uM)*normal; vW = ship(position); gl_Position = place(vW); }`,fs:`varying vec3 vB, vN, vW, vL; varying float vG; uniform float uHeat, uVis, uShield, uShow, uReady, uDamage, uBrake, uDecal; uniform vec3 uHull, uS1, uS2, uPaint, uWeather;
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
          if(uDecal > .5){ // craft mastery: a decal in the second colour
            float top = smoothstep(.3,.6,n.y), side = smoothstep(.5,.7,abs(n.x)), m = 0.;
            if(uDecal < 1.5) m = top*smoothstep(.05,.03,abs(abs(vL.x) - .13))*step(-1.6,vL.z)*step(vL.z,1.);
            else if(uDecal < 2.5){ float d = length(vec2(vL.z + .15, vL.y - .22)); m = side*(smoothstep(.2,.18,d) - smoothstep(.14,.12,d) + smoothstep(.07,.05,d)); }
            else m = top*step(fract(vL.z*1.8 + abs(vL.x)*1.5), .22)*step(abs(vL.x),.55)*step(-.9,vL.z)*step(vL.z,.8);
            c = mix(c, s1*(.3 + key*.9) + s1*rim*.3 + spec*.3, clamp(m, 0., 1.)*(1. - smoothstep(.3,.5,vG))*.92);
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
          gl_FragColor = vec4(uMirror < 0. ? c*.42 : c, 1.); }`},{order:3}),s=[],r=[];for(let[m,b]of[[-.5,.17],[.5,.17],[0,.2]])for(let x of[0,1]){let _=x?[[m-b,.28],[m+b,.28]]:[[m,.28-b],[m,.28+b]],M=1.08,S=[[..._[0],M,0,0],[..._[1],M,1,0],[..._[1],M+1,1,1],[..._[0],M+1,0,1]];for(let v of[0,1,2,0,2,3])s.push(S[v][0],S[v][1],S[v][2]),r.push(S[v][3],S[v][4])}let a=new Ae;a.setAttribute("position",new Qt(s,3)),a.setAttribute("uv",new Qt(r,2)),this.flame={value:1};let o=Zt(t,a,{uniforms:{uM:this.m,uLen:this.flame,uVis:this.vis,uFC:this.flameC,uFK:this.flameK},...Be,side:xe,vs:e+"uniform float uLen; varying vec2 vU; void main(){ vU = uv; vec3 p = position; p.z = 1.08 + (p.z-1.08)*uLen; gl_Position = place(ship(p)); }",fs:`varying vec2 vU; uniform float uVis, uFK; uniform vec3 uFC; void main(){ if(uVis < .5) discard; float r = abs(vU.x-.5)*2., t = vU.y;
        float n = noise(vec2(vU.x*4., t*5. - uTime*26.)); float a = smoothstep(1.-t*.75,0.,r)*pow(max(0.,1.-t),1.4)*(.65+.7*n);
        gl_FragColor = vec4(mix(mix(uA, uFC, uFK), vec3(1.), smoothstep(.55,1.2,a)*.7 + uOD*.3)*a*(.6+uOD*.7), 1.); }`},{order:6}),l=[];for(let m of[-.46,.46])for(let b of[0,1,2,0,2,3]){let x=[[-1,-1],[1,-1],[1,1],[-1,1]][b];l.push(m,.34,1.12,x[0],x[1])}let c=new Ae;c.setAttribute("position",new Qt(l.filter((m,b)=>b%5<3),3)),c.setAttribute("uv",new Qt(l.filter((m,b)=>b%5>=3),2));let h=Zt(t,c,{uniforms:{uM:this.m,uVis:this.vis,uBrake:this.fxU.uBrake},...Be,vs:e+"uniform float uBrake; varying vec2 vU; void main(){ vU = uv; vec3 w = ship(position); vec4 q = place(w); q.xy += uv*(.13 + uBrake*.26)*vec2(1., 1.5)*projectionMatrix[1][1]*.9; gl_Position = q; }",fs:`varying vec2 vU; uniform float uVis, uBrake; void main(){ if(uVis < .5) discard; float r = length(vU), a = exp(-r*r*5.)*(.25 + uBrake*1.6) + exp(-vU.y*vU.y*60.)*exp(-vU.x*vU.x*1.5)*uBrake*.7;
        gl_FragColor = vec4(vec3(1.,.08,.12)*a + vec3(1.,.7,.7)*exp(-r*r*40.)*uBrake, 1.); }`},{reflect:!1,order:7}),u=this.aura=Zt(t,i.geometry,{uniforms:{uM:this.m,uVis:this.vis,uReady:this.fxU.uReady},...Be,side:Ui,vs:e+"uniform float uReady; varying vec3 vN, vW, vL; void main(){ vL = position; vec3 p = position + normal*(.05 + .05*sin(uTime*9.))*uReady; vN = mat3(uM)*normal; vW = ship(p); gl_Position = place(vW); }",fs:`varying vec3 vN, vW, vL; uniform float uVis, uReady; void main(){ if(uVis < .5 || uReady < .02) discard;
        float fr = pow(1. - abs(dot(normalize(vN), normalize(cameraPosition - vW))), 2.2), run = .5 + .5*sin(vL.z*9. - uTime*16.);
        gl_FragColor = vec4(mix(uA, vec3(1.), .3)*fr*uReady*(.9 + .9*run), 1.); }`},{reflect:!1,order:5});this.meshes.push(i,o,h,u),this.hist=[],this.trailMeshes=[];let d=4,f=this.tg=new Ae,p=d*(Ps+1)*2,y=[];f.setAttribute("position",new Ve(new Float32Array(p*3),3).setUsage(Vn));let g=new Float32Array(p*3);for(let m=0;m<d;m++)for(let b=0;b<=Ps;b++)for(let x=0;x<2;x++){let _=(m*(Ps+1)+b)*2+x;g.set([x*2-1,b/Ps,m],_*3),b<Ps&&!x&&y.push(_,_+1,_+2,_+1,_+3,_+2)}f.setAttribute("tuv",new Ve(g,3)),f.setIndex(y),this.tStyle={value:0},this.trail=Zt(t,f,{uniforms:{uStyle:this.tStyle,uVis:this.vis},...Be,side:xe,vs:"attribute vec3 tuv; varying vec3 vT; void main(){ vT = tuv; gl_Position = place(position); }",fs:`varying vec3 vT; uniform float uStyle, uVis;
        void main(){ if(uVis < .5) discard; float r = abs(vT.x), t = vT.y, a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t); vec3 c = uA;
          if(uStyle < .5) a *= exp(-r*r*3.);
          else if(uStyle < 1.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : uB; }
          else if(uStyle < 2.5){ a *= .16 + smoothstep(.12,.0,abs(r-.93))*.9 + .3*step(.7,fract(t*16.-uTime*5.)); c = mix(uA,uB,t); }
          else if(uStyle < 3.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : (vT.z < 1.5 ? uC*1.3 : (vT.z < 2.5 ? uB : vec3(.9,.95,1.))); }
          else if(uStyle < 4.5){ a *= step(.42,fract(t*9. - uTime*3.5 + r*.22))*smoothstep(1.,.75,r)*1.1; c = mix(uB,vec3(1.),.15); }
          else { a *= exp(-r*r*4.)*(.35+.9*noise(vec2(vT.x*3.+vT.z*7., t*13.-uTime*16.))); c = mix(vec3(1.),uA,smoothstep(0.,.35,t)); c = mix(c,uB,smoothstep(.3,1.,t)); }
          if(uStyle > 5.5){ a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t)*(.5+.5*smoothstep(1.,.7,r)); c = .55+.45*cos(6.283*(vT.x*.42+t*.8-uTime*.5+vec3(0.,.67,.33))); }
          c = mix(c, vec3(1.), uOD*.35); gl_FragColor = vec4(c*a*(.30+uOD*.45), 1.); }`},{order:5}),this.setTrail("ion")}setPaint(t){let e=Ns[t]||Ns.stock,i=this.paint;i.uHull.value.set(e[2]),i.uS1.value.set(e[3]),i.uS2.value.set(e[4]),i.uPaint.value.set(e[5],{4:.9,0:.35,7:.15,6:.1}[e[5]]??.3,0)}setKit(t){if(this.kit===t)return;this.kit=t;let e=this.craft;this.craft=null,this.setCraft(e||"vector")}setCraft(t){if(this.craft===t)return;this.craft=t;let e=Tu(t,this.kit),i=this.body.geometry;this.body.geometry=e,this.body.userData.mirror.geometry=e,this.aura.geometry=e,i.dispose()}setLook(t,e){this.fxU.uDecal.value={none:0,stripes:1,roundel:2,chevron:3}[t.decal]||0;let i=e[t.exhaust]?.[1];this.flameK.value=i?1:0,i&&this.flameC.value.setRGB(...i),this.pose=t.pose||"flyby"}setTrail(t){this.t=Op[t]||Op.ion,this.tStyle.value=this.t.style,this.tg.setDrawRange(0,this.t.off.length*Ps*6)}reset(){this.hist.length=0}update(t,e,{time:i,visible:s,hover:r=1,weather:a=null}){let o=e.p,l=this.group,c=o.slide>0;l.x=o.x,l.y=se(l.y,o.y+(c?.02:.3+Math.sin(i*5)*.035*r),o.ground?22:60,t),l.roll=se(l.roll,o.wall?-o.wall*1.3:Math.max(-.95,Math.min(.95,-o.vx*.032)),o.wall?10:16,t),l.yaw=se(l.yaw,Math.max(-.4,Math.min(.4,-o.vx*.012)),14,t),l.pitch=se(l.pitch,o.ground?c?-.05:0:Math.max(-.4,Math.min(.45,o.vy*.026)),14,t),l.squash=se(l.squash,c?.6:1,24,t);let h=0,u=0,d=0,f=0;if(this.vt>0&&this.pose!=="flyby"){let C=Math.min(1,Math.max(0,(this.vt-.9)/1.1)),R=C*C*(3-2*C),D=Math.PI*2;this.pose==="roll"?h=R*D*2:this.pose==="loop"?(u=-R*D,f=Math.sin(R*Math.PI)*1.6):this.pose==="spin"&&(d=R*D*2,f=Math.sin(R*Math.PI)*.5)}this.m.value.compose(Up.set(l.x,l.y+f,0),Fp.setFromEuler($y.set(l.pitch+u,l.yaw+d,l.roll+h)),Bp.set(c?1.2:1.12,l.squash*1.12,1.08));let p=e.invuln>0&&e.alive&&Math.sin(i*48)<-.2&&!e.mode.zen;if(this.vis.value=s&&!p?1:0,this.heat.value=se(this.heat.value,e.invuln>0?1:0,8,t),this.shield.value=se(this.shield.value,e.grace>0?1.2*(.5+.5*Math.sin(i*30)):e.shield?.12:0,12,t),!!o.wall!=!!this.onWall){this.onWall=!!o.wall;for(let C of this.meshes)C.userData.ro??=C.renderOrder,C.material.depthTest=!this.onWall,C.renderOrder=this.onWall?60+C.userData.ro:C.userData.ro;this.body.material.side=this.onWall?Ui:xe,this.body.material.needsUpdate=!0}this.flame.value=.8+Ot.uSpeed.value*1.3+e.odBlend*1.8+Math.sin(i*70)*.08;let y=this.fxU,g=t>0?(this.lastSpeed-e.speed)/t:0;this.lastSpeed=e.speed,g>2.5||e.pw?.warp>0||e.over&&e.alive?this.brakeT=.35:this.brakeT=Math.max(0,this.brakeT-t),y.uBrake.value=se(y.uBrake.value,this.brakeT>0?1:o.slide>0?.45:0,18,t),y.uReady.value=se(y.uReady.value,e.energy>=100&&!(e.od>0)&&e.alive?1:0,6,t);let m=e.mode.zen?0:Math.max(e.invuln>0?1:0,(e.mode.shield||0)>0&&e.shield===0?.75:0);for(y.uDamage.value=se(y.uDamage.value,m,m>y.uDamage.value?20:.8,t),this.damage=y.uDamage.value,a&&y.uWeather.value.lerp(a,1-Math.exp(-t*1.5)),this.trail.visible=s,this.trail.userData.mirror.visible=s,this.hist.unshift({t:i,x:l.x,y:l.y+.28,r:l.roll});this.hist.length>2&&this.hist[this.hist.length-2].t<i-1.1;)this.hist.pop();let b=this.tg.attributes.position,x=b.array,_=this.t,M=.5*_.len,S=17+e.odBlend*6,v=0,E=0;for(let C=0;C<=Ps;C++){let R=C/Ps*M,D=i-R;for(;v<this.hist.length-2&&this.hist[v+1].t>D;)v++;let k=this.hist[v],z=this.hist[v+1]||k,I=k.t>z.t?Math.min(1,Math.max(0,(k.t-D)/(k.t-z.t))):0,P=k.x+(z.x-k.x)*I,O=k.y+(z.y-k.y)*I,G=k.r+(z.r-k.r)*I,Z=1.15+R*S,q=Math.cos(G),Y=Math.sin(G);for(let et=0;et<_.off.length;et++){E=(et*(Ps+1)+C)*6;let gt=_.off[et],Lt=0,J=_.width*(_.style===2?1-C/Ps*.5:1);if(_.helix){let vt=D*17+et*Math.PI;gt=Math.cos(vt)*_.helix,Lt=Math.sin(vt)*_.helix*.5}x[E]=P+(gt-J)*q-Lt*Y,x[E+1]=Math.max(.06,O+(gt-J)*Y+Lt*q),x[E+2]=Z,x[E+3]=P+(gt+J)*q-Lt*Y,x[E+4]=Math.max(.06,O+(gt+J)*Y+Lt*q),x[E+5]=Z}}b.needsUpdate=!0}},Up=new B,Fp=new rs,$y=new Es,Bp=new B,yc=class{constructor(t){this.m={value:new De},this.fade={value:0},this.craft=null,this.mesh=Zt(t,Tu("vector"),{uniforms:{uM:this.m,uFade:this.fade},...Be,side:xe,vs:`uniform mat4 uM; attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
        void main(){ vL = position; vB = bary; vG = glow; vN = mat3(uM)*normal; vW = (uM*vec4(position,1.)).xyz; gl_Position = place(vW); }`,fs:`varying vec3 vB, vN, vW, vL; varying float vG; uniform float uFade;
        void main(){ if(uFade < .01) discard;
          vec3 n = normalize(vN), v = normalize(cameraPosition - vW); float fr = pow(1. - abs(dot(n, v)), 2.);
          vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.5 + .02, vB); float e = 1. - min(l.x, min(l.y, l.z));
          float scan = .55 + .45*step(.5, fract(vL.z*5. - uTime*2.5));
          vec3 c = mix(vec3(.45,.95,1.), uB, .3)*(fr*1.4 + e*1.3 + .12)*scan + vec3(1.,.5,.85)*smoothstep(.7, 1., vG)*1.2;
          gl_FragColor = vec4(fog(c, 420.)*uFade, 1.); }`},{reflect:!1,order:7})}setCraft(t){if(this.craft===t)return;this.craft=t;let e=this.mesh.geometry;this.mesh.geometry=Tu(t),e.dispose()}update(t,e,i){if(!t){this.fade.value=0;return}let s=t.dist-e.dist,r=t.x-e.p.x,a=Math.min(1,Math.max(0,(Math.abs(s)-1.5)/5,(Math.abs(r)-.9)/1.4));this.fade.value=t.done?Math.max(0,this.fade.value-.03):Math.max(.18,a)*(s<-9?0:1)*Math.min(1,(330-s)/60);let o=t.slide?.6:1;this.m.value.compose(Up.set(t.x,t.y+(t.slide?.02:.3+Math.sin(i*5+1)*.03),-s),Fp.identity(),Bp.set(1.12,1.12*o,1.08))}};var kr=3e3,Re={spark:0,shard:1,ring:2,pixel:3,glow:4},_c=class{constructor(t){this.inst=new Ue(new Qe(1,1),{p0:4,p1:4,p2:4,p3:4},kr),this.inst.n=kr,this.inst.commit(),this.head=0,this.lo=kr,this.hi=-1,this.density=1,Zt(t,this.inst.geo,{...Be,side:xe,vs:`attribute vec4 p0, p1, p2, p3; varying vec2 vU; varying vec4 vC; varying float vSh, vT;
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
          gl_FragColor = vec4(vC.rgb*vC.a*a*(uMirror < 0. ? .4 : 1.), 1.); }`},{order:7})}emit(t,e,i,s,r,a,o,l,c,h,u=0,d=.25,f=0){let p=this.head,y=this.inst;this.head=(p+1)%kr,y.set("p0",p,t,e,i,Ot.uTime.value),y.set("p1",p,s,r,a,o),y.set("p2",p,l.r*c,l.g*c,l.b*c,h),y.set("p3",p,d,Ot.uDist.value,f,u),this.lo=Math.min(this.lo,p),this.hi=Math.max(this.hi,p)}burst(t,e){t=Math.round(t*this.density);let{x:i,y:s,z:r=0,w:a=0,h:o=0,d:l=0,speed:c=8,up:h=0,back:u=0,life:d=.6,colors:f,gain:p=1.6,size:y=.4,shape:g=0,scroll:m=.25,gravity:b=0}=e;for(let x=0;x<t;x++){let _=Math.random()*6.283,M=Math.acos(Math.random()*2-1),S=c*(.35+Math.random()*.9);this.emit(i+(Math.random()-.5)*a,s+(Math.random()-.5)*o,r-Math.random()*l,Math.sin(M)*Math.cos(_)*S,Math.cos(M)*S+h,Math.sin(M)*Math.sin(_)*S+u,d*(.5+Math.random()*.8),f[Math.random()*f.length|0],p*(.6+Math.random()*.7),y*(.5+Math.random()),g,m,b)}}flush(){if(!(this.hi<0)){for(let t in this.inst.a){let e=this.inst.a[t];e.clearUpdateRanges(),e.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),e.needsUpdate=!0}this.lo=kr,this.hi=-1}}clear(){this.inst.a.p1.array.fill(0),this.lo=0,this.hi=kr-1}};var Da={low:{name:"LOW",pr:.75,samples:1,msaa:0,reflect:!1,particles:.4},medium:{name:"MEDIUM",pr:1,samples:4,msaa:2,reflect:!0,particles:.75},high:{name:"HIGH",pr:1.5,samples:8,msaa:4,reflect:!0,particles:1},ultra:{name:"ULTRA",pr:2,samples:12,msaa:4,reflect:!0,particles:1.5}},Oe=n=>new dt(n),Pa=(n,t,e,i)=>({a:Oe(n),b:Oe(t),c:Oe(e),fog:Oe(i)}),zp={hyperlight:{style:0,pal:Pa("#8df2ff","#19c8ff","#3b6bff","#061233"),tint:Oe("#2fd0ff")},singularity:{style:1,pal:Pa("#b98cff","#7a35ff","#ff4fd0","#10042c"),tint:Oe("#8a3dff")},fracture:{style:2,pal:Pa("#ff6cc0","#ff2f9a","#b34dff","#1c0418"),tint:Oe("#ff2f8a")},whiteout:{style:3,pal:Pa("#ffffff","#ffd2ec","#b9c0e0","#15161f"),tint:Oe("#cfd6ff")},solar:{style:0,pal:Pa("#ffd58a","#ff9a2e","#ff5a2a","#2a0d02"),tint:Oe("#ff9a3a")}},qy={sparks:Re.spark,shards:Re.shard,rings:Re.ring,pixels:Re.pixel},Vi=Oe("#2fe4ff"),We=Oe("#ff2f8e"),ys=Oe("#9a5cff"),Ft=Oe("#ffffff"),qn=new dt(1,.72,.15),Au={block:[We,We,Ft],popup:[We,Ft],wall:[We,ys],mover:[We,Ft,ys],low:[Vi,Ft],high:[ys,Ft],pit:[Vi,Ft],crusher:[We,ys,Ft],drop:[We,Ft],roller:[We,Ft,ys],pendulum:[We,Ft],laser:[Vi,Ft],riser:[We,Ft,ys],train:[We,Ft,Ft]},Sc=class{constructor(t){this.r=new Ql({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.r.outputColorSpace=Dn,this.scene=new Nn,this.cam=new Oi(72,16/9,.1,1200),this.env=new cc(this.scene),this.portals=new hc(this.scene),vp(()=>{this.ents=new fc(this.scene),this.boss=new pc(this.scene),this.warp=new vc(this.scene),this.ship=new xc(this.scene),this.ghost=new yc(this.scene)}),this.parts=new _c(this.scene),this.post=new sc(this.r),this.fx={trauma:0,flash:0,flashC:Ft,shock:0,shockR:9,punch:0,hurt:0,kick:0,chroma:0},this.opt={blur:.25,shake:.5,flash:.6,bloom:.45,fov:66},this.camT=0,this.garage=0,this.offset=0,this.orbit=0,this.look=new B(0,1.2,-14),this.spin=2.3,this.gP=new B(5,1.4,-1),this.gL=new B(0,.8,-1.5),this.time=0,this.scale=1,this.dead=!1,this.fxShape=0,this.x=0,this.y=0,this.setOD("hyperlight")}setOD(t){this.odStyle=zp[t]||zp.hyperlight,this.post.u.uStyle.value=this.odStyle.style,this.post.u.uTint.value.copy(this.odStyle.tint)}equip(t){this.env.set(t.env),this.ship.setPaint(t.paint),this.ship.setKit(t.kit||"stock"),this.ship.setCraft(t.craft),this.ship.setTrail(t.trail),this.ents.setOrb(t.orb,this.season),this.fxShape=qy[t.fx]??0,this.setOD(t.od)}configure(t){let e=this.q=Da[t.quality]||Da.high;Object.assign(this.opt,{blur:t.blur,shake:t.shake,flash:t.calm?Math.min(t.flash,.2):t.flash,bloom:t.bloom,fov:t.fov}),this.cinema=t.cinema!==!1,Ot.uHC.value=t.hc?1:0,this.calm=!!t.calm,Ot.uCalm.value=this.calm?1:0,Ot.uCB.value=t.cb?1:0,this.post.u.uCalm.value=Ot.uCalm.value,this.post.configure({samples:t.blur>.01?e.samples:1,msaa:e.msaa,bloom:t.bloom>.01}),this.parts.density=e.particles,this.env.floor.u.uGloss.value=e.reflect?1:0,this.reflect=this.portals.reflect=e.reflect;for(let i of xu)i.visible=e.reflect;this.resize()}resize(){let t=window.innerWidth||1280,e=window.innerHeight||720;this.r.setPixelRatio(1);let i=window.devicePixelRatio||1,s=this.q.pr,r=(s>1.5?Math.min(2,i*1.25):s>1?Math.min(i,s):s)*this.scale;this.r.setSize(t*r,e*r,!1),this.post.resize(t*r,e*r),this.cam.aspect=t/e,this.w=t,this.h=e}setScale(t){this.scale=t,this.resize()}shake(t){this.fx.trauma=Math.min(1,this.fx.trauma+t)}flash(t,e){this.fx.flashC=t,this.fx.flash=Math.max(this.fx.flash,e)}shock(t=1){this.fx.shock=t,this.fx.shockR=0}reset(){this.fireworks=0,this.cine=null,this.cineFov=0,Ot.uSmash.value.set(-1e9,-1e9),this.smashing=!1,this.dead=!1,this.ship.reset(),this.boss.off(),this.parts.clear(),Object.assign(this.fx,{hurt:0,trauma:0,chroma:0}),this.env.floor.u.uPB.value=-1}on(t,e){let i=e.p,s=this.parts,r=i.y+.5,a=this.fx,o=this.fxShape,l={portal:["intro",2],bossIn:["boss",2.4],bossRage:["rage",1.3],bossDown:["down",1.9]}[t.type];switch(l&&this.cinema&&!this.cine?.hold&&(this.cine={k:l[0],t:0,d:l[1],side:(this.cineN=(this.cineN||0)+1)%2?1:-1}),t.type){case"orb":{let c=t.prism?[We,Ft,ys]:[Vi,Ft];s.burst(t.prism?46:9,{x:t.o.px,y:t.o.py,z:-.6,speed:t.prism?11:6,back:-6,life:t.prism?.7:.4,colors:c,size:(t.prism?.45:.3)*(o===Re.ring?.7:1),gain:1.7,shape:o,scroll:.12}),s.emit(t.o.px,t.o.py,-.7,0,0,0,.26,c[0],1.1,t.prism?1.1:.5,Re.ring,.05),t.prism&&(this.flash(We,.1),a.punch+=.35,this.shake(.12));break}case"near":{let c=i.x+t.side*.95;s.burst(26,{x:c,y:t.side?.9:r+(t.o.type==="high"?.5:-.3),z:.2,h:t.side?1.6:.2,w:t.side?.1:1.6,speed:5,back:16,up:2,life:.5,colors:Au[t.o.type],size:.42,gain:2.2,shape:Re.spark,scroll:.35,gravity:-9}),a.kick=-t.side*1.4,a.punch+=.4,a.chroma=Math.max(a.chroma,.6),this.shake(.2),this.flash(Ft,.07);break}case"perfect":this.flash(Vi,.14),a.punch+=.5,s.burst(50,{x:i.x,y:r,speed:12,life:.7,colors:[Vi,Ft,ys],size:.4,shape:o,scroll:.05}),s.emit(i.x,r,0,0,0,-8,.6,Ft,1,2.4,Re.ring,0);break;case"mult":t.up&&(a.punch+=.3,s.emit(i.x,r,0,0,0,-4,.45,ys,1.3,1.6,Re.ring,0));break;case"ready":s.emit(i.x,r,0,0,0,0,.6,Vi,1.2,2,Re.ring,0),this.flash(Vi,.08);break;case"overdrive":{let c=t.tier||0;if(this.flash(Ft,.75),this.shock(1.5+c*.15),a.punch+=2.4+c*.3,a.chroma=2.2+c*.4,this.shake(.85),c>=1)for(let h=0;h<c+1;h++)s.emit(i.x,r,0,0,0,0,.5+h*.12,h%2?this.odStyle.pal.b:Ft,1.4,3.5+h*2.2,Re.ring,0);c>=4&&s.burst(120,{x:i.x,y:r,speed:34,life:1.1,colors:[Oe("#ff3fa8"),Oe("#ffd21a"),Oe("#4dff3a"),Oe("#19e3ff"),Oe("#9a5cff")],size:.55,gain:2.6,shape:o,scroll:.05})}s.burst(170,{x:i.x,y:r,speed:26,life:.9,colors:[Ft,this.odStyle.pal.a,this.odStyle.pal.b],size:.6,gain:2.4,shape:o,scroll:.1});for(let c=0;c<4;c++)s.emit(i.x,r,-c*4,0,0,-20-c*14,.8,c%2?Ft:this.odStyle.pal.a,1.3,3+c,Re.ring,0);break;case"odend":this.shock(.6),a.punch-=1.2,a.chroma=.8;break;case"blast":{this.warp.blast(t.range,t.nova),this.shock(t.nova?2:1.3),this.shake(t.nova?.7:.45),a.chroma=Math.max(a.chroma,t.nova?2.5:1.4),t.nova&&(this.flash(Ft,.55),a.punch+=1.5),s.burst(t.nova?160:90,{x:i.x,y:.6,z:-2,w:7,h:.4,speed:9,back:-60,up:3,life:.8,colors:t.nova?[Ft,Oe("#ff3fa8"),Oe("#ffd21a"),Oe("#19e3ff")]:[Ft,this.odStyle.pal.a,this.odStyle.pal.b],size:.5,gain:2.4,shape:o,scroll:.1});break}case"smash":{let c=t.o,h=Math.min(c.hw*2,6);s.burst(34,{x:t.x,y:(c.y0+Math.min(c.y1,3))/2,z:-1,w:h,h:Math.min(3,c.y1-c.y0),speed:13,back:-18,up:4,life:.85,colors:Au[c.type],size:.75,gain:1.7,shape:Re.shard,scroll:.45,gravity:-20}),s.burst(16,{x:i.x,y:r,z:-1.4,speed:20,back:6,life:.4,colors:[Ft,this.odStyle.pal.a],size:.5,gain:2.4,scroll:.3}),s.emit(i.x,r,-1.5,0,0,0,.35,Ft,1.3,1.9,Re.ring,.1),this.shake(.3),a.chroma=Math.max(a.chroma,.9),this.flash(Ft,.09),a.punch+=.25;break}case"hit":case"ghost":{let c=t.type==="ghost",h=t.o;s.burst(c?20:60,{x:t.x,y:1.2,z:-.8,w:Math.min(4,h.hw*2),h:1.8,speed:c?5:15,back:c?0:-8,up:2,life:.8,colors:Au[h.type],size:c?.4:.6,gain:c?1:2,shape:Re.shard,scroll:.3,gravity:c?0:-16}),c||(this.shake(.8),a.hurt=1,a.chroma=2.4,this.flash(We,.35),a.punch-=1.4,this.shock(.8));break}case"scrape":s.burst(18,{x:t.x,y:.7,z:-.4,h:.5,speed:4,back:18,up:3,life:.4,colors:[We,Ft],size:.35,gain:2.2,scroll:.3,gravity:-14}),this.shake(.15);break;case"death":this.dead=!0,this.shake(1),a.hurt=1,a.chroma=3,this.flash(Ft,.8),this.shock(1.8),a.punch-=2,s.burst(150,{x:i.x,y:r,speed:17,back:-4,up:3,life:1.6,colors:[Ft,Vi,We],size:.75,gain:2,shape:Re.shard,scroll:.2,gravity:-9}),s.burst(120,{x:i.x,y:r,speed:28,life:1.1,colors:[Ft,Vi,Ot.uA.value.clone()],size:.6,gain:2.6,scroll:.1});for(let c=0;c<3;c++)s.emit(i.x,r,0,0,0,0,.9+c*.3,c?We:Ft,1.4,3+c*2,Re.ring,0);s.emit(i.x,r,0,0,0,0,.5,Ft,3,9,Re.glow,0);break;case"portal":{let c=Oe(Jt[t.world].tint);this.env.set(t.world),this.flash(c.clone().multiplyScalar(.7),.8),this.shock(1.4),a.punch+=2.2,a.chroma=1.4,this.shake(.4);for(let h=0;h<5;h++)s.emit(i.x,r+.6,-h*5,0,0,-16-h*12,.8,h%2?Ft:c,1.1,3+h,Re.ring,0);s.burst(120,{x:i.x,y:r,speed:22,life:.9,colors:[Ft,c],size:.5,gain:1.8,shape:o,scroll:.1});break}case"best":this.flash(Ft,.3),a.punch+=.8,s.burst(110,{x:i.x,y:r+1,z:-3,w:8,speed:15,up:6,life:1.3,colors:[Ft,Vi,We,ys],size:.5,shape:Re.shard,scroll:.05,gravity:-14});break;case"shield":s.emit(i.x,r,0,0,0,0,.6,Vi,1.2,1.8,Re.ring,0);break;case"land":a.thump=Math.min(1,(t.v||0)/14),s.burst(8,{x:i.x,y:.1,z:.2,w:1.4,speed:4,back:8,life:.3,colors:[Ot.uA.value.clone()],size:.3,scroll:.3}),this.shake(.05);break;case"jump":s.emit(i.x,.15,.4,0,0,0,.3,Vi,.7,1.1,Re.ring,.3);break;case"power":{let c=Oe(Si[t.kind].tint);this.flash(c,.07),a.punch+=.6,a.chroma=Math.max(a.chroma,.8),s.burst(50,{x:i.x,y:r,z:-1,speed:7,back:-14,up:3,life:.55,colors:[c,Ft],size:.36,gain:1.6,shape:Re.shard,scroll:.05});for(let h=0;h<3;h++)s.emit(i.x,r,-h*1.5,0,0,-3-h*4,.55,h%2?Ft:c,1.3,2+h,Re.ring,0);break}case"bubble":this.warp.burst(),this.flash(Oe("#46ff9c"),.12),this.shake(.4),a.chroma=1.6,s.burst(60,{x:i.x,y:r,z:-1,speed:9,back:-12,up:3,life:.6,colors:[Oe("#46ff9c"),Ft],size:.4,gain:1.6,shape:Re.shard,scroll:.2});break;case"bossIn":this.shake(.25),this.flash(We,.12);break;case"clutch":this.flash(qn,.3),this.shock(1.3),a.punch+=1.4,s.burst(90,{x:i.x,y:r,speed:16,life:1,colors:[qn,Ft],size:.5,shape:o,scroll:.05});break;case"repair":this.flash(new dt("#5dff8a"),.15),s.burst(40,{x:t.x,y:1,speed:8,life:.6,colors:[new dt("#5dff8a"),Ft],size:.4,scroll:.2});break;case"comboClear":this.flash(qn,.12),a.punch+=.6;break;case"bossRage":{let c=this.boss.pos;s.burst(90,{x:c.x,y:c.y,z:c.z,w:9,h:6,d:4,speed:22,life:1.1,colors:[new dt("#ff3018"),new dt("#ffb040"),Ft],size:1.4,gain:2.2,scroll:0}),this.flash(new dt("#ff2010"),.35),this.shock(1.2),this.shake(.6),a.punch-=.8;break}case"strike":{this.boss.struck();let c=this.boss.pos;s.burst(30,{x:c.x,y:c.y,z:c.z,w:3,h:3,speed:14,life:.6,colors:[qn,Ft],size:1.2,gain:2,scroll:0}),this.shake(.08);break}case"bossDown":{let c=this.boss.pos;for(let h=0;h<3;h++)s.burst(80,{x:c.x,y:c.y,z:c.z,w:10,h:6,d:6,speed:26,life:1.4,colors:[qn,Ft,We],size:1.6,gain:2.4,scroll:0,gravity:9});this.flash(Ft,.5),this.shock(1),this.shake(.6);break}}}update(t,e,i,{mode:s,beat:r,intensity:a}){let o=this.fx,l=this.opt,c=i.p,h=i.odBlend,u=this.cam;this.time+=t,Ot.uTime.value=this.time,Ot.uDist.value=i.dist,Ot.uBeat.value=r*(this.calm?.2:1);let d=Math.min(1,Math.max(0,(bn(i.speed)-330)/820));Ot.uSpeed.value=se(Ot.uSpeed.value,d,6,e);let f=i.od>0&&i.od<1.2&&!this.calm?.82+.18*Math.sin(this.time*15):1;Ot.uOD.value=h*f;let p=Ot.uSmash.value;i.od>0?(this.smashing||(this.smashing=!0,p.x=i.dist),p.y=i.dist):this.smashing=!1;let y=s==="game",g=y&&i.mode.heat||0;this.hyper=se(this.hyper||0,y&&i.hyper?1:0,4,e),this.stretchK=se(this.stretchK||0,y&&i.stretch?1:0,2,e),this.env.update(e,{od:h,odPal:this.odStyle.pal,speed:Ot.uSpeed.value,playerX:c.x,curve:s==="garage"?.2:1,bend:1+g*.9+this.stretchK*.3});let m=null;if(y){for(let P of i.gen.phrases)if(P.twist&&P.twist.b>i.dist-5&&P.twist.a-i.dist<700){m=P.twist;break}}{let P={dark:0,mirror:0,flip:0},O=null,G=i.dist;if(y)for(let q of i.gen.phrases){let Y=q.zone;if(!Y)continue;if(Y.a-G>420)break;if(Y.b<G-60)continue;let et={dark:[70,50],mirror:[22,22],flip:[55,45]}[Y.kind];et&&(P[Y.kind]=Math.max(P[Y.kind],Math.min(Math.max(0,(G-(Y.a-et[0]))/et[0]),1,Math.max(0,(Y.b+et[1]-G)/et[1])))),Y.kind==="bridge"&&!O&&(O=Y)}let Z=q=>q*q*(3-2*q);Ot.uDark.value=Z(P.dark),this.post.u.uMirX.value=Z(P.mirror),Ot.uFlip.value=Z(P.flip),Ot.uBridge.value.set(O?O.a-G:-100,O?O.b-G:-100)}{let P=0,O=i.mode,G=i.dist;if(y&&O.length&&Xy.has(O.level)){let Lt=G/O.length;P=Ia((Lt-.25)/.2)*(1-Ia((Lt-.86)/.09))}else if(y&&!O.length&&O.id!=="attract"){let Lt=G%7e3/7e3;P=Ia((Lt-.55)/.1)*(1-Ia((Lt-.85)/.1))}this.env.variant==="storm"&&(P=Math.max(P,.8)),this.storm=se(this.storm||0,P,1,e),this.boltT=(this.boltT??4)-e,this.flashL=Math.max(0,(this.flashL||0)-e*5),this.storm>.5&&this.boltT<=0&&(this.boltT=2.5+Math.random()*4.5,this.flashL=1,this.bolt=.6+Math.random()*.4,this.flash(new dt(.85,.9,1),.45*l.flash+.1)),Ot.uGloom.value=this.storm*.85*(1-Math.min(1,this.flashL*1.6));let Z=y&&!O.length&&O.id!=="attract"?G/15e3%1*3:0,q=Math.floor(Z),Y=Ia(Z-q),et=Ru[q%3],gt=Ru[(q+1)%3];Ot.uGrade.value.set(et[0]+(gt[0]-et[0])*Y,et[1]+(gt[1]-et[1])*Y,et[2]+(gt[2]-et[2])*Y),(!y||O.length||O.id==="attract")&&Ot.uGrade.value.set(1,1,1),this.env.variant==="night"&&Ot.uGrade.value.set(...Ru[1])}Ot.uTwist.value.set(m?m.a-i.dist:0,m?m.b-i.dist:1,m?m.turns*Math.PI*2:0,g*8e-4*Math.sin(this.time*.31)*Math.min(1,l.shake*2+.3));let b=y?(i.mode.length?.45+.55*g:Math.min(1,.3+i.dist/4e3))*(i.mode.zen?.6:1):.35;if(Ot.uHill.value=se(Ot.uHill.value,(Zy[this.env.id]??3)*b,1.2,e),this.ents.skinId!==this.env.id&&this.ents.setSkin(this.env.id),Ot.uLevel.value=g,this.ents.update(i,this.time,s==="garage"?this.cam.position:null),this.portals.update(s==="game"?i.portal:null,i.dist,lc,i.portalSide),this.ship.vt=this.victory>0?this.victory:0,this.ship.update(t,i,{time:this.time,visible:!this.dead,weather:Gp[this.env.id]||Hp}),this.ghost.update(y&&this.ghostState?this.ghostState:null,i,this.time),this.bossPos=this.boss.update(t,i,c),this.warp.update(t,i,this.ship.group,this.odStyle.pal),!this.dead&&t>0){c.slide>0&&Math.random()<t*70&&this.parts.burst(2,{x:c.x,y:.1,z:.9,w:1.1,speed:2.5,back:12,up:4,life:.35,colors:[Ft,Ot.uA.value.clone()],size:.3,gain:2,scroll:.3,gravity:-18});let P=bc[this.env.id];P&&c.ground&&y&&Math.random()<t*P[1]*(.4+Ot.uSpeed.value)&&this.parts.burst(1,{x:c.x,y:.06,z:1.1,w:1.3,speed:2.5,back:10,up:P[2],life:P[5],colors:P[0],size:P[4],gain:P[6],scroll:.5,gravity:P[3]});let O=this.ship.damage||0;O>.2&&y&&Math.random()<t*40*O&&this.parts.burst(1,{x:c.x+(Math.random()-.5)*.6,y:c.y+.45,z:.9,w:.3,speed:1.2,back:6,up:2.5,life:1,colors:Yy,size:.9,gain:.6,scroll:.6,gravity:1.5}),O>.2&&y&&Math.random()<t*14*O&&this.parts.burst(2,{x:c.x,y:c.y+.35,z:.6,w:.8,speed:4,back:6,up:3,life:.35,colors:Ky,size:.18,gain:2.4,scroll:.3,gravity:-16}),y&&this.ship.fxU.uReady.value>.5&&Math.random()<t*22&&this.parts.burst(1,{x:c.x,y:c.y+.35,z:.2,w:1.6,h:.5,d:1.6,speed:1.5,life:.4,colors:[this.odStyle.pal.a,Ft],size:.22,gain:2.4,scroll:.15}),h>.4&&Math.random()<t*90&&this.parts.burst(2,{x:c.x,y:c.y+.5,z:1.2,w:1.8,h:.5,speed:3,back:18,life:.5,colors:[this.odStyle.pal.a,Ft],size:.4,gain:2,shape:this.fxShape===Re.ring?0:this.fxShape,scroll:.2})}this.parts.flush();for(let[P,O]of[["trauma",1.5],["flash",5.5],["hurt",1.8],["chroma",3.2]])o[P]=P==="trauma"?Math.max(0,o[P]-O*e):o[P]*Math.exp(-O*e);o.punch*=Math.exp(-4.5*e),o.kick*=Math.exp(-6*e),o.thump=(o.thump||0)*Math.exp(-9*e),o.shockR+=e*1.7,o.shock*=Math.exp(-2.6*e);let x=s==="game";this.camT=se(this.camT,x?1:0,x?5.5:3,e),this.garage=se(this.garage,s==="garage"?1:0,4,e),this.x=se(this.x,c.x,11,e),this.y=se(this.y,c.y,7,e),this.orbit+=e*(s==="garage"?.32:.1);let _=this.camT,M=this.garage,S=this.dead?-1.4:0,v=M>.01?-.55+Math.sin(this.orbit)*1.1*M-.1:-.62+Math.sin(this.orbit)*.1,E=5.6-M*1.7;if(Cu.set(c.x*.6+Math.sin(v)*E,1.35+M*.45+Math.sin(this.orbit*1.3)*.12,Math.cos(v)*E),Pu.set(c.x*.6,.75-M*.25,-1.5+M*1.4),M>.01){this.spin+=e*.28;let P=this.spin,O=this.x,G=this.y,Z=4.9+Math.sin(P*.5)*.5;this.gP.set(O+Math.sin(P)*Z,1.05+Math.sin(P*.7+1)*.5+G*.6,Math.cos(P)*Z+.2),this.gL.set(O,.48+G*.8,.2),this.gF=33,Cu.lerp(this.gP,M),Pu.lerp(this.gL,M)}if(this.ship.paint.uShow.value=M,Ze.set(this.x*.78,5.3+this.y*.25-(c.slide>0?.35:0)-h*.35,7.6+S+h*.5),ui.set(this.x*.6,.55+this.y*.15,-14),this.wallK=se(this.wallK||0,c.wall||0,5,e),Math.abs(this.wallK)>.01){let P=this.wallK,O=Math.abs(P);Ze.x+=(this.x-P*2.4-Ze.x)*O,Ze.y-=1.6*O,ui.x+=(this.x-P*1.6-ui.x)*O,ui.y+=.6*O}if(this.vic=se(this.vic||0,this.victory>0?1:0,2.2,e),this.victory>0&&(this.victory+=e),this.vic>.01){let P=-.5+Math.min(this.victory||3,3)*1.05,O=6.2-Math.min(this.victory||3,3)*.5;this.gP.set(this.x+Math.sin(P)*O,1.1+Math.sin(this.victory*.9)*.5,Math.cos(P)*O),this.gL.set(this.x,.6,-.4),Ze.lerp(this.gP,this.vic),ui.lerp(this.gL,this.vic)}if(this.replayCam){let P=this.replayCam,O=this.x,G=this.y;if(P.mode==="cinema")this.cine=null,P.t+=t,P.t>=P.cut&&(P.t=0,P.cut=3+Math.random()*2.5,P.shot=(P.shot+1+Math.floor(Math.random()*4))%6,P.side=Math.random()<.5?-1:1,P.tz=-48),P.shot===1?(Ze.set(O+4.2*P.side,.7,2.2),ui.set(O,.8,-8)):P.shot===2?(Ze.set(O+.9*P.side,1.5,-8.5),ui.set(O,.7,.5)):P.shot===3?(Ze.set(O,15,7),ui.set(O,0,-12)):P.shot===4?(P.tz+=i.speed*t,Ze.set(8*P.side,1.6,P.tz),ui.set(O,.6,0),P.tz>7&&(P.t=P.cut)):P.shot===5&&(Ze.set(O+Math.sin(P.t*.6)*6,2.4,Math.cos(P.t*.6)*6),ui.set(O,.7,0));else if(P.mode==="free"){this.cine=null;let Z=P.dist;Ze.set(O+Math.sin(P.yaw)*Math.cos(P.pitch)*Z,G+.5+Math.sin(P.pitch)*Z,Math.cos(P.yaw)*Math.cos(P.pitch)*Z),ui.set(O,G+.5,0)}}if(this.season==="newyear"&&s==="menu"&&this.fireworks<=0&&(this.fireworks=3),this.fireworks>0&&(this.fireworks-=e,this.fwT=(this.fwT||0)-e,this.fwT<=0)){this.fwT=.22+Math.random()*.25;let P=(Math.random()-.5)*30,O=Math.random()*6,G=[[qn,Ft],[We,ys],[Vi,Ft],[new dt("#5dff8a"),qn]][Math.floor(Math.random()*4)];this.parts.burst(120,{x:P,y:10+O,z:-32-Math.random()*22,w:1,h:1,d:1,speed:17,life:1.7,colors:G,size:1.15,shape:Re.shard,gravity:-6,scroll:0}),this.pop=Math.max(-.8,Math.min(.8,P/15))||.01}if(this.cine){let P=this.cine;P.t+=e;let O=P.t/P.d,G=Y=>Y*Y*(3-2*Y),Z=O<.3?G(O/.3):O>.7?G(Math.max(0,(1-O)/.3)):1,q=this.boss.pos;P.k==="intro"?(Ze.x+=P.side*3.4*Z,Ze.y+=6.2*Z,Ze.z+=3.5*Z,ui.y+=1.2*Z,ui.z-=60*Z,this.cineFov=10*Z):P.k==="boss"?(Ze.y-=1.4*Z,ui.lerp(q,.42*Z),this.cineFov=12*Z):P.k==="rage"?(ui.lerp(q,.5*Z),this.cineFov=-9*Z):P.k==="down"?(Ze.y+=1.2*Z,ui.lerp(q,.48*Z),this.cineFov=6*Z):P.k==="circuit"&&(Ze.x+=Math.sin(P.t*.8)*6*Z,Ze.y+=2.5*Z,Ze.z+=1.5*Z,ui.set(this.x,1.2+3.2*Z,-18),this.cineFov=16*Z),O>=1&&(this.cine=null,this.cineFov=0)}u.position.lerpVectors(Cu,Ze,_),this.look.lerpVectors(Pu,ui,_),u.position.y-=(o.thump||0)*.28*l.shake*_;let C=o.trauma*o.trauma*l.shake,R=this.time*31,D=(Ot.uSpeed.value*.012+h*.03)*l.shake*_;u.position.x+=(Math.sin(R*1.1)+Math.sin(R*2.3))*(.22*C+D*.4),u.position.y+=(Math.sin(R*1.7+2)+Math.sin(R*2.9))*(.2*C+D*.4),u.position.y=Math.max(.4,u.position.y),u.lookAt(this.look),u.rotateZ((-c.vx*.0024+o.kick*.035*l.shake)*_+Math.sin(R*1.3)*.035*C);let k=Math.min(1,this.w/this.h/1.6);if(u.fov=46+(l.fov-46)*_-(46-(this.gF||46))*M*(1-_)+_*(Ot.uSpeed.value*9+h*12-o.punch*4.5*(o.punch>0?1:.6))+(1-k)*14,u.fov+=_*(this.cineFov||0),u.fov+=_*(Ot.uBeat.value*g*3.2+this.hyper*9+this.stretchK*2),u.fov=Math.max(30,Math.min(128,u.fov)),this.offset=(1-_)*(this.w>900?.17+M*.07:.05),this.offset>.002?u.setViewOffset(this.w,this.h,-this.w*this.offset,0,this.w,this.h):u.view&&u.clearViewOffset(),this.photo){let P=this.photo,O=this.ship.group;La.set(O.x,O.y+.45,0),u.position.set(La.x+Math.sin(P.yaw)*Math.cos(P.pitch)*P.dist,La.y+Math.sin(P.pitch)*P.dist,La.z+Math.cos(P.yaw)*Math.cos(P.pitch)*P.dist),u.position.y=Math.max(.12,u.position.y),u.lookAt(La),u.rotateZ(P.roll),u.fov=P.fov,u.view&&u.clearViewOffset()}u.updateProjectionMatrix(),u.updateMatrixWorld();let z=this.post.u;Iu.set(Ot.uCurve.value.x*14400,1.2+Ot.uCurve.value.y*14400,-120).project(u);let I=P=>Number.isFinite(P)?Math.max(-1,Math.min(2,P)):.5;z.uCenter.value.set(I(Iu.x*.5+.5),I(Iu.y*.5+.5)),z.uTime.value=this.time,z.uOD.value=h,z.uBloom.value=l.bloom*(.62+h*.3+Ot.uBeat.value*(.05+g*.1)+this.stretchK*.08),z.uBlur.value=l.blur*_*(Ot.uSpeed.value*.16+h*.2+this.hyper*.15+Math.max(0,o.punch)*.06),z.uChroma.value=(4e-4+Ot.uSpeed.value*6e-4+h*.003+o.chroma*.011)*(h>.2&&this.odStyle.style===2?1.8:1),z.uFlash.value.set(o.flashC.r,o.flashC.g,o.flashC.b,Math.min(.85,o.flash*l.flash)),z.uHurt.value=o.hurt*(.3+.7*l.flash),z.uDmg.value=(this.ship.damage||0)*l.flash*_,z.uWet.value=se(z.uWet.value,Math.max((Gp[this.env.id]||Hp).x*(y?1:.4),this.storm||0)*_,1.5,e),z.uShock.value.set(this.scr(0),this.scr(1),o.shockR,o.shock),z.uRain.value=se(z.uRain.value,i.od>0&&i.odTier>=4?1:Math.max(this.hyper*.8,this.stretchK*g*.7),4,e),this.nova=se(this.nova||0,i.od>0&&i.odTier>=5?h:0,3,e),z.uNova.value=this.nova*Math.min(1,l.flash*2+(this.calm?0:.3)),z.uSat.value=se(z.uSat.value,this.dead?.25:(this.env.air.mesh.visible?1.25:1)*(1-i.warpBlend*.35),3,e),z.uWarp.value=i.warpBlend}scr(t){return t?Lu.y*.5+.5:(Lu.set(this.ship.group.x,this.ship.group.y+.3,0).project(this.cam),Lu.x*.5+.5)}render(){this.post.render(this.scene,this.cam)}snap(){return this.render(),new Promise(t=>this.r.domElement.toBlob(t,"image/png"))}warm(){this.r.compile(this.scene,this.cam);let t=this.ents;for(let i of[t.solid,t.field,t.mover,t.mark,t.core,t.halo,t.ball,t.top,t.cage,...t.pow])i.geo.instanceCount||(i.geo.instanceCount=1);for(let i of this.boss.models)i.g.visible=!0;let e=this.env.id;this.portals.show(!0);for(let i in Jt)this.env.set(i),this.render();this.portals.show(!1),this.env.set(e),this.boss.off()}},Xy=new Set([6,10,13,17,22,27,31,35]),Ru=[[1.08,.88,.8],[.5,.55,.85],[1.04,.92,1]],Ia=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)),es=(n,t,e)=>new B(n,t,e),Hp=es(0,0,0),Gp={coast:es(.45,0,0),reef:es(.8,0,0),storm:es(1,0,0),swamp:es(.7,0,0),cloud:es(.35,.15,0),frost:es(.15,1,0),lunar:es(0,.2,0),caldera:es(0,0,1),rust:es(0,0,.45),dune:es(0,0,.3),savanna:es(0,0,.25),haunt:es(.2,.1,0)},bc={meridian:[["#19e3ff","#ff2f9a"],10,2,-8,.18,.4,1.6],coast:[["#bff6ff","#ffffff"],45,5,-14,.26,.45,1.1],reef:[["#7ffff0","#e0ffff"],30,3,6,.22,.8,1.1],dune:[["#e8b25c","#ffd9a0"],50,3,-4,.5,.8,.55],frost:[["#ffffff","#cfe9ff"],50,4,-6,.35,.7,.9],candy:[["#ff7ad9","#8dffb0","#ffe14a","#7fd8ff"],28,6,-18,.22,.5,1.4],haunt:[["#9be36b","#d0ffd0"],14,2,3,.6,1.1,.7],caldera:[["#ff7a2a","#ffd24a"],32,6,4,.22,.7,2],canopy:[["#b6e04a","#5fbf3a"],12,3,-3,.4,1.2,.8],cloud:[["#ffffff","#e6f6ff"],30,2,0,.7,.7,.45],lunar:[["#c9d4ff","#ffffff"],26,5,-2,.35,1.3,.7],sakura:[["#ff9ec8","#ffd6e8"],14,3,-2,.4,1.4,.9],rust:[["#ff9a3c","#ffe0a0"],32,5,-22,.18,.4,2],hexcore:[["#7d6bff","#c8c0ff"],20,4,0,.2,.4,2],prism:[["#b98cff","#9ff0ff","#ffffff"],20,4,-2,.25,.6,1.8],blackline:[["#ffffff"],18,3,0,.18,.35,2],storm:[["#cfe6ff","#ffffff"],50,5,-18,.2,.35,1.1],savanna:[["#ff8a3a","#e8b25c"],38,3,-4,.45,.8,.55],vapor:[["#ff9ee8","#9ff0ff"],20,3,-1,.25,.8,1.4],swamp:[["#9dff3a","#d8ff9a"],32,4,-12,.3,.5,1.1]};for(let n in bc)bc[n][0]=bc[n][0].map(t=>new dt(t));var Yy=[new dt("#5a5460"),new dt("#8a8490")],Ky=[new dt("#ffd27a"),new dt("#ff7a2a")],Zy={meridian:2,coast:3.5,reef:4,dune:8,frost:6,candy:5,haunt:4,caldera:6,canopy:5,cloud:7,lunar:4.5,sakura:4,rust:3,hexcore:.5,prism:4,blackline:2,storm:5,savanna:6.5,vapor:3,swamp:3},La=new B,Cu=new B,Ze=new B,Pu=new B,ui=new B,Iu=new B,Lu=new B;var Vp={AA:["v",730,1090,2440,150],AE:["v",660,1720,2410,150],AH:["v",620,1220,2550,110],AO:["v",570,840,2410,150],EH:["v",530,1840,2480,120],ER:["v",490,1350,1690,140],IH:["v",400,1920,2560,95],IY:["v",280,2250,2900,130],UH:["v",440,1020,2240,100],UW:["v",310,870,2240,140],AX:["v",550,1300,2500,70],OW:["d",570,900,2400,180,330,800,2300],AY:["d",720,1150,2450,200,320,2150,2800],EY:["d",520,1850,2500,170,310,2250,2900],AW:["d",720,1150,2450,200,330,850,2300],OY:["d",560,850,2400,200,330,2100,2800],L:["l",360,1e3,2650,70],R:["l",420,1250,1600,70],W:["l",300,620,2200,60],Y:["l",260,2100,3e3,55],M:["n",480,1050,2200,75],N:["n",480,1450,2550,70],NG:["n",480,1950,2650,80],S:["f",0,0,0,105,0,.9,5800],Z:["f",0,0,0,85,.5,.6,5600],SH:["f",0,0,0,115,0,.9,2900],ZH:["f",0,0,0,80,.5,.6,2800],F:["f",0,0,0,95,0,.35,1600],V:["f",0,0,0,70,.6,.25,1500],TH:["f",0,0,0,90,0,.3,3800],HH:["a",0,0,0,60,0,.5,0],P:["s",0,0,0,90,0,.6,900],B:["s",0,0,0,70,1,.45,900],T:["s",0,0,0,85,0,.75,4200],D:["s",0,0,0,65,1,.55,3800],K:["s",0,0,0,90,0,.75,2100],G:["s",0,0,0,70,1,.55,2e3],CH:["s",0,0,0,130,0,.85,3e3],JH:["s",0,0,0,110,1,.7,2900]},Jy={P:[400,900,2200],B:[400,900,2200],T:[400,1750,2700],D:[400,1700,2650],K:[400,1900,2400],G:[400,1900,2400],CH:[400,1900,2600],JH:[400,1900,2600],S:[400,1700,2600],Z:[400,1700,2600],SH:[400,1850,2500],ZH:[400,1850,2500],F:[400,1100,2300],V:[400,1100,2300],TH:[400,1400,2600]},Du={overdrive:"OW1 V ER0 D R AY1 V",clutch:"K L AH1 CH",enraged:"EH0 N R EY1 JH D",warning:"W AO1 R N IH0 NG",bossDown:"B AO1 S D AW1 N",newRecord:"N UW1 R EH1 K ER0 D",finish:"F IH1 N IH0 SH",lightsOut:"L AY1 T S AW1 T",mirror:"M IH1 R ER0 M OW1 D",flip:"G R AE1 V IH0 T IY0 F L IH1 P",bridge:"N AE1 R OW0 B R IH1 JH",riskLane:"R IH1 S K L EY1 N",nice:"N AY1 S",newWorld:"N UW1 Z OW1 N",shield:"SH IY1 L D",gameOver:"G EY1 M OW1 V ER0",maximum:"M AE1 K S AH0 M AH0 M",excellent:"EH1 K S AX0 L AX0 N T",core:"K AO1 R",storm:"TH AH1 N D ER0 S T AO1 R M",combo:"K AA1 M B OW0",repair:"R IY0 P EH1 R"};function Na(n){let t=0,e=0;return(i,s,r)=>{let a=-Math.exp(-2*Math.PI*r/n),o=2*Math.exp(-Math.PI*r/n)*Math.cos(2*Math.PI*s/n),c=(1-o-a)*i+o*t+a*e;return e=t,t=c,c}}function Ur(n){let t=0,e=0,i=0,s=0;return(r,a,o)=>{let l=2*Math.PI*a/n,c=Math.sin(l)/(2*o),h=1+c,u=(c*r-c*e- -2*Math.cos(l)*i-(1-c)*s)/h;return e=t,t=r,s=i,i=u,u}}function Wp(n){let t=0,e=0;return(i,s,r)=>{let a=2*Math.sin(Math.PI*Math.min(s,n/6.5)/n);t+=a*e;let o=i-t-r*e;return e+=a*o,e}}function $p(n,t=44100,{pitch:e=104,rate:i=1,seed:s=1}={}){let r=n.split(" ").map(At=>{let oe=At.match(/^([A-Z]+)(\d)?$/);return{p:oe[1],st:oe[2]===void 0?-1:+oe[2]}}),a=[];r.forEach((At,oe)=>{a.push(At);let Dt=r[oe+1];["P","T","K"].includes(At.p)&&Dt&&"vdl".includes(Vp[Dt.p][0])&&a.push({p:"HH",st:-1,asp:1})});let o=s*9301+49297,l=()=>(o=(o*9301+49297)%233280)/233280*2-1,c=[],h=0;a.forEach((At,oe)=>{let Dt=Vp[At.p];if(!Dt)throw new Error("phoneme "+At.p);let[te,Li,He,ni,di,ri=1,F=0,yi=0]=Dt,fe=(At.asp?50:di)/1e3/i;At.st===1?fe*=1.45:At.st===0&&(fe*=.8),oe===a.length-1&&(te==="v"||te==="d"||te==="n"||te==="l")&&(fe*=1.1);let Te=Jy[At.p];c.push({...At,kind:te,t0:h,t1:h+fe,F:te==="f"||te==="s"||te==="a"?Te||null:[Li,He,ni],F2:te==="d"?[Dt[5],Dt[6],Dt[7]]:null,vo:te==="f"||te==="s"?ri:te==="a"?0:1,nz:F,nf:yi}),h+=fe}),c.forEach((At,oe)=>{At.F||(At.F=c[oe+1]?.F||c[oe-1]?.F||[500,1500,2500])});let u=h+.12,d=Math.ceil(u*t),f=new Float32Array(d),p=Na(t),y=Na(t),g=Na(t),m=Na(t),b=Na(t),x=Wp(t),_=Wp(t),M=c.filter(At=>At.st===1).map(At=>(At.t0+At.t1)/2),S=0,v=0,E=[...c.find(At=>At.kind!=="s"&&At.kind!=="f")?.F||[500,1500,2500]],C=[70,95,140],R=0,D=0,k=0,z=3e3,I=Ur(t),P=Ur(t),O=Ur(t),G=Ur(t),Z=Ur(t),q=Ur(t),Y=0,et=0,gt=At=>1-Math.exp(-1e3/(At*t)),Lt=Math.exp(-2*Math.PI*530/t),J=gt(14),vt=gt(6),Et=gt(7),Bt=gt(4),yt=gt(28),Yt=gt(10),ze=gt(7),zt=gt(2.5),ye=gt(1.5);for(let At=0;At<d;At++){let oe=At/t;for(;v<c.length-1&&oe>=c[v].t1;)v++;let Dt=c[v],te=Math.min(1,(oe-Dt.t0)/(Dt.t1-Dt.t0)),Li=Dt.F;Dt.F2&&(Li=Dt.F.map((A,w)=>A+(Dt.F2[w]-A)*Math.min(1,Math.max(0,(te-.25)/.65))));let He=Dt.kind==="s"?vt:J;for(let A=0;A<3;A++)E[A]+=(Li[A]-E[A])*He;let ni=e*(1.18-.32*(oe/u));for(let A of M)ni*=1+.2*Math.exp(-(((oe-A)/.09)**2));ni*=1+.012*Math.sin(oe*31)+.006*l();let di=Dt.kind==="s"&&te<.62,ri=Dt.kind==="n"?.55:Dt.kind==="l"?.75:Dt.kind==="f"?Dt.vo*.5:Dt.kind==="s"?di?v>0?Dt.vo*.04:0:Dt.vo*.8:Dt.kind==="a"?0:1;Dt.st===0&&(ri*=.85),R+=(ri-R)*(ri<R?Bt:oe<.06?yt:Et),S+=ni/t,S>=1&&(S-=1);let F=S<.42?.5-.5*Math.cos(Math.PI*S/.42):S<.6?Math.cos(Math.PI/2*(S-.42)/.18):0,yi=F-k;k=F;let fe=yi*6*(t/22050)*R+l()*.002*R,Te=Dt.kind==="n"?[120,180,240]:[60,90,130];for(let A=0;A<3;A++)C[A]+=(Te[A]-C[A])*Yt;let at=p(fe,E[0],C[0]);at=y(at,E[1],C[1]),at=g(at,E[2],C[2]),at=m(at,3600,300),at+=q(at,900,.9)*.5,Y+=((Dt.kind==="n"?1:0)-Y)*ze,at=at*(1-.75*Y)+b(fe,250,70)*1.6*Y;let ke=0;if(Dt.kind==="f"&&(ke=Dt.nz*Math.min(1,te*6,(1-te)*6+.3)),Dt.kind==="s"&&!di){let A=(oe-Dt.t0-(Dt.t1-Dt.t0)*.62)*1e3;ke=Dt.nz*(Dt.p==="CH"||Dt.p==="JH"?A<8?1.4:.9:A<9?1.5:Math.exp(-(A-9)/10)*.6)}Dt.kind==="a"&&(ke=Dt.nz),D+=(ke-D)*zt;let kt=0;if(D>.001){let A=l();Dt.kind==="a"&&(kt+=(O(A,E[1],4)+G(A,E[2],4))*D*1.2),Dt.kind!=="a"&&(z+=(Dt.nf-z)*ye,kt+=P(I(A,z,1.6),z,1.6)*D*(z>4e3?1.6:z<2e3?.9:1.4))}let Gt=at-Lt*et;et=at,f[At]=Gt*2.2+kt*.14+Z(l(),3200,.8)*R*.002*(1+Math.max(0,Math.sin(2*Math.PI*S)))}let ve=0;for(let At=0;At<d;At++)ve=Math.max(ve,Math.abs(f[At]));let ne=Math.floor(t*.01);for(let At=0;At<ne;At++)f[At]*=At/ne,f[d-1-At]*=At/ne;if(ve>0)for(let At=0;At<d;At++)f[At]=Math.tanh(f[At]/ve*1.4)*.92;return f}var Xn=n=>1+(Math.random()*2-1)*n,qp={whoosh:["chipnoise",1.6,.55],glass:["chiphat",.8,.8],crunch:["chipnoise",.7,.9],riser:["chipnoise",2.2,.35],crash:["chipnoise",.5,.5],bell:["chiphat",1.4,.7]},Oa=class{constructor(t=null){this.vol={master:.8,music:.75,sfx:.85},t&&this.build(t)}init(){if(!this.ctx)try{this.build(new AudioContext({latencyHint:"interactive"}))}catch{return}this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume()}get ready(){return!!this.ctx}build(t){this.ctx=t,this.S=Md(t);let e=(d,f)=>{let p=t.createGain();return p.gain.value=d,p.connect(f),p},i=t.createDynamicsCompressor();i.threshold.value=-8,i.ratio.value=12,i.knee.value=6,i.attack.value=.002,i.release.value=.14,i.connect(t.destination),this.lim=i,this.master=e(this.vol.master,i),this.musicBus=e(1,this.master),this.sfxBus=e(1,this.master);let s=t.createConvolver();s.buffer=wd(t),s.connect(e(.5,this.master)),this.send=s,this.musicSend=e(1,s),this.sfxSend=e(.35,s),this.sfxBus.connect(this.sfxSend),this.music=new ro(t,this.S,this.musicBus,this.musicSend),this.eng=e(0,this.sfxBus),this.engF=t.createBiquadFilter(),this.engF.type="lowpass",this.engF.frequency.value=240,this.engF.connect(this.eng),this.engO=[0,7].map(d=>{let f=t.createOscillator();return f.type="sawtooth",f.detune.value=d*2,f.frequency.value=48,f.connect(this.engF),f.start(),f}),this.wind=e(0,this.sfxBus),this.windF=t.createBiquadFilter(),this.windF.type="bandpass",this.windF.Q.value=.7,this.windF.frequency.value=700,this.windF.connect(this.wind);let r=t.createBufferSource();r.buffer=this.S.noise,r.loop=!0,r.connect(this.windF),r.start(),this.last={};let a=t.createBiquadFilter();a.type="highpass",a.frequency.value=140,this.voiceIn=a;let o=t.createBiquadFilter();o.type="peaking",o.frequency.value=2600,o.gain.value=4,a.connect(o),this.voiceBus=e(.95,this.master),o.connect(this.voiceBus);let l=t.createDelay(.5);l.delayTime.value=.105;let c=e(.22,l);o.connect(l),l.connect(c),l.connect(e(.32,this.voiceBus)),o.connect(e(.25,s)),this.V={};let h=Object.keys(Du),u=()=>{let d=h.shift();if(!d)return;let f=$p(Du[d],t.sampleRate),p=t.createBuffer(1,f.length,t.sampleRate);p.getChannelData(0).set(f),this.V[d]=p,setTimeout(u,30)};setTimeout(u,400),this.setVolumes(this.vol)}setVolumes(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master**1.5,e,.03);for(let i of[this.musicBus,this.musicSend])i.gain.setTargetAtTime(this.vol.music**1.5*.8,e,.03);this.sfxBus.gain.setTargetAtTime(this.vol.sfx**1.5,e,.03)}suspend(t){this.paused=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}hit(t,e,{rate:i=1,pan:s=0,when:r=0,cut:a=0}={}){if(!this.ctx)return;let o=this.ctx,l=o.createBufferSource(),c=o.createGain(),h=o.createStereoPanner();if(this.retro&&qp[t]){let[u,d,f]=qp[t];t=u,i*=d,e*=f}if(l.buffer=this.S[t],l.playbackRate.value=i,c.gain.value=e,h.pan.value=s,a){let u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=a,l.connect(u),u.connect(c)}else l.connect(c);c.connect(h),h.connect(this.sfxBus),l.start(o.currentTime+r)}note(t,e,i,{type:s="sine",when:r=0,pan:a=0,to:o=null,det:l=0}={}){if(!this.ctx)return;e*=2,this.retro&&(s=s==="sawtooth"?"square":s==="sine"?"triangle":s,l=0,s==="square"&&(e*=.45));let c=this.ctx,h=c.currentTime+r,u=c.createOscillator(),d=c.createGain(),f=c.createStereoPanner();if(u.type=s,u.detune.value=l,u.frequency.setValueAtTime(Qs(t),h),o!==null&&this.retro){let p=Math.max(2,Math.round(i*30));for(let y=1;y<=p;y++)u.frequency.setValueAtTime(Qs(t+(o-t)*y/p),h+i*y/p)}else o!==null&&u.frequency.exponentialRampToValueAtTime(Qs(o),h+i);d.gain.setValueAtTime(0,h),d.gain.linearRampToValueAtTime(e,h+.004),d.gain.exponentialRampToValueAtTime(6e-4,h+i),f.pan.value=a,u.connect(d),d.connect(f),f.connect(this.sfxBus),u.start(h),u.stop(h+i+.02)}limit(t,e){let i=performance.now();return i-(this.last[t]||0)<e?!0:(this.last[t]=i,!1)}get penta(){return this.music?.scale||[0,3,5,7,10]}get root(){return(this.music?.key||30)+48}duckMusic(t,e,i=.25){let s=this.music.out.gain,r=this.ctx.currentTime;s.cancelScheduledValues(r),s.setTargetAtTime(t,r,.015),s.setTargetAtTime(1,r+e,i)}say(t,{force:e=!1}={}){if(!this.ctx||this.voiceOff||!this.V[t])return;let i=this.ctx.currentTime;if(!e&&i<(this.talkUntil||0))return;this.talking?.stop();let s=this.ctx.createBufferSource();s.buffer=this.V[t],s.connect(this.voiceIn),s.start(i+.02),this.talking=s,this.talkUntil=i+s.buffer.duration+.25,this.duckMusic(.55,s.buffer.duration*.8,.3)}orb(t,e,i){if(e){[0,7,12,19,24].forEach((o,l)=>this.note(this.root+o,.15,.5,{type:"triangle",when:l*.045,pan:i*.5})),this.hit("glass",.16,{rate:1.3});return}if(this.limit("orb",34))return;let s=t-1,r=s<15?s:10+[0,2,1,3,4,2][s%6],a=this.penta[r%5]+12*Math.floor(r/5);this.note(this.root+a,.2,.22,{pan:i}),this.note(this.root+a+12,.07,.11,{type:"triangle",pan:i}),this.note(this.root+a+24,.02,.05,{type:"square",pan:i})}near(t,e){this.hit("whoosh",.62,{rate:1.15*Xn(.08)+t*.05,pan:e*.75}),this.note(this.root+12+this.penta[Math.min(4,t-1)],.13,.28,{type:"triangle",when:.03,pan:e*.3}),this.note(this.root+(t>1?24:19)+(t>1?this.penta[Math.min(4,t-1)]:0),.09,.32,{type:"triangle",when:.085,pan:e*.3})}mult(t,e){if(!t){this.note(this.root-5,.1,.3,{type:"triangle",to:this.root-12});return}let i=this.penta;[0,i[1],i[3],i[4],12,12+i[1],12+i[3]].slice(0,2+Math.min(5,e-1)).forEach((r,a)=>{this.note(this.root+r,.1,.45,{type:"sawtooth",when:a*.035,det:-6}),this.note(this.root+r,.1,.45,{type:"triangle",when:a*.035})}),this.hit("clap",.25,{rate:1.2})}overdrive(t=0){this.hit("impact",1.15),this.hit("crash",.4,{rate:.8}),this.note(62,.24,1,{type:"sine",to:24});for(let[e,i]of[0,7,12,19,24].entries())for(let s of[-14,12])this.note(this.root-12+i,.075,1.1,{type:"sawtooth",det:s,when:e*.012,pan:s/20});this.hit("whoosh",.9,{rate:.5,when:.3}),this.hit("impact",.9,{rate:.7,when:.38}),this.note(this.root-24,.2,1.6,{type:"sawtooth",when:.38,to:this.root-12}),this.duckMusic(.12,.42,.05);for(let e=1;e<=t;e++)this.note(this.root+12+[0,7,12,19,24][e-1],.06,1.2,{type:e>3?"square":"triangle",when:.38+e*.06,pan:(e%2?-1:1)*.4});t>=5&&this.hit("riser",.5,{rate:1.4,when:.4})}blast(t){this.hit("impact",t?1.3:1,{rate:t?.55:.8}),this.hit("crash",t?.6:.35,{rate:.7}),this.hit("crunch",.7,{rate:.6,when:.05}),this.note(this.root-12,.18,.9,{type:"sawtooth",to:this.root-36})}power(t){let e={magnet:[0,4,7,12],double:[0,12,0,12,24],warp:[24,19,12,7,0],barrier:[0,7,12,19],charge:[0,5,7,12,17,19,24]}[t]||[0,12];e.forEach((i,s)=>this.note(this.root+12+i,.11,.35,{type:s%2?"square":"triangle",when:s*.045,pan:(s/e.length-.5)*.8})),this.hit("riser",.25,{rate:2.2}),this.hit("bell",.3,{rate:1.2})}bubble(){this.hit("glass",.9,{rate:.9}),this.hit("impact",.5,{rate:1.6}),[12,7,0].forEach((t,e)=>this.note(this.root+12+t,.1,.3,{type:"triangle",when:e*.05}))}powerEnd(){this.note(this.root+12,.06,.25,{type:"triangle",to:this.root})}odend(){this.note(this.root+12,.14,.6,{type:"sawtooth",to:this.root-24}),this.hit("whoosh",.5,{rate:.55})}ready_(){[0,7,12].forEach((t,e)=>this.note(this.root+12+t,.15,.4,{type:"square",when:e*.07})),this.hit("riser",.28,{rate:2})}smash(t,e){this.limit("smash",40)||(this.hit("crunch",.75,{rate:Xn(.12),pan:e}),this.hit("glass",.4,{rate:Xn(.2),pan:e}),this.note(this.root-24+this.penta[t%5],.22,.2,{type:"triangle"}))}horn(t){if(!this.ready)return;let e=this.root-12;for(let[i,s]of[[e+4,0],[e+7,0],[e+4,.34],[e+7,.34]])this.note(i,.07,.3,{type:"sawtooth",when:s,pan:t,to:i-2,det:7})}warn(t,e){if(!this.limit("warn",110))if(t==="mover")this.note(this.root+18,.12,.07,{type:"square",pan:e}),this.note(this.root+24,.12,.07,{type:"square",pan:e,when:.09});else if(t==="popup")for(let i of[0,.07,.14])this.note(this.root-11,.15,.05,{type:"square",pan:e,when:i});else this.note(this.root,.1,.24,{type:"sawtooth",to:this.root+13,pan:e})}jump(){this.hit("whoosh",.24,{rate:1.9*Xn(.06)}),this.note(this.root-12,.09,.16,{type:"triangle",to:this.root})}pad(){this.hit("whoosh",.5,{rate:1.6}),[0,7,12].forEach((t,e)=>this.note(this.root+12+t,.09,.14,{type:"square",when:e*.035}))}bossIn(){this.hit("impact",1);for(let t=0;t<4;t++)this.note(this.root+(t%2?6:0),.12,.3,{type:"square",when:t*.32,to:this.root+(t%2?0:6)});this.note(this.root-24,.2,1.4,{type:"sawtooth",to:this.root-12})}strike(){this.hit("crunch",.8,{rate:1.3}),this.hit("impact",.6,{rate:1.4}),this.note(this.root+24,.12,.25,{type:"square",to:this.root+12})}bossDown(){this.hit("impact",1.3,{rate:.6}),this.hit("crash",.7,{rate:.6}),this.hit("crunch",1,{rate:.5,when:.1}),this.best()}land(){this.hit("softkick",.35,{rate:1.5})}slide(){this.hit("whoosh",.34,{rate:.95*Xn(.06),cut:2600})}lane(t){this.limit("lane",60)||this.hit("whoosh",.13,{rate:2.3*Xn(.08),pan:t*.35})}scrape(t){this.hit("crunch",.3,{rate:1.7*Xn(.1),pan:t})}collide(){this.hit("impact",.85,{rate:1.25}),this.hit("crunch",.85,{rate:.75}),this.hit("glass",.4,{rate:.7}),this.duckMusic(.2,.35,.3),this.music?.dip?.()}thunder(t=1){this.hit("crash",.55*t,{rate:.32}),this.hit("impact",.5*t,{rate:.4,when:.05}),this.hit("crunch",.3*t,{rate:.3,when:.2})}death(){this.hit("impact",1.3,{rate:.8}),this.hit("crunch",1,{rate:.5}),this.hit("glass",.6,{rate:.5,when:.05}),this.note(50,.2,1.4,{type:"sawtooth",to:22}),this.music.stop(.9)}ghost(){this.note(this.root-12,.07,.4,{type:"sine",to:this.root-17})}shield(){[0,5,12].forEach((t,e)=>this.note(this.root+t,.1,.4,{when:e*.06,type:"triangle"}))}perfect(){let t=this.penta;[12,12+t[1],12+t[3],24,24+t[1]].forEach((e,i)=>this.note(this.root+e,.1,.5,{type:"triangle",when:i*.05,pan:(i-2)*.25})),this.hit("crash",.14,{rate:1.5})}approach(){this.hit("riser",.5,{rate:1.15}),this.note(this.root-12,.05,.9,{type:"sawtooth",to:this.root+7})}portal(){this.hit("impact",.9),this.hit("whoosh",.8,{rate:.6}),this.hit("glass",.2,{rate:1.5}),this.note(80,.1,.5,{to:36})}sector(){this.hit("impact",.6,{rate:1.1}),this.hit("riser",.3,{rate:1.6}),[0,12,19].forEach(t=>this.note(this.root+t,.09,.9,{type:"sawtooth"}))}best(){[0,7,12,16,19,24,28,31].forEach((t,e)=>this.note(this.root+t,.11,.8,{type:"triangle",when:e*.06,pan:Math.sin(e)*.5})),this.hit("crash",.35)}tick(t){this.note(this.root+(t?12:24),.12,.12,{type:"square"})}unlock(){[0,4,7,12,16].forEach((t,e)=>this.note(this.root+12+t,.09,.6,{type:"triangle",when:e*.07}))}hover(){this.limit("hover",35)||this.note(this.root+12,.035,.05,{type:"triangle"})}click(){this.hit("bell",.16,{rate:1.5}),this.hit("softkick",.3,{rate:1.8})}back(){this.hit("bell",.12,{rate:1})}launch(){this.hit("impact",.8),this.hit("whoosh",.7,{rate:.7}),this.hit("crash",.3)}update({running:t,speed:e,od:i,intensity:s,layer:r=8}){if(!this.ctx)return;this.music.set(s,i,e,r),this.music.tick();let a=this.ctx.currentTime,o=t?1:0;this.eng.gain.setTargetAtTime(o*(.05+i*.03),a,.1),this.engF.frequency.setTargetAtTime(170+e*340+i*600,a,.1);for(let l of this.engO)l.frequency.setTargetAtTime(40+e*42+i*26,a,.1);this.wind.gain.setTargetAtTime(o*(.012+e*.05+i*.05),a,.12),this.windF.frequency.setTargetAtTime(500+e*1500+i*1400,a,.12)}};var xt=n=>Math.floor(n).toLocaleString("en-US"),Xp=20,jy=n=>{let t=(180+n*9+.9)*Math.PI/180,e=t+7.2*Math.PI/180,i=s=>`${(60+50*Math.cos(s)).toFixed(2)} ${(60+50*Math.sin(s)).toFixed(2)}`;return`<path d="M${i(t)}A50 50 0 0 1 ${i(e)}"/>`},Qy={magnet:"MAGNET",double:"x2 SCORE",warp:"WARP",barrier:"BARRIER",graze:"GRAZE"},Mc=class{constructor(t){t.innerHTML=`
      <div class="h-tl"><div class="lab">SCORE</div><div class="h-score" data-h="score">0</div>
        <div class="h-best"><i data-h="bestbar"></i></div><div class="h-bestt" data-h="best"></div></div>
      <div class="h-tr"><div class="lab" data-h="sector">WORLD 1</div><div class="h-dist"><b data-h="dist">0</b><span>M</span></div></div>
      <div class="h-time" data-h="time"></div><div class="h-ghost" data-h="ghost"></div>
      <div class="h-bl"><div class="h-speed"><b data-h="speed">0</b><span>KM/H</span></div><div class="h-sbar"><i data-h="sbar"></i></div></div>
      <div class="h-br" data-h="cbox"><div class="h-mult" data-h="mult">x1</div><div class="h-combo"><b data-h="combo">0</b> COMBO</div>
        <div class="h-cbar"><i data-h="cbar"></i></div><div class="h-nbar"><i data-h="nbar"></i></div></div>
      <div class="h-od" data-h="od"><div class="h-pws" data-h="pws"></div>
        <div class="h-dial"><svg viewBox="0 0 120 62"><path class="h-spin" d="M21 60A39 39 0 0 1 99 60"/><path class="h-spin2" d="M27 60A33 33 0 0 1 93 60"/><g class="h-segs">${Array.from({length:Xp},(e,i)=>jy(i)).join("")}</g></svg>
          <b data-h="odv">0</b><span data-h="odl">OVERDRIVE</span></div>
        <div class="h-side"><span class="h-shield" data-h="shield"></span></div></div>
      <button class="tbtn tpause" data-t="pause" aria-label="Pause"><i></i><i></i></button><button class="tbtn tod" data-t="od" aria-label="OVERDRIVE">OD</button><div class="h-gate" data-h="gate"><div></div><div></div></div><div class="h-hint" data-h="hint"></div><div class="h-banner" data-h="banner"></div><div class="h-bossbar" data-h="bossbar"><b data-h="bossname"></b><i><s data-h="bosshp"></s></i></div><div class="h-pops" data-h="pops"></div><div class="h-toasts" data-h="toasts"></div><div class="h-frame"></div>`,this.root=t,this.e={},this.c={},t.querySelectorAll("[data-h]").forEach(e=>{this.e[e.dataset.h]=e}),this.segs=[...t.querySelectorAll(".h-segs path")],this.chips={},this.shown=0}txt(t,e){this.c[t]!==e&&(this.c[t]=e,this.e[t].textContent=e)}bar(t,e){e=Math.round(Math.max(0,Math.min(1,e))*400)/400,this.c["b"+t]!==e&&(this.c["b"+t]=e,this.e[t].style.transform=`scaleX(${e})`)}cls(t,e,i){let s=e+(t.dataset.h||"root");this.c[s]!==i&&(this.c[s]=i,t.classList.toggle(e,i))}reset(t,e){this.best=e,this.shown=0,this.e.pops.innerHTML="",this.e.banner.className="h-banner",this.e.banner.innerHTML="",this.hint(null),this.gate(null),this.e.time.style.display=t.mode.limit?"":"none",this.e.pws.innerHTML="",this.chips={},this.txt("best",e?`BEST ${xt(e)}`:"SET A RECORD"),this.cls(this.root,"zen",!!t.mode.zen),this.cls(this.root,"record",!1)}update(t,e){this.shown+=(t.score-this.shown)*(1-Math.exp(-e*14)),t.score-this.shown<2&&(this.shown=t.score);{let c=String(Math.floor(this.shown)),h=Math.max(0,8-c.length);this.c.score!==c&&(this.c.score=c,this.e.score.innerHTML=`<i>${"0".repeat(h)}</i>${c}`)}this.bar("bestbar",this.best?t.score/this.best:1);{let c=t.boss;if(this.cls(this.e.bossbar,"on",!!c&&!c.down),c){this.txt("bossname",`${c.name}   ${c.hp} HITS LEFT`);let h=`${c.hp/c.max*100}%`;this.c.bw!==h&&(this.c.bw=h,this.e.bosshp.style.width=h)}}this.txt("dist",xt(t.dist)),this.txt("sector",t.mode.length?`${Jt[t.world].name}  ${Math.min(99,Math.floor(t.dist/t.mode.length*100))}%`:Jt[t.world].name),this.txt("speed",String(Math.round(bn(t.speed)/3)*3)),this.bar("sbar",(bn(t.speed)-250)/1100),this.txt("mult",`x${t.multTotal}`),this.txt("combo",String(t.combo));let i=t.mult,s=Js[i-1],r=Js[i];this.bar("nbar",r?(t.combo-s)/(r-s):1),this.bar("cbar",t.od>0?1:t.combo?t.comboT/Kn:0),this.cls(this.e.cbox,"off",t.combo===0),this.cls(this.e.cbox,"low",t.combo>0&&t.od<=0&&t.comboT<1.3),this.c.tier!==i&&(this.c.tier=i,this.e.cbox.style.setProperty("--t",(i-1)/7));let a=t.od>0,o=a?Math.min(1,t.od/(t.odTime||Fi.time)):t.energy/100,l=Math.ceil(o*Xp-.001);this.c.seg!==l&&(this.c.seg=l,this.segs.forEach((c,h)=>c.classList.toggle("on",h<l))),this.cls(this.root,"od",a),this.cls(this.e.od,"ready",!a&&t.energy>=100),this.cls(this.root,"odready",!a&&t.energy>=100&&t.alive),this.cls(this.root,"practice",!!t.practice),this.cls(this.e.od,"ending",a&&t.od<1.5),this.txt("odl",a?`LV${(t.odTier||0)+1} OVERDRIVE`:t.energy>=100?document.body.classList.contains("touch")?"TAP OD":"PRESS E":"ENERGY"),this.txt("odv",a?t.od.toFixed(1):String(Math.floor(t.energy))),this.powers(t),this.txt("shield",t.mode.shield?t.shield?"SHIELD UP":t.mode.regen?`SHIELD ${Math.floor(t.shieldT/t.mode.regen*100)}%`:"SHIELD LOST":""),this.cls(this.e.shield,"down",!!t.mode.shield&&!t.shield),t.mode.limit&&(this.txt("time",t.timeLeft.toFixed(t.timeLeft<10?1:0)),this.cls(this.e.time,"low",t.timeLeft<10))}powers(t){let e=Object.keys(t.pw).filter(s=>t.pw[s]>0);t.bubble&&e.push("barrier"),t.graze>0&&e.push("graze");let i=this.e.pws;for(let s in this.chips)if(!e.includes(s)){let r=this.chips[s].el;r.classList.add("gone"),setTimeout(()=>r.remove(),250),delete this.chips[s]}for(let s of e){if(!this.chips[s]){let o=document.createElement("div");o.className="chip",o.style.setProperty("--c",s==="graze"?"#ffd45c":Si[s].tint),o.innerHTML=`<b>${Qy[s]}</b><i><s></s></i>`,i.append(o),this.chips[s]={el:o,bar:o.querySelector("s"),v:-1}}let r=this.chips[s],a=s==="barrier"?1:s==="graze"?Math.round(t.graze)/100:Math.round(t.pw[s]/Si[s].time*200)/200;r.v!==a&&(r.v=a,r.bar.style.transform=`scaleX(${a})`,s==="graze"?(r.el.classList.toggle("full",t.grazed),r.el.querySelector("b").textContent=t.grazed?"GRAZE FULL":"GRAZE"):r.el.classList.toggle("low",s!=="barrier"&&t.pw[s]<1.8))}}bump(t){let e=this.e[t];e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}pop(t,e,i,s,r="",a=""){let o=this.e.pops;for(;o.childElementCount>5;)o.firstChild.remove();let l=document.createElement("div");l.className=`pop ${r}`,l.style.left=`${i}px`,l.style.top=`${s}px`,a&&l.style.setProperty("--c",a),l.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,l.addEventListener("animationend",()=>l.remove()),o.append(l)}gate(t,e){let i=this.e.gate,s=t?t[0].id+t[1].id:"";this.c.gate!==s&&(this.c.gate=s,t&&t.forEach((r,a)=>{i.children[a].style.setProperty("--c",r.tint),i.children[a].innerHTML=`<b>${r.name}</b><span>${r.genre}</span>`}),i.classList.toggle("show",!!t)),t&&this.c.gside!==e&&(this.c.gside=e,i.children[0].classList.toggle("on",e===0),i.children[1].classList.toggle("on",e===1))}ghost(t,e){let i=this.e.ghost;if(!t){this.cls(i,"show",!1);return}if(this.cls(i,"show",!0),t.done){this.txt("ghost",t.finished?"GHOST FINISHED":`GHOST OUT AT ${xt(t.final)} M`),this.cls(i,"ahead",!t.finished);return}let s=Math.round(e.dist-t.dist);this.txt("ghost",`GHOST  ${s>=0?"+":""}${xt(s)} M`),this.cls(i,"ahead",s>=0)}struck(){let t=this.e.bossbar;t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit")}bannerOn(){return performance.now()<this.bannerT}banner(t,e,i="",s=""){this.bannerT=performance.now()+1050;let r=this.e.banner;r.style.setProperty("--c",s||"#fff"),r.className="h-banner",r.offsetWidth,r.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,r.className=`h-banner show ${i}`}toast(t,e){let i=document.createElement("div");i.className="toast",i.innerHTML=`<b>${t}</b><span>${e}</span>`,i.addEventListener("animationend",()=>i.remove());let s=this.e.toasts;for(;s.childElementCount>2;)s.firstChild.remove();s.append(i)}hint(t){let e=t?t.key+t.text:"";this.c.hint!==e&&(this.c.hint=e,this.e.hint.innerHTML=t?`${t.key.split(" ").map(i=>`<kbd>${i}</kbd>`).join("")}<span>${t.text}</span>`:"",this.e.hint.classList.toggle("show",!!t))}};var wc=[3e3,1e4,25e3],Yp={night:["NIGHT","The world after dark, all the time"],storm:["STORM","A thunderstorm that never ends"],neon:["NEON","Its colours turned inside out"]},ka=["night","storm","neon"],Ec=[5e3,15e3,3e4],Tc={none:"NONE",stripes:"TWIN STRIPES",roundel:"ROUNDELS",chevron:"CHEVRONS"},Fr={world:["WORLD",null],white:["WHITE HOT",[1,.95,.88]],ember:["EMBER",[1,.22,.06]],toxic:["TOXIC",[.35,1,.2]],violet:["VIOLET",[.62,.28,1]],gold:["GOLD",[1,.72,.16]]},Ac={flyby:"FLY-BY",roll:"BARREL ROLL",loop:"LOOP",spin:"SPIN"},Ua=["ROOKIE","BRONZE","SILVER","GOLD"],Fa=(n,t)=>t.filter(e=>(n||0)>=e).length;var Br={decal:1,exhaust:2,pose:3},zr=(n,t)=>({decal:"none",exhaust:"world",pose:"flyby",...n.looks?.[t]||{}});var Rc=[".","B","L","H","G","Z","N","A","Q"],Kp={".":"Empty",B:"Block: go around",L:"Barrier: jump",H:"Gate: slide",G:"Pit: jump",Z:"Laser: jump",N:"Orbs",A:"Boost pad",Q:"Power-up"},Zp={1:["blackout","BLACKOUT"],2:["mirror","MIRROR"],3:["flip","GRAVITY FLIP"],4:["bridge","NARROW BRIDGE"],5:["rush","ORB RUSH"],6:["boost","BOOST LANE"]},pn=n=>/^([1-6])\1*$/.test(n),t_=".LHGZNAQ";var Yn=60,Cc=6,za=4,e_={e:"easy",m:"medium",h:"hard"},Ba="ODC1";function Jp(n){let t=[];n.forEach((i,s)=>{!pn(i)&&![...i].some(r=>t_.includes(r))&&t.push(s)});let e=n.filter(i=>pn(i)||/[BLHGZ]/.test(i)).length;return{ok:!t.length&&e>=3,bad:t,filled:e}}function Hr(n){let t=n.map(r=>Jp(r.rows)),e=t.reduce((r,a)=>r+a.filled,0),i=t.findIndex(r=>r.bad.length),s=t.findIndex(r=>!r.filled);return{ok:i<0&&s<0&&e>=3,seg:i,bad:i>=0?t[i].bad:[],empty:s,filled:e}}var i_=n=>n.flatMap((t,e)=>e?["|",...t.rows]:t.rows);function Nu(n,t="medium"){let i={...Ka(8,Xe[t]?t:"medium"),id:"custom",name:"CUSTOM COURSE",level:void 0,phrases:[],events:[],boss:null,legs:[],route:n.map(r=>r.world),custom:i_(n.map(r=>({...r,rows:r.rows.slice(0,Yn)}))),length:1e9},s=new sr(i,7);return s.nextPhrase(),i.length=Math.ceil(s.prev.end+i.v0*2),i.legsFixed=!0,i}function jp(n,t="medium"){let e=n[0].world,i=new Tn(Nu(n,t),7,e),s=new _s,r=0;for(;i.alive&&!i.over&&i.time<300;){s.update(i),i.update(1/60);for(let a of i.events)(a.type==="hit"||a.type==="death")&&r++;i.events.length=0}return{ok:i.finished&&r===0,hits:r,dist:i.dist}}function Ha(n){let t=i=>Math.max(0,$i.indexOf(i)).toString(36),e=i=>(i||"medium")[0];return n.kind==="remix"?[Ba,"R",n.rank.toString(36),(n.seed>>>0).toString(36),e(n.diff),n.worlds.map(t).join("")].join("-"):n.kind==="endless"?[Ba,"E",n.id,e(n.diff),(n.seed>>>0).toString(36),t(n.world)].join("-"):n.kind==="custom"?[Ba,"Y",e(n.diff),n.segs.map(i=>t(i.world)+i.rows.map(s=>s.replace(/\./g,"o")).join("")).join("_")].join("-"):null}var Qp=n=>typeof n=="string"&&n.trim().toUpperCase().startsWith(Ba+"-");function Pc(n){let t=n.trim().split("-"),e=a=>$i[parseInt(a,36)],i=a=>{throw new Error(a)};(t[0].toUpperCase()!==Ba||t.length<4)&&i("That course code is not complete. Copy all of it");let s=t[1].toUpperCase(),r=e_[t[s==="E"||s==="X"?3:s==="Y"?2:4]]||"medium";if(s==="Y"){let a=(t[3]||"").split("_").slice(0,za);a[0]||i("That course code is not complete. Copy all of it");let o=a.map(l=>{let c=e(l[0]),h=l.slice(1).replace(/o/g,".");(!c||!Jt[c])&&i("That code names a world this version does not have"),(!h.length||h.length%5||/[^.BLHGZNAQ1-6]/.test(h))&&i("That course code is damaged. Copy all of it");let u=h.match(new RegExp(`.{${5}}`,"g")).slice(0,Yn);return u.some(d=>/[1-6]/.test(d)&&!pn(d))&&i("That course code is damaged. Copy all of it"),{world:c,rows:u}});return Hr(o).ok||i("That course has a row with no way through"),{kind:"custom",diff:r,segs:o}}if(t.length<5&&i("That course code is not complete. Copy all of it"),s==="R"){let a=[...t[5]||""].map(e);return(a.length<3||a.some(o=>!o))&&i("That Remix code names worlds this version does not have"),{kind:"remix",rank:parseInt(t[2],36)||0,seed:parseInt(t[3],36)>>>0,diff:r,worlds:a}}if(s==="E"){(!pi[t[2]]||["daily","weekly"].includes(t[2]))&&i("That code is from a mode this version does not have");let a=e(t[5]);return a||i("That code names a world this version does not have"),{kind:"endless",id:t[2],diff:r,seed:parseInt(t[4],36)>>>0,world:a}}if(s==="X"){let a=e(t[2]),o=(t[4]||"").replace(/o/g,".");(!a||!Jt[a])&&i("That code names a world this version does not have"),(!o.length||o.length%5||/[^.BLHGZ]/.test(o))&&i("That course code is damaged. Copy all of it");let l=o.match(new RegExp(`.{${5}}`,"g")).slice(0,Yn);return Jp(l).ok||i("That course has a row with no way through"),{kind:"custom",diff:r,segs:[{world:a,rows:l}]}}return i("That is not a course code")}var s_=[...Gc,"levels"],t0={easy:"#46ff9c",medium:"#ffd45c",hard:"#ff3b5c"},n_={O:"M19 7H53V60L41 73H7V20Z",V:"M5 0L30 71L55 0",E:"M56 7H7V73H56M9 40H46",R:"M7 80V7H42L53 18V35L44 45H9M33 45L54 80",D:"M7 7H39L53 21V59L39 73H7Z",I:"M7 0V80"};function r_(){let n=0,t="";return[..."OVERDRIVE"].forEach((e,i)=>{let s=e==="I"?14:60;t+=`<path d="${n_[e]}" transform="translate(${n} 0)" stroke="url(#${i<4?"lg1":"lg2"})"/>`,n+=s+13}),`<svg class="logo" viewBox="-70 -6 690 92" role="img" aria-label="OVERDRIVE"><defs>
    <linearGradient id="lg1" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#7defff"/></linearGradient>
    <linearGradient id="lg2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset="0" stop-color="#ff8fcf"/><stop offset=".5" stop-color="#ff2f9a"/><stop offset="1" stop-color="#8a3dff"/></linearGradient>
    <mask id="cut" maskUnits="userSpaceOnUse" x="-80" y="-10" width="760" height="110"><rect x="-80" y="-10" width="760" height="110" fill="#fff"/><g fill="#000"><rect class="slit" x="-80" y="52" width="760" height="3.4"/><rect x="-80" y="61" width="760" height="2.2"/></g></mask></defs>
    <g transform="skewX(-14)" mask="url(#cut)"><g fill="none" stroke-width="14" stroke-linejoin="miter">${t}</g></g>
    <g transform="skewX(-14)" class="dash"><rect x="-52" y="18" width="46" height="5" fill="#19e3ff"/><rect x="-30" y="32" width="26" height="5" fill="#fff"/><rect x="-62" y="67" width="54" height="5" fill="#ff2f9a"/></g></svg>`}var Ic=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`,a_=[["GRAPHICS",[["quality","Quality","pick",Object.keys(Da).map(n=>[n,Da[n].name])],["dynamic","Adaptive resolution","bool"],["bloom","Bloom",0,1],["blur","Motion blur",0,1],["fov","Field of view",55,95],["fullscreen","Fullscreen","bool"],["fps","Show frame rate","bool"],["cinema","Cinematic camera moves","bool"],["seasonal","Seasonal touches (Halloween, December snow, New Year)","bool"]]],["ACCESSIBILITY",[["cb","Colour-blind hazard symbols","bool"],["calm","Reduced flashing","bool"],["shake","Camera shake",0,1],["flash","Screen flashes",0,1],["speed","Game speed",.7,1],["assist","One-button assist: steering is done for you, one button jumps or slides","bool"],["cues","Audio cues: hazards sound from their direction","bool"],["hc","High contrast: hazards bright, scenery faded","bool"]]],["RETRO",[["crt","CRT scanlines","bool"],["retro","Chiptune sound effects","bool"]]],["AUDIO",[["master","Master",0,1],["music","Music",0,1],["sfx","Effects",0,1],["announcer","Announcer voice","bool"]]],["REPLAYS",[["ghosts","Race against your ghosts","bool"],["clips","Keep the last 15 seconds for clips (C)","bool"]]],["CONTROLS",[["mouse","Mouse steering","bool"],["sens","Mouse sensitivity",.4,2],["rumble","Controller vibration","bool"],["binds","Keys and controller buttons","link","bindsOpen"]]]],Ou=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`,o_=n=>n>=3600?`${(n/3600).toFixed(1)} h`:`${Math.floor(n/60)} min`,Lc=class{constructor(t,e){this.root=t,this.api=e,this.screen=null,this.cat="paint",this.stab="records",t.addEventListener("click",i=>{let s=i.target.closest("[data-act]");s&&this.act(s.dataset.act,s.dataset.v,s)}),t.addEventListener("mouseover",i=>{let s=i.target.closest(".nav");s&&s!==this.sel&&this.select(s)}),t.addEventListener("input",i=>{i.target.dataset.set&&this.slider(i.target)})}get d(){return this.api.save.data}show(t,e){this.screen=t,this.data=e,this.root.dataset.screen=t||"",this.root.innerHTML=t?`<div class="screen s-${t}">${this[t](e)}</div>`:"",this.sel=null;let i=this.root.querySelector(".nav.first")||this.root.querySelector(".nav");i&&(this.select(i,!0),i.scrollIntoView({block:"nearest"}))}refresh(t){let e=this.sel?.dataset,i=this.root.querySelector(".scroll")?.scrollTop;this.show(this.screen,this.data),this.root.firstChild?.classList.add("still");let s=this.root.querySelector(".scroll");if(s&&i&&(s.scrollTop=i),e&&t!==!1){let r=[...this.root.querySelectorAll(".nav")].find(a=>a.dataset.act===e.act&&a.dataset.v===e.v&&a.dataset.set===e.set);r&&this.select(r,!0)}}select(t,e){this.sel&&this.sel.classList.remove("sel"),this.sel=t,t.classList.add("sel"),e||this.api.audio.hover()}key(t){if(!this.screen)return!1;let e={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]}[t];if(e&&this.sel){if(e[0]&&this.sel.matches("input")){let l=this.sel;return l.value=+l.value+e[0]*(l.max-l.min)*.05,this.slider(l),!0}let i=this.sel.getBoundingClientRect(),s=i.x+i.width/2,r=i.y+i.height/2,a=null,o=1e9;for(let l of this.root.querySelectorAll(".nav")){if(l===this.sel)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-s,u=c.y+c.height/2-r,d=h*e[0]+u*e[1],f=Math.abs(h*e[1])+Math.abs(u*e[0]);d>4&&d+f*(e[0]?4:.6)<o&&(!e[0]||f<40)&&(o=d+f*(e[0]?4:.6),a=l)}return a&&(this.select(a),a.scrollIntoView({block:"nearest"})),!0}return(t==="Enter"||t==="Space"||t==="NumpadEnter")&&this.sel?(this.screen==="over"&&performance.now()-this.shownAt<200||this.sel.matches("input")||this.sel.click(),!0):!1}act(t,e,i){let s=this.api,r=s.audio;if(t!=="play"&&t!=="resume"&&t!=="restart"&&(t==="back"||t==="menu"?r.back():r.click()),t==="mode"){if(this.d.mode===e){s.play();return}this.d.mode=e,s.save.write(),this.refresh()}else if(t==="cat")this.cat=e,s.prog.markSeen(e),s.save.write(),this.refresh(),s.preview(e);else if(t==="equip")s.prog.has(this.cat,e)?(this.d.equipped[this.cat]=e,s.save.write(),s.equip(this.cat),this.refresh()):(i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny"));else if(t==="diff")this.d.levelDiff=e,s.save.write(),this.refresh();else if(t==="deny"||t==="buy"&&!s.buy(e))i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny");else if(t!=="buy")if(t==="bindAsk"){let[a,o,l]=e.split(":");this.capture={kind:a,a:o,i:+l},a==="pad"&&(this.capture=null,this.padWait=o,this.api.padCapture(c=>{let h=this.d.settings,u={...this.api.inputB().pads};for(let d in u)u[d]=u[d].filter(f=>f!==c);u[o]=[c];for(let d in u)u[d].length||delete u[d];h.pads=u,this.padWait=null,this.capture=null,this.api.save.write(),this.api.binds(),this.refresh()}),this.capture={kind:a,a:o,i:0,pad:!0}),this.refresh()}else if(t==="bindReset")delete this.d.settings.keys,delete this.d.settings.pads,this.capture=null,this.api.padCapture(null),this.api.save.write(),this.api.binds(),this.refresh();else if(t==="stab")this.stab=e,this.refresh();else if(t==="practiceToggle")this.practice=!this.practice,this.pick=null,this.refresh();else if(t==="practicePick")this.pick=+e,this.refresh();else if(t==="toggle")this.d.settings[e]=!this.d.settings[e],s.settings(e),this.refresh();else if(t==="pick"){let[a,o]=e.split(":");this.d.settings[a]=o,s.settings(a),this.refresh()}else t==="wipe"?i.dataset.arm?(s.save.reset(),s.equip(),this.refresh()):(i.dataset.arm=1,i.textContent="PRESS AGAIN TO ERASE EVERYTHING"):s[t]?.(e)}slider(t){let e=t.dataset.set;this.d.settings[e]=+t.value,t.style.setProperty("--p",(t.value-t.min)/(t.max-t.min)),t.nextElementSibling.textContent=this.val(e,+t.value),this.api.settings(e)}val(t,e){return t==="fov"?`${Math.round(e)}\xB0`:`${Math.round(e*100)}%`}menu(){let{prog:t}=this.api,e=this.d.mode,i=this.d.levelDiff||"medium",s=t.bestFor(_n(e,i)),r=this.api.dailyInfo(),a=this.api.weeklyInfo(),o=t.newCount,l=t.next({...this.d.totals,dist:0,score:0,time:0,near:0,perfect:0,overdrives:0,orbs:0,cleanDist:0,mode:""}),c=e==="levels",h=c?`${me.length} fixed courses, each wilder than the last. Three stars on every difficulty.`:e==="daily"?`Today: <em>${r.name}</em>. ${r.desc}.`:e==="weekly"?`This week: <em>${a.name}</em> in ${Jt[a.world].name}. ${a.desc}. Medals at ${yn.map(p=>xt(p)).join(" / ")} m pay ${Zn.map(p=>xt(p)).join(" / ")} FLUX once a week.`:Ds.includes(e)?Za({...pi[e]},i).tag:pi[e].tag,u=c||Ds.includes(e),d={easy:"Slower, roomier, three shields that recharge",medium:"As designed",hard:`Faster and denser, no shield. ${Math.round(Vr.hard.flux*100-100)}% more FLUX`},f={classic:"CLASSIC",time:"TIME ATTACK",zen:"ZEN",daily:"DAILY",weekly:"WEEKLY",levels:"LEVELS"};return`<div class="col"><div class="brand">${r_()}</div>
      <button class="nav first play" data-act="play"><b>PLAY</b><span>${c?(()=>{let p=t.nextLevel(i);return`LEVEL ${p+1}  ${me[p].name}`})():pi[e].name}</span></button>
      <div class="modes">${s_.map(p=>`<button class="nav mode ${p===e?"on":""}" data-act="mode" data-v="${p}">${f[p]}</button>`).join("")}</div>
      <div class="diffs ${u?"":"off"}">${u?Wi.map(p=>`<button class="nav dif ${p===i?"on":""}" data-act="diff" data-v="${p}" style="--c:${t0[p]}">${Xe[p].name}</button>`).join("")+`<span>${c?Xe[i].tag:`${d[i]}.`}</span>`:`<span>${e==="daily"||e==="weekly"?`The ${e==="daily"?"Daily":"Weekly"} is the same for everyone: no difficulty, upgrades or craft perks`:"Zen has no difficulty: nothing can stop you"}</span>`}</div>
      <div class="mtag">${h}<br><span>${c?`${t.levelsDone()} of ${me.length} finished, ${t.starCount()} of ${me.length*9} stars <button class="nav alllv" data-act="levelsOpen">ALL LEVELS</button>`:s.score?`${e==="daily"?"Best today":e==="weekly"?`${s.medals?`${Wr[s.medals-1]} medal. `:""}Best this week`:"Your best"} <b>${xt(s.score)}</b> at ${xt(s.dist)} m`:"No score yet. Set the first one."}</span></div>
      <nav class="links"><button class="nav" data-act="garage">GARAGE${o?`<i>${o} NEW</i>`:""}</button><button class="nav" data-act="upgrades">UPGRADES<i class="fx">${xt(this.d.flux||0)} FLUX</i></button><button class="nav" data-act="stats">STATISTICS</button><button class="nav" data-act="ghosts">GHOSTS</button><button class="nav" data-act="editor">EDITOR</button>${this.api.canInstall()?'<button class="nav" data-act="install">INSTALL APP<i class="fx">PLAY OFFLINE</i></button>':""}<button class="nav" data-act="profiles">PROFILE<i class="fx">${this.api.prof().list.find(p=>p.id===this.api.prof().cur)?.name||""}</i></button><button class="nav" data-act="jukebox">JUKEBOX</button><button class="nav" data-act="settingsOpen">SETTINGS</button><button class="nav" data-act="quit">QUIT</button></nav></div>
      <div class="keys"><span><kbd>A</kbd><kbd>D</kbd> move</span><span><kbd>SPACE</kbd> jump</span><span><kbd>SHIFT</kbd> or <kbd>S</kbd> slide</span><span><kbd>E</kbd> OVERDRIVE</span><span>Controllers work too</span></div>
      ${l?`<div class="target"><div class="lab">NEXT TARGET</div><b>${l.a.name}</b><span>${l.a.desc}${this.reward(l.a)}</span></div>`:""}`}reward(t){return t.reward?`<em>Unlocks ${zi[t.reward[0]].items[t.reward[1]][0]} ${zi[t.reward[0]].name.toLowerCase()}</em>`:""}garage(){let{prog:t}=this.api,e=this.cat,i=this.d.equipped[e];return`<div class="col wide"><h1>GARAGE</h1>
      <div class="tabs">${Object.entries(zi).map(([s,r])=>{let a=Object.keys(r.items).some(o=>t.isNew(s,o));return`<button class="nav tab ${s===e?"on":""}" data-act="cat" data-v="${s}">${r.name}${a?"<i></i>":""}</button>`}).join("")}</div>
      <div class="items ${e==="env"||e==="paint"?"many":""} ${e==="paint"?"paints":""}">${Object.entries(zi[e].items).map(([s,[r,a]])=>{let o=t.has(e,s),l=Yr(e,s),c=e==="paint"?`<i class="sw" style="--h:${Ns[s][2]};--s:${Ns[s][3]};--t:${Ns[s][4]}"></i>`:"";return`<button class="nav item ${s===i?"on first":""} ${o?"":"locked"}" data-act="equip" data-v="${s}">${c}<b>${r}</b><span>${o?a:l?`Locked: ${l.desc.toLowerCase()}`:"Locked: reach it through a portal"}</span><u>${s===i?"EQUIPPED":o?"EQUIP":"LOCKED"}</u></button>`}).join("")}</div>
      ${e==="od"?(()=>{let s=this.d.up.core|0;return`<p class="note">Your OVERDRIVE is <b>LV${s+1} ${Ks[s].name}</b>. ${s<5?`Next, LV${s+2} ${Ks[s+1].name}: ${Ks[s+1].adds.toLowerCase()}. Level it up with OVERDRIVE CORE in Upgrades.`:"Maximum level."}</p>`})():""}
      ${e==="env"?`<p class="note">Runs start here; portals take you onward. Now playing: ${ao[i]} (${Jt[i].genre.toLowerCase()})</p>${this.mastery("env",i)}`:""}${e==="craft"?this.mastery("craft",i):""}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>
      <div class="livecam"><i></i>LIVE <b>SHOWROOM</b><span>${zi.craft.items[this.d.equipped.craft]?.[0]||"VECTOR"}  /  ${Ns[this.d.equipped.paint]?.[0]||"STOCK"} PAINT  /  ${zi.trail.items[this.d.equipped.trail][0]} TRAIL  /  OVERDRIVE LV${(this.d.up.core|0)+1}</span></div>`}profiles(){let t=this.api.prof(),e=this.api.board(),i=t.list.length<2,s=t.list.map(a=>`<div class="prow ${a.id===t.cur?"on":""}"><button class="nav" data-act="profSwitch" data-v="${a.id}" ${a.id===t.cur?"disabled":""}><b>${a.name}</b><span>${a.id===t.cur?"PLAYING NOW":"SWITCH TO THIS PLAYER"}</span></button><button class="nav" data-act="profRename" data-v="${a.id}">RENAME</button>${a.id!==t.cur?`<button class="nav del" data-act="profDel" data-v="${a.id}" title="Delete this profile and its progress">&#10005;</button>`:""}</div>`).join(""),r=e.map(a=>`<div class="lb"><div class="lab">${a.name}</div>${a.rows.map((o,l)=>`<div class="${o.id===t.cur?"me":""}"><i>${l+1}</i><b>${o.name}</b><span>${xt(o.v)}${a.unit==="km"?" km":""}</span></div>`).join("")}</div>`).join("");return`<div class="col xwide"><h1>PROFILES</h1><p class="note">Everyone who plays on this computer can have their own profile: their own unlocks, records, ghosts and settings. The leaderboard below puts them side by side.</p>
      <div class="profs">${s}</div><div class="row"><input class="pname" maxlength="14" spellcheck="false" placeholder="Name"><button class="nav" data-act="profNew">NEW PROFILE</button><em class="perr"></em></div>
      <div class="lab">LOCAL LEADERBOARD</div>${i?'<p class="note">Make a second profile and the leaderboard ranks you against each other.</p>':""}<div class="scroll lbs">${r}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}profMsg(t){let e=this.root.querySelector(".perr");e&&(e.textContent=t)}mastery(t,e){let i=this.d,s=t==="env",r=(s?i.worldDist:i.craftDist)[e]||0,a=s?wc:Ec,o=Fa(r,a),l=a[o],c=`<div class="mbar"><i style="width:${Math.min(100,100*r/a[2]).toFixed(1)}%"></i>${a.map(p=>`<s style="left:${100*p/a[2]}%"></s>`).join("")}</div>`,h=`<div class="mast"><div class="lab">${s?"WORLD":"CRAFT"} MASTERY: <b>${Ua[o]}</b>  /  ${(r/1e3).toFixed(1)} km${l?`  /  ${Ua[o+1]} at ${l/1e3} km`:""}</div>${c}`,u=(p,y,g,m,b,x)=>`<button class="nav mo ${m?"on":""} ${b?"":"locked"}" data-act="${p}" data-v="${y}" ${b?"":"disabled"} title="${b?"":`Unlocks at ${x}`}">${g}</button>`;if(s){let p=i.variants[e]||"";return`${h}<div class="mrow"><span>VERSION</span>${u("setVariant","","STANDARD",!p,!0)}${ka.map((y,g)=>u("setVariant",y,Yp[y][0],p===y,g<o,`${Ua[g+1]} (${a[g]/1e3} km)`)).join("")}</div></div>`}let d=zr(i,e),f=(p,y,g)=>`<div class="mrow"><span>${g}</span>${Object.entries(y).map(([m,b])=>u("setLook",`${p}:${m}`,Array.isArray(b)?b[0]:b,d[p]===m,o>=Br[p],`${Ua[Br[p]]} (${a[Br[p]-1]/1e3} km)`)).join("")}</div>`;return`${h}${f("decal",Tc,"DECAL")}${f("exhaust",Fr,"EXHAUST")}${f("pose",Ac,"VICTORY POSE")}</div>`}stats(){let t=this.d.totals,e=this.stab==="records",i=Rn.filter(a=>this.d.ach[a.id]).length,s=(a,o)=>`<div><dt>${a}</dt><dd>${o}</dd></div>`,r=e?`<table><thead><tr><th>MODE</th><th>SCORE</th><th>DISTANCE</th><th>COMBO</th><th>TOP SPEED</th></tr></thead><tbody>${Gc.flatMap(a=>Ds.includes(a)?Wi.map(o=>[a,o]):[[a,null]]).map(([a,o])=>{let l=this.d.best[_n(a,o)];return`<tr><th>${pi[a].name}${o?` <small style="color:${t0[o]}">${Xe[o].name}</small>`:""}</th>${l?`<td>${xt(l.score)}</td><td>${xt(l.dist)} m</td><td>${xt(l.combo)}</td><td>${xt(l.speed)} km/h</td>`:'<td colspan="4" class="dim">Not raced yet</td>'}</tr>`}).join("")}</tbody></table>
      <dl>${s("Runs",xt(t.runs))}${s("Time raced",o_(t.time))}${s("Distance",`${(t.dist/1e3).toFixed(1)} km`)}${s("Energy collected",xt(t.orbs))}${s("Prisms",xt(t.prisms))}${s("Near misses",xt(t.near))}${s("Perfect sequences",xt(t.perfect))}${s("OVERDRIVES",xt(t.overdrives))}${s("Hazards smashed",xt(t.smashes))}${s("Best smash chain",xt(t.bestSmash))}${s("Highest combo",xt(t.maxCombo))}${s("Daily courses",xt(Object.keys(this.d.daily).length))}</dl>`:this.stab==="graphs"?this.graphs():`<div class="ach">${Rn.map(a=>{let o=this.d.ach[a.id],l=a.secret&&!o;return`<div class="${o?"got":""} ${l?"secret":""}"><b>${l?"? ? ?":a.name}</b><span>${l?"Secret achievement. Keep playing to find it":a.desc+this.reward(a)}</span></div>`}).join("")}</div>`;return`<div class="col xwide"><h1>STATISTICS</h1><div class="tabs"><button class="nav tab ${e?"on first":""}" data-act="stab" data-v="records">RECORDS</button><button class="nav tab ${this.stab==="ach"?"on first":""}" data-act="stab" data-v="ach">ACHIEVEMENTS ${i}/${Rn.length}</button><button class="nav tab ${this.stab==="graphs"?"on first":""}" data-act="stab" data-v="graphs">GRAPHS</button></div>
      <div class="scroll">${r}</div><button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}editor(){let t=this.api.ed(),e=t.segs[t.seg],i=Hr(t.segs),s=new Set(i.seg===t.seg?i.bad:[]),r={".":"",B:"BLOCK",L:"JUMP",H:"SLIDE",G:"PIT",Z:"LASER",N:"ORBS",A:"PAD",Q:"POWER"},a=e.rows.map((h,u)=>{let d=pn(h)?Zp[h[0]]:null,f=d?`<button class="nav ecell kev" data-act="edCell" data-v="${u}:2" title="Click to go back to cells">${d[1]}</button>`:[...h].map((p,y)=>`<button class="nav ecell k${p==="."?"o":p}" data-act="edCell" data-v="${u}:${y}" title="${Kp[p]}">${r[p]}</button>`).join("");return`<div class="erow ${s.has(u)?"bad":""} ${d?"ev":""}"><em>${u+1}</em>${f}<button class="nav eevt" data-act="edEvent" data-v="${u}" title="Make this row a road event">EV</button></div>`}).reverse().join(""),o=t.segs.map((h,u)=>`<button class="nav eseg ${u===t.seg?"on":""}" data-act="edSeg" data-v="${u}" style="--c:${Jt[h.world]?.tint||"#fff"}">${u+1}. ${Jt[h.world]?.name||h.world}</button>`).join('<span class="eport">&#9671;</span>'),l=t.pack.map((h,u)=>`<div class="epk ${t.packAt===u?"on":""}"><button class="nav" data-act="edPackLoad" data-v="${u}"><b>${h.name}</b><span>${h.segs.length} segment${h.segs.length>1?"s":""} / ${Xe[h.diff]?.name||h.diff}</span></button><button class="nav del" data-act="edPackDel" data-v="${u}" title="Delete">&#10005;</button></div>`).join(""),c=i.ok?`Every row has a way through (${i.filled} rows of hazards).`:i.empty>=0?`Segment ${i.empty+1} has no hazards yet.`:i.filled<3?"Place hazards in at least three rows.":`Segment ${i.seg+1}, row ${i.bad.map(h=>h+1).join(", ")}: no way through.`;return`<div class="col xwide"><h1>COURSE EDITOR</h1><p class="note">Click a cell to cycle it: empty, block, barrier, gate, pit, laser, orbs, boost pad, power-up. EV makes a whole row a road event. Segments are linked by portals, each in its own world. The autopilot drives it before you can share it.</p>
      <div class="esegs">${o}${t.segs.length<za?'<button class="nav eadd" data-act="edSegAdd">+ SEGMENT</button>':""}</div>
      <div class="edwrap"><div class="scroll egrid">${a}<div class="estart">${t.seg?`PORTAL FROM SEGMENT ${t.seg}`:"START"}</div></div>
      <div class="eside"><div class="lab">SEGMENT ${t.seg+1} WORLD</div><div class="row"><button class="nav first" data-act="edWorld">${Jt[e.world]?.name||e.world}<i>CHANGE</i></button>${t.segs.length>1?'<button class="nav" data-act="edSegDel">REMOVE</button>':""}</div>
        <div class="lab">DIFFICULTY</div><button class="nav" data-act="edDiff">${Xe[t.diff]?.name||t.diff}<i>CHANGE</i></button>
        <div class="lab">LENGTH: ${e.rows.length} ROWS</div><div class="row"><button class="nav" data-act="edRows" data-v="-4" ${e.rows.length<=Cc?"disabled":""}>FEWER</button><button class="nav" data-act="edRows" data-v="4" ${e.rows.length>=Yn?"disabled":""}>MORE</button></div>
        <div class="row"><button class="nav" data-act="edClear">CLEAR</button><button class="nav" data-act="edTest">TEST DRIVE</button></div>
        <button class="nav ${i.ok?"":"off"}" data-act="edShare">CHECK AND SHARE</button>
        <p class="estat ${i.ok?"ok":"no"}">${c}</p>
        <div class="lab">COURSE PACK (${t.pack.length}/5)</div>${l}
        <div class="row"><button class="nav" data-act="edPackSave">${t.packAt!=null&&t.pack[t.packAt]?`SAVE ${t.pack[t.packAt].name}`:"SAVE TO PACK"}</button><button class="nav" data-act="edPackNew">NEW COURSE</button></div>
        ${t.pack.length?`<div class="row"><button class="nav" data-act="edPackPlay">PLAY PACK</button>${t.pack.length>1?'<button class="nav" data-act="edPackShare">SHARE PACK</button>':""}</div>`:""}
        ${t.msg?`<p class="emsg">${t.msg}</p>`:""}${t.code?`<textarea class="gcode" readonly spellcheck="false">${t.code}</textarea>`:""}
      </div></div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}replay(){let t=this.api.replay();if(!t)return"";let e=this.api.replayCam?.()||"cinema",i=t.g,s=i.kind==="level"?`LEVEL ${i.i+1}  ${me[i.i]?.name||""}`:i.kind==="daily"?`DAILY ${i.key}`:i.kind==="weekly"?`WEEKLY ${i.key}`:pi[i.id]?.name||i.id,r=(a,o,l,c=!1)=>`<button class="nav ${c?"on":""}" data-act="replayAct" data-v="${a}">${o}<kbd>${l}</kbd></button>`;return`<div class="rbar"><div class="rtop"><b>REPLAY</b><span>${s}  /  ${xt(i.score)} points  /  ${xt(i.dist)} m</span>${t.take?'<em class="rrec">REC</em>':""}</div>
      <div class="rprog"><i style="width:${(100*t.t/Math.max(.01,t.end)).toFixed(1)}%"></i></div><div class="rtime">${Ic(t.t)} / ${Ic(t.end)}</div>
      <div class="row rbtns">${r("Space",t.done?"WATCH AGAIN":t.paused?"PLAY":"PAUSE","SPACE")}${r("BracketLeft","SLOWER","[")}<span class="rrate">${t.rate}x</span>${r("BracketRight","FASTER","]")}${r("KeyV",`CAMERA: ${e.toUpperCase()}`,"V")}${r("KeyR","RESTART","R")}${this.api.clipsOk()?r("KeyC",t.take?"STOP AND SAVE":"RECORD VIDEO","C",t.take):""}<button class="nav back" data-act="replayExit">EXIT<kbd>ESC</kbd></button></div>
      ${e==="free"?'<p class="note">Free camera: arrows or WASD circle the craft, Q and E zoom. H hides these controls.</p>':'<p class="note">H hides these controls.</p>'}</div>`}replayTime(t){let e=this.root.querySelector(".rprog i"),i=this.root.querySelector(".rtime");e&&(e.style.width=`${(100*t.t/Math.max(.01,t.end)).toFixed(1)}%`),i&&(i.textContent=`${Ic(t.t)} / ${Ic(t.end)}`)}binds(){let{keys:t,pads:e}=this.api.inputB(),i=this.capture,s=c=>({Space:"SPACE",Enter:"ENTER",ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowUp:"\u2191",ArrowDown:"\u2193",ShiftLeft:"L SHIFT",ShiftRight:"R SHIFT",ControlLeft:"L CTRL",ControlRight:"R CTRL",AltLeft:"L ALT",Tab:"TAB",Backspace:"BKSP"})[c]||c.replace(/^Key|^Digit|^Numpad/,"").toUpperCase(),r=["A","B","X","Y","LB","RB","LT","RT","VIEW","MENU","L STICK","R STICK","D-UP","D-DOWN","D-LEFT","D-RIGHT"],a=[["left","STEER LEFT"],["right","STEER RIGHT"],["jump","JUMP"],["slide","SLIDE"],["od","OVERDRIVE"]],o=(c,h)=>{let u=i&&i.kind==="key"&&i.a===c&&i.i===h;return`<button class="nav bind ${u?"wait":""}" data-act="bindAsk" data-v="key:${c}:${h}">${u?"PRESS A KEY":t[c][h]?s(t[c][h]):"\u2014"}</button>`},l=c=>{if(!e[c])return'<span class="bind none">STICK / D-PAD</span>';let h=i&&i.kind==="pad"&&i.a===c;return`<button class="nav bind ${h?"wait":""}" data-act="bindAsk" data-v="pad:${c}:0">${h?"PRESS A BUTTON":e[c].map(u=>r[u]||u).join(" / ")}</button>`};return`<div class="col xwide"><h1>KEYS AND BUTTONS</h1><p class="note">Pick a slot, then press the key or controller button for it. Esc cancels. A key moves from any action that had it. Esc, P, C, R and G stay as they are.</p>
      <div class="binds"><div class="bh"><span></span><span>KEY</span><span>KEY</span><span>CONTROLLER</span></div>${a.map(([c,h],u)=>`<div class="br"><span>${h}</span>${o(c,0)}${o(c,1)}${l(c)}</div>`).join("")}</div>
      <div class="row"><button class="nav" data-act="bindReset">RESET TO DEFAULTS</button></div>
      <button class="nav back first" data-act="bindsBack">BACK<kbd>ESC</kbd></button></div>`}bindKey(t){let e=this.capture;if(this.capture=null,e?.pad){this.api.padCapture(null),this.refresh();return}if(!e||t==="Escape"||["KeyP","KeyC","KeyR","KeyG","F11","F12"].includes(t)){this.refresh();return}let i=this.d.settings,s=this.api.inputB().keys,r={};for(let a in s)r[a]=s[a].slice(0,2);for(let a in r)r[a]=r[a].map(o=>o===t?null:o);r[e.a][e.i]=t;for(let a in r)r[a]=r[a].filter(Boolean);i.keys=r,this.api.save.write(),this.api.binds(),this.refresh()}graphs(){let t=this.d,e=t.history||[],i=d=>String(d).replace(/[<>&]/g,""),s="#19e3ff",r=560,a=74,o='<p class="gnone">Finish a few runs to see your scores here.</p>';if(e.length>=2){let d=0,f=e.map((M,S)=>(d=Math.max(d,M[2]),{i:S,s:M[2],b:d,day:M[0],mode:M[1]})),p=Math.max(1,d),y=180,g=M=>a+M/(f.length-1)*(r-a-12),m=M=>12+(1-M/p)*(y-30),b=[0,.5,1].map(M=>`<line x1="${a}" x2="${r-12}" y1="${m(p*M)}" y2="${m(p*M)}" class="gg"/><text x="${a-6}" y="${m(p*M)+4}" class="gt" text-anchor="end">${xt(Math.round(p*M))}</text>`).join(""),x=f.map(M=>`<circle cx="${g(M.i)}" cy="${m(M.s)}" r="4" fill="${s}" opacity=".35"><title>Run ${M.i+1} (${i(M.day)}, ${i(pi[M.mode]?.name||M.mode)}): ${xt(M.s)}</title></circle>`).join(""),_=f.map((M,S)=>`${S?"L":"M"}${g(M.i).toFixed(1)},${m(M.b).toFixed(1)}`).join("");o=`<svg viewBox="0 0 ${r} ${y}" class="gsvg" role="img" aria-label="Best score over your last ${f.length} runs">${b}<path d="${_}" fill="none" stroke="${s}" stroke-width="2"/>${x}<text x="${g(f.length-1)}" y="${m(d)-8}" class="gt gv" text-anchor="end">BEST ${xt(d)}</text></svg><p class="gkey"><i class="gl"></i>best so far <i class="gd"></i>each run (hover for details)</p>`}let l=(d,f,p)=>{if(!d.length)return`<p class="gnone">${p}</p>`;let y=Math.max(...d.map(m=>m[1])),g=r-170;return`<svg viewBox="0 0 ${r} ${d.length*30+4}" class="gsvg" role="img">${d.map(([m,b],x)=>`<g><title>${i(m)}: ${xt(b)} ${f}</title><text x="150" y="${x*30+19}" class="gt" text-anchor="end">${i(m)}</text><rect x="158" y="${x*30+6}" width="${Math.max(4,b/y*g)}" height="18" rx="4" fill="${s}"/><text x="${162+Math.max(4,b/y*g)}" y="${x*30+19}" class="gt">${xt(b)}</text></g>`).join("")}</svg>`},c={block:"Blocks",low:"Barriers",high:"Gates",mover:"Movers",popup:"Pop-ups",wall:"Walls",pit:"Pits",crusher:"Crushers",drop:"Drops",roller:"Rollers",pendulum:"Wrecking balls",laser:"Lasers",strike:"Boss beams",crush:"Crushers",riser:"Rising walls",train:"Trains"},h=Object.entries(t.killers||{}).sort((d,f)=>f[1]-d[1]).slice(0,6).map(([d,f])=>[c[d]||d,f]),u=Object.entries(t.worldDist||{}).filter(([d])=>Jt[d]).sort((d,f)=>f[1]-d[1]).slice(0,6).map(([d,f])=>[Jt[d].name,Math.round(f/100)/10]);return`<div class="graphs"><h3>BEST SCORE OVER TIME</h3>${o}
      <h3>HAZARDS THAT HIT YOU MOST</h3>${l(h,"hits","Nothing has hit you yet.")}
      <h3>FAVOURITE WORLDS</h3>${l(u,"km","Race a little to see where you spend your time.")}
      <table class="sr"><caption>Graph data</caption><tr><th>Runs recorded</th><td>${e.length}</td></tr>${h.map(([d,f])=>`<tr><th>${i(d)}</th><td>${f} hits</td></tr>`).join("")}${u.map(([d,f])=>`<tr><th>${i(d)}</th><td>${f} km</td></tr>`).join("")}</table></div>`}settings(){let t=this.d.settings;return`<div class="col xwide"><h1>SETTINGS</h1><div class="scroll sets">${a_.map(([e,i])=>`<section><h2>${e}</h2>${i.map(([s,r,a,o])=>`<div class="set"><label>${r}</label>${a==="bool"?`<button class="nav tog ${t[s]?"on":""}" data-act="toggle" data-v="${s}" role="switch" aria-checked="${!!t[s]}">${t[s]?"ON":"OFF"}</button>`:a==="link"?`<button class="nav pick" data-act="${o}">CHANGE</button>`:a==="pick"?`<div class="picks">${o.map(([l,c])=>`<button class="nav pick ${t[s]===l?"on":""}" data-act="pick" data-v="${s}:${l}">${c}</button>`).join("")}</div>`:`<input class="nav" type="range" tabindex="-1" aria-label="${r}" data-set="${s}" min="${a}" max="${o}" step="0.01" value="${t[s]}" style="--p:${(t[s]-a)/(o-a)}"><output>${this.val(s,t[s])}</output>`}</div>`).join("")}</section>`).join("")}
      <section><h2>DATA</h2><div class="set"><label>Scores, unlocks and statistics</label><button class="nav pick" data-act="wipe">ERASE PROGRESS</button></div></section></div>
      <button class="nav back first" data-act="back">BACK<kbd>ESC</kbd></button></div>`}pause(){return`<div class="center"><h1>PAUSED</h1><button class="nav first big" data-act="resume">RESUME</button><button class="nav big" data-act="restart">RESTART<kbd>R</kbd></button><button class="nav big" data-act="photo">PHOTO MODE<kbd>P</kbd></button>${this.api.clipsOn()?'<button class="nav big" data-act="saveClip">SAVE CLIP<kbd>C</kbd></button>':""}<button class="nav big" data-act="settingsOpen">SETTINGS</button>${this.data?.zen?'<button class="nav big" data-act="finish">FINISH RUN</button>':""}<button class="nav big" data-act="menu">MAIN MENU</button></div>`}levels(){let{prog:t}=this.api,e=this.d.levelDiff||"medium",i=me.map((r,a)=>({...r,i:a,open:t.levelOpen(a),r:this.d.levels[a]?.[e]})),s=t.nextLevel(e);return`<div class="col xwide"><h1>LEVELS</h1>
      <div class="tabs">${Wi.map(r=>`<button class="nav tab ${r===e?"on":""}" data-act="diff" data-v="${r}">${Xe[r].name}</button>`).join("")}<button class="nav tab ptab ${this.practice?"on":""}" data-act="practiceToggle">PRACTICE</button><span class="startot">${t.starCount()} / ${me.length*9} <s>&#9733;</s></span></div>
      <p class="note">${this.practice?"Practice: pick a level, then where to start. No score and no stars; a crash puts you back at your checkpoint.":`${Xe[e].tag} Stars: finish, collect 70% of the energy, take no hits.`}</p>
      ${this.practice&&this.pick!=null?`<div class="row pick"><b>LEVEL ${this.pick+1} ${me[this.pick].name}: START FROM</b>${[0,.25,.5,.75].map((r,a)=>`<button class="nav ${a?"":"first"}" data-act="practice" data-v="${this.pick}:${r}">${r?`${r*100}%`:"START"}</button>`).join("")}</div>`:""}
      <div class="scroll lvscroll">${Jn.map(([r,a],o)=>`<h2 class="circ">CIRCUIT ${["I","II","III","IV"][o]}${o===3?"  <span>WORLD GATES: EACH LEVEL CROSSES SEVERAL WORLDS</span>":""}</h2><div class="levels">${i.slice(r,a).map(l=>{let c=Jt[l.world],h=l.r?.stars||[0,0,0];return`<button class="nav lvl ${l.open?"":"locked"} ${l.i===s?"first":""}" data-act="${l.open?this.practice?"practicePick":"playLevel":"deny"}" data-v="${l.i}" style="--c:${c.tint}"><em>${l.i+1}</em><b>${l.name}</b><span>${l.open?l.route?l.route.map(u=>Jt[u].name).join(" > "):`${c.name}  /  ${c.genre}`:"Finish the previous level"}</span><i>${h.map(u=>`<s class="${u?"on":""}">&#9733;</s>`).join("")}</i><u>${l.r?.score?xt(l.r.score):`${xt(l.len)} m`}</u></button>`}).join("")}</div>`).join("")}
        ${(()=>{let r=this.api.prog,a=this.api.secretOpen(),o=i.slice(Jn[3][0],Jn[3][1]).every(c=>c.r?.stars?.[0]||Wi.some(h=>this.d.levels[c.i]?.[h]?.stars?.[0]));if(!a&&!o)return"";let l=this.d.secret?.[e];return`<h2 class="circ secret">${a?"SECRET":"???"}  <span>${a?"THE MIND BEHIND EVERY BOSS":"EVERY STAR ON EVERY LEVEL, ON ANY DIFFICULTY"}</span></h2><div class="levels"><button class="nav lvl secretc ${a?"":"locked"}" data-act="${a?"secret":"deny"}" style="--c:#b46bff"><em>${a?"X":"?"}</em><b>${a?"OVERMIND":"SIGNAL LOST"}</b><span>${a?`Four worlds, four waves${l?.won?". Defeated":""}`:`${r.starsHeld()} of ${me.length*3} stars`}</span><i>${a&&l?.won?'<s class="on">&#9733;</s>':""}</i><u>${a?l?.score?xt(l.score):"7,200 m":""}</u></button></div>`})()}
        <h2 class="circ">REMIX  <span>A NEW COURSE EVERY PLAY. CLEAR IT TO RANK UP; ONE CRASH ENDS THE STREAK</span></h2>${(()=>{let r=this.api.remixOpen(),a=this.d.remix||{};return`<div class="levels"><button class="nav lvl remixc ${r?"":"locked"}" data-act="${r?"remix":"deny"}" style="--c:#ff5fd2"><em>?</em><b>${r?`PLAY RANK ${(a.rank||0)+1}`:"REMIX"}</b><span>${r?`Three random worlds, random hazards${a.best?`. Best streak ${a.best}`:""}`:`Finish level ${me.length?12:""} to unlock`}</span><i></i><u>${r?`${xt(Math.min(5200,3e3+(a.rank||0)*200))} m`:""}</u></button></div>`})()}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}upgrades(){let t=this.d,e=t.flux||0;return`<div class="col wide"><h1>UPGRADES</h1><div class="flux">FLUX <b>${xt(e)}</b></div>
      <div class="items ups">${ld.map((i,s)=>{let r=t.up[i.id]|0,a=r>=5,o=Ja[r];return`<button class="nav item ${s?"":"first"} ${a?"on":e<o?"locked":""}" data-act="buy" data-v="${i.id}"><b>${i.name}</b><span>${a?i.show(r):`${i.show(r)}  >  ${i.show(r+1)}`}${i.next&&!a?`<em>Next: ${i.next(r)}</em>`:""}</span><i>${[0,1,2,3,4].map(l=>`<s class="${l<r?"on":""}"></s>`).join("")}</i><u>${a?"MAX":`${xt(o)} FLUX`}</u></button>`}).join("")}</div>
      <p class="note">Every run earns FLUX; new level stars earn a bonus. Upgrades apply everywhere except the Daily Challenge, which stays the same for everyone.</p>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}over({run:t,res:e,unlocked:i,next:s,cause:r,flux:a=0,level:o=null,vs:l=null,remix:c=null,tour:h=null,secret:u=null}){let d=(M,S)=>`<div><dt>${M}</dt><dd>${S}</dd></div>`,f=e.previous-t.score,p=o?.got[0],y=c?c.ok?`<div class="pb">REMIX CLEARED  /  STREAK ${c.rank+1}  /  +${xt(c.bonus)} FLUX</div>`:`<div class="miss">${xt(t.dist)} of ${xt(c.len)} m. ${c.rank?`Streak over at ${c.rank}`:"Streak over"}</div>`:o&&!p?`<div class="miss">${xt(t.dist)} of ${xt(me[o.i].len)} m</div>`:e.isBest?'<div class="pb">NEW PERSONAL BEST</div>':`<div class="miss">${f>0?`${xt(f)} short of your best`:"Matched your best"}</div>`,g=u?.reveal?'<div class="pb secret">SIGNAL DETECTED: A SECRET COURSE HAS OPENED AFTER CIRCUIT IV</div>':u?.final?u.won?'<div class="pb secret">THE OVERMIND IS DEFEATED</div>':`<div class="miss">${u.finished?"You reached the end, but the OVERMIND got away":"The OVERMIND still waits"}</div>`:"",m=c?`REMIX  RANK ${c.rank+1}  /  ${Xe[t.diff]?.name||""}`:o?`LEVEL ${o.i+1} ${me[o.i].name}  /  ${Xe[o.diff].name}`:`${pi[t.mode]?.name||t.mode.toUpperCase()}${t.diff?`  /  ${Xe[t.diff].name}`:""}`,b=o?`<div class="stars">${["FINISH","70% ENERGY","NO HITS"].map((M,S)=>`<div class="${o.got[S]?"on":""}" style="--i:${S}"><s>&#9733;</s><span>${M}</span></div>`).join("")}</div>`:"",x=c?`<button class="nav first play" data-act="remix"><b>${c.ok?"NEXT REMIX":"NEW REMIX"}</b><span>RANK ${this.d.remix.rank+1}</span></button><div class="row"><button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="menu">MAIN MENU</button></div>`:o?`${o.next!==null?`<button class="nav first play" data-act="nextLevel"><b>NEXT LEVEL</b><span>${me[o.next].name}</span></button><div class="row"><button class="nav" data-act="restart">RETRY</button>`:'<button class="nav first play" data-act="restart"><b>RETRY</b><span>R</span></button><div class="row">'}<button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="menu">MAIN MENU</button></div>`:'<button class="nav first play" data-act="restart"><b>RACE AGAIN</b><span>SPACE</span></button><div class="row"><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="upgrades">UPGRADES</button><button class="nav" data-act="menu">MAIN MENU</button></div>',_=h?`<div class="tourres ${h.done&&h.isBest?"best":""}"><div class="lab">TOURNAMENT  /  COURSE ${h.i} OF ${h.n}</div><div class="tsc">${Array.from({length:h.n},(M,S)=>`<span class="${S<h.i?"on":""}">${S<h.i?xt(h.scores[S]):"&mdash;"}</span>`).join("")}</div><b>TOTAL ${xt(h.total)}</b>${h.done?`<em>${h.isBest?"BEST TOTAL ON THIS CODE":`Best on this code: ${xt(h.best)}`}</em>`:""}</div>`:"";return h&&!h.done&&(x=`<button class="nav first play" data-act="tourGo"><b>NEXT COURSE</b><span>${h.i+1} OF ${h.n}</span></button><div class="row"><button class="nav" data-act="tourQuit">QUIT TOURNAMENT</button></div>`),`<div class="center over ${e.isBest?"isbest":""}"><div class="lab">${r} / ${m}</div><div class="final" data-n="${t.score}">0</div>${g}${y}${_}
      <dl>${d("Distance",`${xt(t.dist)} m`)}${d("Max speed",`${xt(t.maxSpeed)} km/h`)}${d("Highest combo",xt(t.maxCombo))}${d("Near misses",t.near)}${d("Perfects",t.perfect)}${d("Time",Ou(t.time))}</dl>
      ${b}${t.medals?`<div class="medals">${Wr.map((M,S)=>`<span class="${S<t.medals?"on":""}" style="--i:${S}">${M}</span>`).join("")}</div>`:t.mode==="weekly"?`<div class="miss">Bronze at ${xt(yn[0])} m</div>`:""}
      ${l?`<div class="vs ${l.won?"won":""}">${l.text}</div>`:""}<div class="fluxwin">+${xt(a)} FLUX</div>
      ${o||c?"":`<div class="route">${t.route.slice(-6).map(M=>`<span style="--c:${Jt[M].tint}">${Jt[M].name}</span>`).join("")}</div>`}
      ${i.length?`<div class="earned"><div class="lab">REWARDS EARNED</div>${i.map((M,S)=>`<div style="--i:${S}"><b>${M.name}</b><span>${M.desc}${this.reward(M)}</span></div>`).join("")}</div>`:""}
      ${s&&!o?`<div class="nexts"><span>Next: <b>${s.a.name}</b> ${s.a.desc}</span><i><u style="width:${Math.round(s.pct*100)}%"></u></i></div>`:""}
      ${x}${(()=>{let M=this.api.hasGhost(),S=this.api.courseable(),v=this.api.clipsOn();return!M&&!S&&!v?"":`<div class="row ghostrow">${M?'<button class="nav" data-act="rematch">RACE THIS RUN<kbd>G</kbd></button><button class="nav" data-act="watchLast">WATCH REPLAY</button><button class="nav" data-act="shareGhost">SHARE GHOST CODE</button>':""}${S?'<button class="nav" data-act="shareCourse">SHARE COURSE CODE</button>':""}${v?'<button class="nav" data-act="saveClip">SAVE CLIP<kbd>C</kbd></button>':""}</div><div class="codeout"></div>`})()}</div>`}showCode(t,e,i){let s=this.root.querySelector(".codeout");if(!s)return;s.innerHTML=t?`<p>${e?`Copied. Paste it to a friend: in GHOSTS on the main menu they ${i?"play this exact course":"race your exact run"}.`:"Select the code and copy it. A friend pastes it in GHOSTS on the main menu."} ${xt(t.length)} characters.</p><textarea class="gcode" readonly spellcheck="false">${t}</textarea>`:"<p>This browser could not make a code.</p>";let r=s.querySelector("textarea");r&&!e&&(r.focus(),r.select())}ghosts(){let t=Object.entries(this.d.ghosts||{}),e=i=>i.kind==="level"?`LEVEL ${i.i+1}  ${me[i.i]?.name||""}  /  ${Xe[i.diff]?.name||""}`:i.kind==="daily"?`DAILY  ${i.key}`:i.kind==="weekly"?`WEEKLY GAUNTLET  ${i.key}`:`${pi[i.id]?.name||i.id}${i.diff?`  /  ${Xe[i.diff].name}`:""}`;return`<div class="col xwide"><h1>GHOSTS</h1><p class="note">Your best run on each course is kept as a ghost, and races beside you next time. Paste a friend's code to race their exact run.</p>
      <div class="lab">RACE A FRIEND'S CODE</div><textarea class="gcode" spellcheck="false" placeholder="Paste a ghost, course or tournament code here"></textarea><div class="row"><button class="nav first" data-act="raceCode">RACE THIS CODE</button><em class="cerr"></em></div>
      <div class="lab">TOURNAMENTS</div><p class="note">Five courses, one run each, and the total score counts. Make one and send the code: everyone plays the same five. Course packs from the editor work the same way.</p>
      <div class="row"><button class="nav" data-act="tourNew" data-v="easy">NEW: EASY</button><button class="nav" data-act="tourNew" data-v="medium">NEW: MEDIUM</button><button class="nav" data-act="tourNew" data-v="hard">NEW: HARD</button></div><div class="tourout"></div>
      ${(()=>{let i=Object.entries(this.d.tours||{}).sort((s,r)=>r[1].at-s[1].at).slice(0,5);return i.length?`<div class="tours">${i.map(([s,r])=>`<button class="nav gh" data-act="tourPlay" data-v="${s}"><b>${r.n} COURSES  /  BEST ${xt(r.best)}</b><span>Last total ${xt(r.last)}  /  ${new Date(r.at).toISOString().slice(0,10)}</span><i>PLAY AGAIN</i></button>`).join("")}</div>`:""})()}
      <div class="lab">YOUR GHOSTS</div><div class="scroll gscroll">${t.length?t.sort((i,s)=>i[0].localeCompare(s[0])).map(([i,s])=>`<div class="ghr"><button class="nav gh" data-act="raceSaved" data-v="${i}"><b>${e(s)}</b><span>${xt(s.score)} points  /  ${xt(s.dist)} m${s.finished&&s.kind==="level"?`  /  ${s.time.toFixed(2)} s`:""}  /  ${(s.craft||"vector").toUpperCase()}</span><i>RACE</i></button><button class="nav gw" data-act="watchSaved" data-v="${i}">WATCH</button></div>`).join(""):'<p class="note">No ghosts yet. Finish a level, or race a Daily, Weekly or endless mode, and your best run is saved here.</p>'}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}showTour(t,e){let i=this.root.querySelector(".tourout");if(!i)return;i.innerHTML=`<p class="note">${e?"Tournament code copied. Send it to friends, then play it yourself:":"Copy this tournament code for friends, then play it yourself:"}</p><textarea class="gcode" readonly spellcheck="false">${t}</textarea>`;let s=this.root.querySelector("textarea.gcode:not([readonly])");s&&(s.value=t);let r=i.querySelector("textarea");r&&!e&&(r.focus(),r.select())}codeError(t){let e=this.root.querySelector(".cerr");e?(e.textContent=t,e.classList.remove("flashin"),e.offsetWidth,e.classList.add("flashin")):(this.api.ghosts(),requestAnimationFrame(()=>this.codeError(t)))}animateOver(){this.shownAt=performance.now();let t=this.root.querySelector(".final"),e=+t.dataset.n,i=performance.now(),s=()=>{if(!t.isConnected)return;let r=Math.min(1,(performance.now()-i)/380),a=1-(1-r)**4;t.textContent=xt(e*a),r<1&&requestAnimationFrame(s)};s(),setTimeout(()=>{t.isConnected&&(t.textContent=xt(e))},450)}jukebox(){let t=this.api.juke(),e=$i.filter(s=>this.api.songOpen(s)).length,i=t.id&&Jt[t.id];return`<div class="col xwide"><h1>JUKEBOX</h1><p class="note">Every world has its own song. Reach a world to unlock its track: ${e} of ${$i.length} unlocked.</p>
      <div class="scroll lvscroll jscroll"><div class="levels">${$i.map((s,r)=>{let a=Jt[s],o=this.api.songOpen(s);return`<button class="nav lvl trk ${o?"":"locked"} ${s===t.id?"on first":""}" data-act="${o?"jukePlay":"deny"}" data-v="${s}" style="--c:${a.tint}"><em>${String(r+1).padStart(2,"0")}</em><b>${o?ao[s]:"? ? ?"}</b><span>${o?`${a.name}  /  ${a.genre}`:`Reach ${a.name} to unlock`}</span><i>${s===t.id?"&#9654;":""}</i><u>${o?`${nr[s].bpm} BPM`:""}</u></button>`}).join("")}</div></div>
      ${i?`<div class="nowp" style="--c:${i.tint}"><div class="viz">${"<s></s>".repeat(18)}</div><div><div class="lab">NOW PLAYING</div><b>${ao[t.id]}</b><span>${i.name}  /  ${i.genre}</span><div class="jbar"><i></i></div><div class="jtime">0:00 / 0:00</div></div>
        <div class="jbtns"><button class="nav" data-act="jukeNext">NEXT TRACK</button><button class="nav ${t.boss?"on":""}" data-act="jukeBoss">BOSS MIX ${t.boss?"ON":"OFF"}</button><button class="nav" data-act="jukeAll">${t.all?"PLAY ALL":"REPEAT ONE"}</button></div></div>`:""}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}jukeTick(t,e,i,s){let r=this.root;if(!this.jk||!this.jk.bar.isConnected){let l=r.querySelector(".jbar i");if(!l)return;this.jk={bar:l,time:r.querySelector(".jtime"),viz:[...r.querySelectorAll(".viz s")],lv:new Float32Array(18)}}let a=this.jk;a.bar.style.transform=`scaleX(${t.toFixed(4)})`;let o=`${Ou(e)} / ${Ou(i)}`;a.tx!==o&&(a.tx=o,a.time.textContent=o),a.viz.forEach((l,c)=>{let h=.12+s*(.55+.45*Math.sin(c*1.7+e*3))*(1-Math.abs(c-8.5)/14)+.08*Math.sin(e*(2+c*.37));a.lv[c]+=(Math.max(.06,h)-a.lv[c])*.35,l.style.transform=`scaleY(${a.lv[c].toFixed(3)})`})}photo(){let t=this.api.photoInfo();return`<div class="pbar"><div class="lab">PHOTO MODE</div><p>Drag or <kbd>A</kbd><kbd>D</kbd><kbd>W</kbd><kbd>S</kbd> orbit  /  wheel or <kbd>Q</kbd><kbd>E</kbd> zoom  /  <kbd>Z</kbd><kbd>X</kbd> tilt  /  <kbd>C</kbd><kbd>V</kbd> lens  /  <kbd>H</kbd> hide this</p>
      <div class="row"><button class="nav first" data-act="photoSave">SAVE PHOTO<kbd>ENTER</kbd></button><button class="nav" data-act="photoFilter">FILTER: ${["NONE","NOIR","SEPIA","ARCTIC","VAPOR","PUNCH","8-BIT"][t?.filter||0]}<kbd>F</kbd></button><button class="nav" data-act="photoExit">BACK<kbd>ESC</kbd></button></div><em class="saved"></em></div>`}photoSaved(){let t=this.root.querySelector(".saved");t&&(t.textContent="SAVED TO YOUR DOWNLOADS FOLDER",t.classList.remove("flashin"),t.offsetWidth,t.classList.add("flashin"))}bye(){return'<div class="center"><h1>SEE YOU OUT THERE</h1><p>Your progress is saved. You can close this window.</p><button class="nav first big" data-act="menu">BACK TO MENU</button></div>'}};var Ga=()=>{let n=new Date,t=e=>String(e).padStart(2,"0");return`${n.getFullYear()}${t(n.getMonth()+1)}${t(n.getDate())}-${t(n.getHours())}${t(n.getMinutes())}${t(n.getSeconds())}`};function Va(n,t){let e=document.createElement("a"),i=URL.createObjectURL(n);e.href=i,e.download=t,e.style.display="none",document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(i),3e4)}var Dc=1280,Nc=720,e0=30,l_=15,i0=30,ku={sound:["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"],quiet:["video/mp4;codecs=avc1.42E01F","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"]},s0=(n,t)=>n.find(e=>!(t&&e.startsWith("video/mp4"))&&MediaRecorder.isTypeSupported(e))||"",Oc=class{constructor(t,e){this.src=t,this.audio=e,this.on=!1,this.recs=[],this.held=!1,this.type=typeof MediaRecorder<"u"&&HTMLCanvasElement.prototype.captureStream?s0(ku.quiet):null}get supported(){return this.type!==null}begin(){if(this.end(),!this.supported)return;this.cv||(this.cv=Object.assign(document.createElement("canvas"),{width:Dc,height:Nc}),this.g=this.cv.getContext("2d"),this.stream=this.cv.captureStream(e0));let t=this.audio;if(t.ready&&t.ctx.state==="running"&&!this.sound)try{this.sound=t.ctx.createMediaStreamDestination(),t.lim.connect(this.sound),this.stream.addTrack(this.sound.stream.getAudioTracks()[0])}catch{this.sound=null}this.type=s0(this.sound?ku.sound:ku.quiet,this.noMp4),this.on=!0,this.held=!1,this.t=0,this.next=0,this.recs=[this.recorder(),null]}end(){if(!this.take){this.on=!1;for(let t of this.recs)if(t){t.dead=!0;try{t.m.stop()}catch{}}this.recs=[]}}recorder(){let t=new MediaRecorder(this.stream,{mimeType:this.type||void 0,videoBitsPerSecond:6e6}),e={m:t,parts:[],age:0};return t.ondataavailable=i=>{i.data.size&&e.parts.push(i.data)},t.start(1e3),e}hold(t){if(!(!this.on||this.held===t)){this.held=t;for(let e of this.recs)if(e)try{t?e.m.pause():e.m.resume()}catch{}}}frame(t){if(!this.on||this.held)return;for(let l of this.recs)l&&(l.age+=t);let e=this.recs[0];if(!this.checked&&e.age>3&&(this.checked=!0,!e.parts.length&&this.type.startsWith("video/mp4"))){this.noMp4=!0,this.begin();return}!this.recs[1]&&this.recs[0].age>=l_&&(this.recs[1]=this.recorder());for(let l=0;l<2;l++){let c=this.recs[l];c&&c.age>=i0&&(c.dead=!0,c.m.stop(),this.recs[l]=this.recorder())}if(this.t+=t,this.t<this.next)return;this.next=this.t+1/e0-.004;let i=this.g,s=this.src,r=Math.max(Dc/s.width,Nc/s.height),a=s.width*r,o=s.height*r;i.drawImage(s,(Dc-a)/2,(Nc-o)/2,a,o),i.font='700 22px "Courier New", monospace',i.textAlign="right",i.fillStyle="rgba(255,255,255,.55)",i.fillText("OVERDRIVE",Dc-22,Nc-20)}takeStart(){this.begin(),this.on&&(this.take=this.recorder())}takeStop(){let t=this.take;if(this.take=null,!!t){t.m.onstop=()=>{let e=(this.type||"video/webm").split(";")[0];Va(new Blob(t.parts,{type:e}),`overdrive-replay-${Ga()}.${e==="video/mp4"?"mp4":"webm"}`),this.end()};try{t.m.requestData(),t.m.stop()}catch{this.end()}}}get length(){let t=this.best();return t?Math.round(t.age):0}best(){return this.recs.filter(Boolean).sort((t,e)=>e.age-t.age).find(t=>t.age<=i0+1)||null}save(){let t=this.best();if(!this.on||!t||t.age<1)return Promise.resolve(0);let e=this.recs.indexOf(t),i=Math.round(t.age);if(this.recs[e]=this.recorder(),this.held)try{this.recs[e].m.pause()}catch{}return new Promise(s=>{t.m.onstop=()=>{let r=(this.type||"video/webm").split(";")[0];Va(new Blob(t.parts,{type:r}),`overdrive-clip-${Ga()}.${r==="video/mp4"?"mp4":"webm"}`),s(i)};try{t.m.state==="paused"&&t.m.resume(),t.m.requestData(),t.m.stop()}catch{s(0)}})}};var kc=class{constructor(){this.d=[],this.x=[],this.y=[],this.sl=[],this.next=0}tick(t){let e=t.p;for(;t.time>=this.next;)this.d.push(t.dist),this.x.push(e.x),this.y.push(e.y),this.sl.push(e.slide>0?1:0),this.next+=1/10}get n(){return this.d.length}},n0=n=>n<<1^n>>31,r0=n=>n>>>1^-(n&1);function Wa(n,t){for(t>>>=0;t>127;)n.push(t&127|128),t>>>=7;n.push(t)}function $a(n,t){let e=0,i=0,s;do s=n[t.i++],e|=(s&127)<<i,i+=7;while(s&128);return e>>>0}function c_(n){let t=[],e=0,i=0,s=0;Wa(t,n.n);for(let r=0;r<n.n;r++){let a=Math.round(n.d[r]*20),o=Math.round(n.x[r]*20),l=Math.round(n.y[r]*20);Wa(t,a-e),Wa(t,n0(o-i)),Wa(t,n0(l-s)<<1|n.sl[r]),e=a,i=o,s=l}return Uint8Array.from(t)}function h_(n,t={i:0}){let e=$a(n,t),i=new Float32Array(e),s=new Float32Array(e),r=new Float32Array(e),a=new Uint8Array(e),o=0,l=0,c=0;for(let h=0;h<e;h++){o+=$a(n,t),l+=r0($a(n,t));let u=$a(n,t);c+=r0(u>>>1),a[h]=u&1,i[h]=o/20,s[h]=l/20,r[h]=c/20}return{n:e,d:i,x:s,y:r,sl:a}}var Fu=n=>{let t="";for(let e=0;e<n.length;e+=32768)t+=String.fromCharCode(...n.subarray(e,e+32768));return btoa(t)},Bu=n=>Uint8Array.from(atob(n),t=>t.charCodeAt(0)),a0=(n,t)=>({...n,path:Fu(c_(t))}),zu=n=>n&&n.path?new Uu(n,h_(Bu(n.path))):null;async function o0(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}async function l0(n){let{path:t,...e}=n,i=new TextEncoder().encode(JSON.stringify(e)),s=Bu(t),r=[];Wa(r,i.length);let a=new Uint8Array(r.length+i.length+s.length);a.set(r),a.set(i,r.length),a.set(s,r.length+i.length);let o=await o0(a,new CompressionStream("deflate-raw"));return"OD1-"+Fu(o).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function c0(n){let t=String(n||"").replace(/\s+/g,""),e=/^OD1-([A-Za-z0-9_-]+)$/.exec(t);if(!e)throw new Error("That is not an OVERDRIVE ghost code. Codes start with OD1-");let i;try{i=await o0(Bu(e[1].replace(/-/g,"+").replace(/_/g,"/")),new DecompressionStream("deflate-raw"))}catch{throw new Error("The code is incomplete. Copy the whole code and try again")}let s={i:0},r=$a(i,s);return{...JSON.parse(new TextDecoder().decode(i.subarray(s.i,s.i+r))),path:Fu(i.subarray(s.i+r))}}var Uu=class{constructor(t,e){this.meta=t,this.p=e,this.end=(e.n-1)/10}at(t,e={}){let i=this.p,s=Math.max(0,Math.min(i.n-1,t*10)),r=Math.min(i.n-2,Math.floor(s)),a=i.n>1?s-r:0,o=Math.max(0,r);return e.dist=i.d[o]+(i.d[o+1]-i.d[o])*a||i.d[o]||0,e.x=i.x[o]+(i.x[o+1]-i.x[o])*a||i.x[o]||0,e.y=i.y[o]+(i.y[o+1]-i.y[o])*a||0,e.slide=i.sl[Math.round(s)]===1,e.done=t>=this.end,e}get finalDist(){return this.p.n?this.p.d[this.p.n-1]:0}};function h0(n=new Date){let t=n.getMonth()+1,e=n.getDate();return t===12&&e===31||t===1&&e<=2?"newyear":t===10&&e>=24||t===11&&e<=1?"halloween":t===12?"snow":null}var Hu=(n,t)=>Math.max(0,...Object.entries(n||{}).filter(([e])=>!t||e===t||e.startsWith(t+".")).map(([,e])=>e?.score||0)),u_=n=>Object.values(n||{}).reduce((t,e)=>t+Object.values(e||{}).reduce((i,s)=>i+(s?.stars||[]).filter(Boolean).length,0),0),d_=[["TOP SCORE",n=>Hu(n.best),"pts"],["CLASSIC",n=>Hu(n.best,"classic"),"pts"],["TIME ATTACK",n=>Hu(n.best,"time"),"pts"],["TODAY'S DAILY",n=>n.daily?.[ls()]?.score||0,"pts"],["LEVEL STARS",n=>u_(n.levels),"stars"],["REMIX STREAK",n=>n.remix?.best||0,""],["DISTANCE",n=>Math.round((n.totals?.dist||0)/100)/10,"km"],["ACHIEVEMENTS",n=>Object.keys(n.ach||{}).length,""]];function u0(n,t,e){let i=n.map(s=>({p:s,d:s.id===t?e:fd(s.id)||{}}));return d_.map(([s,r,a])=>({name:s,unit:a,rows:i.map(({p:o,d:l})=>({id:o.id,name:o.name,v:r(l)})).sort((o,l)=>l.v-o.v)}))}var Gu="ODT1",Vu=5,d0=n=>typeof n=="string"&&n.trim().toUpperCase().startsWith(Gu+"~");function Uc(n){return[Gu,...n.slice(0,Vu).map(Ha)].join("~")}function f0(n){let t=String(n).replace(/\s+/g,"").split("~");if(t[0].toUpperCase()!==Gu||t.length<3)throw new Error("That tournament code is not complete. Copy all of it");return t.slice(1,Vu+1).map((e,i)=>{try{return Pc(e)}catch(s){throw new Error(`Course ${i+1}: ${s.message}`)}})}function p0(n,t,e="medium"){let i=new de(n>>>0),s=()=>t[Math.floor(i.next()*t.length)],r=[];for(let a=0;a<Vu;a++){let o=i.next()*2147483648>>>0;r.push(a%2===0?{kind:"remix",rank:i.int(0,4),seed:o,diff:e,worlds:[s(),s(),s()]}:{kind:"endless",id:"time",diff:e,seed:o,world:s()})}return r}function m0(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return(t>>>0).toString(36)}var g0=["NONE","NOIR","SEPIA","ARCTIC","VAPOR","PUNCH","8-BIT"],Is=n=>document.getElementById(n),f_={...pi.zen,id:"attract",v0:70,vMax:70,gapScale:1.2},v0=(n,t)=>{switch(n.type){case"overdrive":return["overdrive",1];case"clutch":return["clutch",1];case"bossIn":return["warning",1];case"bossRage":return["enraged",1];case"bossDown":return["bossDown",1];case"finish":return["finish",1];case"death":return["gameOver",1];case"risk":return["riskLane"];case"comboClear":return[Math.random()<.5?"nice":"excellent"];case"repair":return["repair"];case"portal":return["newWorld"];case"mult":return n.up&&n.mult>=8?["maximum"]:null;case"core":return["core",1];case"event":return{blackout:["lightsOut"],mirror:["mirror"],flip:["flip"],bridge:["bridge"],magnet:["warning"]}[n.name]||null;default:return null}},Fc={roller:[[.3,50,30],[.4,50,25],[.55,50,20],[.7,70]],pendulum:[[.5,160,260],[.5,160]],drop:[[.9,90]],train:[[.25,120,60],[.4,120,60],[.6,260]],riser:[[.3,60,40],[.5,200]],crusher:[[.35,380]],laser:[[.4,35,35],[.4,35,35],[.4,35]],strike:[[.8,260,60],[.4,120]],popup:[[.5,60,70],[.5,60]],mover:[[.4,90,90],[.4,90]]},p_=new Set(Object.keys(rc)),Wu=["menu","garage","stats","settings","bye","levels","upgrades","jukebox","ghosts","editor","binds","profiles"],qa={rush:["ORB RUSH","Grab every orb"],surge:["SURGE","Double score. Stay clean"],boost:["BOOST LANE","Hit every pad"],corkscrew:["CORKSCREW","The road twists. Ride the spiral"],hyper:["HYPERSPEED","30% faster. Double score"],stampede:["STAMPEDE","Heavy hazards. Double score"],blackout:["BLACKOUT","The lights go out. Only hazards glow"],mirror:["MIRROR WORLD","Left is right. Right is left"],flip:["GRAVITY FLIP","Hold your line, or steer past the edge and ride the wall"],bridge:["NARROW BRIDGE","Three lanes. Nowhere to hide"],magnet:["MAGNET FIELD","It pulls you sideways. Steer against it"]},$u=class{constructor(){this.save=new ja,this.prog=new lo(this.save),this.audio=new Oa,this.input=new to,this.view=new Sc(Is("view")),this.hud=new Mc(Is("hud")),this.clips=new Oc(this.view.r.domElement,this.audio),this.ui=new Lc(Is("ui"),{save:this.save,prog:this.prog,audio:this.audio,dailyInfo:()=>this.daily(),remix:()=>this.remix(),remixOpen:()=>this.prog.levelOpen(nd+1),secret:()=>this.secret(),practice:t=>this.practice(t),secretOpen:()=>this.prog.allStars(),play:()=>this.play(),restart:()=>this.restart(),weeklyInfo:()=>this.weekly(),rematch:()=>this.rematch(),shareGhost:()=>this.shareGhost(),ghosts:()=>this.go("ghosts"),raceCode:()=>this.raceCode(this.ui.root.querySelector(".gcode")?.value),hasGhost:()=>!!this.lastGhost,raceSaved:t=>this.raceGhost(this.save.data.ghosts[t]),watchSaved:t=>this.watch(this.save.data.ghosts[t]),watchLast:()=>this.watch(this.lastGhost),replayCam:()=>this.view.replayCam?.mode,clipsOk:()=>this.clips.supported,replay:()=>this.replay,replayAct:t=>this.replayKey(t),replayExit:()=>this.replayExit(),playLevel:t=>this.playLevel(+t),nextLevel:()=>this.playLevel(this.result.level.next,this.level.diff),levelsOpen:()=>{this.state==="over"&&this.attract(),this.go("levels")},upgrades:()=>this.go("upgrades"),buy:t=>this.buy(t),resume:()=>this.resume(),menu:()=>this.menu(),finish:()=>{this.ui.show(null),this.sim.alive=!1,this.finish("RUN COMPLETE")},garage:()=>{this.attract(),this.showroom(),this.go("garage")},stats:()=>this.go("stats"),settingsOpen:()=>{this.back=this.state,this.state="settings",this.ui.show("settings")},jukebox:()=>this.jukebox(),jukePlay:t=>this.jukePlay(t),jukeNext:()=>this.jukeNext(),jukeBoss:()=>{this.juke.boss=!this.juke.boss,this.audio.music.boss=this.juke.boss,this.ui.refresh()},jukeAll:()=>{this.juke.all=!this.juke.all,this.ui.refresh()},juke:()=>this.juke,songOpen:t=>this.songOpen(t),saveClip:()=>this.saveClip(),clipsOn:()=>this.clips.on,shareCourse:()=>this.shareCourse(),canInstall:()=>!!this.installEvt,install:()=>{let t=this.installEvt;t&&(t.prompt(),t.userChoice.finally(()=>{this.installEvt=null,this.state==="menu"&&this.ui.refresh()}))},courseable:()=>{let t=this.info;return!!t&&["remix","endless","custom"].includes(t.kind)},editor:()=>this.go("editor"),ed:()=>this.ed,edCell:t=>this.edCell(t),edRows:t=>this.edRows(+t),edWorld:()=>this.edWorld(),edDiff:()=>this.edDiff(),edClear:()=>this.edClear(),edTest:()=>this.edTest(),edEvent:t=>this.edEvent(+t),edSeg:t=>this.edSeg(t),edSegAdd:()=>this.edSegAdd(),edSegDel:()=>this.edSegDel(),edPackSave:()=>this.edPackSave(),edPackLoad:t=>this.edPackLoad(t),edPackNew:()=>this.edPackNew(),edPackDel:t=>this.edPackDel(t),edPackShare:()=>this.edPackShare(),edPackPlay:()=>this.edPackPlay(),tourNew:async t=>{let e=this.tourNew(t),i=await this.copy(e);this.ui.showTour(e,i)},tourGo:()=>this.tourGo(),profiles:()=>this.go("profiles"),prof:()=>this.save.prof,board:()=>u0(this.save.prof.list,this.save.prof.cur,this.save.data),profSwitch:t=>this.profSwitch(+t),profNew:()=>this.profNew(),profRename:t=>this.profRename(+t),profDel:t=>this.profDel(+t),setLook:t=>this.setLook(t),setVariant:t=>this.setVariant(t),tourPlay:t=>{let e=this.save.data.tours?.[t];e&&this.raceCode(e.code)},tourQuit:()=>{this.tour=null,this.ui.refresh()},edShare:()=>this.edShare(),photo:()=>this.photo(),photoSave:()=>this.photoSave(),photoFilter:()=>this.photoFilter(1),photoExit:()=>this.photoExit(),photoInfo:()=>this.view.photo,goBack:()=>this.goBack(),inputB:()=>({keys:this.input.B,pads:this.input.PB}),padCapture:t=>{this.input.padHeld=null,this.input.capture=t?e=>{this.input.capture=null,t(e)}:null},bindsOpen:()=>{this.state="binds",this.ui.show("binds")},bindsBack:()=>{this.state="settings",this.ui.show("settings")},binds:()=>{this.applySettings("keys")},back:()=>this.goBack(),quit:()=>this.quit(),settings:t=>this.applySettings(t),equip:t=>{this.equip(),this.preview(t)},preview:t=>this.preview(t)}),this.state="menu",this.slowmo=1,this.slowT=0,this.frames=[],this.scaleUps=0,this.good=0,this.input.onKey=(t,e)=>this.key(t,e),this.input.onOverdrive=()=>this.trigger(),this.input.onDodge=t=>this.dodge(t),this.steerBot=new _s({steerOnly:!0}),this.input.onMouseToggle=()=>{let t=this.save.data.settings;t.mouse=!t.mouse,this.applySettings("mouse"),this.hud.banner(t.mouse?"MOUSE STEERING":"KEYBOARD STEERING",t.mouse?"Click jumps, right-click slides":"")},addEventListener("resize",()=>this.view.resize()),this.input.onTouch=()=>{let t=this.save.data;t.touchSetup||(t.touchSetup=1,Object.assign(t.settings,{quality:"medium",blur:0,mouse:!1}),this.applySettings(),this.save.write()),this.ui.screen&&this.ui.refresh()},addEventListener("touchstart",()=>this.gesture(),!0),/^https?:$/.test(location.protocol)&&"serviceWorker"in navigator&&fetch("manifest.webmanifest",{cache:"no-store"}).then(t=>{if(!t.ok)return;let e=document.createElement("link");e.rel="manifest",e.href="manifest.webmanifest",document.head.append(e),navigator.serviceWorker.register("sw.js").catch(()=>{})}).catch(()=>{}),addEventListener("beforeinstallprompt",t=>{t.preventDefault(),this.installEvt=t,this.state==="menu"&&this.ui.refresh()}),addEventListener("appinstalled",()=>{this.installEvt=null,this.state==="menu"&&this.ui.refresh()}),addEventListener("pointerdown",()=>this.gesture(),!0),addEventListener("keydown",()=>this.gesture(),!0),addEventListener("blur",()=>this.pause()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.pause(),this.audio.suspend(document.hidden)}),document.addEventListener("fullscreenchange",()=>{!!document.fullscreenElement?(navigator.keyboard?.lock?.(["Escape"]).catch(()=>{}),this.input.touch&&screen.orientation?.lock?.("landscape").catch(()=>{})):this.wantFS&&(this.wantFS=!1,this.save.data.settings.fullscreen=!1,this.save.write(),this.state==="settings"&&this.ui.refresh())}),addEventListener("pointermove",t=>{let e=this.view.photo;this.state==="photo"&&e&&t.buttons&1&&!t.target.closest?.(".pbar")&&(e.yaw-=t.movementX*.006,e.pitch=Math.max(-.12,Math.min(1.45,e.pitch+t.movementY*.006)))}),addEventListener("wheel",t=>{let e=this.view.photo;this.state==="photo"&&e&&(e.dist=Math.max(1.6,Math.min(40,e.dist*Math.exp(t.deltaY*.0012))))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.save.data.settings.mouse&&this.pause()}),this.applySettings(),this.equip(),this.attract(),this.ui.show("menu"),this.view.warm(),this.audio.init(),this.last=performance.now(),requestAnimationFrame(t=>this.loop(t)),requestAnimationFrame(()=>Is("boot").classList.add("off"))}gesture(){let t=!this.audio.ready||this.audio.ctx.state!=="running";this.audio.init(),t&&this.audio.ready&&!this.audio.music.on&&this.startMenuMusic(),this.gestured||(this.gestured=!0,this.setFullscreen(this.save.data.settings.fullscreen))}setFullscreen(t){t&&!document.fullscreenElement?document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{this.wantFS=!0}).catch(()=>{}):!t&&document.fullscreenElement&&(this.wantFS=!1,document.exitFullscreen())}applySettings(t){let e=this.save.data.settings;t==="seasonal"&&this.equip(),(!t||["quality","blur","bloom","shake","flash","fov","cb","calm","cinema","hc"].includes(t))&&(t==="quality"&&(this.view.scale=1,this.scaleUps=0),this.view.configure(e)),(!t||["master","music","sfx"].includes(t))&&this.audio.setVolumes({master:e.master,music:e.music,sfx:e.sfx}),this.audio.voiceOff=e.announcer===!1,this.input.setBinds(e.keys||{},e.pads||{}),this.input.assist=!!e.assist,t==="fullscreen"&&this.setFullscreen(e.fullscreen),t==="dynamic"&&!e.dynamic&&this.view.setScale(1),this.view.post.u.uCRT.value=e.crt===!1?0:1,this.audio.retro=e.retro!==!1,this.input.mouseOn=e.mouse,this.input.sens=e.sens,this.input.rumbleOn=e.rumble!==!1,Is("fps").style.display=e.fps?"block":"none",document.body.classList.toggle("calm",!!e.calm),t&&(clearTimeout(this.saveT),this.saveT=setTimeout(()=>this.save.write(),200))}equip(){let t=this.save.data.equipped;for(let e in t)(!zi[e].items[t[e]]||!this.prog.has(e,t[e]))&&(t[e]=Object.keys(zi[e].items)[0]);this.view.env.variants=this.save.data.variants,this.view.season=this.view.env.season=this.save.data.settings.seasonal!==!1?h0():null,this.view.env.season!==this.seasonWas&&(this.seasonWas=this.view.env.season,this.view.env.id=null),this.view.equip(t),this.view.ship.setLook(zr(this.save.data,t.craft),Fr),this.audio.ready&&this.audio.music.song&&Wu.includes(this.state)&&this.startMenuMusic(!1)}startMenuMusic(t=!0){if(!this.audio.ready)return;let e=this.audio.music;e.setSong(this.save.data.equipped.env),e.muffle(!1),e.start("menu",{restart:t})}weekly(){let t=js(),e=Xc(`OVERDRIVE-WEEK-${t}`),i=$r[(e>>>5)%$r.length];return{key:t,seed:e,mod:i,world:$i[e%$i.length],name:`${i.name} WEEK`,desc:i.desc}}daily(){let t=ls(),e=Xc(`OVERDRIVE-${t}`),i=$r[e%$r.length];return{key:t,seed:e,...i,mod:i}}attract(){this.view.victory=0,this.clips?.end(),this.view.ghostState=null,this.hud.ghost(null),this.sim=new Tn({...f_},Math.random()*1e9|0),this.sim.dist=30,this.sim.boost=0,this.bot=new _s,this.view.reset(),this.view.env.set(this.save.data.equipped.env),this.input.attach(null),this.hudOn(!1),this.slowT=0}go(t){this.state=t,this.ui.show(t),document.body.classList.remove("racing")}menu(){let t=this.state;this.attract(),this.go("menu"),(!["garage","stats","settings","bye"].includes(t)||!this.audio.music?.on)&&this.startMenuMusic()}goBack(){if(this.state==="jukebox"){this.audio.music&&(this.audio.music.boss=!1),this.attract(),this.go("menu"),this.startMenuMusic();return}if(this.state==="garage"&&this.attract(),this.state==="settings"&&this.back==="pause"){this.state="pause",this.ui.show("pause",{zen:this.sim.mode.zen});return}this.go("menu"),this.audio.ready&&!this.audio.music.on&&this.startMenuMusic()}hudOn(t){Is("hud").classList.toggle("show",t)}play(){let t=this.save.data,e=t.mode;if(e==="levels"){this.playLevel(this.prog.nextLevel(t.levelDiff||"medium"));return}if(e==="daily"){let i=this.daily();this.endless("daily",null,i.seed,t.equipped.env,t.ghosts[`D${i.key}`]);return}if(e==="weekly"){let i=this.weekly();this.endless("weekly",null,i.seed,i.world,t.ghosts[`W${i.key}`]);return}this.endless(e,Ds.includes(e)?t.levelDiff:null,Math.random()*2**31|0,t.equipped.env,null)}endless(t,e,i,s,r){let a=this.save.data,o={...pi[t]};this.level=null,t==="daily"?this.daily().mod.apply(o):t==="weekly"?this.weekly().mod.apply(o):Qn(jn(Za(o,e||"medium"),a.up),a.equipped.craft),this.run(o,i,s,{kind:t==="daily"||t==="weekly"?t:"endless",id:t,diff:o.diff||null,seed:i,world:s,key:t==="daily"?ls():t==="weekly"?js():null},r)}playLevel(t,e=this.save.data.levelDiff,i,s=null){if(this.level=s===null?{i:t,diff:e}:null,this.ui.lastLevel=t,this.run(Qn(jn(Ka(t,e),this.save.data.up),this.save.data.equipped.craft),od(t),me[t].world,{kind:"level",id:"level",i:t,diff:e,practice:s},s===null?i??this.save.data.ghosts[`L${t}.${e}`]:null),s!==null){let r=this.sim,a=new _s,o=r.mode.length*s;for(r.grace=1e9,r.practice=!0;r.dist<o&&r.alive&&!r.over;)a.update(r),r.update(1/60),r.events.length=0;r.grace=1.5,r.p.mouse=null,this.view.env.set(r.world),this.env=r.world,this.audio.ready&&this.audio.music.travel?.(r.world),this.hud.banner("PRACTICE",s?`From ${Math.round(s*100)}%. No score; a crash puts you back here`:"No score; a crash puts you back at the start","event","#5dff8a")}}secret(t=this.save.data.levelDiff||"medium"){if(!this.prog.allStars()){this.audio.back?.();return}let e=this.save.data,i=Qn(jn(sd(t),e.up),e.equipped.craft);this.level=null,this.run(i,31337,Wc.world,{kind:"secret",id:"overmind",diff:t}),this.hud.banner("OVERMIND","The mind behind every boss has been watching","boss","#b46bff")}practice(t){let[e,i]=t.split(":").map(Number);this.playLevel(e,this.save.data.levelDiff||"medium",null,i)}remix(t=this.save.data.remix.rank||0,e=Math.random()*2**31>>>0,i=null,s=this.save.data.levelDiff){let r=this.save.data,a=r.envs.filter(c=>Jt[c]),o=i||(a.length>=3?a:$i),l=Qn(jn(rd(t,e,s,o),r.up),r.equipped.craft);this.level=null,this.run(l,e,l.course.world,{kind:"remix",id:"remix",rank:t,seed:e,diff:s,worlds:o,shared:!!i})}restart(){let t=this.info;if(t?.kind==="custom"){this.playCustom(t.segs,t.diff);return}if(t?.kind==="secret"){this.secret(t.diff);return}if(t?.kind==="remix"){t.shared?this.remix(t.rank,t.seed,t.worlds,t.diff):this.remix();return}this.level?this.playLevel(this.level.i,this.level.diff,t?.raced):t?.raced&&t.kind==="endless"?this.endless(t.id,t.diff,t.seed,t.world,t.raced):this.play()}rematch(){let t=this.info,e=this.lastGhost;!t||!e||(t.kind==="level"?this.playLevel(t.i,t.diff,e):t.kind==="endless"?this.endless(t.id,t.diff,t.seed,t.world,e):this.play())}run(t,e,i,s={},r=null){this.info={...s,raced:r||null},this.rec=new kc,this.ghost=r&&this.save.data.settings.ghosts!==!1?zu(r):null,this.gs={},this.ghost&&this.view.ghost.setCraft(r.craft||"vector"),this.view.ghostState=null,this.hud.ghost(null),this.medalN=0,this.save.data.settings.clips!==!1?this.clips.begin():this.clips.end();let a=this.save.data,o=t.id,l=this.level;this.sim=new Tn(t,e,i),this.view.victory=0,this.audio.music&&(this.audio.music.boss=!1),this.bot=null,this.state="play",this.ui.show(null),document.body.classList.add("racing");let c=l?this.prog.levelBest(l.i,l.diff):this.prog.bestFor(_n(o,t.diff));if(this.best=c.score,this.beaten=!1,this.earned=[],this.checkT=0,this.tickN=11,this.slowT=0,this.lastHint=null,this.env=i,a.envs.includes(i)||a.envs.push(i),this.gateNear=0,this.view.reset(),this.view.env.set(this.env),this.view.env.floor.u.uPB.value=c.dist>60?c.dist:-1,this.hud.reset(this.sim,c.score),this.hud.update(this.sim,1),this.hudOn(!0),this.input.attach(this.sim),a.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}if(this.view.fx.punch=1.6,this.view.flash(this.view.env.target.a,.25),this.view.shake(.35),this.audio.ready){let u=this.audio.music;u.setSong(this.env),u.muffle(!1),u.start(t.zen?"zen":"game"),this.audio.launch()}let h=this.ghost?`Race your ghost: ${xt(r.score)}`:"";if(o==="remix"){let u=t.course;this.hud.banner(`REMIX  RANK ${t.rank+1}`,`${u.route.map(d=>Jt[d].name).join("  >  ")}${u.boss!=null?"  /  BOSS":""}`);return}l?this.hud.banner(me[l.i].name,`LEVEL ${l.i+1}  ${Xe[l.diff].name}  ${h||me[l.i].intro}`):o==="daily"?this.hud.banner(this.daily().name,h||this.daily().desc):o==="weekly"?this.hud.banner("WEEKLY GAUNTLET",h||`${this.weekly().mod.name}: ${this.weekly().desc}`):this.hud.banner(t.name,`${t.diff?`${Xe[t.diff].name}  `:""}${h||(c.score?`Beat ${xt(c.score)}`:"")}`)}pause(){this.state==="play"&&(this.state="pause",this.clips.hold(!0),this.input.clear(),this.input.sim=null,this.ui.show("pause",{zen:this.sim.mode.zen}),document.body.classList.remove("racing"),document.exitPointerLock?.(),this.audio.ready&&this.audio.music.muffle(!0))}resume(){if(this.state==="pause"){if(this.state="play",this.clips.hold(!1),this.ui.show(null),this.input.attach(this.sim),document.body.classList.add("racing"),this.slow(.6,.35),this.save.data.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}this.audio.ready&&this.audio.music.muffle(!1)}}async saveClip(){if(!this.clips.on){this.hud.toast("CLIPS ARE OFF",this.clips.supported?"Turn them on in Settings, under Replays":"This browser cannot record video");return}let t=await this.clips.save();t&&(this.hud.toast("CLIP SAVED",`The last ${t} seconds, in your downloads folder`),this.audio.ready&&this.audio.unlock())}photo(){this.state==="play"&&this.pause(),this.state==="pause"&&(this.state="photo",this.hudOn(!1),this.view.photo={yaw:.35,pitch:.22,dist:6.5,fov:50,roll:0,filter:this.view.post.u.uFilter.value},this.ui.show("photo"))}photoExit(){this.ui.root.classList.remove("hidden"),this.view.photo=null,this.view.post.u.uFilter.value=0,this.hudOn(!0),this.state="pause",this.ui.show("pause",{zen:this.sim.mode.zen})}photoFilter(t){let e=this.view.photo;e.filter=(e.filter+t+g0.length)%g0.length,this.view.post.u.uFilter.value=e.filter,this.ui.refresh()}async photoSave(){let t=await this.view.snap();t&&(Va(t,`overdrive-photo-${Ga()}.png`),this.ui.photoSaved(),this.audio.ready&&this.audio.unlock())}photoKey(t,e){let i=this.view.photo,s=!e?.type;if(t==="Enter"||t==="Space"||t==="NumpadEnter")return this.photoSave(),!0;if(t==="KeyF")return this.photoFilter(1),!0;if(t==="KeyH")return this.ui.root.classList.toggle("hidden"),!0;if(s){let r={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[t];r&&(i.yaw+=r[0],i.pitch=Math.max(-.12,Math.min(1.45,i.pitch+r[1])))}return!0}photoTick(t){let e=this.view.photo,i=this.input.held,s=r=>r.some(a=>i.has(a))?t:0;e.yaw+=(s(["KeyA","ArrowLeft"])-s(["KeyD","ArrowRight"]))*1.6,e.pitch=Math.max(-.12,Math.min(1.45,e.pitch+(s(["KeyW","ArrowUp"])-s(["KeyS","ArrowDown"]))*1.1)),e.dist=Math.max(1.6,Math.min(40,e.dist*Math.exp((s(["KeyE"])-s(["KeyQ"]))*1.4))),e.roll+=(s(["KeyX"])-s(["KeyZ"]))*.8,e.fov=Math.max(20,Math.min(100,e.fov+(s(["KeyV"])-s(["KeyC"]))*30))}ghostResult(){let t=this.ghost,e=this.sim;if(!t)return null;let i=t.meta;if(e.mode.length){let r=e.finished&&(!i.finished||e.time<i.time);return{won:r,text:e.finished&&i.finished?`${r?"You beat":"Lost to"} your ghost by ${Math.abs(e.time-i.time).toFixed(2)} s`:r?"Your ghost never made the finish":"Your ghost made it further"}}if(e.mode.limit){let r=e.score>i.score;return{won:r,text:`${r?"You beat":"Lost to"} your ghost by ${xt(Math.abs(e.score-i.score))} points`}}let s=e.dist>t.finalDist;return{won:s,text:`${s?"You outlasted":"Your ghost outlasted"} ${s?"your ghost":"you"} by ${xt(Math.abs(e.dist-t.finalDist))} m`}}keepGhost(t,e){let i=this.info,s=this.sim,r=this.save.data;if(!i?.kind||i.kind==="remix"||i.kind==="secret"||s.mode.zen){this.lastGhost=null;return}let a={v:1,kind:i.kind,id:i.id,diff:i.diff,seed:i.seed,world:i.world,i:i.i,key:i.key,segs:i.segs,craft:r.equipped.craft,score:t.score,dist:Math.floor(s.dist),time:+s.time.toFixed(2),finished:s.finished||e==="TIME UP"},o=this.lastGhost=a0(a,this.rec),l=i.kind==="custom"||i.kind==="remix"?null:i.kind==="level"?s.finished?`L${i.i}.${i.diff}`:null:i.kind==="daily"?`D${i.key}`:i.kind==="weekly"?`W${i.key}`:`E${i.id}.${i.diff||"medium"}`;l&&(!r.ghosts[l]||t.score>r.ghosts[l].score)&&(r.ghosts[l]=o);for(let c of Object.keys(r.ghosts))(c[0]==="D"&&c!==`D${ls()}`||c[0]==="W"&&c!==`W${js()}`)&&delete r.ghosts[c]}async shareGhost(){let t=this.lastGhost;if(!t)return;let e="",i=!1;try{e=await l0(t),await navigator.clipboard.writeText(e),i=!0}catch{}this.ui.showCode(e,i)}async raceCode(t){if(d0(t)){try{let e=f0(t);this.tourStart(String(t).replace(/\s+/g,""),e)}catch(e){this.ui.codeError(e.message)}return}if(Qp(t)){try{this.playCourse(Pc(t))}catch(e){this.ui.codeError(e.message)}return}try{this.raceGhost(await c0(t))}catch(e){this.ui.codeError(e.message)}}playCourse(t){t.kind==="remix"?this.remix(t.rank,t.seed,t.worlds,t.diff):t.kind==="endless"?this.endless(t.id,t.diff,t.seed,t.world):this.playCustom(t.segs,t.diff)}profName(){let t=this.ui.root.querySelector(".pname");return String(t?.value||"").replace(/[^\p{L}\p{N} _.-]/gu,"").trim().slice(0,14).toUpperCase()}profSwitch(t){let e=this.save.prof;t===e.cur||!e.list.some(i=>i.id===t)||(this.save.write(),e.cur=t,qr(e),location.reload())}profNew(){let t=this.save.prof;if(t.list.length>=6){this.ui.profMsg("Six profiles is the most this computer keeps.");return}let e=this.profName()||`PLAYER ${t.list.length+1}`,i=Math.max(...t.list.map(s=>s.id))+1;if(t.list.some(s=>s.name===e)){this.ui.profMsg("There is already a profile with that name.");return}pd(i,{settings:this.save.data.settings}),t.list.push({id:i,name:e}),qr(t),this.profSwitch(i)}profRename(t){let e=this.save.prof,i=e.list.find(r=>r.id===t),s=this.profName();if(!i||!s){this.ui.profMsg("Type a name first.");return}i.name=s,qr(e),this.ui.refresh()}profDel(t){let e=this.save.prof;t===e.cur||e.list.length<2||(e.list=e.list.filter(i=>i.id!==t),md(t),qr(e),this.ui.refresh())}setLook(t){let e=this.save.data,i=e.equipped.craft,[s,r]=t.split(":"),a=Fa(e.craftDist[i],Ec);!{decal:Tc,exhaust:Fr,pose:Ac}[s]?.[r]||a<Br[s]||(e.looks[i]={...zr(e,i),[s]:r},this.save.write(),this.view.ship.setLook(zr(e,i),Fr),s==="pose"&&r!=="flyby"&&(this.view.victory=.01),this.ui.refresh())}setVariant(t){let e=this.save.data,i=e.equipped.env,s=Fa(e.worldDist[i],wc);t&&(!ka.includes(t)||ka.indexOf(t)>=s)||(t?e.variants[i]=t:delete e.variants[i],this.save.write(),this.view.env.set(i),this.ui.refresh())}tourStart(t,e){this.tour={code:t,list:e,i:0,scores:[]},this.tourGo()}tourGo(){let t=this.tour;t&&(this.tourNext=t.i,this.playCourse(t.list[t.i]))}tourNew(t){let e=this.save.data,i=e.envs.filter(r=>Jt[r]);return Uc(p0(Math.random()*2**31>>>0,i.length?i:["meridian"],t||e.levelDiff||"medium"))}tourScore(t){let e=this.tour;if(!e)return null;if(this.tourNext!==e.i)return this.tour=null,null;this.tourNext=-1,e.scores[e.i]=t.score,e.i++;let i=e.scores.reduce((c,h)=>c+h,0),s=e.i>=e.list.length,r=this.save.data,a=m0(e.code),o=r.tours?.[a]?.best||0,l=!1;if(s){this.tour=null,r.tours=r.tours||{},l=i>o,l&&(o=i),r.tours[a]={code:e.code,best:o,n:e.list.length,last:i,at:Date.now()};let c=Object.keys(r.tours);c.length>12&&delete r.tours[c.sort((h,u)=>r.tours[h].at-r.tours[u].at)[0]],this.save.write()}return{i:e.i,n:e.list.length,scores:e.scores.slice(),total:i,done:s,best:o,isBest:l}}get ed(){let t=this.save.data,e=t.editor;return(!e||!Array.isArray(e.rows)&&!Array.isArray(e.segs))&&(e=t.editor={segs:[{world:"meridian",rows:Array(16).fill(".....")}],diff:"medium"}),e.segs||(e.segs=[{world:e.world||"meridian",rows:e.rows}],delete e.rows,delete e.world),e.seg=Math.min(e.seg|0,e.segs.length-1),e.pack=e.pack||[],e}get edS(){return this.ed.segs[this.ed.seg]}edDone(t=""){this.ed.msg=t,this.save.write(),this.ui.refresh()}edWhy(t){return t.empty>=0?`Segment ${t.empty+1} has no hazards yet.`:t.filled<3?"Place hazards in at least three rows first.":`Segment ${t.seg+1}, row ${t.bad[0]+1} has no way through. Open a lane.`}edCell(t){let[e,i]=t.split(":").map(Number),s=this.edS,r=[...pn(s.rows[e])?".....":s.rows[e]];r[i]=Rc[(Rc.indexOf(r[i])+1)%Rc.length],s.rows[e]=r.join(""),this.ed.code=null,this.edDone()}edEvent(t){let e=this.edS,i=pn(e.rows[t])?+e.rows[t][0]:0,s=(i+1)%7;e.rows[t]=s?String(s).repeat(5):".....",this.ed.code=null,this.edDone()}edRows(t){let e=this.edS;if(t>0)for(let i=0;i<t&&e.rows.length<Yn;i++)e.rows.push(".....");else e.rows.splice(Math.max(Cc,e.rows.length+t));this.ed.code=null,this.edDone()}edWorld(){let t=this.edS,e=this.save.data.envs.filter(r=>Jt[r]),i=e.length?e:["meridian"],s=i.indexOf(t.world);t.world=i[(s+1)%i.length],this.ed.code=null,this.edDone()}edDiff(){let t=this.ed,e=["easy","medium","hard"];t.diff=e[(e.indexOf(t.diff)+1)%3],t.code=null,this.edDone()}edClear(){let t=this.edS;t.rows=t.rows.map(()=>"....."),this.ed.code=null,this.edDone()}edSeg(t){this.ed.seg=Math.max(0,Math.min(this.ed.segs.length-1,+t)),this.edDone()}edSegAdd(){let t=this.ed;if(t.segs.length>=za)return;let e=this.save.data.envs.filter(r=>Jt[r]),i=t.segs[t.segs.length-1].world,s=e[(e.indexOf(i)+1)%Math.max(1,e.length)]||i;t.segs.push({world:s,rows:Array(12).fill(".....")}),t.seg=t.segs.length-1,t.code=null,this.edDone()}edSegDel(){let t=this.ed;t.segs.length<2||(t.segs.splice(t.seg,1),t.seg=Math.max(0,t.seg-1),t.code=null,this.edDone())}edTest(){let t=this.ed,e=Hr(t.segs);if(!e.ok){this.edDone(this.edWhy(e));return}this.playCustom(t.segs,t.diff)}edCheck(){let t=this.ed,e=Hr(t.segs);return e.ok?jp(t.segs,t.diff).ok?!0:(this.edDone("The autopilot could not find a clean way through. Give it more room."),!1):(this.edDone(this.edWhy(e)),!1)}async copy(t){try{return await navigator.clipboard.writeText(t),!0}catch{return!1}}async edShare(){let t=this.ed;if(!this.edCheck())return;t.code=Ha({kind:"custom",diff:t.diff,segs:t.segs});let e=await this.copy(t.code);this.edDone(`Checked: the autopilot drove it clean. ${e?"Code copied.":"Copy the code below."} A friend pastes it in GHOSTS.`)}edPackSave(){let t=this.ed;if(!this.edCheck())return;let e=JSON.parse(JSON.stringify({segs:t.segs,diff:t.diff}));if(t.packAt!=null&&t.pack[t.packAt]){t.pack[t.packAt]={...t.pack[t.packAt],...e},this.edDone(`Saved over ${t.pack[t.packAt].name}.`);return}if(t.pack.length>=5){this.edDone("The pack holds five courses. Delete one first.");return}let i=1;for(;t.pack.some(s=>s.name===`COURSE ${i}`);)i++;t.pack.push({name:`COURSE ${i}`,...e}),t.packAt=t.pack.length-1,this.edDone(`Saved to the pack as COURSE ${i}.`)}edPackLoad(t){let e=this.ed,i=e.pack[+t];i&&(e.segs=JSON.parse(JSON.stringify(i.segs)),e.diff=i.diff,e.seg=0,e.packAt=+t,e.code=null,this.edDone(`Editing ${i.name}.`))}edPackNew(){let t=this.ed;t.segs=[{world:t.segs[0].world,rows:Array(16).fill(".....")}],t.seg=0,t.packAt=null,t.code=null,this.edDone("A new course. SAVE TO PACK keeps it.")}edPackDel(t){let e=this.ed;e.pack.splice(+t,1),e.packAt===+t?e.packAt=null:e.packAt>+t&&e.packAt--,this.edDone()}async edPackShare(){let t=this.ed;if(t.pack.length<2){this.edDone("A pack needs at least two courses to share.");return}t.code=Uc(t.pack.map(i=>({kind:"custom",diff:i.diff,segs:i.segs})));let e=await this.copy(t.code);this.edDone(`Pack code ${e?"copied":"below"}: friends paste it in GHOSTS and play all ${t.pack.length} courses for a total score.`)}edPackPlay(){let t=this.ed;t.pack.length&&this.tourStart(Uc(t.pack.map(e=>({kind:"custom",diff:e.diff,segs:e.segs}))),t.pack.map(e=>({kind:"custom",diff:e.diff,segs:e.segs})))}cues(t){let e=this.audio,i=t.dist,s=Math.max(20,t.speed),r=t.p.x,a=e.root-24;for(let c of t.gen.obstacles){let h=c.s-i;if(h<0||h>s*1.05||c.cued===t)continue;c.cued=t;let u=wn(c,h),d=u-r;if(Math.abs(d)>8.5)continue;let f=Math.max(-1,Math.min(1,d/6)),p=Math.abs(d)<1.6?.13:.06;c.type==="low"||c.type==="pit"||c.type==="laser"||c.type==="roller"?e.note(a+12,p,.12,{type:"triangle",pan:f,to:a+19}):c.type==="high"?e.note(a+19,p,.12,{type:"triangle",pan:f,to:a+12}):e.note(a-12,p*1.2,.1,{type:"square",pan:f})}let o=t.gen.path.find(c=>c.end+1>i);if(!o)return;let l=(o.s+o.end)/2-i;if(o!==this.cueW&&l<s*1.2&&(this.cueW=o,this.cueNow=!1,o.lane!==t.p.lane)){let c=Math.sign(o.lane-t.p.lane);for(let h=0;h<Math.min(3,Math.abs(o.lane-t.p.lane));h++)e.note(a+24,.07,.05,{type:"sine",pan:c*.9,when:h*.07})}o===this.cueW&&!this.cueNow&&(o.action===mi||o.action===cs)&&l<s*.42&&(this.cueNow=!0,e.note(a+(o.action===mi?24:31),.12,.16,{type:"sine",to:a+(o.action===mi?31:19)}))}watch(t){if(!t?.path)return;let e=this.sim;if(this.raceGhost(t),this.sim===e||this.state!=="play")return;let i=this.sim,s=zu(t);this.ghost=null,this.view.ghostState=null,this.hud.ghost(null),this.clips.end(),document.exitPointerLock?.(),i.grace=1e9,this.input.attach(null),this.hudOn(!1),document.body.classList.remove("racing"),this.replay={g:t,gp:s,t:0,rate:1,paused:!1,end:s.end,gs:{},take:!1,done:!1},this.view.replayCam={mode:"cinema",t:0,cut:0,shot:0,yaw:.5,pitch:.25,dist:7,tz:-40,side:1},this.state="replay",this.ui.show("replay")}replayTick(t){let e=this.replay,i=this.sim;if(!e||e.paused)return;let s=t*e.rate,r=Math.min(e.end,e.t+s),a=e.gp.at(r,e.gs),o=i.p.x;i.speed=Math.max(5,(a.dist-i.dist)/Math.max(1e-4,r-e.t)),i.grace=1e9,i.alive&&!i.over&&i.update(s);let l=i.p;i.dist=a.dist,l.x=a.x,l.y=a.y,l.vx=(a.x-o)/Math.max(1e-4,s),l.ground=a.y<.05,a.slide?l.slide=Math.max(l.slide||0,.08):l.slide>0&&l.ground&&(l.slide=0);let c=0,h=1e9;for(let u=0;u<5;u++){let d=Math.abs(ie(u)-a.x);d<h&&(h=d,c=u)}l.lane=c,i.gen.ensure(i.dist+340),e.t=r,r>=e.end&&!e.done&&(e.done=!0,e.paused=!0,e.take&&this.replayRecord(),this.ui.refresh()),(this.replayUi=(this.replayUi||0)+t)>.25&&(this.replayUi=0,this.ui.replayTime?.(e))}replayKey(t){let e=this.replay,i=this.view.replayCam;if(t==="Space"||t==="KeyK")e.done?this.replayRestart():e.paused=!e.paused;else if(t==="BracketLeft"||t==="Minus")e.rate=Math.max(.25,e.rate/2);else if(t==="BracketRight"||t==="Equal")e.rate=Math.min(2,e.rate*2);else if(t==="KeyV"||t==="Tab")i.mode={cinema:"chase",chase:"free",free:"cinema"}[i.mode];else if(t==="KeyR")this.replayRestart();else if(t==="KeyC")this.replayRecord();else if(t==="KeyH")this.ui.root.classList.toggle("hidden");else return i.mode==="free";return this.ui.refresh(),!0}replayRestart(){let t=this.replay;if(!t)return;let e=t.g,i=t.rate,s=this.view.replayCam.mode;this.watch(e),this.replay&&(this.replay.rate=i,this.view.replayCam.mode=s,this.ui.refresh())}replayRecord(){let t=this.replay;!t||!this.clips.supported||(t.take?(t.take=!1,this.clips.takeStop(),this.hud.toast("REPLAY SAVED","Video saved to your downloads")):(t.take=!0,this.clips.takeStart(),t.paused&&!t.done&&(t.paused=!1)),this.ui.refresh())}replayExit(){this.replay?.take&&this.clips.takeStop(),this.replay=null,this.view.replayCam=null,this.ui.root.classList.remove("hidden"),this.attract(),this.go("ghosts"),this.startMenuMusic()}replayFree(t){let e=this.view.replayCam,i=this.input.held,s=r=>r.some(a=>i.has(a))?t:0;e.yaw+=(s(["KeyA","ArrowLeft"])-s(["KeyD","ArrowRight"]))*1.6,e.pitch=Math.max(-.1,Math.min(1.4,e.pitch+(s(["KeyW","ArrowUp"])-s(["KeyS","ArrowDown"]))*1.1)),e.dist=Math.max(2,Math.min(40,e.dist*Math.exp((s(["KeyE"])-s(["KeyQ"]))*1.4)))}dodge(t){let e=this.sim;if(!e||this.state!=="play")return;if(!t){e.slideEnd();return}let i=e.dist;e.gen.path.find(r=>r.end+1>i&&(r.action===mi||r.action===cs)&&r.s-i<e.speed*2.5)?.action===cs?e.slide():e.jump()}playCustom(t,e="medium",i=null){let s=Qn(jn(Nu(t,e),this.save.data.up),this.save.data.equipped.craft),r=t[0].world;this.level=null,this.run(s,7,r,{kind:"custom",id:"custom",segs:t,world:r,diff:e},i)}courseCode(){let t=this.info;return t?Ha(t.kind==="remix"?{kind:"remix",rank:t.rank,seed:t.seed,diff:t.diff,worlds:t.worlds}:t):null}async shareCourse(){let t=this.courseCode();if(!t)return;let e=!1;try{await navigator.clipboard.writeText(t),e=!0}catch{}this.ui.showCode(t,e,!0)}raceGhost(t){if(!t)return;let e=this.save.data;if(t.kind==="custom"){if(!Array.isArray(t.segs)){this.ui.codeError("That replay is from an older course format");return}this.playCustom(t.segs,t.diff,t);return}if(t.kind==="level"){if(!me[t.i]||!Xe[t.diff]){this.ui.codeError("That level is not in this version of the game");return}this.playLevel(t.i,t.diff,t);return}if(t.kind==="daily"){if(t.key!==ls()){this.ui.codeError(`That ghost raced the Daily of ${t.key}. Daily courses change every day`);return}e.mode="daily",this.endless("daily",null,this.daily().seed,e.equipped.env,t);return}if(t.kind==="weekly"){if(t.key!==js()){this.ui.codeError(`That ghost raced the Weekly Gauntlet of ${t.key}. It changes every week`);return}this.endless("weekly",null,this.weekly().seed,this.weekly().world,t);return}if(!pi[t.id]||!Jt[t.world]){this.ui.codeError("That code is from a mode this version does not have");return}this.endless(t.id,t.diff,t.seed>>>0,t.world,t)}slow(t,e){this.slowmo=t,this.slowT=this.slowDur=e}trigger(){this.state==="play"&&!this.sim.overdrive()&&this.sim.od<=0&&this.hud.bump("odl")}finish(t){if(this.info?.practice!=null){this.input.attach(null),this.state="dying",this.dyingT=t==="LEVEL COMPLETE"?2.8:.9,this.practiceEnd=t;return}let e=this.sim,i=this.prog.snapshot(e,this.env,!0),s=this.ghostResult();i.ghostBeat=!!s?.won;let r=null;if(e.mode.id==="remix"&&!this.info.shared){let u=this.save.data,d=e.mode.rank,f=e.finished;r={rank:d,ok:f,len:e.mode.length,bonus:f?100*(d+1):0},u.remix={rank:f?d+1:0,best:Math.max(u.remix.best||0,f?d+1:0)},i.remixStreak=f?d+1:0,i.diff=e.mode.diff}let a=this.prog.check(i);this.earned.push(...a);let o=this.level?this.prog.commitLevel(i,this.level,e):null,l=o?{isBest:o.isBest,previous:o.previous}:this.prog.commit(i),c=null;{let u=this.save.data;if(o&&!u.secretSeen&&this.prog.allStars()&&(u.secretSeen=!0,c={reveal:!0}),e.mode.final){let d=e.mode.diff,f=u.secret[d]||{},p=e.finished&&(e.stats.bossKinds||[]).includes(10);u.secret[d]={score:Math.max(f.score||0,i.score),done:f.done||e.finished,won:f.won||p},c={final:!0,won:p,finished:e.finished}}}o&&this.earned.push(...this.prog.check({...i,orbs:0}));let h=cd(i)+(o?o.bonus:0)+(l.medalFlux||0)+(r?.bonus||0);this.save.data.flux+=h;{let u=this.save.data;if(e.mode.id!=="attract"){u.history.push([new Date().toISOString().slice(0,10),e.mode.id,i.score,Math.floor(e.dist)]),u.history.length>200&&u.history.splice(0,u.history.length-200);{let d=u.equipped.craft;u.craftDist[d]=(u.craftDist[d]||0)+Math.floor(e.dist)}for(let[d,f]of Object.entries(e.stats.wd||{}))u.worldDist[d]=(u.worldDist[d]||0)+Math.round(f)}}this.keepGhost(i,t),this.save.write(),this.result={run:i,res:l,unlocked:this.earned,next:this.prog.next(i),cause:t,flux:h,level:o,vs:s,remix:r,secret:c,info:this.info,tour:this.tourScore(i)},this.input.attach(null),this.state="dying",this.dyingT=this.sim.over||t==="RUN COMPLETE"?.3:.5,document.exitPointerLock?.()}showOver(){if(this.practiceEnd){let t=this.info,e=this.practiceEnd==="CRASHED";if(this.practiceEnd=null,e){this.playLevel(t.i,t.diff,null,t.practice);return}this.hudOn(!1),this.attract(),this.go("levels"),this.startMenuMusic();return}if(this.state="over",this.hudOn(!1),document.body.classList.remove("racing"),this.ui.show("over",this.result),this.ui.animateOver(),this.audio.ready){let t=this.audio.music;t.start("menu"),t.muffle(!1),this.result.res.isBest?this.audio.best():this.result.unlocked.length&&this.audio.unlock()}}buy(t){let e=this.save.data,i=e.up[t]|0,s=Ja[i];return i>=5||e.flux<s?(this.audio.back(),!1):(e.flux-=s,e.up[t]=i+1,this.save.write(),this.audio.unlock(),this.ui.refresh(),!0)}songOpen(t){return t==="meridian"||this.save.data.envs.includes(t)}jukebox(){let t=this.save.data.equipped.env;this.juke={id:null,boss:!1,all:!0},this.attract(),this.go("jukebox"),this.jukePlay(this.songOpen(t)?t:"meridian")}jukePlay(t){if(this.songOpen(t)){if(this.juke.id=t,this.view.env.set(t),this.audio.ready){let e=this.audio.music;e.setSong(t),e.boss=this.juke.boss,e.muffle(!1),e.start("game")}this.ui.refresh()}}jukeNext(){let t=$i.filter(i=>this.songOpen(i)),e=t.indexOf(this.juke.id);this.jukePlay(t[(e+1)%t.length])}jukeTick(){let t=this.audio.ready&&this.audio.music;if(!(!t||!this.juke?.id)){if(t.song!==null&&t.step>=oo){if(this.juke.all){this.jukeNext();return}t.step=0}this.ui.jukeTick(t.step/oo,t.step*15/t.tempo,oo*15/t.tempo,t.pulse())}}quit(){this.save.write(),this.go("bye"),this.audio.music?.stop(.4),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),setTimeout(()=>window.close(),250)}showroom(){let t=this.sim;t.mode={...t.mode,zen:!0},t.grace=1e9,t.odTier=this.save.data.up.core|0,this.bot={update(){}},this.demoT=0}showcase(t){let e=this.sim,i=(this.demoT||0)+t,s=(a,o=0)=>Math.floor((i+o)/a)!==Math.floor((i+o-t)/a);this.demoT=i;for(let a of e.gen.obstacles)a.dead=!0;for(let a of e.gen.orbs)a.got=!0;for(let a of e.gen.pows)a.got=!0;e.setMouse(Math.sin(i*.5)*.32),e.grace=1e9,s(7.5,3)&&e.jump();let r=this.ui.cat;r==="od"&&s(8,6)&&e.od<=0&&this.preview("od",!0),r==="fx"&&s(2.2)&&this.preview("fx",!0)}preview(t,e){if(this.state!=="garage")return;let i=this.sim.p,s=this.view;if(t==="od"&&(this.sim.energy=100,this.sim.od=0,this.sim.overdrive(),this.sim.od=3.4),t==="fx")for(let r=0;r<3;r++)setTimeout(()=>s.on({type:"orb",prism:!0,o:{px:i.x+(r-1)*1.1,py:1.2}},this.sim),r*130)}key(t,e){let i=this.state;return this.ui.capture?(this.ui.bindKey(t),!0):i==="replay"?t==="Escape"?(this.replayExit(),!0):this.replayKey(t):t==="F11"?!0:i==="photo"?t==="Escape"?(this.ui.root.classList.remove("hidden"),this.photoExit(),!0):this.photoKey(t,e):t==="KeyP"&&i==="play"?(this.photo(),!0):t==="Escape"?(i==="play"?this.pause():i==="pause"?this.resume():i==="over"?this.level?this.ui.act("levelsOpen"):this.menu():i==="binds"?(this.audio.back(),this.state="settings",this.ui.show("settings")):Wu.includes(i)&&i!=="menu"&&(this.audio.back(),this.goBack()),!0):t==="KeyR"&&["over","dying","pause"].includes(i)?(this.restart(),!0):t==="KeyG"&&i==="over"&&this.lastGhost?(this.rematch(),!0):t==="KeyC"&&["play","pause","dying","over"].includes(i)?(this.saveClip(),i!=="play"):i==="play"?!1:i==="dying"?!0:this.ui.key(t)}events(){let t=this.sim,e=this.state==="play",i=this.audio,s=this.hud,r=this.view;if(this.state==="replay"){for(let a of t.events){if(a.type==="portal"){this.view.on(a,t),this.env=a.world,this.hud.banner(Jt[a.world].name,Jt[a.world].genre,"world",Jt[a.world].tint),i.ready&&(i.portal(),i.music.travel?.(a.world));continue}if(!["hit","death","finish","timeup"].includes(a.type)){if(r.on(a,t),i.ready){let o=v0(a,t);o&&a.type!=="death"&&i.say(o[0],{force:o[1]})}a.type==="event"?s.banner(qa[a.name][0],"","event","#ffd45c"):a.type==="bossIn"&&s.banner("WARNING",`${a.boss.name} APPROACHING`,"boss","#ff3b5c")}}t.events.length=0;return}for(let a of t.events){if(!e&&a.type==="portal")continue;if(!e&&this.bot){["orb","smash","overdrive","odend","jump","land","blast"].includes(a.type)&&(i.ready&&a.type==="overdrive"&&i.overdrive(a.tier),i.ready&&a.type==="blast"&&i.blast(a.nova),r.on(a,t));continue}r.on(a,t);let o=innerWidth*Math.max(.12,Math.min(.88,r.scr(0))),l=innerHeight*(1-r.scr(1))-innerHeight*.13,c=Math.max(-.8,Math.min(.8,t.p.x/6));if(i.ready)switch(a.type){case"orb":i.orb(a.streak,a.prism,c);break;case"near":i.near(a.streak,a.side);break;case"mult":i.mult(a.up,a.mult);break;case"overdrive":i.overdrive(a.tier);break;case"blast":i.blast(a.nova);break;case"odend":i.odend();break;case"ready":i.ready_();break;case"smash":i.smash(a.n,c);break;case"warn":if(a.o.type==="train"){i.horn?.(Math.max(-.9,Math.min(.9,a.x/5)));break}i.warn(a.o.type==="mover"||a.o.type==="crusher"?"mover":a.o.type==="popup"||a.o.type==="drop"||a.o.type==="riser"?"popup":"shift",Math.max(-.9,Math.min(.9,a.x/5)));break;case"teleport":i.ready&&(i.hit("glass",.3,{rate:1.6}),i.note(i.root,.12,.18,{type:"sine",to:i.root+24,pan:Math.max(-.9,Math.min(.9,a.x/5))})),r.flash(r.env.target.a,.2),this.input.rumble(.3,80);break;case"tug":i.ready&&i.note(i.root-12,.14,.22,{type:"sawtooth",to:i.root-19,pan:a.dir*.8}),r.shake(.12),this.input.rumble(.35,120);break;case"jump":i.jump();break;case"land":i.land();break;case"slide":i.slide();break;case"lane":i.lane(a.dir);break;case"scrape":i.scrape(a.side*-.7);break;case"hit":i.collide();break;case"ghost":i.ghost();break;case"death":i.death();break;case"shield":i.shield();break;case"perfect":i.perfect();break;case"event":i.sector();break;case"stretch":i.sector(),i.perfect();break;case"eventEnd":a.ok&&i.unlock();break;case"pad":i.pad();break;case"power":i.power(a.kind);break;case"bubble":i.bubble();break;case"powerEnd":i.powerEnd();break;case"bossIn":i.bossIn(),i.music.boss=!0,i.music.rage=!1;break;case"bossRage":i.bossIn(),i.music.rage=!0;break;case"clutch":i.perfect(),i.unlock();break;case"repair":i.shield();break;case"comboClear":i.unlock();break;case"finish":i.music.boss=!1;break;case"strike":i.strike();break;case"bossDown":i.bossDown(),i.music.boss=!1,i.music.rage=!1;break;case"bossEscape":i.odend(),i.music.boss=!1,i.music.rage=!1;break;case"portal":i.portal(),i.music.travel(a.world);break}switch(a.type){case"orb":a.prism&&s.pop("PRISM",`+${xt(a.pts)}`,o,l,"prism");break;case"near":s.pop(a.streak>1?`NEAR MISS x${a.streak}`:"NEAR MISS",`+${xt(a.pts)}`,o+a.side*innerWidth*.06,l,"near");break;case"mult":a.up&&s.bump("mult");break;case"ready":t.mode.zen||s.pop("OVERDRIVE READY",this.input.pad?"PRESS X":this.input.touch?"DOUBLE-TAP OR OD":"PRESS E",innerWidth/2,innerHeight*.62,"odready"),this.input.rumble(.4,140);break;case"perfect":s.pop("PERFECT",`+${xt(a.pts)}`,innerWidth/2,innerHeight*(s.bannerOn()?.44:.3),"perfect");break;case"risk":s.banner("RISK LANE","Gold lane: triple orbs. Jump and duck all the way","event","#ffc93a");break;case"comboClear":s.banner(`${a.name} CLEARED`,`+${xt(a.pts)}`,"event","#ffd45c");break;case"clutch":s.banner("CLUTCH!",`Full combo perfect  +${xt(a.pts)}`,"od","#ffd45c"),this.slow(.25,1.1);break;case"repair":s.pop("SHIELD REPAIRED","",innerWidth/2,innerHeight*.62,"odready");break;case"bossIn":s.banner("WARNING",`${a.boss.name} APPROACHING`,"boss","#ff3b5c"),t.mode.final&&this.slow(.35,1.4);break;case"bossRage":s.banner(`${a.boss.name} ENRAGED`,"PHASE TWO: TWIN BEAMS","boss","#ff3018");break;case"strike":s.struck();break;case"exposed":s.pop("WEAK SPOT OPEN","Take the next core",innerWidth/2,innerHeight*.3,"power","#ff5a4a"),i.ready&&i.note(i.root+12,.12,.3,{type:"square",to:i.root+24});break;case"critical":s.struck(),this.view.boss.struck(),this.slow(.3,.35),s.banner("CRITICAL",`+${xt(a.pts)}`,"event","#ff5a4a"),i.ready&&(i.perfect(),i.smash?.(1));break;case"bossDown":{let h=this.save.data;h.bossKinds=[...new Set([...h.bossKinds||[],a.boss.kind])]}s.banner(`${a.boss.name} DOWN`,`+${xt(a.pts)}`,"event","#ffd45c");break;case"bossEscape":s.banner("IT GOT AWAY",`${a.boss.max-a.boss.hp} of ${a.boss.max} hits`,"");break;case"event":s.banner(qa[a.name][0],qa[a.name][1],"event","#ffd45c");break;case"stretch":s.banner("FINAL STRETCH","Double score to the line","event","#ffd45c");break;case"eventEnd":s.banner(a.ok?`${qa[a.name][0]} CLEAR`:`${qa[a.name][0]} OVER`,a.ok?`+${xt(a.pts)}  ${a.got} of ${a.of}`:`${a.got} of ${a.of}`,a.ok?"event":"",a.ok?"#ffd45c":"");break;case"pad":s.bump("mult");break;case"power":s.pop(Si[a.kind].name,Si[a.kind].desc,innerWidth/2,innerHeight*(s.bannerOn()?.5:.36),"power",Si[a.kind].tint);break;case"bubble":s.pop("BARRIER BROKEN","Combo saved",innerWidth/2,innerHeight*.36,"power",Si.barrier.tint);break;case"grazeFull":s.pop("GRAZE FULL","Takes your next hit, or doubles your next OVERDRIVE",innerWidth/2,innerHeight*.34,"power","#ffd45c"),i.ready&&i.unlock(),this.input.rumble(.4,140);break;case"grazeSave":s.pop("GRAZED IT","The graze meter took the hit",innerWidth/2,innerHeight*.36,"power","#ffd45c"),i.ready&&(i.ghost(),i.say("clutch")),r.shake(.25),this.input.rumble(.6,200);break;case"grazeOD":s.pop("DOUBLE OVERDRIVE","The graze meter doubled it",innerWidth/2,innerHeight*.32,"power","#ffd45c");break;case"dash":s.pop("AIR DASH",`+${xt(a.pts)}`,o,l-innerHeight*.05,"near"),i.ready&&i.note(i.root+12,.1,.2,{type:"triangle",to:i.root+24}),r.shake(.08),this.input.rumble(.25,80);break;case"grind":s.pop("GRIND","",o,l,"near"),i.ready&&i.hit("glass",.22,{rate:2.2}),this.input.rumble(.3,90);break;case"grindEnd":a.secs>.6&&s.pop(`GRIND ${a.secs.toFixed(1)} s`,"",o,l,"near");break;case"wall":a.on&&(s.pop("WALL RIDE","Steer back in to come down",o,l,"near"),i.ready&&i.note(i.root+7,.1,.25,{type:"triangle",to:i.root+19}),this.input.rumble(.3,100));break;case"overdrive":s.banner("OVERDRIVE",`LV${a.tier+1} ${Ks[a.tier].name}`,"od"),this.slow(.2,.4);break;case"blast":a.nova?s.banner("HYPERNOVA",a.n?`${a.n} SMASHED`:"","od"):a.n&&s.pop("SHOCKWAVE",`${a.n} cleared`,innerWidth/2,innerHeight*.3,"power","#ff5fd2");break;case"odend":a.smashed>3&&s.banner(`${a.smashed} SMASHED`,"OVERDRIVE complete","good");break;case"smash":a.pts&&!a.blast&&s.pop(`SMASH ${a.n}`,`+${xt(a.pts)}`,o+(Math.random()-.5)*160,l-20,"smash small");break;case"hit":this.tally(a),s.pop(a.penalty?`-${a.penalty} SECONDS`:"SHIELD DOWN",a.lost>5?`${a.lost} combo lost`:"",innerWidth/2,innerHeight*.36,"bad");break;case"portal":this.enterWorld(a);break;case"shield":s.pop("SHIELD RESTORED","",innerWidth/2,innerHeight*.4,"small");break;case"death":this.tally(a),this.slow(.4,.3),this.finish("CRASHED");break;case"timeup":i.ready&&(i.music.stop(.6),i.sector()),this.finish("TIME UP"),this.coast();break;case"finish":this.view.season==="newyear"&&(this.view.fireworks=Math.max(this.view.fireworks,4)),i.ready&&(i.perfect(),i.portal()),s.banner("FINISH","","world",Jt[t.world].tint),this.finish("LEVEL COMPLETE"),this.coast(),this.view.victory=.001,this.dyingT=2.8;{let h=this.level?Jn.findIndex(([,u])=>this.level.i===u-1):-1;if(t.mode.final){{let u=t.stats.bossKinds?.includes(10);s.banner(u?"THE OVERMIND IS DOWN":"THE OVERMIND ESCAPED",u?"Every circuit, every star, every boss":"You outran it. Now bring it down","world","#b46bff")}this.view.victory=0,this.view.cine={k:"circuit",t:0,d:5.6,hold:!0},this.view.fireworks=5.4,this.dyingT=5.8,i.ready&&i.say("excellent",{force:!0})}h>=0&&(s.banner(`CIRCUIT ${["I","II","III","IV"][h]} COMPLETE`,"Every level in the circuit cleared","world","#ffd45c"),this.view.victory=0,this.view.cine={k:"circuit",t:0,d:4.6,hold:!0},this.view.fireworks=4.4,this.dyingT=4.8,i.ready&&i.say("excellent",{force:!0}))}this.result?.secret?.reveal&&(s.banner("SIGNAL DETECTED","Every star is yours. Something has noticed","boss","#b46bff"),this.view.victory=0,this.view.cine={k:"circuit",t:0,d:5.4,hold:!0},this.view.fireworks=5.2,this.dyingT=5.6);break}if(i.ready&&e){let h=v0(a,t);h&&i.say(h[0],{force:h[1]})}switch(a.type){case"hit":this.input.pattern(Fc[a.o?.type]?Fc[a.o.type].map(([h,u,d])=>[Math.min(1,h*1.6),u*1.3,d]):[[.7,220]]);break;case"warn":Fc[a.o.type]&&this.input.pattern(Fc[a.o.type].map(([h,u,d])=>[h*.45,u,d]));break;case"death":this.input.rumble(1,450);break;case"overdrive":this.input.rumble(.45,350);break;case"near":this.input.rumble(.18,70);break;case"pad":this.input.rumble(.3,90);break;case"power":this.input.rumble(.35,120);break;case"bubble":this.input.rumble(.6,200);break;case"strike":this.input.rumble(.5,120);break;case"clutch":this.input.rumble(.7,300);break;case"repair":this.input.rumble(.4,160);break;case"bossRage":this.input.rumble(.9,450);break;case"bossDown":this.input.rumble(1,600);break;case"portal":case"finish":this.input.rumble(.4,220);break;case"scrape":this.input.rumble(.14,60);break}}t.events.length=0}enterWorld(t){let e=Jt[t.world],i=this.save.data,s=!i.envs.includes(e.id);this.env=e.id,this.hud.banner(e.name,`${e.genre}  +${xt(t.pts)}`,"world",e.tint),this.hud.gate(null),s&&(i.envs.push(e.id),this.save.write(),this.prog.viaPortal("env",e.id)&&this.hud.toast("NEW WORLD",`${e.name} unlocked as a start`))}gate(){let t=this.sim,e=t.portal.s-t.dist,i=e<t.speed*3;if(t.portal.finish||t.portal.leg){this.hud.gate(null);return}this.hud.gate(i?t.portal.worlds.map(s=>Jt[s]):null,t.portalSide),e<t.speed*1.1&&this.gateNear!==t.sector&&(this.gateNear=t.sector,this.audio.ready&&this.audio.approach())}tally(t){let e=this.save.data.killers,i=t.o?.type||"block";e[i]=(e[i]||0)+1}coast(){let t=this.sim;t.over=!1,t.mode={...t.mode,zen:!0,limit:0},t.grace=1e9,t.od=0,this.bot=new _s}hints(){if(this.save.data.totals.runs>=3)return;let t=this.sim,e=t.gen.path.find(r=>r.end>t.dist),i=e?(e.s+e.end)/2-t.dist:1e9,s=null;t.energy>=100&&t.od<=0?s={key:"E",text:"OVERDRIVE"}:e&&t.od<=0&&i<t.speed*.95&&(e.action===mi&&t.p.ground&&i>t.speed*.12?s={key:"SPACE",text:"JUMP"}:e.action===cs&&t.p.slide<=0?s={key:"SHIFT",text:"SLIDE"}:!e.action&&e.lane!==t.p.lane&&t.gen.obstacles.some(r=>Math.abs(r.s-e.s)<1&&Math.abs(r.x-t.p.x)<r.hw)&&(s=e.lane<t.p.lane?{key:"A",text:"LEFT"}:{key:"D",text:"RIGHT"})),this.hud.hint(s)}loop(t){requestAnimationFrame(i=>this.loop(i));let e=Math.min(.05,Math.max(5e-4,(t-this.last)/1e3));this.perf(t-this.last),this.last=t,this.frame(e)}frame(t){this.input.poll(t);let e=this.sim,i=this.state,s=1;if(this.slowT>0){this.slowT-=t;let p=Math.max(0,this.slowT/this.slowDur);s=this.slowmo+(1-this.slowmo)*(1-Math.min(1,p*1.6))**2}let r=i==="play"||i==="dying"?Math.min(1,Math.max(.7,this.save.data.settings.speed??1)):1,a=i==="pause"||i==="photo"||i==="replay"||i==="settings"&&this.back==="pause"?0:t*s*r;i==="replay"&&(this.replayTick(t),a=this.replay.paused?0:t*this.replay.rate),i==="photo"&&this.photoTick(t),i==="replay"&&this.view.replayCam?.mode==="free"&&this.replayFree(t),a>0&&(this.bot?this.bot.update(e):i==="play"&&(this.input.update(t),this.input.assist&&e.alive&&this.steerBot.update(e)),e.alive?e.update(a):(e.speed*=Math.exp(-a*1.6),e.dist+=e.speed*a,e.gen.ensure(e.dist+340),e.gen.prune(e.dist-16)),Wu.includes(i)&&e.od<=0&&e.dist>6e4&&(this.attract(),i==="garage"&&this.showroom())),this.events(),this.state==="play"&&(this.live(t),this.save.data.settings.cues&&this.audio.ready&&this.cues(e)),i==="garage"?this.showcase(t):this.demoT=0,i==="jukebox"&&this.jukeTick(),this.state==="dying"&&(this.dyingT-=t)<=0&&this.showOver(),this.state==="play"&&this.audio.ready&&e.od>0&&p_.has(e.world)&&Math.random()<t*4&&this.audio.hit("crunch",.22,{rate:.5+Math.random()*.5,pan:Math.random()<.5?-.75:.75}),this.view.pop&&(this.audio.ready&&(this.audio.hit("impact",.35,{rate:1.6+Math.random()*.5,pan:this.view.pop}),this.audio.hit("glass",.25,{rate:.8+Math.random()*.6,pan:this.view.pop})),this.view.pop=0),this.view.bolt&&(this.audio.ready&&this.audio.thunder(this.view.bolt),this.view.bolt=0);let o=this.state==="play",l=Math.min(1,Math.max(0,(e.speed-40)/75)),c=e.mode.heat||0,h=o?e.stretch?1:Math.min(1,e.dist/5200+(e.mult-1)*.055+.04+c*.35+(e.hyper||e.surge?.25:0)):.1,u=this.state==="jukebox";this.audio.update({running:o||this.state==="dying",speed:o?l:u?.55:.1,od:u?0:e.odBlend,intensity:u?.88:h,layer:o&&!u?e.mult:8});let d=this.audio.ready&&this.audio.music.on?this.audio.music.pulse():0,f=["play","pause","photo","dying","over","replay"].includes(this.state)||this.state==="settings"&&this.back==="pause"?"game":this.state==="garage"?"garage":"menu";this.view.update(a,t,e,{mode:f,beat:d,intensity:h}),this.view.render(),this.clips?.frame(t)}live(t){let e=this.sim;if(this.hud.update(e,t),this.hints(),this.gate(),this.rec?.tick(e),this.ghost){let i=this.ghost.at(e.time,this.gs);i.final=this.ghost.finalDist,i.finished=this.ghost.meta.finished,this.view.ghostState=i,this.hud.ghost(i,e)}if(e.mode.id==="weekly"&&this.medalN<3&&e.dist>=yn[this.medalN]){let i=this.medalN++;this.hud.banner(Wr[i],`${xt(yn[i])} m  +${xt(Zn[i])} FLUX once this week`,"event",["#e09a5a","#d8e2f0","#ffd45c"][i]),this.audio.ready&&this.audio.unlock()}if(!this.beaten&&this.best>0&&e.score>this.best&&(this.beaten=!0,this.hud.cls(Is("hud"),"record",!0),this.hud.txt("best","NEW RECORD"),this.audio.ready&&this.audio.say("newRecord"),this.hud.banner("NEW RECORD",`Old best ${xt(this.best)}`,"rec"),this.view.on({type:"best"},e),this.audio.ready&&this.audio.best()),e.mode.limit){let i=Math.ceil(e.timeLeft);i<=10&&i<this.tickN&&(this.tickN=i,this.audio.ready&&i&&this.audio.tick(i>3))}if((this.checkT+=t)>.4){this.checkT=0;for(let i of this.prog.check(this.prog.snapshot(e,this.env)))this.earned.push(i),this.hud.toast(i.name,i.reward?`Unlocked ${zi[i.reward[0]].items[i.reward[1]][0]}`:i.desc),this.audio.ready&&this.audio.unlock()}}perf(t){if(document.hidden||t>250){this.frames.length=0;return}if(this.frames.push(t),this.frames.length<90)return;let e=this.frames.reduce((r,a)=>r+a)/this.frames.length;this.frames.length=0;let i=this.save.data.settings,s=this.view;i.fps&&(Is("fps").textContent=`${Math.round(1e3/e)} FPS  ${Math.round(s.scale*100)}%`),i.dynamic&&(e>19.5&&s.scale>.5?(s.setScale(Math.max(.5,s.scale*.85)),this.good=0):e<17.2&&s.scale<1&&++this.good>8&&this.scaleUps<2&&(this.scaleUps++,this.good=0,s.setScale(Math.min(1,s.scale/.85))))}};try{let n=new $u;location.search.includes("debug")&&(window.game=n,window.Bot=_s,window.AudioRig=Oa)}catch(n){console.error(n),Is("fail").style.display="grid",Is("boot").remove()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
