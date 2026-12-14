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
(()=>{var Dt=s=>(s-2)*2.2;var ct={halfW:.5,halfLen:.7,height:1,slideHeight:.5,jumpHeight:2.4,jumpTime:.62,slideTime:.58,laneSharpness:27,mouseSharpness:32,jumpBuffer:.2,edgeGrace:.34};ct.gravity=8*ct.jumpHeight/ct.jumpTime**2;ct.jumpVel=4*ct.jumpHeight/ct.jumpTime;var oc=340,Ai={metre:2,orb:50,prism:600,near:250,smash:200,perfect:1500,portal:1e3,discover:2500,pad:300,event:3e3,strike:800,boss:25e3},Xn={orb:1.5,prism:15,near:6,perfect:12,dodge:.6},ds=[0,12,30,60,105,170,260,380],Us=4,Ti={time:6,maxTime:11,speed:1.42,orbExtend:.05,smashExtend:.14,grace:1.3,orbValue:3},Ni={classic:{id:"classic",name:"CLASSIC",tag:"Endless. Faster every second.",v0:44,vMax:108,vLen:4600,diffOffset:0,diffLen:4600,startEnergy:50,shield:1,regen:16,lethal:!0},time:{id:"time",name:"TIME ATTACK",tag:"75 seconds. Every hit costs five.",v0:56,vMax:108,vLen:4200,diffOffset:500,diffLen:4600,startEnergy:60,shield:0,regen:0,lethal:!1,limit:75,hitPenalty:5},zen:{id:"zen",name:"ZEN",tag:"Nothing can stop you. Just flow.",v0:46,vMax:60,vLen:6e3,diffOffset:0,diffLen:3e4,gapScale:1.45,zen:!0,startEnergy:40,shield:0,regen:0,lethal:!1},daily:{id:"daily",name:"DAILY CHALLENGE",tag:"One course a day, the same for everyone.",v0:50,vMax:108,vLen:4300,diffOffset:350,diffLen:4400,startEnergy:50,shield:1,regen:0,lethal:!0},weekly:{id:"weekly",name:"WEEKLY GAUNTLET",tag:"One long, hard course a week, the same for everyone.",v0:52,vMax:114,vLen:3800,diffOffset:1400,diffLen:4e3,startEnergy:50,shield:1,regen:30,lethal:!0,gapScale:.96}},lc=["classic","time","zen","daily","weekly"],fs=[3e3,6e3,9e3],Sr=["BRONZE","SILVER","GOLD"],Fs=[400,900,1800],cc=s=>fs.filter(e=>s>=e).length,$n=(s=new Date)=>{let e=new Date(Date.UTC(s.getUTCFullYear(),s.getUTCMonth(),s.getUTCDate())),t=e.getUTCDay()||7;e.setUTCDate(e.getUTCDate()+4-t);let i=Math.ceil(((e-Date.UTC(e.getUTCFullYear(),0,1))/864e5+1)/7);return`${e.getUTCFullYear()}-W${String(i).padStart(2,"0")}`},wr=[{id:"surge",name:"SURGE",desc:"Everything runs 10% faster",apply:s=>{s.v0*=1.1,s.vMax*=1.08}},{id:"reactor",name:"REACTOR",desc:"Energy charges twice as fast",apply:s=>{s.energyMul=2}},{id:"swarm",name:"SWARM",desc:"Starts deep in the difficulty curve",apply:s=>{s.diffOffset=1600}},{id:"glass",name:"GLASS",desc:"No shield. Near misses pay double",apply:s=>{s.shield=0,s.nearMul=2}},{id:"static",name:"STATIC",desc:"Moving hazards from the first second",apply:s=>{s.early=!0,s.diffOffset=900}}],hi={easy:{id:"easy",name:"EASY",tag:"Slower, roomier, three shields that recharge.",speed:.86,gap:1.22,diff:-500,shield:3,regen:9},medium:{id:"medium",name:"MEDIUM",tag:"The course as designed. One shield.",speed:1,gap:1,diff:0,shield:1,regen:16},hard:{id:"hard",name:"HARD",tag:"Faster and denser. No shield.",speed:1.12,gap:.92,diff:1300,shield:0,regen:0}},fn=["easy","medium","hard"],lt=(s,e,t,i,n,r,a=null)=>({name:s,world:e,len:t,at:i,phrases:n,intro:r,boss:a}),Os=(s,e,t,i,n,r,a=null)=>({...lt(s,e[0],t,i,n,r,a),route:e,legs:e.slice(1).map((o,l)=>Math.round(t*(l+1)/e.length))}),gt=[lt("FIRST LIGHT","meridian",1300,0,["scatter","hurdles","ducks"],"Go around magenta, jump cyan, slide under violet"),lt("LOW TIDE","coast",1500,150,["scatter","hurdles","ducks","pits","weave"],"New: pits. Jump the cyan-rimmed gaps"),lt("UNDERTOW","reef",1700,300,["scatter","weave","movers","corridor","pits"],"Movers drift, then lock into their lane"),lt("SANDSTORM","dune",1900,500,["scatter","popups","needle","pits","hurdles"],"Pop-ups rise from the road. Read the floor"),lt("WHITEOUT","frost",2100,700,["weave","shifters","slalom","drops","ducks"],"New: drops. Blocks fall from the sky"),lt("SUGAR CRASH","candy",2600,900,["mixed","crushers","scatter","hurdles","popups"],"Boss: the Warden. Grab the gold cores to strike",0),lt("NIGHT SHIFT","haunt",2500,1100,["drops","squeeze","popups","corridor","shifters"],"The road closes in. Keep calm"),lt("MELTDOWN","caldera",2700,1400,["pits","crushers","needle","movers","mixed"],"Everything moves. Trust the telegraphs"),lt("OVERGROWN","canopy",2900,1700,["slalom","drops","weave","corridor","crushers","pits"],"Long weaves through the jungle"),lt("CORE BREACH","hexcore",3100,2e3,["movers","shifters","needle","squeeze","crushers","popups"],"Tight gaps at speed"),lt("REFRACTION","prism",3400,2400,["mixed","slalom","drops","pits","shifters","gauntlet"],"Every hazard, mixed"),lt("THE LINE","blackline",3800,2900,["gauntlet","needle","crushers","drops","pits","squeeze","movers"],"Boss: the Juggernaut. The end of circuit one",1),lt("SKY HIGH","cloud",3e3,1800,["weave","pits","drops","slalom","hurdles","lasers"],"New: laser sweeps. Jump the cyan beams"),lt("LOW GRAVITY","lunar",3200,2e3,["hurdles","pits","shifters","needle","lasers","rollers"],"New: rollers rush in at double speed"),lt("PETAL STORM","sakura",3300,2200,["slalom","ducks","popups","corridor","pendulums","drops"],"New: wrecking balls swing, then hang still. Boss: the Manta",3),lt("SCRAP HEAP","rust",3400,2400,["crushers","squeeze","rollers","drops","pendulums","pits"],"The yard closes in from both sides"),lt("NEON RERUN","meridian",3500,2600,["needle","scatter","movers","shifters","gauntlet"],"Back where it started. Faster"),lt("RIPTIDE","coast",3500,2700,["weave","pits","crushers","slalom","popups","hurdles","rollers"],"Boss: the Hydra rises from the surf",2),lt("ABYSS","reef",3600,2800,["movers","squeeze","corridor","drops","needle"],"Deep water, tight walls"),lt("MIRAGE","dune",3600,2900,["popups","shifters","pits","lasers","crushers","rollers"],"Nothing stays where it was"),lt("AVALANCHE","frost",3700,3e3,["drops","slalom","ducks","needle","pendulums","gauntlet"],"The sky keeps falling. Boss: the Serpent",5),lt("DEAD OF NIGHT","haunt",3800,3100,["squeeze","shifters","popups","corridor","movers","drops"],"Read every telegraph"),lt("ERUPTION","caldera",4e3,3300,["gauntlet","crushers","pits","rollers","lasers","drops"],"Everything at once, at full heat"),lt("LIGHTSPEED","blackline",4400,3600,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums"],"Boss: the Colossus. The end of circuit two",4),lt("STORMCHASER","storm",3600,3e3,["lasers","drops","weave","needle","rollers","pits"],"Lightning drops blocks from the sky"),lt("GOLDEN PLAINS","savanna",3700,3100,["rollers","hurdles","slalom","pendulums","popups","corridor"],"The herd is running. Boss: the Behemoth",7),lt("MALL RAT","vapor",3800,3200,["shifters","popups","mixed","squeeze","lasers","ducks"],"Nothing in the mall stays put"),lt("BOG BLAST","swamp",3900,3300,["pits","movers","crushers","drops","weave","pendulums"],"Boss: the Bog King rises from the bayou",9),lt("SUPERCELL","storm",4200,3500,["gauntlet","lasers","drops","rollers","squeeze","needle","shifters"],"Boss: the Tempest. The storm at full strength",6),lt("LAST RESORT","vapor",4600,3800,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums","rollers"],"Boss: the Mainframe. The end of circuit three",8),Os("WORLD TOUR",["meridian","coast","candy"],5e3,3e3,["scatter","weave","hurdles","popups","rollers","drops","needle"],"Three worlds, two gates, one run"),Os("NIGHT AND DAY",["haunt","cloud","caldera"],5200,3200,["squeeze","pits","drops","lasers","shifters","crushers","corridor"],"Boss: the Manta, above the clouds",3),Os("FAR SIDE",["lunar","prism","storm"],5400,3400,["hurdles","lasers","needle","slalom","shifters","drops","gauntlet"],"Moon, crystal, lightning"),Os("WILD THINGS",["canopy","savanna","swamp"],5600,3600,["rollers","pendulums","pits","movers","crushers","weave","popups"],"Boss: the Serpent in the long grass",5),Os("NEON DREAMS",["vapor","sakura","hexcore"],5800,3800,["shifters","popups","mixed","squeeze","pendulums","needle","lasers"],"Pastel, blossom, reactor"),Os("GRAND FINALE",["rust","dune","frost","blackline"],6500,4e3,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums","rollers","movers"],"Four worlds. Boss: the Colossus. The very end",4)],mp=s=>Math.min(1,s/29),fu=[[0,12],[12,24],[24,30],[30,36]],gp=[["rush",0],["boost",1],["surge",2],["corkscrew",3],["hyper",6],["stampede",9]];function pu(s,e){let t=s<24?s:23+(Math.min(s,30)-23)*.4+Math.max(0,s-30)*.25;return mu(gt[s],e,mp(s),t,{id:"level",name:`LEVEL ${s+1}`,level:s})}function mu(s,e,t,i,n){let r=hi[e];return{...n,diff:e,length:s.len,phrases:s.phrases,boss:s.boss,heat:t,route:s.route,legs:s.legs,events:gp.filter(([,a])=>(n.level??99)>=a).map(([a])=>a),eventGap:760-330*t,v0:(44+i*1.6)*r.speed,vMax:(68+i*3.4)*r.speed,vLen:2600,diffOffset:Math.max(0,s.at+r.diff),diffLen:4600,gapScale:r.gap,startEnergy:40,shield:r.shield,regen:r.regen,lethal:!0}}var gu=11,vp=[...new Set(gt.flatMap(s=>s.phrases))],xp=["gauntlet","squeeze"];function _p(s,e,t){let i=e>>>0,n=()=>(i=Math.imul(i^i>>>15,2246822507)+2654435769>>>0)/4294967296,r=(u,d)=>{let f=[...u];for(let m=f.length-1;m>0;m--){let x=Math.floor(n()*(m+1));[f[m],f[x]]=[f[x],f[m]]}return f.slice(0,d)},a=r(t,3),o=vp.filter(u=>s>=3||!xp.includes(u)),l=Math.min(5200,3e3+s*200),c=s%3===2?Math.floor(n()*10):null;return{name:`REMIX ${s+1}`,world:a[0],len:l,phrases:r(o,6+Math.min(4,s>>1)),boss:c,route:a,legs:[Math.round(l/3),Math.round(l*2/3)],at:Math.min(4e3,1600+s*260)}}function vu(s,e,t,i){let n=_p(s,e,i);return{...mu(n,t,Math.min(1,.45+s*.08),Math.min(26,14+s*1.5),{id:"remix",name:n.name,rank:s,remixSeed:e}),course:n}}var Mr={easy:{speed:.86,top:.88,gap:1.2,len:1.35,shield:3,regen:9,penalty:3,flux:.75},medium:{speed:1,top:1,gap:1,len:1,shield:1,regen:16,penalty:5,flux:1},hard:{speed:1.1,top:1.08,gap:.92,len:.8,shield:0,regen:0,penalty:8,flux:1.4,offset:900}},An=["classic","time"];function ba(s,e="medium"){if(!An.includes(s.id)||!Mr[e])return s;let t=Mr[e];return s.diff=e,s.v0*=t.speed,s.vMax*=t.top,s.gapScale=(s.gapScale||1)*t.gap,s.diffLen*=t.len,s.diffOffset+=t.offset||0,s.lethal?(s.shield=t.shield,s.regen=t.regen):s.hitPenalty&&(s.hitPenalty=t.penalty,s.tag=`${s.limit} seconds. Every hit costs ${t.penalty}.`),s}var ps=(s,e)=>An.includes(s)&&e&&e!=="medium"?`${s}.${e}`:s,xu=.7,_u=s=>7700+s*131,qn=[{name:"IGNITION",adds:"Warp tunnel, hex gates and an energy aura"},{name:"ARC",adds:"Lightning crackles around your craft; every smash adds extra combo"},{name:"SHOCKWAVE",adds:"Launching OVERDRIVE blasts away every hazard in the next 45 m"},{name:"HELIX",adds:"Twin light spirals coil through the tunnel; energy is worth double"},{name:"SUPERNOVA",adds:"The tunnel burns in every colour, gates spin; smashes score double"},{name:"HYPERNOVA",adds:"Space twists around you; OVERDRIVE ends in a nova that clears 80 m"}],Ma=[250,600,1200,2400,4500],yu=[{id:"shield",name:"SHIELD CAPACITOR",desc:"Your shield recharges faster",show:s=>`${(16*(1-.08*s)).toFixed(1)} s recharge (Classic)`},{id:"magnet",name:"ORB MAGNET",desc:"Collect energy from further away",show:s=>`+${s*12}% pickup range`},{id:"core",name:"OVERDRIVE CORE",desc:"Every level makes OVERDRIVE longer and wilder",show:s=>`LV${s+1} ${qn[s].name}, ${(6+s*.5).toFixed(1)} s`,next:s=>qn[s+1]?.adds},{id:"charge",name:"PRE-CHARGE",desc:"Start every run with more energy",show:s=>`${Math.min(100,50+s*8)}% start (Classic)`},{id:"keeper",name:"COMBO KEEPER",desc:"Your combo waits longer before fading",show:s=>`${(4+s*.35).toFixed(2)} s window`}];function Sa(s,e={}){let t=i=>Math.max(0,Math.min(5,e[i]|0));return s.regen&&(s.regen*=1-.08*t("shield")),s.magnet=1+.12*t("magnet"),s.odTime=Ti.time+.5*t("core"),s.odTier=t("core"),s.odMax=Ti.maxTime+.8*t("core"),s.startEnergy=Math.min(100,s.startEnergy+8*t("charge")),s.comboTime=Us+.35*t("keeper"),s}var hc={vector:{name:"VECTOR",desc:"Balanced. Nothing to give up"},dart:{name:"DART",desc:"Lane changes 25% quicker; pickup range 10% smaller",lane:1.25,magnet:.9},manta:{name:"MANTA",desc:"Pickup range 25% wider; combo window 0.4 s shorter",magnet:1.25,combo:-.4},bulwark:{name:"BULWARK",desc:"Shield recharges 30% faster; OVERDRIVE 1 s shorter",regen:.7,od:-1},phantom:{name:"PHANTOM",desc:"Near misses pay 50% more score and energy; orbs charge 15% less",near:1.5,orbE:.85},comet:{name:"COMET",desc:"OVERDRIVE lasts 1.5 s longer; energy charges 10% slower",od:1.5,energy:.9}},yp=["daily","weekly"];function wa(s,e){let t=hc[e];return!t||yp.includes(s.id)||(s.laneK=t.lane||1,s.magnet=(s.magnet||1)*(t.magnet||1),s.comboTime=(s.comboTime||Us)+(t.combo||0),s.regen&&t.regen&&(s.regen*=t.regen),t.od&&(s.odTime=(s.odTime||Ti.time)+t.od,s.odMax=(s.odMax||Ti.maxTime)+t.od),t.near&&(s.nearMul=(s.nearMul||1)*t.near,s.nearE=t.near),s.orbE=t.orbE||1,s.energyMul=(s.energyMul||1)*(t.energy||1)),s}var bu=s=>Math.floor((s.score/2500+s.dist/45)*(s.mode==="zen"?.5:1)*(An.includes(s.mode)?Mr[s.diff||"medium"].flux:1)),Rn=(s=new Date)=>s.toISOString().slice(0,10),ks=(s,e)=>s.v0+(s.vMax-s.v0)*(1-Math.exp(-e/s.vLen)),Mu=(s,e)=>1-Math.exp(-(e+s.diffOffset)/s.diffLen),ms=s=>s*9;function uc(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}var ht=class{constructor(e){this.a=e>>>0}next(){let e=this.a+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}weighted(e){let t=this.next()*e.reduce((i,n)=>i+n[1],0);for(let[i,n]of e)if((t-=n)<=0)return i;return e[e.length-1][0]}};var Su="overdrive.save.v1",dc=()=>({settings:{quality:"high",dynamic:!0,bloom:.45,blur:0,shake:.5,flash:.6,fov:66,look:3,crt:!0,retro:!0,fps:!1,fullscreen:location.hash==="#app",master:.8,music:.75,sfx:.85,mouse:!1,sens:1,rumble:!0,cb:!1,calm:!1,clips:!0,ghosts:!0},equipped:{paint:"stock",craft:"vector",env:"meridian",trail:"ion",fx:"sparks",orb:"orb",od:"hyperlight"},mode:"classic",best:{},daily:{},weekly:{},ghosts:{},remix:{rank:0,best:0},ach:{},seen:[],envs:[],flux:0,up:{},levels:{},levelDiff:"medium",totals:{runs:0,time:0,dist:0,orbs:0,prisms:0,near:0,perfect:0,smashes:0,overdrives:0,hits:0,score:0,maxCombo:0,maxMult:1,maxSpeed:0,bestSmash:0,bestNearStreak:0}}),Ea=class{constructor(){this.ok=!0;let e=dc(),t=null;try{t=JSON.parse(localStorage.getItem(Su))}catch{}if(this.data=e,t&&typeof t=="object")for(let i in e)t[i]===void 0||t[i]===null||(e[i]=Array.isArray(e[i])?Array.isArray(t[i])?t[i]:e[i]:typeof e[i]=="object"?{...e[i],...t[i]}:t[i]);this.migrate(t)}migrate(e){if(e?.settings&&e.settings.look!==3){let t=dc().settings;for(let i of e.settings.look===2?["blur","look","crt","retro"]:["bloom","blur","shake","flash","fov","look","crt","retro"])this.data.settings[i]=t[i];this.write()}}write(){try{localStorage.setItem(Su,JSON.stringify(this.data)),this.ok=!0}catch{this.ok=!1}}reset(){let e=this.data.settings;this.data=dc(),this.data.settings=e,this.write()}};var fc=["KeyA","ArrowLeft"],pc=["KeyD","ArrowRight"],bp=["Space","KeyW","ArrowUp"],Ta=["ShiftLeft","ShiftRight","KeyS","ArrowDown","ControlLeft"];var Aa=class{constructor(){this.held=new Set,this.dir=0,this.rep=0,this.sim=null,this.mouseOn=!1,this.sens=1,this.mx=0,this.onKey=()=>{},this.onOverdrive=()=>{},this.onMouseToggle=()=>{},addEventListener("keydown",e=>this.down(e)),addEventListener("keyup",e=>this.up(e.code)),addEventListener("blur",()=>this.clear()),addEventListener("contextmenu",e=>e.preventDefault()),addEventListener("mousemove",e=>{document.pointerLockElement?this.mx=Math.max(-1,Math.min(1,this.mx+e.movementX/innerWidth*3.2*this.sens)):this.mx=Math.max(-1,Math.min(1,(e.clientX/innerWidth*2-1)*1.7*this.sens)),this.sim&&this.mouseOn&&this.sim.setMouse(this.mx)}),addEventListener("mousedown",e=>{!this.sim||!this.mouseOn||(e.button===0?this.sim.jump():e.button===2?this.sim.slide():this.onOverdrive())}),addEventListener("mouseup",e=>{e.button===2&&this.sim&&this.sim.slideEnd()})}attach(e){this.sim=e,this.clear(),e&&this.mouseOn&&(this.mx=e.p.x/4.4)}clear(){this.held.clear(),this.dir=0,this.sim&&this.sim.slideEnd()}down(e){let t=e.code,i=this.sim;if(e.target?.matches?.("textarea")){t==="Escape"&&this.onKey(t,e);return}(/^(Arrow|Space|Tab|F1$|F3|Slash|Quote)/.test(t)||i&&t!=="F11"&&t!=="F12"&&!e.altKey)&&e.preventDefault(),!e.repeat&&(this.held.add(t),!this.onKey(t,e)&&i&&(fc.includes(t)?this.steer(-1):pc.includes(t)?this.steer(1):bp.includes(t)?i.jump():Ta.includes(t)?i.slide():t==="KeyE"||t==="Enter"?this.onOverdrive():t==="KeyM"&&this.onMouseToggle()))}steer(e){this.dir=e,this.rep=.15,this.sim.move(e)}up(e){if(this.held.delete(e),!this.sim)return;Ta.includes(e)&&!Ta.some(n=>this.held.has(n))&&this.sim.slideEnd();let t=fc.some(n=>this.held.has(n)),i=pc.some(n=>this.held.has(n));this.dir<0&&!t?(this.dir=i?1:0,this.rep=.15):this.dir>0&&!i&&(this.dir=t?-1:0,this.rep=.15)}poll(e){let t=[...navigator.getGamepads?.()||[]].find(h=>h&&h.connected)||null;if(this.pad=t,!t){this.padWas=null;return}let i=h=>!!t.buttons[h]?.pressed,n=t.axes[0]||0,r=t.axes[1]||0,a={L:i(14)||n<-.5,R:i(15)||n>.5,U:i(12)||r<-.6,D:i(13)||r>.6,A:i(0),B:i(1),O:i(2)||i(3)||i(5)||i(7),S:i(6),ST:i(9),BK:i(8)},o=this.padWas||a;this.padWas=a;let l=h=>a[h]&&!o[h];l("ST")&&this.onKey("Escape",{}),l("BK")&&this.onKey("KeyC",{});let c=this.sim;if(c){let h=a.L?-1:a.R?1:0;h!==this.padDir&&(this.padDir=h,h?this.steer(h):fc.concat(pc).some(f=>this.held.has(f))||(this.dir=0)),(l("A")||l("U"))&&c.jump();let u=a.B||a.S||a.D,d=o.B||o.S||o.D;u&&!d?c.slide():!u&&d&&!Ta.some(f=>this.held.has(f))&&c.slideEnd(),l("O")&&this.onOverdrive()}else{this.padDir=0;let h=a.U?"ArrowUp":a.D?"ArrowDown":a.L?"ArrowLeft":a.R?"ArrowRight":null;h!==this.padNav?(this.padNav=h,this.navT=.38,h&&this.onKey(h,{})):h&&(this.navT-=e)<=0&&(this.navT=.11,this.onKey(h,{})),l("A")&&this.onKey("Enter",{}),l("B")&&this.onKey("Escape",{})}}rumble(e,t){this.rumbleOn&&this.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:Math.min(1,e),weakMagnitude:Math.min(1,e*1.4)})?.catch?.(()=>{})}update(e){this.sim&&this.dir&&(this.rep-=e)<=0&&(this.rep=.085,this.sim.move(this.dir))}};var Bt=(s,e,t,i,n)=>({id:s,name:e,desc:t,genre:i,tint:n}),mt=Object.fromEntries([Bt("meridian","MERIDIAN","A midnight city under a dead star","PHONK","#19e3ff"),Bt("coast","SOL COAST","Palms, surf and a sun that never sets","SYNTHWAVE","#ffa24a"),Bt("reef","CORAL DEEP","The road runs along the sea bed","DRUM & BASS","#2fd6c8"),Bt("dune","RED SANDS","Pyramids and ruins under two suns","DESERT TRAP","#e8b25c"),Bt("frost","FROSTLINE","Snowbound pines beneath the peaks","TRANCE","#a9dcff"),Bt("candy","SUGAR RUSH","Lollipops, gumdrops, no brakes","CHIPTUNE","#8dffb0"),Bt("haunt","GRAVE SHIFT","Something is awake in the manor","ELECTRO SWING","#9be36a"),Bt("caldera","CALDERA","Straight through the volcano","METAL","#ff7a2a"),Bt("canopy","LOST CANOPY","Temples, giants and green light","TRIBAL HOUSE","#b6e04a"),Bt("cloud","CLOUDREACH","Islands adrift above the clouds","EUROBEAT","#7fd8ff"),Bt("lunar","TRANQUILITY","A moon base under a full Earth","SPACE DISCO","#c9d4ff"),Bt("sakura","PETAL PASS","Shrines and blossom at dusk","CITY POP","#ff9ec8"),Bt("rust","RUSTWORKS","Furnaces, cranes and scrap","BREAKBEAT","#ff9a3c"),Bt("hexcore","HEXCORE","Inside the reactor shaft","TECHNO","#7d6bff"),Bt("prism","PRISM VOID","Crystal shards, endless aurora","MELODIC PHONK","#b98cff"),Bt("blackline","BLACKLINE","White light. Nothing else","DARK PHONK","#e6edff"),Bt("storm","THUNDERHEAD","Wind farms under a living storm","DUBSTEP","#ffe14a"),Bt("savanna","SUNSET PLAINS","Acacias, giants and a red sun","AFROBEAT","#ff8a3a"),Bt("vapor","VAPOR MALL","Marble heads in a pastel dream","FUTURE FUNK","#ff9ee8"),Bt("swamp","TOXIC BAYOU","Glowing water and leaking barrels","SWAMP ROCK","#9dff3a")].map(s=>[s.id,s])),pn=Object.keys(mt),Bs={secs:45,before:60,after:.75},Ra=[];{let s=0,e=0;for(let t=1;t<=300;t++){for(;e<t*Bs.secs;)s+=ks(Ni.classic,s)*.05,e+=.05;Ra.push(Math.round(s))}}var zs=s=>Ra[Math.min(s,Ra.length)-1],wu=s=>{let e=s>>1,t=e?zs(e):0,i=zs(e+1);return t+(i-t)*(s%2?.68:.34)};function Eu(s,e,t){let i=Math.max(45,t*Bs.after),n=1;for(;n<Ra.length&&zs(n)+i<=s;)n++;let r=zs(n);return s+e>r-Bs.before&&s<r+i?r+i:s}var Ca=class{constructor(e){this.rng=new ht((e^1592611294)>>>0),this.last=[]}draw(e,t=[e]){let i=pn.map(n=>[n,this.rng.next()+(t.includes(n)?10:0)+(this.last.includes(n)?5:0)]);return this.last=i.filter(([n])=>n!==e).sort((n,r)=>n[1]-r[1]).slice(0,2).map(([n])=>n),this.last}};var mn=0,Oi=1,Yn=2,gc=1.3,Tu={L:Oi,J:Oi,G:Oi,Z:Oi,H:Yn,K:Yn},Hs=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s));function Tr(s,e){return s.slideIn?e<=s.settle0?s.x:s.x+s.slideIn*Hs((e-s.settle0)/(s.settle1-s.settle0)):!s.amp||e<=s.settle0?s.x:s.x+s.amp*Math.sin((e-s.settle0)*s.freq)*Hs((e-s.settle0)/(s.settle1-s.settle0))}function La(s,e,t){if(s.type==="popup"){let i=1-Hs((e-s.settle0)/(s.settle1-s.settle0));t.y0=s.y0,t.y1=s.y1*i-.05,t.k=i}else if(s.shift){let i=Hs((e-s.settle0)/(s.settle1-s.settle0));t.y0=s.y0+s.shift*i,t.y1=s.y1+s.shift*i,t.k=1-i}else t.y0=s.y0,t.y1=s.y1,t.k=1;return t}var mc={B:{type:"block",y0:0,y1:3.4,len:1.6},L:{type:"low",y0:0,y1:.95,len:.6},H:{type:"high",y0:.75,y1:3.6,len:.7},M:{type:"mover",y0:0,y1:2.6,len:1.8},P:{type:"popup",y0:0,y1:3.4,len:1.6},J:{type:"low",y0:0,y1:.95,len:.6,shift:2.6},K:{type:"high",y0:.75,y1:3.6,len:.7,shift:-.75},G:{type:"pit",y0:-3,y1:.2,len:6},C:{type:"crusher",y0:0,y1:3,len:1.5},D:{type:"drop",y0:0,y1:3.4,len:1.6,shift:12},R:{type:"roller",y0:0,y1:2.6,len:2.4,roll:1},W:{type:"pendulum",y0:.15,y1:3,len:2.2},Z:{type:"laser",y0:0,y1:.9,len:.4},S:{type:"strike",y0:0,y1:3.4,len:2.4,shift:16}},Mp="LHJKGZ",Sp=[["scatter",0,3,1],["hurdles",0,2,1],["ducks",250,2,1],["weave",700,2,2.2],["needle",800,1.5,2],["corridor",1e3,1.4,1.6],["movers",1200,1.5,2.4],["mixed",1300,1.5,3],["slalom",1700,1,2.4],["popups",1900,1,2.2],["squeeze",2200,.8,1.5],["shifters",2400,.8,2],["gauntlet",3e3,.5,4],["pits",900,1.2,1.8],["crushers",1500,1,2],["drops",1700,1,2],["lasers",1e3,1.2,1.8],["rollers",1300,1,2],["pendulums",1600,1,2]],wp=["movers","popups","shifters","crushers","drops","rollers","pendulums"],Er=[{name:"THE WARDEN",attacks:["drops","lasers","drops","needle"]},{name:"THE JUGGERNAUT",attacks:["rollers","crushers","rollers","scatter"]},{name:"THE HYDRA",attacks:["pendulums","popups","movers","pendulums"]},{name:"THE MANTA",attacks:["lasers","shifters","drops","lasers"]},{name:"THE COLOSSUS",attacks:["crushers","pendulums","popups","crushers"]},{name:"THE SERPENT",attacks:["rollers","movers","lasers","weave"]},{name:"THE TEMPEST",attacks:["lasers","drops","needle","drops"]},{name:"THE BEHEMOTH",attacks:["rollers","hurdles","pendulums","rollers"]},{name:"THE MAINFRAME",attacks:["shifters","lasers","popups","shifters"]},{name:"THE BOG KING",attacks:["pits","movers","crushers","weave"]}],Ep=["gauntlet","squeeze","slalom","needle","popups"],ui={magnet:{name:"MAGNET",desc:"Every orb flies to you",time:9,tint:"#38d8ff"},double:{name:"DOUBLE SCORE",desc:"Everything pays twice",time:9,tint:"#ffc93a"},warp:{name:"TIME WARP",desc:"The world slows down",time:6,tint:"#b26bff"},barrier:{name:"BARRIER",desc:"Shrugs off the next hit",time:0,tint:"#46ff9c"},charge:{name:"OVERCHARGE",desc:"OVERDRIVE ready now",time:0,tint:"#ff5fd2"}},Ar=Object.keys(ui),Pa=class{constructor(e,t){this.mode=e,this.rng=new ht(t),this.prng=new ht((t^5370206)+977),this.pows=[],this.powGap=2,this.bossN=this.prng.int(0,Er.length-1),this.obstacles=[],this.orbs=[],this.rows=[],this.path=[],this.phrases=[],this.pads=[],this.ev=0,this.lastEvent="",this.bossDone=!1,this.vMul=1,this.nextId=1,this.prev={s:0,end:20,lane:2,action:mn},this.lastPhrase="",this.phrase=null,this.opening()}get d(){return Mu(this.mode,this.prev.end)}get v(){return ks(this.mode,this.prev.end)*this.vMul}eventAt(e){let t=this.mode;return t.eventGap?320+e*t.eventGap:wu(e)}ensure(e){for(;this.prev.end<e;)this.nextPhrase()}opening(){this.begin("opening"),this.reward(.9,2),this.row("LLLLL",2,{orbs:!0}),this.row("B.BBB",1,{orbs:!0}),this.row("BBB.B",3,{orbs:!0}),this.end()}begin(e,t=null){this.phrase={id:this.nextId++,name:e,event:t,s:this.prev.end,orbs:0,got:0,pads:0,padGot:0,hit:!1,end:1/0},this.phrases.push(this.phrase)}end(){this.phrase.end=this.prev.end+6,this.phrase=null,this.reward(this.mode.zen?2.2:1.35-.55*this.d,this.clampLane(this.rng.int(0,4),2))}nextPhrase(){let e=this.mode;if(e.boss!=null&&!this.bossDone&&this.prev.end>=e.length*.28){this.bossDone=!0,this.fight(e.boss);return}for(;this.eventAt(this.ev)<this.prev.end-this.v*3;)this.ev++;if(this.prev.end+this.v>=this.eventAt(this.ev)&&!(e.length&&this.prev.end>e.length-this.v*7)){let o=this.ev++;!e.zen&&!e.length&&o%6===2?this.fight(this.bossN++%Er.length):this.event();return}let t=this.rng,i=this.d,n=this.prev.end+this.mode.diffOffset,r=Sp.filter(([o,l])=>o!==this.lastPhrase&&(this.mode.phrases?this.mode.phrases.includes(o):n>=l||this.mode.early&&wp.includes(o))&&!(this.mode.zen&&Ep.includes(o))).map(([o,,l,c])=>[o,l+(c-l)*i]),a=t.weighted(r);this.lastPhrase=a,this.begin(a),this[a](Math.round(4+4*i*t.range(.7,1.1))),this.end()}clampLane(e,t){let i=this.prev.lane;return Math.max(0,Math.min(4,Math.max(i-t,Math.min(i+t,e))))}step(e=2,t=0){let i=this.prev.lane,n=[];for(let r=0;r<5;r++){let a=Math.abs(r-i);a<=e&&a>=t&&n.push([r,a===0?.6:a===1?2:1.5])}return this.rng.weighted(n)}need(e,t){let i=Math.abs(e-this.prev.lane),n=this.prev.action,r=.2+.125*i;return t!==mn&&(r=Math.max(r,.42+.05*i)),n===Oi&&t!==mn&&(r=Math.max(r,.74)),n===Yn&&t===Oi&&(r=Math.max(r,.56)),r}gap(e,t,i=1,n=2){let r=(1.02-.56*this.d)*i*(this.mode.gapScale||1),a=this.prev.end+Math.max(r,this.need(e,t))*this.v,o=Eu(a,n,this.v);for(let l of this.mode.legs||[]){let c=Math.max(45,this.v*Bs.after);o+n>l-Bs.before&&o<l+c&&(o=l+c)}return o-this.prev.end}newRow(e){return{id:this.nextId++,s:e,end:e,phrase:this.phrase,n:0,passed:!1,near:!1,hit:!1}}row(e,t,i={}){let n=this.rng,r=this.v,a=Tu[e[t]]||mn,o=this.prev.end+this.gap(t,a,i.scale),l=this.newRow(o);for(let c=0;c<5;c++){let h=e[c];if(h===".")continue;let u=c;if(Mp.includes(h))for(;u+1<5&&e[u+1]===h;)u++;let d=this.add(mc[h],o,(Dt(c)+Dt(u))/2,(u-c+1)*2.2/2-.12,l);h==="M"?(d.amp=n.range(2.6,4.6)*(n.chance(.5)?1:-1),d.freq=Math.PI*2/(r*n.range(1.1,1.5)),d.settle0=r*.42,d.settle1=r*1):h==="P"?(d.settle0=r*.78,d.settle1=r*1.3):h==="C"?(d.slideIn=(Math.sign(d.x-Dt(t))||1)*9,d.settle0=r*.55,d.settle1=r*1.25):h==="D"?(d.settle0=r*.62,d.settle1=r*1.3):h==="R"?(d.settle0=0,d.settle1=r*1.5):h==="W"?(d.amp=n.range(3,5)*(n.chance(.5)?1:-1),d.freq=Math.PI*2/(r*n.range(1.4,1.8)),d.settle0=r*.48,d.settle1=r*1.1):h==="Z"?(d.slideIn=(Math.sign(d.x)||(n.chance(.5)?1:-1))*11,d.settle0=r*.6,d.settle1=r*1.2):h==="S"?(d.settle0=r*.8,d.settle1=r*1.3):(h==="J"||h==="K")&&(d.settle0=r*.72,d.settle1=r*1.15),c=u}return this.commit(l,t,a,i)}add(e,t,i,n,r){let a={id:this.nextId++,...e,s:t,x:i,hw:n,row:r,danger:-9,dead:!1,passed:!1,warned:!1};return this.obstacles.push(a),r.n++,r.end=Math.max(r.end,t+a.len),a}commit(e,t,i,n={}){this.rows.push(e);let r={s:e.s,end:e.end,lane:t,action:i},a=n.orbs?1:this.mode.zen?.95:.62;return this.rng.chance(a)&&this.trail(this.prev,r),this.prev=r,this.path.push(r),r}trail(e,t,i=1){let n=this.v,r=t.s-e.end,a=Math.max(3.2,n*.072)/i,o=Dt(e.lane),l=Dt(t.lane),c=Math.min(r*.6,n*.42),h=n*ct.jumpTime*.5,u=(f,m)=>{let x=(m-(f.s+f.end)/2)/h;return f.action===Oi?Math.max(0,1-x*x)*ct.jumpHeight:0},d=t.s+(t.action===Oi?h*.4:-1);for(let f=e.end+2;f<d;f+=a){let m=o+(l-o)*Hs((f-e.end-1)/c),x=t.action===Yn&&t.s-f<n*.14?.45:.7;this.orb(f,m,x+Math.max(u(e,f),u(t,f)))}}orb(e,t,i,n=!1,r=!1){(!this.mode.length||e<this.mode.length)&&(this.orbTotal=(this.orbTotal||0)+1),this.orbs.push({id:this.nextId++,s:e,x:t,y:i,prism:n,strike:r,phrase:n?null:this.phrase,got:!1,px:t,py:i,pull:0}),this.phrase&&!n&&this.phrase.orbs++}reward(e,t){let i=this.rng,n=this.v,r=this.prev,a=Math.max(e,.5)*n,o=r.end+4,l=Math.floor(a/Math.max(3.2,n*.072)),c=Dt(r.lane),h=Dt(t),u=i.chance(.35)&&!r.action?1.1:0;for(let f=0;f<l;f++){let m=f/l,x=(o+m*a-(r.s+r.end)/2)/(n*ct.jumpTime*.5),p=r.action===Oi?Math.max(0,1-x*x)*ct.jumpHeight:0;this.orb(o+m*a,c+(h-c)*Hs(m*1.3)+Math.sin(m*9)*u*m*(1-m)*4,.7+p)}if(r.s>0&&i.chance(.5)){let f=t<=2?t+i.int(1,2):t-i.int(1,2);this.orb(o+a*.6,Dt(f),i.chance(.5)?2.3:.9,!0)}if(r.s>0&&!this.mode.noPowers&&--this.powGap<=0&&this.prng.chance(.45)){let f=Ar.filter(x=>!(this.mode.zen&&x==="barrier")&&x!==this.lastPow),m=this.lastPow=this.prng.pick(f);this.powGap=2+this.prng.int(0,2),this.pows.push({id:this.nextId++,s:o+a*.82,x:Dt(t),y:1.05,kind:m,got:!1})}let d={s:o+a,end:o+a,lane:t,action:mn};this.prev=d,this.path.push(d)}event(){let e=(this.mode.events||(this.mode.zen?["rush","boost"]:["rush","surge","boost"])).filter(i=>i!==this.lastEvent),t=this.lastEvent=this.rng.pick(e);this.begin(t,t),this[t](),this.end()}hop(e,t,i=1,n=!1){let r=this.prev.end+Math.max(this.need(e,mn)*this.v,.5*t*this.v),a={s:r,end:r,lane:e,action:mn};this.trail(this.prev,a,i),n&&(this.pads.push({id:this.nextId++,s:r,x:Dt(e),got:!1,phrase:this.phrase}),this.phrase.pads++),this.prev=a,this.path.push(a)}fight(e){this.begin("boss","boss");let t=Er[e],i=this.phrase;i.boss={kind:e,strikes:0},this.reward(2.4,this.prev.lane);for(let n=0;n<3;n++){this.strikes(n&&!this.mode.length?2:1);for(let r=0;r<1+n+(n&&!this.mode.length?1:0);r++)this[t.attacks[(r+n)%t.attacks.length]](2);for(let r=0;r<4;r++)this.hop(this.step(1,r?1:0),.7),this.orb(this.prev.end,Dt(this.prev.lane),.95,!1,!0),(!this.mode.length||this.prev.end<this.mode.length-20)&&i.boss.strikes++}i.boss.hp=Math.max(1,Math.ceil(i.boss.strikes*.7)),this.end()}strikes(e){for(let t=0;t<e;t++){let i=this.prev.lane,n=i===0?1:i===4?3:i+(this.rng.chance(.5)?1:-1),r=Array(5).fill(".");r[i]="S";let a=i+(i-n);this.d>.45&&a>=0&&a<5&&this.rng.chance(.45)&&(r[a]="S"),this.row(r,n,{scale:1.2})}}rollers(e){for(let t=0;t<e;t++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.8),i,"R");if(this.d>.4)for(let r=0;r<5;r++)r!==i&&n[r]==="."&&this.rng.chance(.3)&&(n[r]="B");this.row(n,i,{scale:1.05})}}pendulums(e){for(let t=0;t<e;t++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.4),i,"W");this.row(n,i,{scale:1.15})}}lasers(e){for(let t=0;t<e;t++){let i=this.step(1);t%2&&this.d>.2?this.row(this.cells(this.density(),i),i):this.row(this.fillWith(this.cells(Math.floor(this.d*2.5),i),"Z"),i,{scale:1.05})}}rush(){let e=9+Math.round(this.d*4),t=this.prev.lane<2?1:-1;for(let i=0;i<e;i++)(this.prev.lane+t<0||this.prev.lane+t>=5)&&(t=-t,this.orb(this.prev.end+this.v*.2,Dt(this.prev.lane),1.6,!0)),this.hop(this.prev.lane+t,.62,2)}boost(){let e=7+Math.round(this.d*3);for(let t=0;t<e;t++)this.hop(this.step(1,1),.72,1,!0)}corkscrew(){let e=this.phrase,t=8+Math.round(this.d*3);this.hop(this.prev.lane,.5),e.twist={a:this.prev.end,b:0,turns:this.rng.chance(.5)?1:-1};let i=this.prev.lane<2?1:-1;for(let n=0;n<t;n++)(this.prev.lane+i<0||this.prev.lane+i>=5)&&(i=-i,this.orb(this.prev.end+this.v*.2,Dt(this.prev.lane),1.6,!0)),this.hop(this.prev.lane+i,.55,2);e.twist.b=this.prev.end,this.hop(this.prev.lane,1.4)}hyper(){let e=this.phrase,t=(this.mode.phrases||["scatter","hurdles","needle"]).filter(i=>!["corridor","squeeze","gauntlet","slalom"].includes(i));this.vMul=gc,this.hop(this.prev.lane,.6);for(let i=0;i<2;i++)this[this.rng.pick(t)](3+Math.round(this.d*2));e.fastEnd=this.prev.end,this.hop(this.prev.lane,1.1),this.vMul=1}stampede(){let e=["rollers","pendulums","drops","crushers","movers","popups"],t=this.mode.phrases,i=e.filter(n=>!t||t.includes(n));for(let n=0;n<3;n++)this[this.rng.pick(i.length?i:["scatter","needle"])](2)}surge(){let e=2+Math.round(this.d*2),t=(this.mode.phrases||["needle","mixed","scatter"]).filter(i=>!["corridor","squeeze","gauntlet","slalom"].includes(i));for(let i=0;i<3;i++)this[this.rng.pick(t)](e)}cells(e,t,i="B"){let n=Array(5).fill("."),r=[0,1,2,3,4].filter(a=>a!==t);for(let a=0;a<e&&r.length;a++)n[r.splice(this.rng.int(0,r.length-1),1)[0]]=i;return n}fillWith(e,t){return e.map(i=>i==="."?t:i)}density(){return Math.min(4,1+Math.floor(this.d*3.2+this.rng.next()*1.4))}scatter(e){for(let t=0;t<e;t++){let i=this.step(2),n=this.cells(this.density(),i);i!==this.prev.lane&&this.rng.chance(.7)&&(n[this.prev.lane]="B"),this.row(n,i)}}bars(e,t){for(let i=0;i<e;i++){let n=this.step(1);i%2&&this.d>.12?this.row(this.cells(this.density(),n),n):this.row(this.fillWith(this.cells(Math.floor(this.d*3),n),t),n)}}hurdles(e){this.bars(e,"L")}ducks(e){this.bars(e,"H")}weave(e){let t=this.rng.chance(.5);for(let i=0;i<e;i++,t=!t){let n=this.step(this.d>.5?1:0);this.row(this.fillWith(this.cells(this.d>.4?2:0,n),t?"L":"H"),n)}}needle(e){for(let t=0;t<e;t++){let i=this.step(2,1);this.row(this.cells(4,i),i)}}slalom(e){let t=this.prev.lane<2?1:this.prev.lane>2?-1:this.rng.pick([1,-1]);for(let i=0;i<e+2;i++){(this.prev.lane+t<0||this.prev.lane+t>=5)&&(t=-t);let n=this.prev.lane+t;this.row(this.cells(4,n),n,{scale:i?.66:1,orbs:!0})}}mixed(e){for(let t=0;t<e;t++){let i=this.step(2),n=[];for(let r=0;r<5;r++)n.push(this.rng.weighted(r===i?[[".",1.2],["L",1.5],["H",1.5]]:[["B",2.4+this.d*2],["L",1],["H",1],[".",1.2-this.d]]));n.every(r=>r===".")&&(n[(i+1)%5]="B"),this.row(n,i)}}movers(e){for(let t=0;t<e;t++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.8),i,"M");if(this.d>.45)for(let r=0;r<5;r++)r!==i&&n[r]==="."&&this.rng.chance(.4)&&(n[r]="B");this.d>.5&&this.rng.chance(.35)&&(n[i]=this.rng.pick(["L","H"])),this.row(n,i,{scale:1.1})}}popups(e){for(let t=0;t<e;t++){let i=this.step(2,1),n=this.cells(2+Math.floor(this.d*2),i,"P");n[this.prev.lane]="P",this.row(n,i)}}shifters(e){for(let t=0;t<e;t++){let i=this.step(1);this.row(this.fillWith(this.cells(Math.floor(this.d*2.4),i),this.rng.pick(["J","K"])),i,{scale:1.1})}}corridor(e){for(let t=0;t<Math.ceil(e/3);t++){let i=this.step(2,1),n=this.v,r=n*this.rng.range(.9,1.3),a=this.prev.end+this.gap(i,mn,1.1,r),o=this.newRow(a),l={type:"wall",y0:0,y1:2.6,len:r};for(let u=0;u<5;u++)u!==i&&this.add(Math.abs(u-i)===1?l:mc.B,a,Dt(u),.98,o);o.end=a+2,this.commit(o,i,mn,{orbs:!0});let c=this.rng.pick(["L","H"]),h=this.newRow(a+r*.55);this.add(mc[c],h.s,Dt(i),.98,h),this.commit(h,i,Tu[c],{orbs:!0}),this.prev={...this.prev,end:a+r},this.path.push({s:a+r,end:a+r,lane:i,action:mn})}}squeeze(e){for(let t=0;t<Math.ceil(e/3);t++){let i=this.clampLane(this.rng.int(1,3),2),n=Array(5).fill("."),r=[0,4,1,3,2].filter(a=>a!==i);for(let a=0;a<3;a++)n[r[a]]="B",a===2&&(n[r[3]]="B"),this.row([...n],i,{scale:.62,orbs:!0});this.row(this.rng.pick(["LLLLL","HHHHH"]),i)}}gauntlet(e){for(let t=0;t<e+1;t++)this[this.rng.pick(["needle","mixed","movers","popups","shifters","weave","pits","crushers","drops","lasers","rollers","pendulums"])](1)}pits(e){for(let t=0;t<e;t++){let i=this.step(1),n=this.cells(Math.max(0,this.density()-1),i);if(this.d>.25&&this.rng.chance(.3))this.row("GGGGG",i);else{n[i]="G";for(let r of[i-1,i+1])n[r]==="."&&this.rng.chance(.25+this.d*.4)&&(n[r]="G");this.row(n,i)}}}crushers(e){for(let t=0;t<e;t++){let i=this.step(2),n=this.cells(2+Math.floor(this.d*1.6),i,"C");this.row(n,i,{scale:1.12})}}drops(e){for(let t=0;t<e;t++){let i=this.step(2,1),n=this.cells(1+Math.floor(this.d*2.4),i,"D");n[this.prev.lane]="D",this.row(n,i,{scale:1.08})}}prune(e){let t=(i,n)=>{let r=0;for(;r<i.length&&n(i[r]);)r++;r&&i.splice(0,r)};this.obstacles.length&&this.obstacles[0].s<e&&(this.obstacles=this.obstacles.filter(i=>i.s+i.len>e)),this.orbs.length&&(this.orbs[0].s<e||this.orbs[0].got)&&(this.orbs=this.orbs.filter(i=>i.s>e&&!i.got)),t(this.pads,i=>i.s<e),t(this.pows,i=>i.s<e),t(this.rows,i=>i.passed),t(this.path,i=>i.end<e),t(this.phrases,i=>i.done)}};var Tp=1/120,vc={y0:0,y1:0,k:1},Da=(s,e,t)=>Math.max(e,Math.min(t,s)),xc=s=>Da(Math.round(s/2.2+4/2),0,4),Rr=class{constructor(e,t,i="meridian"){this.mode=e,this.world=i,this.visited=[i],this.deck=new Ca(t),this.lastDir=1,this.gen=new Pa(e,t),this.events=[],this.boss=null,this.time=0,this.dist=0,this.boost=.35,this.speed=e.v0*1.35,this.timeLeft=e.limit||0,this.p={x:0,y:0,vx:0,vy:0,lane:2,ground:!0,slide:0,slideHeld:!1,jumpBuf:0,mouse:null,h:ct.height},this.score=0,this.combo=0,this.mult=1,this.comboT=0,this.energy=e.startEnergy,this.ready=!1,this.od=0,this.odUsed=0,this.odSmash=0,this.odBlend=0,this.grace=0,this.shield=e.shield,this.shieldT=0,this.invuln=0,this.slow=0,this.pw={magnet:0,double:0,warp:0},this.hyper=!1,this.hyperK=0,this.stretch=!1,this.bubble=!1,this.warpBlend=0,this.orbStreak=0,this.orbT=0,this.alive=!0,this.over=!1,this.finished=!1,this.sector=1,this.lastHit=0,this.odTime=e.odTime||Ti.time,this.odMax=e.odMax||Ti.maxTime,this.comboTime=e.comboTime||Us,this.magnet=e.magnet||1,this.odTier=e.odTier||0,e.length?(this.legs=[...e.legs||[]],this.nextLeg()):this.nextPortal(),this.stats={orbs:0,prisms:0,bosses:0,events:0,powers:0,near:0,dodges:0,perfect:0,smashes:0,bestSmash:0,overdrives:0,hits:0,maxCombo:0,maxMult:1,worlds:1,maxSpeed:0,jumps:0,slides:0,nearStreak:0,bestNearStreak:0,cleanDist:0},this.gen.ensure(oc)}emit(e,t={}){t.type=e,this.events.push(t)}get invincible(){return this.od>0||this.grace>0}get multTotal(){return this.mult*(this.od>0?2:1)*(this.surge||this.stretch?2:1)*(this.pw.double>0?2:1)}move(e){let t=this.p,i=Da(t.lane+e,0,4);t.mouse=null,this.lastDir=e,i!==t.lane&&(t.lane=i,this.emit("lane",{dir:e}))}setMouse(e){this.p.mouse=Da(e,-1,1)*Dt(4)}jump(){this.p.jumpBuf=ct.jumpBuffer}slide(){let e=this.p;e.slideHeld=!0,e.ground||(e.vy=Math.min(e.vy,-26)),e.slide<=0&&(this.stats.slides++,this.emit("slide")),e.slide=ct.slideTime,e.jumpBuf=0}slideEnd(){this.p.slideHeld=!1}overdrive(){return!this.alive||this.over||this.energy<100||this.od>0?!1:(this.od=this.odTime,this.odUsed=this.odTime,this.odSmash=0,this.energy=0,this.ready=!1,this.grace=0,this.stats.overdrives++,this.comboT=this.comboTime,this.emit("overdrive",{tier:this.odTier}),this.odTier>=2&&this.blast(45),!0)}update(e){if(!this.alive||this.over)return;let t=Math.max(1,Math.ceil(e/Tp));for(let i=0;i<t&&this.alive&&!this.over;i++)this.step(e/t);this.gen.ensure(this.dist+oc),this.gen.prune(this.dist-16)}step(e){let t=this.mode,i=this.p,n=this.stats;this.time+=e,this.odBlend+=((this.od>0?1:0)-this.odBlend)*(1-Math.exp(-e*(this.od>0?9:2.6))),this.boost*=Math.exp(-e*1.4),this.slow*=Math.exp(-e*2.4),this.warpBlend+=((this.pw.warp>0?1:0)-this.warpBlend)*(1-Math.exp(-e*3));for(let c in this.pw)this.pw[c]>0&&(this.pw[c]-=e)<=0&&(this.pw[c]=0,this.emit("powerEnd",{kind:c}));this.hyperK+=((this.hyper?1:0)-this.hyperK)*(1-Math.exp(-e*6)),this.speed=ks(t,this.dist)*(1+(gc-1)*this.hyperK)*(1+(Ti.speed-1)*this.odBlend+this.boost)*(1-this.slow)*(1-.3*this.warpBlend);let r=this.speed*e;if(this.dist+=r,n.maxSpeed=Math.max(n.maxSpeed,ms(this.speed)),n.cleanDist=Math.max(n.cleanDist,this.dist-this.lastHit),this.score+=r*Ai.metre*this.multTotal,t.limit&&(this.timeLeft-=e)<=0){this.timeLeft=0,this.over=!0,n.bestSmash=Math.max(n.bestSmash,this.odSmash),this.emit("timeup");return}this.od>0&&(this.od-=e)<=0&&(this.od=0,this.grace=Ti.grace,n.bestSmash=Math.max(n.bestSmash,this.odSmash),this.emit("odend",{smashed:this.odSmash,tier:this.odTier}),this.odTier>=5&&(this.grace=Math.max(this.grace,.6),this.blast(80,!0))),this.grace=Math.max(0,this.grace-e),this.invuln=Math.max(0,this.invuln-e),t.regen&&this.shield<t.shield&&(this.shieldT+=e)>=t.regen&&(this.shield=t.shield,this.shieldT=0,this.emit("shield")),(this.orbT-=e)<=0&&(this.orbStreak=0),this.combo>0&&this.od<=0&&(this.comboT-=e)<=0&&this.fadeCombo();let a=i.mouse!==null,o=a?i.mouse:Dt(i.lane),l=i.x;if(i.x+=(o-i.x)*(1-Math.exp(-e*(a?ct.mouseSharpness:ct.laneSharpness)*(t.laneK||1))),a&&(i.lane=xc(i.x)),this.dist>=this.portal.s)if(!this.portal.finish)this.enterPortal();else{this.over=this.finished=!0,this.portal.s=1e12,this.emit("finish");return}i.slide>0&&(i.slide-=e,i.slideHeld&&(i.slide=Math.max(i.slide,.05))),i.jumpBuf>0&&(i.jumpBuf-=e,i.ground&&(i.vy=ct.jumpVel,i.ground=!1,i.slide=0,i.slideHeld=!1,i.jumpBuf=0,n.jumps++,this.emit("jump"))),i.ground||(i.vy-=ct.gravity*e,i.y+=i.vy*e,i.y<=0&&(i.y=0,i.ground=!0,this.emit("land",{v:-i.vy}),i.vy=0)),i.h=i.slide>0?ct.slideHeight:ct.height,this.collide(l),this.alive&&(i.vx=(i.x-l)/e,this.collect(e),this.passRows())}nextLeg(){let e=this.mode,t=(e.legs||[]).length-this.legs.length;this.portal=this.legs.length?{s:this.legs.shift(),worlds:[e.route[t+1],e.route[t+1]],leg:!0,near:!1}:{s:e.length,worlds:[this.world,this.world],finish:!0}}nextPortal(){this.portal={s:zs(this.sector),worlds:this.deck.draw(this.world,this.visited),near:!1}}get portalSide(){return this.p.x<-.3?0:this.p.x>.3?1:this.lastDir<0?0:1}enterPortal(){let e=this.portalSide,t=!this.visited.includes(this.portal.worlds[e]);this.world=this.portal.worlds[e],this.sector++,t&&(this.visited.push(this.world),this.stats.worlds=this.visited.length),this.emit("portal",{world:this.world,side:e,fresh:t,n:this.sector,pts:this.addScore(t?Ai.discover:Ai.portal)}),this.addCombo(3,!0),this.mode.length?this.nextLeg():this.nextPortal()}collide(e){let t=this.p,i=this.speed;for(let n of this.gen.obstacles){let r=n.s-this.dist;if(r>i*2)break;if(!n.warned&&n.settle1&&r<n.settle1&&(n.warned=!0,this.emit("warn",{o:n,x:n.x})),n.dead||n.passed)continue;if(r+n.len<=-ct.halfLen){n.passed=!0,this.passObstacle(n);continue}if(r>i*.45)continue;let a=Tr(n,Math.max(0,r)),o=n.hw+ct.halfW;if(La(n,Math.max(0,r),vc),Math.abs(t.x-a)<o&&t.y<vc.y1-.08&&t.y+t.h>vc.y0+.04){if(r>=ct.halfLen){n.danger=this.time;continue}if(!(n.type==="pit"&&this.invincible)){if(this.invincible){this.smash(n,a);continue}if(n.type!=="wall"&&o-Math.abs(t.x-a)<ct.edgeGrace){let c=Math.sign(e-a)||Math.sign(t.x-a)||1;t.x=a+c*(o+.01),t.mouse===null&&Math.abs(Dt(t.lane)-a)<o&&(t.lane=xc(t.x+c*2.2*.45)),this.time-n.scraped<.25||(n.scraped=this.time,this.emit("scrape",{x:t.x-c*.5,side:c,edge:!0}));continue}if(n.type==="wall"&&Math.abs(e-a)>=o-.02&&r<-ct.halfLen){let c=Math.sign(e-a)||1;t.x=a+c*o,t.mouse===null&&(t.lane=xc(t.x)),this.time-n.scraped<.25||(n.scraped=this.time,this.emit("scrape",{x:t.x-c*.5,side:c}));continue}if(this.invuln>0){n.dead=!0,n.row.hit=!0,this.emit("ghost",{o:n,x:a});continue}if(this.hit(n,a),!this.alive)return}}}}passObstacle(e){if(e.row.near||e.row.hit||this.invincible)return;let t=this.p,i=this.time-e.danger,n=Math.abs(t.x-e.x)-e.hw-ct.halfW,r=n<0;if(i<(r?.17:.24)||!r&&n<.28&&e.type!=="wall"){let a=this.stats;e.row.near=!0,a.near++,a.nearStreak++,a.bestNearStreak=Math.max(a.bestNearStreak,a.nearStreak);let o=this.addScore(Ai.near*(this.mode.nearMul||1)*(1+Math.min(a.nearStreak-1,4)*.25));this.addEnergy(Xn.near*(this.mode.nearE||1)),this.addCombo(3,!0),this.emit("near",{pts:o,streak:a.nearStreak,side:r?0:Math.sign(e.x-t.x)||1,o:e})}}passRows(){for(let t of this.gen.rows){if(t.end>this.dist-ct.halfLen-.5)break;t.passed||(t.passed=!0,!t.hit&&(this.stats.dodges++,t.near||(this.stats.nearStreak=0),this.addCombo(1,!1),this.addEnergy(Xn.dodge),this.emit("dodge")))}this.surge=!1,this.hyper=!1;let e=this.mode.length;e&&!this.stretch&&this.dist>=e*.86&&(this.stretch=!0,this.emit("stretch"));for(let t of this.gen.phrases){if(t.s-this.speed*(t.boss?2.6:1.9)>this.dist)break;t.event&&(t.told||(t.told=!0,t.boss?(this.boss={...t.boss,max:t.boss.hp,name:Er[t.boss.kind].name,down:!1,ph:t},this.emit("bossIn",{boss:this.boss})):this.emit("event",{name:t.event})),this.dist>=t.s&&this.dist<t.end&&((t.event==="surge"||t.event==="hyper"||t.event==="stampede")&&(this.surge=!0),t.event==="hyper"&&this.dist<t.fastEnd&&(this.hyper=!0)))}for(let t of this.gen.phrases){if(t.end>this.dist)break;if(!t.done){if(t.done=!0,t.boss){this.boss&&!this.boss.down&&this.emit("bossEscape",{boss:this.boss}),this.boss=null;continue}if(t.event){let i=t.event==="rush"||t.event==="corkscrew"?t.got>=t.orbs*.85:t.event==="boost"?t.padGot>=t.pads-1:!t.hit;i&&(this.stats.events=(this.stats.events||0)+1),this.emit("eventEnd",{name:t.event,ok:i,pts:i?this.addScore(Ai.event):0,got:t.event==="boost"?t.padGot:t.got,of:t.event==="boost"?t.pads:t.orbs}),i&&(this.addEnergy(Xn.perfect),this.addCombo(5,!0));continue}if(!t.hit&&t.orbs>=6&&t.got>=t.orbs*.85){this.stats.perfect++;let i=this.addScore(Ai.perfect);this.addEnergy(Xn.perfect),this.addCombo(5,!0),this.emit("perfect",{pts:i})}}}}collect(e){let t=this.p,i=this.od>0,n=t.y+t.h*.6;for(let r of this.gen.orbs){let a=r.s-this.dist;if(a>46)break;if(r.got||a<-2.5)continue;if(i||r.pull>0||this.pw.magnet>0&&a<34){r.pull=Math.min(1,r.pull+e*4);let l=1-Math.exp(-e*26*r.pull*(1-Da(a/46,0,1)));r.px+=(t.x-r.px)*l,r.py+=(n-r.py)*l}let o=this.magnet;Math.abs(a)<1.3*o&&Math.abs(r.px-t.x)<(r.prism?1.3:1.15)*o&&Math.abs(r.py-n)<1.25*o&&this.take(r,i)}for(let r of this.gen.pows){let a=r.s-this.dist;if(a>3)break;r.got||a<-2||Math.abs(a)<1.5&&Math.abs(r.x-t.x)<1.5&&Math.abs(r.y-n)<1.8&&this.power(r)}for(let r of this.gen.pads){let a=r.s-this.dist;if(a>3)break;r.got||a<-2||Math.abs(a)<1.6&&Math.abs(r.x-t.x)<1.35&&t.y<1.6&&(r.got=!0,r.phrase&&r.phrase.padGot++,this.boost=Math.min(.42,this.boost+.2),this.addEnergy(Xn.prism*.4),this.addCombo(2,!0),this.emit("pad",{pts:this.addScore(Ai.pad),x:r.x}))}}power(e){e.got=!0,this.stats.powers++;let t=e.kind,i=ui[t];i.time&&(this.pw[t]=i.time),t==="barrier"&&(this.bubble=!0),t==="charge"&&(this.od>0?this.extend(2.5):(this.energy=99.9,this.addEnergy(1))),this.addCombo(3,!0),this.emit("power",{kind:t,x:e.x,pts:this.addScore(Ai.pad*2)})}take(e,t){e.got=!0,e.phrase&&e.phrase.got++,this.orbStreak++,this.orbT=.9,this.stats.orbs++,e.prism&&this.stats.prisms++,e.strike&&this.strike(t);let i=this.addScore((e.prism?Ai.prism:Ai.orb)*(t?Ti.orbValue*(this.odTier>=3?2:1):1));t?this.extend(e.prism?.8:Ti.orbExtend):this.addEnergy((e.prism?Xn.prism:Xn.orb)*(this.mode.orbE||1)),this.addCombo(e.prism?5:1,!0),this.emit("orb",{o:e,pts:i,streak:this.orbStreak,prism:e.prism,hot:t})}strike(e){let t=this.boss;!t||t.down||(t.hp=Math.max(0,t.hp-(e?2:1)),this.addScore(Ai.strike),this.emit("strike",{boss:t}),t.hp<=0&&(t.down=!0,this.stats.bosses=(this.stats.bosses||0)+1,(this.stats.bossKinds||=[]).push(t.kind),this.addEnergy(40),this.addCombo(10,!0),this.emit("bossDown",{boss:t,pts:this.addScore(Ai.boss)})))}extend(e){let t=Math.min(e,this.odMax-this.odUsed,this.odTime-this.od);t>0&&(this.od+=t,this.odUsed+=t)}blast(e,t=!1){let i=0;for(let n of this.gen.obstacles){let r=n.s-this.dist;if(r>e)break;n.dead||n.passed||n.type==="pit"||r+n.len<-1||(this.smash(n,Tr(n,Math.max(0,r)),!0),i++)}this.emit("blast",{range:e,n:i,nova:t})}smash(e,t,i=!1){let n=this.od>0||i;e.dead=!0,e.row.near=!0;let r=0;n&&(this.stats.smashes++,this.odSmash++,r=this.addScore(Ai.smash*(this.odTier>=4?2:1)),this.od>0&&this.extend(Ti.smashExtend),this.addCombo(this.odTier>=1?2:1,!0)),this.emit("smash",{o:e,x:t,pts:r,n:this.odSmash,blast:i})}hit(e,t){let i=this.mode;if(e.dead=!0,e.row.hit=!0,e.row.phrase&&(e.row.phrase.hit=!0),this.stats.nearStreak=0,i.zen){this.invuln=.5,this.slow=.18,this.emit("ghost",{o:e,x:t,zen:!0});return}if(this.bubble){this.bubble=!1,this.invuln=1.2,this.emit("bubble",{o:e,x:t});return}this.stats.hits++,this.lastHit=this.dist;let n=this.combo;if(this.setCombo(0),i.lethal&&this.shield<=0){this.alive=!1,this.stats.bestSmash=Math.max(this.stats.bestSmash,this.odSmash),this.emit("death",{o:e,x:t,lost:n});return}i.lethal&&(this.shield--,this.shieldT=0),i.hitPenalty&&(this.timeLeft=Math.max(.01,this.timeLeft-i.hitPenalty)),this.invuln=1.6,this.slow=.5,this.emit("hit",{o:e,x:t,lost:n,penalty:i.hitPenalty})}addScore(e){let t=Math.round(e*this.multTotal);return this.score+=t,t}addEnergy(e){this.od>0||(this.energy=Math.min(100,this.energy+e*(this.mode.energyMul||1)),this.energy>=100&&!this.ready&&(this.ready=!0,this.emit("ready")))}addCombo(e,t){t&&(this.comboT=this.comboTime),this.setCombo(this.combo+e)}setCombo(e){let t=this.mult,i=0;for(;i+1<ds.length&&e>=ds[i+1];)i++;this.combo=e,this.mult=i+1,this.stats.maxCombo=Math.max(this.stats.maxCombo,e),this.stats.maxMult=Math.max(this.stats.maxMult,this.mult),this.mult!==t&&this.emit("mult",{up:this.mult>t,mult:this.mult})}fadeCombo(){this.comboT=1.3,this.setCombo(this.mult>1?ds[this.mult-1]-1:0),this.emit("fade")}};var Gs=class{constructor({useOD:e=!1,err:t=0,rand:i=Math.random}={}){Object.assign(this,{useOD:e,err:t,rand:i,done:null,seen:null,miss:!1})}update(e){let t=e.dist,i=e.speed;this.useOD&&e.energy>=100&&e.overdrive();let n=e.gen.path.find(o=>o.end+ct.halfLen+.1>t);if(!n||(this.seen!==n&&(this.seen=n,this.miss=this.rand()<this.err),this.miss)||(n.lane!==e.p.lane&&e.move(Math.sign(n.lane-e.p.lane)),this.done===n))return;let r=(n.s+n.end)/2-t,a=Math.abs(e.p.x-Dt(n.lane))<1.6;n.action===Oi&&r<i*ct.jumpTime*.5&&a&&(e.jump(),this.done=n),n.action===Yn&&r<i*.2+.5&&(e.slide(),e.slideEnd(),this.done=n)}};var Ri=Math.PI*2,Mi=()=>Math.random()*2-1;function Ot(s,e,t,i=1){let n=s.sampleRate,r=Math.floor(n*e),a=s.createBuffer(i,r,n);for(let o=0;o<i;o++){let l=a.getChannelData(o),c=t(n,o),h=0;for(let d=0;d<r;d++)l[d]=c(d/n,d),h=Math.max(h,Math.abs(l[d]));let u=Math.min(r,200);for(let d=0;d<u;d++)l[r-1-d]*=d/u;if(h>0)for(let d=0;d<r;d++)l[d]/=h}return a}function nn(s){let e=0,t=0;return(i,n,r)=>{let a=2*Math.sin(Math.PI*Math.min(n,s/6.5)/s);e+=a*t;let o=i-e-r*t;return t+=a*o,{l:e,b:t,h:o}}}function Au(s){let e={};e.kick=Ot(s,.42,()=>{let r=0;return a=>{let o=46+190*Math.exp(-a*42)+60*Math.exp(-a*12);return r+=Ri*o/s.sampleRate,Math.tanh((Math.sin(r)*Math.exp(-a*7.5)+Mi()*Math.exp(-a*420)*.5)*2.6)}}),e.softkick=Ot(s,.4,()=>{let r=0;return a=>(r+=Ri*(44+80*Math.exp(-a*30))/s.sampleRate,Math.sin(r)*Math.exp(-a*9))}),e.clap=Ot(s,.36,r=>{let a=nn(r);return o=>{let l=0;for(let h of[0,.011,.023])o>=h&&(l=Math.max(l,Math.exp(-(o-h)*130)));l=Math.max(l,o>.032?Math.exp(-(o-.032)*17)*.75:0);let c=a(Mi(),1500,.55);return Math.tanh((c.b+c.h*.25)*l*2.4)}},2),e.snare=Ot(s,.28,r=>{let a=nn(r),o=0;return l=>(o+=Ri*(185+120*Math.exp(-l*50))/r,Math.tanh(Math.sin(o)*Math.exp(-l*24)*.9+a(Mi(),3800,.8).h*Math.exp(-l*19)*.8))});let t=(r,a)=>{let o=nn(r),l=[3120,4170,5320,6410,7730,8890];return c=>{let h=0;for(let u of l)h+=Math.sign(Math.sin(Ri*u*c));return o(h*.12+Mi()*.75,7200,.7).h*Math.exp(-c*a)}};e.hat=Ot(s,.09,r=>t(r,62)),e.openhat=Ot(s,.3,r=>t(r,13)),e.crash=Ot(s,1.9,r=>t(r,2.3),2),e.bell=Ot(s,.42,r=>{let a=nn(r),o=nn(r);return l=>{let c=Math.sign(Math.sin(Ri*554.4*l))+Math.sign(Math.sin(Ri*831.6*1.003*l))*.8,h=a(c,1650,.5),u=o(c,900,.8);return Math.tanh((h.b*.9+u.b*.55)*(Math.exp(-l*40)*1.1+Math.exp(-l*9)*.75)*1.7)}}),e.impact=Ot(s,1.7,r=>{let a=nn(r),o=0;return l=>(o+=Ri*(28+95*Math.exp(-l*7))/r,Math.tanh(Math.sin(o)*Math.exp(-l*2.4)*2.2+a(Mi(),300+5200*Math.exp(-l*9),.9).l*Math.exp(-l*5)*1.6))},2),e.crunch=Ot(s,.5,r=>{let a=nn(r),o=0;return(l,c)=>(c%Math.floor(3+l*70)===0&&(o=Mi()),Math.tanh(a(o,900+4200*Math.exp(-l*14),.7).l*Math.exp(-l*9)*3.2))},2),e.glass=Ot(s,.55,r=>{let a=nn(r),o=Array.from({length:11},()=>[1900+Math.random()*6200,Math.random()*.07,14+Math.random()*26]);return l=>{let c=0;for(let[h,u,d]of o)l>u&&(c+=Math.sin(Ri*h*(l-u))*Math.exp(-(l-u)*d)*.22);return c+a(Mi(),4600,.9).h*Math.exp(-l*34)*.55}},2),e.whoosh=Ot(s,.42,r=>{let a=nn(r);return o=>{let l=o/.42,c=Math.sin(Math.PI*Math.pow(l,.55))**2;return a(Mi(),380+3400*Math.sin(Math.PI*Math.pow(l,.6)),.42).b*c}}),e.riser=Ot(s,1.1,r=>{let a=nn(r);return o=>a(Mi(),300+7e3*(o/1.1)**2,.35).b*(o/1.1)**2},2),e.tom=Ot(s,.36,()=>{let r=0;return a=>(r+=Ri*(118+95*Math.exp(-a*26))/s.sampleRate,Math.tanh(Math.sin(r)*Math.exp(-a*12)*1.5+Mi()*Math.exp(-a*260)*.5))}),e.rim=Ot(s,.09,()=>r=>(Math.sin(Ri*1720*r)+Math.sin(Ri*2310*r)*.6)*Math.exp(-r*85)+Mi()*Math.exp(-r*500)*.4);let i=r=>()=>{let a=0;return(o,l)=>(l%r===0&&(a=Mi()>0?1:-1),a)};e.chipnoise=Ot(s,.2,()=>{let r=i(5)();return(a,o)=>r(a,o)*Math.exp(-a*20)}),e.chiphat=Ot(s,.05,()=>{let r=i(2)();return(a,o)=>r(a,o)*Math.exp(-a*75)}),e.marimba=Ot(s,.8,()=>r=>Math.sin(Ri*440*r)*Math.exp(-r*7)+Math.sin(Ri*1760*r)*Math.exp(-r*26)*.4+Math.sin(Ri*4350*r)*Math.exp(-r*70)*.16);let n=(r,a,o,l)=>{let c=Math.round(r/a),h=new Float32Array(c),u=0;for(let f=0;f<c;f++)u+=(Mi()-u)*l,h[f]=u;let d=0;return()=>{let f=h[d],m=h[(d+1)%c];return h[d]=(f+m)*.5*o,d=(d+1)%c,f}};return e.oud=Ot(s,1.1,r=>{let a=n(r,220,.994,.55),o=n(r,220.9,.994,.45);return l=>Math.tanh((a()+o())*1.5)*Math.exp(-l*1.6)}),e.chug=Ot(s,.3,r=>{let a=n(r,82.41,.975,.8),o=n(r,123.6,.975,.8),l=n(r,164.8,.97,.7),c=nn(r);return h=>c(Math.tanh((a()+o()+l()*.7)*9),2700,.9).l*Math.exp(-h*7)}),e.noise=Ot(s,2,()=>()=>Mi()),e}function Ru(s,e=1.9){let t=Math.floor(s.sampleRate*e),i=s.createBuffer(2,t,s.sampleRate);for(let n=0;n<2;n++){let r=i.getChannelData(n),a=0;for(let o=0;o<t;o++){let l=o/t;a+=(Mi()-a)*(.75-.55*l),r[o]=a*(1-l)**2.6*(o<600?o/600:1)}}return i}function _c(s,e){let t=s.createWaveShaper(),i=new Float32Array(1025);for(let n=0;n<1025;n++){let r=n/512-1;i[n]=Math.tanh(r*e+.08*r*r*e)}return t.curve=i,t.oversample="2x",t}var Kn=s=>440*2**((s-69)/12);var Zn="9...9...9...9...",gn="....9.......9...",Cu={coast:{name:"GOLDEN HOUR LOOP",key:33,bpm:122,lead:2.1,gain:1,scale:[0,3,5,7,10],drums:{k:Zn,s:gn,h:"5.7.5.7.5.7.5.75",o:"..6...6...6...6.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,null,0,0,12,null,0,null,0,null,0,0,12,null,0,10,0,null,0,0,12,null,0,null,0,null,0,0,12,null,7,10],hookVoice:"supersaw",hooks:{A:[12,null,null,null,null,null,10,null,7,null,null,null,3,null,5,null,7,null,null,null,null,null,5,null,3,null,null,null,2,null,3,null],B:[15,null,null,14,null,null,12,null,null,null,10,null,12,null,null,null,7,null,null,10,null,null,12,null,null,null,14,null,10,null,null,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:.9,arpVoice:"pluck",arp:[0,1,2,3,2,1,0,2]},reef:{name:"BLUE HOUR ROLLERS",key:29,bpm:172,push:.4,lead:.95,gain:1,scale:[0,3,5,7,10],drums:{k:"9.........8.....",s:gn,h:"7.5.6.5.7.5.6.57",p:".......3.2.....3",od:{k:"9.....7...8....."}},snare:"snare",perc:"rim",bassVoice:"reese",bassLen:5,bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,3,null,0,null,null,null,null,null,0,null,null,null,-5,null,null,null,-2,null],hookVoice:"keys",hooks:{A:[14,null,null,null,12,null,null,10,null,null,7,null,null,null,null,null,10,null,null,null,7,null,null,5,null,null,3,null,null,null,null,null],B:[7,null,null,10,null,null,14,null,null,null,null,null,15,null,14,null,10,null,null,7,null,null,12,null,null,null,null,null,null,null,10,null]},chords:[[0,"m9"],[-4,"M9"],[-2,"M"],[-5,"m9"]],pad:1.2,arpVoice:"soft",arp:[2,0,3,1]},dune:{name:"SERPENT ROAD",key:30,bpm:144,lead:1.75,gain:1,scale:[0,1,4,5,7],drums:{k:"9.....7...8.....",s:"........9.......",h:"7.5.7.5.7.5575.5",p:"8..55.6.8.5.6.55",od:{k:"9..9..7...8..9.."}},snare:"clap",perc:"tom",bassVoice:"808",bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,null,null,0,null,null,null,null,null,1,null,null,null,0,null,null,null,4,null],hookVoice:"oud",hooks:{A:[12,null,13,12,null,null,10,null,8,null,7,null,5,4,null,null,5,null,7,null,8,7,5,null,4,null,1,null,0,null,null,null],B:[0,null,4,null,5,null,7,null,8,7,8,null,10,null,8,null,7,null,null,8,7,5,4,null,5,4,1,null,0,null,null,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[0,"5"]],pad:.7,arpVoice:"oud",arp:[0,1,2,1]},frost:{name:"NORTHERN ENGINE",key:30,bpm:138,lead:2.4,gain:1,scale:[0,3,5,7,10],drums:{k:Zn,s:gn,h:"3.5.3.5.3.5.3.5.",o:"..8...8...8...8."},snare:"clap",bassVoice:"saw",bass:[null,null,0,0,null,null,0,0,null,null,0,0,null,null,0,12,null,null,0,0,null,null,0,0,null,null,0,0,null,null,12,0],hookVoice:"supersaw",hooks:{A:[7,null,null,7,null,null,10,null,null,12,null,null,10,null,7,null,8,null,null,8,null,null,7,null,null,5,null,null,3,null,5,null],B:[12,null,null,12,null,null,14,null,null,15,null,null,14,null,12,null,10,null,null,10,null,null,12,null,null,7,null,null,8,null,10,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:1.1,arpVoice:"pluck",arp:[0,2,3,1,2,3,0,3]},candy:{name:"LEVEL SUGAR",key:36,bpm:156,lead:2.7,gain:.9,scale:[0,2,4,7,9],drums:{k:"9...9...9...9.7.",s:gn,h:"6.4.6.4.6.4.6.44",od:{k:"9.9.9.9.9.9.9.9."}},snare:"chipnoise",hat:"chiphat",bassVoice:"pulse",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,7,0,null,12,null,0,null,12,null,0,null,12,null,7,null,12,null],hookVoice:"chip",hooks:{A:[12,null,16,null,19,null,16,null,21,null,19,null,16,14,12,null,14,null,17,null,21,null,17,null,19,null,17,16,14,null,null,null],B:[24,null,23,null,19,null,16,null,21,null,null,19,null,null,16,null,17,null,21,null,24,null,21,null,23,null,21,19,17,null,14,null]},chords:[[0,"M"],[-5,"M"],[-3,"m"],[5,"M"]],arpVoice:"chip",arp:[0,1,2,3],arpMin:0},haunt:{name:"MIDNIGHT MANSION",key:31,bpm:124,swing:.34,lead:1.8,gain:1,scale:[0,3,5,7,11],drums:{k:Zn,s:"....8.......8..4",h:"7.457.457.457.45",p:"..5...5...5...5.",od:{s:"....9..5....9.55"}},snare:"snare",perc:"rim",bassVoice:"upright",bass:[0,null,null,null,7,null,null,null,3,null,null,null,7,null,null,null,0,null,null,null,7,null,null,6,5,null,null,null,7,null,10,null],hookVoice:"brass",hooks:{A:[7,null,null,6,7,null,3,null,null,null,0,null,2,3,null,null,5,null,null,4,5,null,2,null,null,null,-1,null,0,null,null,null],B:[12,null,11,12,null,null,7,null,8,null,7,8,null,null,3,null,5,null,3,5,null,null,2,null,3,null,2,-1,0,null,null,null]},chords:[[0,"m"],[5,"m"],[-5,"7"],[0,"m"]],compVoice:"organ",comp:"..7...7...7..57.",arpVoice:"organ",arp:[3,2,1,2],arpMin:.6},caldera:{name:"MOLTEN THRONE",key:28,bpm:160,lead:1.9,gain:.72,scale:[0,3,5,7,10],drums:{k:"9.7.9.779.7.9.77",s:gn,h:"8...8...8...8...",o:"....3.......3...",od:{k:"9797979797979797"}},snare:"snare",bassVoice:"pick",bass:[0,null,0,0,null,0,null,0,0,null,0,null,0,0,null,0,0,null,0,0,null,0,null,0,0,null,0,null,3,null,1,null],hookVoice:"guitar",hooks:{A:[12,null,null,null,15,null,14,null,12,null,null,null,7,null,null,null,8,null,null,null,10,null,8,null,7,null,null,null,3,null,1,null],B:[0,7,12,7,15,7,12,7,0,7,12,7,14,7,12,7,1,8,13,8,15,8,13,8,3,10,15,10,17,15,14,10]},chords:[[0,"5"],[0,"5"],[-4,"5"],[1,"5"]],compVoice:"chug",comp:"9.69.6.69.6.96.6",arpVoice:null},canopy:{name:"ROOTS OF THE SUN",key:33,bpm:126,lead:1.6,gain:1,scale:[0,3,5,7,10],drums:{k:Zn,s:"............7...",h:"4564456445644564",p:"8..6..7...6.7.5.",o:"..5...5...5...5.",od:{s:gn}},snare:"clap",perc:"tom",perc2:["rim","7..7...7..7.7..."],bassVoice:"round",bass:[0,null,null,0,null,null,0,null,null,null,7,null,null,10,null,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,3,null,null],hookVoice:"marimba",hooks:{A:[12,null,null,10,null,7,null,null,10,null,12,null,null,7,null,null,12,null,null,10,null,14,null,null,12,null,10,null,7,null,5,null],B:[0,null,7,null,12,7,null,10,null,7,null,5,7,null,3,null,0,null,7,null,12,7,null,15,null,14,null,12,10,null,7,null]},chords:[[0,"m"],[0,"m"],[5,"M"],[3,"M"]],pad:.7,arpVoice:"marimba",arp:[0,2,1,3,2]},cloud:{name:"SKY HIGH DRIFT",key:33,bpm:156,lead:2.2,gain:.95,scale:[0,3,5,7,10],drums:{k:Zn,s:gn,h:"..7...7...7...7.",o:"..5...5...5...5.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,10,12],hookVoice:"supersaw",hooks:{A:[12,null,12,null,14,null,15,null,null,null,14,null,12,null,10,null,12,null,null,null,7,null,null,null,10,null,12,null,14,null,15,null],B:[19,null,17,null,15,null,14,null,15,null,17,null,19,null,null,null,22,null,19,null,17,null,15,null,14,null,12,null,14,null,null,null]},chords:[[0,"m"],[-4,"M"],[-2,"M"],[3,"M"]],pad:.8,arpVoice:"pluck",arp:[0,1,2,3,2,1,2,3]},lunar:{name:"LOW ORBIT BOOGIE",key:29,bpm:118,lead:1.9,gain:1,scale:[0,3,5,7,10],drums:{k:Zn,s:gn,h:"5.7.5.7.5.7.5.7.",o:"..8...8...8...8.",p:"...5.....5..5...",od:{k:"9...9...9...9.9."}},snare:"clap",perc:"rim",bassVoice:"round",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,10,0,null,12,null,0,null,12,null,3,null,15,null,5,null,17,null],hookVoice:"keys",hooks:{A:[12,null,null,10,12,null,15,null,null,null,12,null,10,null,7,null,10,null,null,7,null,5,null,3,null,null,5,null,7,null,null,null],B:[15,null,15,null,17,null,15,null,12,null,null,null,10,null,12,null,15,null,15,null,19,null,17,null,15,null,12,null,10,null,null,null]},chords:[[0,"m9"],[5,"M9"],[3,"M9"],[-2,"M"]],compVoice:"stab",comp:"..7..7....7..7..",arpVoice:"soft",arp:[0,2,1,3],arpMin:.3},sakura:{name:"PETAL FREEWAY",key:34,bpm:112,lead:1.8,gain:1,scale:[0,2,4,7,9],drums:{k:"9.....7.9.......",s:gn,h:"6.5.6.5.6.5.6.56",o:"..............6.",od:{k:"9.....7.9.7....."}},snare:"snare",bassVoice:"round",bass:[0,null,null,0,null,null,7,null,12,null,null,7,null,null,5,null,0,null,null,0,null,null,7,null,9,null,null,7,null,5,4,null],hookVoice:"keys",hooks:{A:[16,null,null,14,null,null,12,null,14,null,16,null,19,null,null,null,21,null,null,19,null,null,16,null,14,null,12,null,14,null,null,null],B:[12,null,14,null,16,null,null,19,null,null,16,null,14,null,12,null,9,null,12,null,14,null,null,16,null,null,14,null,12,null,null,null]},chords:[[0,"M9"],[-3,"m9"],[5,"M9"],[7,"7"]],pad:.9,arpVoice:"pluck",arp:[0,2,1,3,2,1],arpMin:.25},rust:{name:"IRON LUNG",key:28,bpm:136,push:.3,lead:1.5,gain:.9,scale:[0,1,3,7,10],drums:{k:"9.....9.9.....7.",s:"....9..5....9...",h:"7.5.7.5.7.5.7.57",p:"...6.......6..6.",od:{k:"9..9..9.9..9..7.",s:"....9..5.5..9.55"}},snare:"snare",perc:"tom",bassVoice:"reese",bassLen:3,bass:[0,null,null,0,null,null,0,null,null,null,1,null,null,null,3,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,null,-5,null],hookVoice:"stab",hooks:{A:[12,null,null,12,null,null,13,null,null,null,12,null,10,null,null,null,7,null,null,7,null,null,8,null,null,null,7,null,3,null,null,null],B:[0,null,12,null,0,null,13,null,0,null,15,null,13,null,12,null,0,null,12,null,0,null,10,null,0,null,8,null,7,null,3,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[-2,"5"]],compVoice:"chug",comp:"9..9..9...9..9..",arpVoice:null},hexcore:{name:"REACTOR HYMN",key:28,bpm:140,lead:1.35,gain:1,scale:[0,3,5,7,10],drums:{k:Zn,s:"....6.......6...",h:"4.4.4.4.4.4.4.44",o:"..9...9...9...9.",p:"...5..5....5..5."},snare:"clap",perc:"rim",bassVoice:"rumble",bass:[null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,1,0],hookVoice:"acid",hooks:{A:[0,null,0,12,null,0,3,null,0,0,null,12,0,null,1,null,0,null,0,12,null,0,3,null,0,7,null,12,10,null,1,null],B:[12,0,null,0,15,null,0,12,null,0,0,null,13,null,0,null,12,0,null,0,15,null,0,18,null,12,0,null,13,null,1,0]},chords:[[0,"m"],[0,"m"],[1,"M"],[0,"m"]],pad:.5,arpVoice:null,compVoice:"stab",comp:"...6..6.....6..."},storm:{name:"EYE OF THE STORM",key:29,bpm:140,lead:1.5,gain:1.05,scale:[0,1,3,7,8],drums:{k:"9.........9.....",s:"........9.......",h:"6.4.6.4.6.4.6.46",p:"......5.......5.",od:{k:"9.....9...9.9...",s:"........9.....5."}},snare:"snare",perc:"rim",bassVoice:"reese",bassLen:2,bass:[0,null,0,0,null,0,null,0,0,null,null,0,12,null,0,null,0,null,0,0,null,1,null,1,0,null,null,0,13,null,12,null],hookVoice:"acid",hooks:{A:[12,null,null,null,13,null,12,null,null,null,8,null,7,null,null,null,12,null,null,null,15,null,13,null,null,null,12,null,8,null,7,null],B:[0,null,12,null,0,12,null,13,0,null,15,null,13,null,12,null,0,null,12,null,0,12,null,8,0,null,7,null,8,null,1,null]},chords:[[0,"m"],[0,"m"],[1,"M"],[-4,"M"]],pad:.6,compVoice:"stab",comp:"9.....9...9.....",arpVoice:null},savanna:{name:"RED SUN STRUT",key:31,bpm:108,swing:.2,lead:1.7,gain:1,scale:[0,3,5,7,10],drums:{k:"9.....9...9.....",s:"....8.......8...",h:"7.5.7557.5.7557.",p:"..6..6.6..6..6.6",o:"......5.......5.",od:{k:"9..9..9...9..9.."}},snare:"clap",perc:"tom",perc2:["rim","7.7..7.7.7..7..."],bassVoice:"round",bass:[0,null,null,0,null,null,7,null,10,null,12,null,10,null,7,null,0,null,null,0,null,null,5,null,7,null,10,null,7,null,3,null],hookVoice:"brass",hooks:{A:[12,null,12,null,15,null,12,null,10,null,7,null,10,null,null,null,12,null,12,null,17,null,15,null,12,null,10,null,12,null,null,null],B:[7,null,10,12,null,10,null,7,null,5,7,null,3,null,0,null,7,null,10,12,null,15,null,17,null,15,12,null,10,null,7,null]},chords:[[0,"m"],[5,"M"],[0,"m"],[-2,"M"]],compVoice:"stab",comp:"..7..7.7..7..7..",arpVoice:"marimba",arp:[0,2,1,3,2,1],arpMin:.2},vapor:{name:"FOOD COURT FOREVER",key:34,bpm:118,lead:1.8,gain:1,scale:[0,2,4,7,9],drums:{k:Zn,s:gn,h:"..7...7...7...7.",o:"..6...6...6...6.",p:"...5......5.....",od:{k:"9...9...9...9.9."}},snare:"clap",perc:"rim",bassVoice:"round",bass:[0,null,12,null,null,12,0,null,10,null,12,null,null,7,9,null,0,null,12,null,null,12,0,null,5,null,7,null,9,null,12,null],hookVoice:"keys",hooks:{A:[16,null,null,14,16,null,19,null,null,null,16,null,14,null,12,null,14,null,null,12,14,null,16,null,null,null,12,null,9,null,null,null],B:[19,null,21,null,19,null,16,null,14,null,16,null,19,null,null,null,21,null,23,null,21,null,19,null,16,null,14,null,12,null,null,null]},chords:[[0,"M9"],[-3,"m9"],[2,"m9"],[7,"7"]],compVoice:"stab",comp:"..7...7..7..7...",pad:.8,arpVoice:"pluck",arp:[0,1,2,3,2,1],arpMin:.3},swamp:{name:"GATOR GAS",key:28,bpm:104,swing:.32,lead:1.6,gain:.95,scale:[0,3,5,7,10],drums:{k:"9.....9.9.......",s:"....9.......9..5",h:"7.57.57.57.57.57",p:"..........6.....",od:{k:"9..9..9.9..9...."}},snare:"snare",perc:"tom",bassVoice:"upright",bass:[0,null,null,0,3,null,5,null,6,null,7,null,null,null,5,null,0,null,null,0,3,null,5,null,7,null,10,null,7,null,5,null],hookVoice:"guitar",hooks:{A:[12,null,null,10,12,null,15,null,12,null,10,null,7,null,null,null,10,null,null,7,10,null,12,null,10,null,7,null,5,null,3,null],B:[0,null,3,null,5,6,7,null,null,null,10,null,7,null,5,null,3,null,5,null,3,null,0,null,-2,null,0,null,null,null,null,null]},chords:[[0,"7"],[5,"7"],[0,"7"],[7,"7"]],compVoice:"chug",comp:"9..9..9.9..9..9.",arpVoice:"organ",arp:[0,1,2,3],arpMin:.6}};var B=null,Vs={meridian:{name:"DEAD STAR DRIFT",key:30,bpm:144,riffs:{A:[0,B,B,0,B,B,3,B,0,B,-2,B,0,B,B,7,0,B,B,0,B,B,5,B,3,B,2,B,-2,B,B,B],B:[7,B,7,B,B,5,B,3,B,B,5,B,3,B,2,B,0,B,0,B,B,3,B,2,B,B,-2,B,0,B,B,B],C:[12,B,B,10,B,B,7,B,8,B,7,B,5,B,3,B,5,B,B,3,B,B,2,B,3,B,2,B,0,B,-2,B]},chords:{A:[0,0,-4,-2],B:[0,3,-4,-2],C:[-4,-2,0,0]}},prism:{name:"AURORA SLIP",key:33,bpm:140,riffs:{A:[7,B,B,3,B,B,5,B,B,7,B,B,10,B,7,B,5,B,B,3,B,B,0,B,B,2,B,B,3,B,B,B],B:[0,B,B,7,B,B,12,B,B,10,B,B,7,B,5,B,3,B,B,7,B,B,10,B,B,7,B,B,5,B,2,B],C:[15,B,14,B,12,B,B,7,B,B,10,B,12,B,B,B,14,B,12,B,10,B,B,5,B,B,7,B,3,B,B,B]},chords:{A:[0,-4,3,-2],B:[-4,-2,0,3],C:[5,0,-4,-2]}},blackline:{name:"ZERO LIGHT",key:29,bpm:152,riffs:{A:[0,B,B,B,0,B,0,B,B,B,6,B,5,B,B,B,0,B,B,B,0,B,0,B,B,B,3,B,-1,B,B,B],B:[12,B,0,B,11,B,0,B,7,B,0,B,6,B,5,B,12,B,0,B,11,B,0,B,7,B,0,B,3,B,2,B],C:[0,3,B,0,B,5,B,0,B,6,B,5,B,3,B,B,0,3,B,0,B,7,B,0,B,6,B,5,B,3,2,B]},chords:{A:[0,0,0,-1],B:[0,0,-4,-5],C:[5,5,0,-1]}},...Cu},Pu=[0,3,5,7,10],Ap={m:[0,3,7,12],M:[0,4,7,12],5:[0,7,12,19],7:[0,4,7,10],m9:[0,3,10,14],M9:[0,4,11,14]},Oa=Object.fromEntries(Object.entries(Vs).map(([s,e])=>[s,e.name])),Rp="AABACCBADUCCBACA",Cp="AABACCBADUBBCCAB",gs=4,Pp={A:"x...x...x...x...",B:"x...x..x..x.x...",C:"x..x..x...x.x..x"},Ip=(s,e)=>s.map(t=>{if(t===null)return null;let i=Math.floor(t/12),n=(t%12+12)%12,r=e.findIndex(a=>a>=n);return r<0&&(r=e.length),r+1<e.length?i*12+e[r+1]:(i+1)*12+e[(r+1)%e.length]}),Lp={A:[0,3,6,10,14],B:[0,2,6,8,11,14],C:[0,3,6,8,10,13]},Ua=1024,Na=class{constructor(e,t,i,n){Object.assign(this,{ctx:e,S:t,intensity:0,od:0,style:"menu",on:!1,beats:[],step:0,nextT:0,tempo:144,speed:0}),this.song=Vs.meridian;let r=(d,f)=>{let m=e.createGain();return m.gain.value=d,m.connect(f),m};this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=900,this.filter.Q.value=.6,this.out=r(1,i),this.trim=r(1,this.out),this.filter.connect(this.trim),this.duck=r(1,this.filter),this.L={drums:r(.9,this.filter),perc:r(0,this.filter),bass:r(.6,this.duck),bell:r(0,this.duck),pad:r(.2,this.duck),arp:r(0,this.duck),lead:r(0,this.duck)},this.rev=r(.5,n);for(let d of["bell","pad","lead","arp"])this.L[d].connect(this.rev);this.clap=r(.22,n),this.L.perc.connect(this.clap),this.sub=e.createOscillator(),this.sub.type="sine",this.sub.frequency.value=46,this.saw=e.createOscillator(),this.saw.type="sawtooth",this.saw.frequency.value=46;let a=r(.22,this.bassEnv=r(0,this.drive=_c(e,3.4)));this.sub.connect(this.bassEnv),this.saw.connect(a),this.bassLP=e.createBiquadFilter(),this.bassLP.type="lowpass",this.bassLP.frequency.value=420,this.drive.connect(this.bassLP),this.bassLP.connect(this.L.bass),this.sub.start(),this.saw.start();let o=_c(e,7),l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=3600,this.amp=e.createGain(),this.amp.connect(o),o.connect(l),l.connect(r(.3,this.L.bell));let c=new Float32Array(24),h=new Float32Array(24);for(let d=1;d<24;d++)c[d]=2/(d*Math.PI)*Math.sin(d*Math.PI*.25);this.thin=e.createPeriodicWave(h,c);let u=new Float32Array(9);for(let[d,f]of[[1,1],[2,.7],[3,.45],[4,.35],[6,.2],[8,.16]])u[d]=f;this.organ=e.createPeriodicWave(new Float32Array(9),u)}setSong(e){this.song=Vs[e]||Vs.meridian}secOf(e,t){return this.boss?Math.floor(e/gs)%2?"B":"C":t[Math.floor(e/gs)%t.length]}hookC(e){return e._c||=[...Ip(e.hooks.A.slice(0,16),e.scale||Pu),...e.hooks.B.slice(16)]}get key(){return this.song.key}get scale(){return this.song.scale||Pu}travel(e){let t=this.ctx.currentTime;this.setSong(e),this.step=0,this.nextT=t+.06,this.beats.length=0,this.arrived=!0,this.bassEnv.gain.cancelScheduledValues(t),this.bassEnv.gain.setTargetAtTime(0,t,.02)}start(e,{restart:t=!0}={}){let i=this.ctx.currentTime;this.style=e,(t||!this.on)&&(this.step=0,this.nextT=i+.04,this.beats.length=0,this.arrived=!1),this.on=!0,this.out.gain.cancelScheduledValues(i),this.out.gain.setTargetAtTime(1,i,.02),this.mix(.05)}stop(e=.5){let t=this.ctx.currentTime;this.on=!1,this.filter.frequency.cancelScheduledValues(t),this.filter.frequency.setTargetAtTime(90,t,e*.35),this.out.gain.setTargetAtTime(0,t+e*.5,e*.3),this.bassEnv.gain.cancelScheduledValues(t),this.bassEnv.gain.setTargetAtTime(0,t,.08),this.sub.frequency.setTargetAtTime(20,t,.2)}muffle(e){this.muffled=e,this.mix(.08)}set(e,t,i){this.intensity=e,this.od=t,this.speed=i}mix(e=.25){let t=this.ctx.currentTime,i=this.intensity,n=this.od,r=this.L,a=(h,u)=>h.gain.setTargetAtTime(u,t,e),o=this.style,l=(h,u)=>Math.min(1,Math.max(0,(i-h)/(u-h))),c=18e3;o==="menu"?(a(r.drums,.45),a(r.perc,.5),a(r.bass,.22),a(r.bell,.42),a(r.pad,.3),a(r.arp,.1),a(r.lead,0),c=2100):o==="zen"?(a(r.drums,.4),a(r.perc,.26),a(r.bass,.2),a(r.bell,.16),a(r.pad,.75),a(r.arp,.62),a(r.lead,n*.22),c=3800+n*9e3):this.song.drums?(a(r.drums,.62),a(r.perc,.72+.2*l(0,.5)),a(r.bass,.34+n*.04),a(r.bell,.6+.1*l(0,.5)),a(r.pad,.34+.12*l(.2,.8)),a(r.arp,.3+.3*l(.1,.6)),a(r.lead,.25*l(.5,1)+n*.4),c=11e3+7e3*Math.max(l(0,.4),n)):(a(r.drums,.58+.1*l(0,.4)),a(r.perc,.55+.55*l(.03,.4)+n*.1),a(r.bass,.25+.08*l(.1,.8)+n*.04),a(r.bell,.46+.3*l(0,.35)),a(r.pad,.16+.34*l(.25,.8)+n*.14),a(r.arp,.5*l(.25,.6)+n*.16),a(r.lead,.42*l(.65,1)+n*.5),c=5200+12e3*Math.max(l(0,.3),n)),this.trim.gain.setTargetAtTime(this.song.gain||1,t,.03),this.muffled&&(c=420),a(this.rev,this.muffled?.04:.5),a(this.clap,this.muffled?.02:.22),this.filter.frequency.setTargetAtTime(c,t,e),this.bassLP.frequency.setTargetAtTime(380+500*i+900*n,t,e)}tick(e=.14){if(!this.on)return;let t=this.ctx.currentTime;for(this.nextT<t-.3&&(this.nextT=t+.02),t-(this.lastMix||0)>.1&&(this.lastMix=t,this.mix());this.nextT<t+e;)this.tempo=this.style==="zen"?this.song.drums?this.song.bpm*.86:118:this.song.bpm+(this.style==="menu"?-8:(this.speed*20+this.od*5)*(this.song.push??1)+(this.boss?6:0)),this.song.drums?this.playGenre(this.step,this.nextT):this.play(this.step,this.nextT),this.step++,this.nextT+=15/this.tempo}one(e,t,i,n,{rate:r=1,pan:a=0}={}){let o=this.ctx.createBufferSource(),l=this.ctx.createGain();if(o.buffer=e,o.playbackRate.value=r,l.gain.value=i,o.connect(l),a){let c=this.ctx.createStereoPanner();c.pan.value=a,l.connect(c),c.connect(n)}else l.connect(n);o.start(t)}tone(e,t,i,n,r,a,{cut:o=3e3,q:l=1,det:c=0,att:h=.004,sweep:u=1}={}){let d=this.ctx,f=d.createOscillator(),m=d.createGain(),x=d.createBiquadFilter();typeof e=="string"?f.type=e:f.setPeriodicWave(e),f.frequency.value=Kn(t),f.detune.value=c,x.type="lowpass",x.Q.value=l,x.frequency.setValueAtTime(o*u,i),x.frequency.exponentialRampToValueAtTime(Math.max(80,o),i+n*.6),m.gain.setValueAtTime(0,i),m.gain.linearRampToValueAtTime(r,i+h),m.gain.setTargetAtTime(0,i+n*.55,n*.2),f.connect(x),x.connect(m),m.connect(a),f.start(i),f.stop(i+n*1.6)}play(e,t){let{S:i,L:n,song:r}=this,a=this.intensity,o=this.od>.5||this.boss,l=this.style==="menu",c=this.style==="zen",h=e%16,u=Math.floor(e/16),d=l||c?"A":this.secOf(u,Rp),f=u%gs,m=15/this.tempo,x=d==="D",p=d==="U",g=x||p?"A":d;if(p){this.build(e,t,f,h,m);return}let _=r.riffs[g],S=r.chords[g][u%4],y=r.key,T=f===gs-1&&h>=8&&!l&&!c&&!o&&!x,E=u%4===3;if(x||c?h%8===0:o?h%4===0||h===14&&u%2:Pp[g][h]==="x"&&!T){this.one(c||l||x?i.softkick:i.kick,t,c?.8:.95,n.drums);let C=this.duck.gain;C.cancelScheduledValues(t),C.setValueAtTime(c?.75:.34,t),C.linearRampToValueAtTime(1,t+m*3.1),this.beats.push(t)}f===0&&h===0&&(u>0||this.arrived)&&!c&&this.one(i.crash,t,l?.15:.34,n.drums),(h===4||h===12)&&!x&&this.one(i.clap,t,c?.3:.85,n.perc),T&&this.one(i.snare,t,.3+(h-8)*.07,n.perc,{rate:1+(h-8)*.035}),u%8===7&&h===0&&!l&&!c&&this.one(i.riser,t,.2,n.drums,{rate:1.1*this.tempo/240});let w=h%2?m*.08:0;if((x?h%2===0:h%2===0||a>.25&&(h*7+u)%5<2||o)&&this.one(i.hat,t+w,(h%4===2?.34:.18)*(.85+Math.random()*.3),n.perc,{pan:h%4===1?-.3:.18,rate:.96+Math.random()*.08}),h%4===2&&(a>.15||l)&&this.one(i.openhat,t,c?.08:.22,n.perc,{rate:1.05}),a>.5&&E&&h>=12&&this.one(i.hat,t+m/2,.2,n.perc,{rate:1.1,pan:.35}),!T&&(c||x?h===0||h===10&&!x:Lp[g].includes(h)||o&&h%4===2)){let C=h===14&&u%2?12:h===10&&a>.3&&u%4===1?7:0,L=y+S+C,N=Kn(L),V=this.bassEnv.gain,A=m*(c?7:2.6);for(let k of[this.sub,this.saw])k.frequency.cancelScheduledValues(t),k.frequency.setTargetAtTime(N,t,h===0?.004:.018);V.cancelScheduledValues(t),V.setTargetAtTime(c?.5:.92,t,.004),V.setTargetAtTime(0,t+A*.6,A*.3)}let I=_[e%32];if(I!==B&&!(l&&u%4===3&&h>8)){let C=2**((y+24+I+12-73)/12);if(n.bell.gain.value>.01&&(this.one(i.bell,t,.62,n.bell,{rate:C,pan:-.06}),this.one(i.bell,t+m*3,.13,n.bell,{rate:C,pan:.5}),a>.45&&f>=gs/2&&this.one(i.bell,t,.2,n.bell,{rate:C*2,pan:.2})),o||a>.7&&!c)for(let L of[-13,0,12])this.tone("sawtooth",y+36+I,t,m*2.4,.15,n.lead,{det:L,cut:2600+a*2500,sweep:2.2,q:3})}if(h===0){let C=[0,5,-5].includes(S)?3:4,L=m*15;for(let[N,V]of[0,C,7,12].entries())for(let A of[-9,8])this.tone("sawtooth",y+24+S+V,t,L,x?.19:.085,n.pad,{det:A+N,cut:c?1300:900+a*900,att:L*.2,q:1.5})}if(a>.28||c||o||l){let C=[0,5,-5].includes(S)?3:4,L=[0,7,12,C+12,7,12,C,19][(e*3+u%2*2)%8];(c?h%2===0:(h*5+u)%8!==3)&&this.tone(c?"triangle":"square",y+36+S+L+(c?12:0),t+w,m*(c?3:1.2),c?.34:.13,n.arp,{cut:900+2600*a+(c?900:0),sweep:2,q:4})}}voice(e,t,i,n,r,a){let o=15/this.tempo,l=n*o,c=this.intensity,h=(u,d,f)=>this.one(this.S[u],i,r*f,a,{rate:2**((t-d)/12)});switch(e){case"supersaw":for(let u of[-16,-6,7,15])this.tone("sawtooth",t,i,l*1.1,r*.2,a,{det:u,cut:2600+c*3500,sweep:1.5,q:.8,att:.01});break;case"pluck":this.tone("sawtooth",t,i,o*1.5,r*.42,a,{cut:700+c*900,sweep:4.5,q:3});break;case"soft":this.tone("triangle",t,i,o*3,r*.5,a,{cut:2600});break;case"keys":this.tone("sine",t,i,o*5,r*.62,a,{cut:6e3}),this.tone("triangle",t+12,i,o*2,r*.2,a,{cut:5e3}),this.tone("sine",t+24,i,o,r*.12,a,{cut:9e3});break;case"chip":this.tone(this.thin,t,i,Math.min(l,o*1.5),r*.5,a,{cut:9e3,q:.3,att:.001});break;case"brass":for(let u of[-8,7])this.tone("sawtooth",t,i,l*.9,r*.36,a,{det:u,cut:1900,sweep:.5,q:1.4,att:.022});this.tone("square",t,i,l*.8,r*.1,a,{cut:1400,att:.02});break;case"organ":this.tone(this.organ,t,i,Math.min(l,o*2),r*.34,a,{cut:4200,q:.4});break;case"stab":for(let u of[-10,9])this.tone("sawtooth",t,i,o*1.4,r*.24,a,{det:u,cut:900,sweep:3,q:3});break;case"acid":this.tone("sawtooth",t,i,o*1.7,r*.42,a,{cut:260+c*700+420*(1+Math.sin(this.step*.11)),sweep:4.2,q:13});break;case"guitar":for(let u of[-5,4])this.tone("sawtooth",t,i,l*1.2,r*.5,this.amp,{det:u,cut:5200,q:.5});break;case"chug":h("chug",40,.5);break;case"oud":h("oud",57,.75);break;case"marimba":h("marimba",69,.85);break}}bassNote(e,t,i,n,r){let a=15/this.tempo,o=this.L.bass,l=n*a;if(e==="808"){let c=Kn(t),h=this.bassEnv.gain;for(let u of[this.sub,this.saw])u.frequency.cancelScheduledValues(i),u.frequency.setTargetAtTime(c,i,.012);h.cancelScheduledValues(i),h.setTargetAtTime(r,i,.004),h.setTargetAtTime(0,i+a*2.4,a*1.4);return}if(e==="saw")this.tone("sawtooth",t,i,a*1.1,r*.95,o,{cut:420+this.intensity*500,sweep:3,q:2}),this.tone("sine",t,i,a*1.2,r*.8,o);else if(e==="reese"){for(let c of[-18,17])this.tone("sawtooth",t+12,i,l,r*.5,o,{det:c,cut:360+this.intensity*300,q:1});this.tone("sine",t,i,l,r*1.1,o)}else e==="pulse"?this.tone("triangle",t,i,a*1.6,r*1.5,o,{cut:5e3}):e==="upright"?(this.tone("triangle",t,i,a*3.2,r*1.3,o,{cut:700,sweep:2.5}),this.tone("sine",t,i,a*3,r*.8,o)):e==="pick"?(this.tone("sawtooth",t,i,a*1.1,r*.9,o,{cut:900,sweep:2}),this.tone("sine",t,i,a*1.2,r*.6,o)):e==="round"?(this.tone("sine",t,i,a*2.6,r*1.5,o,{cut:900}),this.tone("triangle",t+12,i,a*1.2,r*.35,o,{cut:800})):e==="rumble"&&(this.tone("sine",t,i,a,r*1.2,o,{cut:300}),this.tone("sawtooth",t,i,a*.9,r*.4,o,{cut:240,q:2}))}playGenre(e,t){let{S:i,L:n,song:r}=this,a=this.intensity,o=this.od>.5||this.boss,l=this.style==="menu",c=this.style==="zen",h=e%16,u=Math.floor(e/16),d=15/this.tempo,f=t+(h%2?d*(r.swing||0):0),m=r.key,x=l||c?"A":this.secOf(u,Cp),p=x==="D";if(x==="U"){this.build(e,t,u%gs,h,d,r);return}let g=o&&r.drums.od?{...r.drums,...r.drums.od}:r.drums,_=A=>A&&A[h]!=="."?+A[h]/9:0,S=(A,k)=>{let q=1;for(;q<8&&A[(k+q)%32]===null;)q++;return q},y=u%4===3&&h>=12&&!l&&!c,T=p?0:_(g.k);if(T&&!(c&&h%8)&&(this.one(c||l?i.softkick:i.kick,f,.95*T,n.drums),h%4===0&&this.beats.push(f),T>.8)){let A=this.duck.gain;A.cancelScheduledValues(f),A.setValueAtTime(c?.8:.45,f),A.linearRampToValueAtTime(1,f+d*2.8)}h===0&&u%8===0&&(u||this.arrived)&&!c&&this.one(i.crash,f,l?.12:.32,n.drums);let E=p?0:_(g.s);y&&!p&&(E=Math.max(E,.4+(h-12)*.12)),E&&this.one(i[r.snare],f,E*(c?.35:.85),n.perc),(E=_(g.h)*(p?h%4===2?.7:0:1))&&this.one(i[r.hat||"hat"],f,E*.42*(.88+Math.random()*.24),n.perc,{pan:h%4===1?-.3:.2,rate:.96+Math.random()*.08}),(E=_(g.o))&&!p&&this.one(i.openhat,f,E*.3,n.perc,{rate:1.05}),(E=_(g.p))&&r.perc&&!p&&this.one(i[r.perc],f,E*.62,n.perc,{rate:[1,1.34,.89,1.12][(h*5+u)%4],pan:Math.sin(h*2.1)*.5}),r.perc2&&!p&&(E=_(r.perc2[1]))&&this.one(i[r.perc2[0]],f,E*.36,n.perc,{pan:.35});let[v,w]=r.chords[x==="C"?(u+2)%4:u%4],I=Ap[w],C=e%32,L=x==="B"?r.hooks.B:x==="C"?this.hookC(r):r.hooks.A,N=p?h===0?0:null:r.bass[C];if(N!==null&&!(c&&h%4)&&this.bassNote(r.bassVoice,m+v+N,f,r.bassLen||S(r.bass,C),.6),h===0&&(r.pad||c||p))for(let[A,k]of I.entries())for(let q of[-9,8])this.tone("sawtooth",m+24+v+k,f,d*15,.14*(r.pad||.8)*(p?1.6:1),n.pad,{det:q+A,cut:1e3+a*1200,att:d*2.5,q:.9});if(r.comp&&!p&&(E=_(r.comp))&&!(c&&h%4))if(r.compVoice==="chug")this.voice("chug",m+12+v,f,1,E*(l?.5:1),n.pad);else for(let A of I.slice(0,3))this.voice(r.compVoice,m+24+v+A,f,1,E*.62,n.pad);let V=L[C];if(V!==null){let A=m+24+V+(r.key<33?12:0)+(p?12:0),k=S(L,C);if(p){this.voice("soft",A,f,k,.5*r.lead,n.bell),this.voice("soft",A,f+d*6,k,.16*r.lead,n.bell);return}if(this.voice(r.hookVoice,A,f,k,.62*r.lead,n.bell),r.hookVoice!=="guitar"&&this.voice(r.hookVoice,A,f+d*3,Math.min(k,2),.13*r.lead,n.bell),o||a>.7)for(let q of[-12,11])this.tone("sawtooth",A+12,f,d*Math.min(k,3),.11,n.lead,{det:q,cut:2600+a*2500,sweep:2,q:2})}if(r.arpVoice&&(a>(r.arpMin??.08)||c||l)&&!(c&&h%2)){let A=I[r.arp[e%r.arp.length]];this.voice(r.arpVoice,m+36+v+A,f,1,h%4===0?.85:.62,n.arp)}}build(e,t,i,n,r,a=null){let{S:o,L:l}=this,c=this.song.key,h=a?a.chords[0][0]:this.song.chords.A[0];if(i===gs-1&&n>=14)return;i===0&&n===0&&this.one(o.riser,t,.3,l.drums,{rate:.95*this.tempo/240}),n%(i<2?4:2)===0&&(this.one(o.kick,t,.8,l.drums),this.beats.push(t));let u=[4,2,1,1][i],d=i*16+n;if(n%u===0&&this.one(o[a?.snare||"snare"],t,.22+d/64*.6,l.perc,{rate:1+d/64*.25}),n%2===0&&this.tone("sawtooth",c+12+h,t,r*1.2,.2+i*.05,l.bass,{cut:300+d*30,q:3}),n===0)for(let f of[0,7,12])this.tone("sawtooth",c+24+h+f,t,r*15,.06,l.pad,{cut:600+i*900,att:r*6,q:2})}pulse(){let e=this.ctx.currentTime;for(;this.beats.length>1&&this.beats[1]<=e;)this.beats.shift();let t=this.beats[0];return t!==void 0&&t<=e?Math.exp(-(e-t)*7.5):0}};var je=(s,e,t,i,n,r=null)=>({id:s,name:e,desc:t,goal:i,value:n,reward:r}),vs=[je("ignition","IGNITION","Activate OVERDRIVE",1,s=>s.overdrives,["trail","helix"]),je("warm","WARMED UP","Reach a x3 multiplier",3,s=>s.maxMult,["orb","shard"]),je("close","TOO CLOSE","5 near misses in one run",5,s=>s.near,["fx","shards"]),je("escape","ESCAPE VELOCITY","Travel 1,500 m in one run",1500,s=>s.dist,["env","hexcore"]),je("clean","CLEAN LINE","4 perfect sequences in one run",4,s=>s.perfect,["orb","halo"]),je("wreck","WRECKING LIGHT","Smash 12 hazards in one OVERDRIVE",12,s=>s.bestSmash,["od","fracture"]),je("overclock","OVERCLOCKED","Reach a x6 multiplier",6,s=>s.maxMult,["trail","ribbon"]),je("horizon","EVENT HORIZON","Travel 4,000 m in one run",4e3,s=>s.dist,["env","prism"]),je("razor","RAZOR","15 near misses in one run",15,s=>s.near,["trail","pulse"]),je("wish","DEATH WISH","4 near misses back to back",4,s=>s.bestNearStreak,["fx","rings"]),je("chain","CHAIN REACTION","4 OVERDRIVES in one run",4,s=>s.overdrives,["od","singularity"]),je("untouched","UNTOUCHED","3,000 m without taking a hit",3e3,s=>s.mode==="zen"?0:s.cleanDist,["trail","spectrum"]),je("seven","SEVEN FIGURES","Score 1,000,000 in Classic",1e6,s=>s.mode==="classic"?s.score:0,["env","blackline"]),je("clock","AGAINST THE CLOCK","Score 750,000 in Time Attack",75e4,s=>s.mode==="time"?s.score:0,["fx","pixels"]),je("flow","FLOW STATE","Collect 300 orbs in one Zen run",300,s=>s.mode==="zen"?s.orbs:0,["orb","cube"]),je("driver","DAILY DRIVER","Finish a Daily Challenge run",1,s=>s.mode==="daily"&&s.finished?1:0,["orb","delta"]),je("again","ONE MORE TIME","Beat your own Daily best on the same day",1,s=>s.mode==="daily"&&s.finished&&s.prevDaily>0&&s.score>s.prevDaily?1:0,["trail","comet"]),je("terminal","TERMINAL VELOCITY","Travel 8,000 m in one run",8e3,s=>s.dist,["od","whiteout"]),je("barrier","SOUND BARRIER","Hit 1,235 km/h",1235,s=>s.maxSpeed,["paint","chrome"]),je("cold","COLD RUN","Travel 2,500 m without OVERDRIVE",2500,s=>s.overdrives||s.mode==="zen"?0:s.dist,["paint","frost"]),je("redline","REDLINE","Reach the maximum x8 multiplier",8,s=>s.maxMult,["paint","inferno"]),je("jumper","WORLD HOPPER","Visit 4 worlds in one run",4,s=>s.worlds,["trail","prismatic"]),je("voyager","VOYAGER","Visit 8 worlds in one run",8,s=>s.worlds,["orb","star"]),je("campaign","CAMPAIGN",`Finish all ${gt.length} levels`,gt.length,(s,e)=>gt.filter((t,i)=>fn.some(n=>e.levels[i]?.[n]?.stars?.[0])).length,["paint","gold"]),je("ace","ACE","Earn all three stars on a Hard level",1,(s,e)=>Object.values(e.levels).some(t=>t.hard?.stars?.every(Boolean))?1:0,["paint","carbon"]),je("tourist","GRAND TOUR",`Race in all ${Object.keys(mt).length} worlds`,Object.keys(mt).length,(s,e)=>e.envs.length,["od","solar"]),je("slayer","GIANT SLAYER","Bring down a boss",1,s=>s.bosses||0,["paint","tiger"]),je("titan","TITAN FALL","Bring down two bosses in one run",2,s=>s.bosses||0,["paint","royal"]),je("showtime","SHOWTIME","Clear 6 events in one run",6,s=>s.events||0,["paint","sunset"]),je("powertrip","POWER TRIP","Collect 6 power-ups in one run",6,s=>s.powers||0,["paint","circuit"]),je("hunter","MONSTER HUNTER","Bring down six different bosses",6,(s,e)=>new Set([...e.bossKinds||[],...s.bossKinds||[]]).size,["paint","holo"]),je("pilot","TEST PILOT","Finish 5 levels",5,(s,e)=>gt.filter((t,i)=>fn.some(n=>e.levels[i]?.[n]?.stars?.[0])).length,["craft","dart"]),je("collector","COLLECTOR","Collect 2,000 energy in total",2e3,(s,e)=>e.totals.orbs+(s.orbs||0),["craft","manta"]),je("ironclad","IRONCLAD","Finish a level on Hard",1,(s,e)=>Object.values(e.levels).some(t=>t.hard?.stars?.[0])?1:0,["craft","bulwark"]),je("rival","RIVAL","Beat a ghost to the finish line",1,s=>s.ghostBeat?1:0,["craft","phantom"]),je("remixer","REMIXER","Clear 5 Remix levels in a row",5,(s,e)=>Math.max(e.remix?.best||0,s.remixStreak||0),["craft","comet"]),je("ironweek","IRON WEEK","Earn gold in a Weekly Gauntlet",1,(s,e)=>e.weeklyGold||s.mode==="weekly"&&s.medals>=3?1:0,["paint","aurora"])],Cn={stock:["STOCK","Dark hull, lit in your world's colours","#10131c","#19e3ff","#ff2f9a",-1],crimson:["CRIMSON","Race red with white stripes","#d1122f","#ffffff","#2a0309",1],cobalt:["COBALT","Deep blue, ice-blue stripes","#1c4fe6","#4ff3ff","#070d26",1],volt:["VOLT","Hazard yellow, hot pink lines","#ffd21a","#ff2a7a","#1a1404",1],toxic:["TOXIC","Acid green and violet","#4dff3a","#b000ff","#06160a",1],pearl:["PEARL","Gloss white, magenta trim","#eef1f8","#ff3fa8","#9aa3b8",0],ember:["EMBER","Burnt orange over gunmetal","#ff6a14","#ffe08a","#22252c",1],chrome:["CHROME","Polished mirror finish","#cfd8e6","#19e3ff","#2b3240",4],frost:["FROST","Glacier fade, nose to tail","#e9fbff","#7fe6ff","#2a7dff",2],inferno:["INFERNO","Yellow-hot nose, red-hot tail","#ffd23a","#ffffff","#ff1a1a",2],gold:["GOLD","Solid gold, no compromise","#ffb81f","#ffffff","#5a3a00",4],carbon:["CARBON","Woven carbon, red pinstripe","#16181d","#ff2a2a","#0a0b0e",7],tiger:["TIGER","Orange and black stripes","#ff7a12","#ffe36a","#0d0806",5],royal:["ROYAL","Purple with gold trim","#6a1cff","#ffc93a","#1a0640",1],sunset:["SUNSET","Pink to orange fade","#ff3fa8","#fff1a8","#ff9a1a",2],circuit:["CIRCUIT","Black, with live circuitry","#0b0d13","#2bff9a","#0b0d13",6],holo:["HOLO","Shifts through every colour","#ffffff","#ffffff","#ffffff",3],aurora:["AURORA","Northern lights, green to violet","#2bff9a","#ffffff","#7a35ff",2]},Ci={paint:{name:"PAINT",items:Object.fromEntries(Object.entries(Cn).map(([s,e])=>[s,[e[0],e[1]]]))},craft:{name:"CRAFT",items:Object.fromEntries(Object.entries(hc).map(([s,e])=>[s,[e.name,e.desc]]))},env:{name:"WORLD",items:Object.fromEntries(Object.values(mt).map(s=>[s.id,[s.name,s.desc]]))},trail:{name:"TRAIL",items:{ion:["ION","Twin engine wash"],helix:["HELIX","Two strands, one path"],ribbon:["RIBBON","A wide sheet of light"],pulse:["PULSE","Chevrons off each wingtip"],spectrum:["SPECTRUM","Four-line light staff"],comet:["COMET","Burning triple plume"],prismatic:["PRISMATIC","Every colour at once"]}},fx:{name:"IMPACT FX",items:{sparks:["SPARKS","Hot streaks"],shards:["SHARDS","Broken glass"],rings:["RINGS","Sonic ripples"],pixels:["PIXELS","Voxel scatter"]}},orb:{name:"ENERGY",items:{orb:["ORB","Standard issue"],shard:["SHARD","Cut crystal"],halo:["HALO","Hex rings"],cube:["CUBE","Perfect solids"],delta:["DELTA","Tetrahedra"],star:["STAR","Spiked sparks"]}},od:{name:"OVERDRIVE",items:{hyperlight:["HYPERLIGHT","Everything turns to light"],fracture:["FRACTURE","Reality splinters at the edges"],singularity:["SINGULARITY","Space bends around you"],whiteout:["WHITEOUT","Colour itself burns away"],solar:["SOLAR","Ride the flare"]}}},Iu={};for(let s of vs)s.reward&&(Iu[s.reward.join(":")]=s);var Cr=(s,e)=>Iu[`${s}:${e}`]||null,Fa=class{constructor(e){this.save=e}get d(){return this.save.data}viaPortal(e,t){return e==="env"&&t!=="meridian"&&!Cr(e,t)}has(e,t){if(this.viaPortal(e,t))return this.d.envs.includes(t);let i=Cr(e,t);return!i||!!this.d.ach[i.id]}isNew(e,t){return(!!Cr(e,t)||this.viaPortal(e,t))&&this.has(e,t)&&!this.d.seen.includes(`${e}:${t}`)}get newCount(){let e=0;for(let t in Ci)for(let i in Ci[t].items)this.isNew(t,i)&&e++;return e}markSeen(e){for(let t in Ci[e].items)this.isNew(e,t)&&this.d.seen.push(`${e}:${t}`)}snapshot(e,t,i=!1){let n=e.stats,r=this.d.daily[Rn()];return{...n,medals:e.mode.id==="weekly"?cc(e.dist):0,bestSmash:Math.max(n.bestSmash,e.odSmash),score:Math.floor(e.score),dist:e.dist,time:e.time,mode:e.mode.id,diff:e.mode.diff,env:t,route:e.visited,finished:i,prevDaily:r?r.score:0}}check(e){let t=[];for(let i of vs)!this.d.ach[i.id]&&i.value(e,this.d)>=i.goal&&(this.d.ach[i.id]=new Date().toISOString(),t.push(i));return t.length&&this.save.write(),t}next(e){let t=null;for(let i of vs){if(this.d.ach[i.id])continue;let n=Math.min(1,i.value(e,this.d)/i.goal);(!t||n>t.pct)&&(t={a:i,pct:n,value:Math.min(i.goal,i.value(e,this.d))})}return t}commit(e){let t=this.d,i=t.totals,n=ps(e.mode,e.diff),r=t.best[n]||{score:0,dist:0,time:0,combo:0,speed:0};i.runs++,i.time+=e.time;for(let h of["dist","orbs","prisms","near","perfect","smashes","overdrives","hits","score"])i[h]+=e[h];for(let h of["maxCombo","maxMult","maxSpeed","bestSmash","bestNearStreak"])i[h]=Math.max(i[h],e[h]);let a=e.score>r.score,o=r.score;if(e.mode==="daily"){let h=Rn(),u=t.daily[h]||{score:0,dist:0,runs:0};o=u.score,a=e.score>u.score,t.daily[h]={score:Math.max(u.score,e.score),dist:Math.max(u.dist,e.dist),runs:u.runs+1};let d=Object.keys(t.daily).sort();for(;d.length>60;)delete t.daily[d.shift()]}let l=0,c=0;if(e.mode==="weekly"){let h=$n(),u=t.weekly[h]||{score:0,dist:0,runs:0,medals:0};l=cc(e.dist),o=u.score,a=e.score>u.score,c=Fs.slice(u.medals,l).reduce((f,m)=>f+m,0),t.weekly[h]={score:Math.max(u.score,e.score),dist:Math.max(u.dist,e.dist),runs:u.runs+1,medals:Math.max(u.medals,l)},l>=3&&(t.weeklyGold=!0);let d=Object.keys(t.weekly).sort();for(;d.length>26;)delete t.weekly[d.shift()]}return e.mode==="level"||e.mode==="remix"?(this.save.write(),{isBest:!1,previous:0}):(t.best[n]={score:Math.max(r.score,e.score),dist:Math.max(r.dist,e.dist),time:Math.max(r.time,e.time),combo:Math.max(r.combo,e.maxCombo),speed:Math.max(r.speed,e.maxSpeed)},this.save.write(),{isBest:a,previous:o,medals:l,medalFlux:c})}commitLevel(e,{i:t,diff:i},n){this.commit(e);let r=this.d.levels[t]||={},a=r[i]||{stars:[!1,!1,!1],score:0},o=n.finished,l=[o,o&&n.stats.orbs>=n.gen.orbTotal*xu,o&&n.stats.hits===0],c=a.stars.map((u,d)=>u||l[d]),h=c.filter(Boolean).length-a.stars.filter(Boolean).length;return r[i]={stars:c,score:o?Math.max(a.score,e.score):a.score},this.save.write(),{i:t,diff:i,got:l,stars:c,isBest:o&&e.score>a.score,previous:a.score,bonus:h*150*(1+fn.indexOf(i)),next:o&&t+1<gt.length?t+1:null}}levelBest(e,t){return{score:this.d.levels[e]?.[t]?.score||0,dist:0}}levelOpen(e){return e===0||fn.some(t=>this.d.levels[e-1]?.[t]?.stars?.[0])}nextLevel(e){let t=gt.findIndex((i,n)=>this.levelOpen(n)&&!this.d.levels[n]?.[e]?.stars?.[0]);return t>=0?t:gt.length-1}levelsDone(){return gt.filter((e,t)=>fn.some(i=>this.d.levels[t]?.[i]?.stars?.[0])).length}starCount(){let e=0;for(let t in this.d.levels)for(let i in this.d.levels[t])e+=this.d.levels[t][i].stars.filter(Boolean).length;return e}bestFor(e){return e==="daily"?this.d.daily[Rn()]||{score:0,dist:0,runs:0}:e==="weekly"?this.d.weekly[$n()]||{score:0,dist:0,runs:0,medals:0}:this.d.best[e]||{score:0,dist:0}}};var Qu=0,$c=1,ed=2;var Jr=1,td=2,ur=3,Di=0,qt=1,dt=2,Rs=0,dr=1,kn=2,Yc=3,Kc=4,id=5;var Cs=100,nd=101,sd=102,rd=103,ad=104,od=200,ld=201,cd=202,hd=203,Zc=204,Jc=205,ud=206,dd=207,fd=208,pd=209,md=210,gd=211,vd=212,xd=213,_d=214,ao=0,oo=1,lo=2,sr=3,co=4,ho=5,uo=6,fo=7,jc=0,yd=1,bd=2,bn=0,Qc=1,eh=2,th=3,ih=4,nh=5,sh=6,rh=7;var ah=300,Ps=301,fr=302,zo=303,Ho=304,po=1e3,xn=1001,mo=1002,Qt=1003,Md=1004;var jr=1005;var ei=1006,Go=1007;var Bn=1008;var zi=1009,oh=1010,lh=1011,pr=1012,Vo=1013,ln=1014,cn=1015,Hi=1016,Wo=1017,qo=1018,Is=1020,ch=35902,hh=35899,uh=1021,dh=1022,hn=1023,Un=1026,zn=1027,fh=1028,Xo=1029,os=1030,$o=1031;var Yo=1033,Qr=33776,ea=33777,ta=33778,ia=33779,Ko=35840,Zo=35841,Jo=35842,jo=35843,Qo=36196,el=37492,tl=37496,il=37488,nl=37489,na=37490,sl=37491,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,vl=37820,xl=37821,_l=36492,yl=36494,bl=36495,Ml=36283,Sl=36284,sa=36285,wl=36286;var Or=2300,go=2301,so=2302,Hc=2303,Gc=2400,Vc=2401,Wc=2402;var Sd=3200;var ph=0,wd=1,Hn="",ki="srgb",Ms="srgb-linear",Ur="linear",ut="srgb";var ro=7680;var Ed=519,Td=512,Ad=513,Rd=514,mh=515,Cd=516,Pd=517,gh=518,vh=519,Id=35044,Ls=35048;var xh="300 es",Ji=2e3,Fr=2001;function Dp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Np(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ld(){let s=kr("canvas");return s.style.display="block",s}var Lu={},rr=null;function _h(...s){let e="THREE."+s.shift();rr?rr("log",e,...s):console.log(e,...s)}function Dd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ue(...s){s=Dd(s);let e="THREE."+s.shift();if(rr)rr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Fe(...s){s=Dd(s);let e="THREE."+s.shift();if(rr)rr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Nr(...s){let e=s.join(" ");e in Lu||(Lu[e]=!0,Ue(...s))}function Nd(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Od={[ao]:ao,[lo]:uo,[co]:co,[sr]:ho,[oo]:oo,[uo]:lo,[fo]:fo,[ho]:sr},_n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,vo=180/Math.PI;function ra(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[s&255]+di[s>>8&255]+di[s>>16&255]+di[s>>24&255]+"-"+di[e&255]+di[e>>8&255]+"-"+di[e>>16&15|64]+di[e>>24&255]+"-"+di[t&63|128]+di[t>>8&255]+"-"+di[t>>16&255]+di[t>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function Op(s,e){return(s%e+e)%e}function bc(s,e,t){return(1-t)*s+t*e}function Ud(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function yh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Up(s,e){if(e.constructor===Float32Array)return s;let t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Fp(s,e){if(e.constructor===Float32Array)return s;let t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mc=new U,Du=new Qi,ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=n[0],p=n[3],g=n[6],_=n[1],S=n[4],y=n[7],T=n[2],E=n[5],v=n[8];return r[0]=a*x+o*_+l*T,r[3]=a*p+o*S+l*E,r[6]=a*g+o*y+l*v,r[1]=c*x+h*_+u*T,r[4]=c*p+h*S+u*E,r[7]=c*g+h*y+u*v,r[2]=d*x+f*_+m*T,r[5]=d*p+f*S+m*E,r[8]=d*g+f*y+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(n*c-h*i)*x,e[2]=(o*i-n*a)*x,e[3]=d*x,e[4]=(h*t-n*l)*x,e[5]=(n*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return Nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return Nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new ke,Nu=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){let s={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(n.r=On(n.r),n.g=On(n.g),n.b=On(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(n.r=nr(n.r),n.g=nr(n.g),n.b=nr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Hn?Ur:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ms]:{primaries:e,whitePoint:i,transfer:Ur,toXYZ:Nu,fromXYZ:Ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ki},outputColorSpaceConfig:{drawingBufferColorSpace:ki}},[ki]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:Nu,fromXYZ:Ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ki}}}),s}var it=kp();function On(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ws,xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ws===void 0&&(Ws=kr("canvas")),Ws.width=e.width,Ws.height=e.height;let n=Ws.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(On(t[i]/255)*255):t[i]=On(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bp=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ra(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(wc(n[a].image)):r.push(wc(n[a]))}else r=wc(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function wc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var zp=0,Ec=new U,Pi=class s extends _n{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=xn,n=xn,r=ei,a=Bn,o=hn,l=zi,c=s.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ra(),this.name="",this.source=new ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case po:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case po:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pi.DEFAULT_IMAGE=null;Pi.DEFAULT_MAPPING=ah;Pi.DEFAULT_ANISOTROPY=1;var at=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(f+1)/2,T=(g+1)/2,E=(h+d)/4,v=(u+x)/4,w=(m+p)/4;return S>y&&S>T?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=E/i,r=v/i):y>T?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=E/n,r=w/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=v/r,n=w/r),this.set(i,n,r,t),this}let _=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_o=class extends _n{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Pi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends _o{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Br=class extends Pi{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends Pi{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,r,a,o,l,c,h,u,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,u,d,f,m,x,p)}set(e,t,i,n,r,a,o,l,c,h,u,d,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),a=1/qs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hp,e,Gp)}lookAt(e,t,i){let n=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),Jn.crossVectors(i,Ui),Jn.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),Jn.crossVectors(i,Ui)),Jn.normalize(),ka.crossVectors(Ui,Jn),n[0]=Jn.x,n[4]=ka.x,n[8]=Ui.x,n[1]=Jn.y,n[5]=ka.y,n[9]=Ui.y,n[2]=Jn.z,n[6]=ka.z,n[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],p=i[10],g=i[14],_=i[3],S=i[7],y=i[11],T=i[15],E=n[0],v=n[4],w=n[8],I=n[12],C=n[1],L=n[5],N=n[9],V=n[13],A=n[2],k=n[6],q=n[10],W=n[14],ne=n[3],$=n[7],ee=n[11],ie=n[15];return r[0]=a*E+o*C+l*A+c*ne,r[4]=a*v+o*L+l*k+c*$,r[8]=a*w+o*N+l*q+c*ee,r[12]=a*I+o*V+l*W+c*ie,r[1]=h*E+u*C+d*A+f*ne,r[5]=h*v+u*L+d*k+f*$,r[9]=h*w+u*N+d*q+f*ee,r[13]=h*I+u*V+d*W+f*ie,r[2]=m*E+x*C+p*A+g*ne,r[6]=m*v+x*L+p*k+g*$,r[10]=m*w+x*N+p*q+g*ee,r[14]=m*I+x*V+p*W+g*ie,r[3]=_*E+S*C+y*A+T*ne,r[7]=_*v+S*L+y*k+T*$,r[11]=_*w+S*N+y*q+T*ee,r[15]=_*I+S*V+y*W+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],_=l*f-c*d,S=o*f-c*u,y=o*d-l*u,T=a*f-c*h,E=a*d-l*h,v=a*u-o*h;return t*(x*_-p*S+g*y)-i*(m*_-p*T+g*E)+n*(m*S-x*T+g*v)-r*(m*y-x*E+p*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],_=t*o-i*a,S=t*l-n*a,y=t*c-r*a,T=i*l-n*o,E=i*c-r*o,v=n*c-r*l,w=h*x-u*m,I=h*p-d*m,C=h*g-f*m,L=u*p-d*x,N=u*g-f*x,V=d*g-f*p,A=_*V-S*N+y*L+T*C-E*I+v*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/A;return e[0]=(o*V-l*N+c*L)*k,e[1]=(n*N-i*V-r*L)*k,e[2]=(x*v-p*E+g*T)*k,e[3]=(d*E-u*v-f*T)*k,e[4]=(l*C-a*V-c*I)*k,e[5]=(t*V-n*C+r*I)*k,e[6]=(p*y-m*v-g*S)*k,e[7]=(h*v-d*y+f*S)*k,e[8]=(a*N-o*C+c*w)*k,e[9]=(i*C-t*N-r*w)*k,e[10]=(m*E-x*y+g*_)*k,e[11]=(u*y-h*E-f*_)*k,e[12]=(o*I-a*L-l*w)*k,e[13]=(t*L-i*I+n*w)*k,e[14]=(x*S-m*T-p*_)*k,e[15]=(h*T-u*S+d*_)*k,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,p=a*u,g=o*u,_=l*c,S=l*h,y=l*u,T=i.x,E=i.y,v=i.z;return n[0]=(1-(x+g))*T,n[1]=(f+y)*T,n[2]=(m-S)*T,n[3]=0,n[4]=(f-y)*E,n[5]=(1-(d+g))*E,n[6]=(p+_)*E,n[7]=0,n[8]=(m+S)*v,n[9]=(p-_)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=qs.set(n[0],n[1],n[2]).length(),o=qs.set(n[4],n[5],n[6]).length(),l=qs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),sn.copy(this);let c=1/a,h=1/o,u=1/l;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,t.setFromRotationMatrix(sn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,r,a,o=Ji,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Ji)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Fr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=Ji,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Ji)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Fr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},qs=new U,sn=new wt,Hp=new U(0,0,0),Gp=new U(1,1,1),Jn=new U,ka=new U,Ui=new U,Uu=new wt,Fu=new Qi,yn=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vp=0,ku=new U,Xs=new Qi,Pn=new wt,Ba=new U,Pr=new U,Wp=new U,qp=new Qi,Bu=new U(1,0,0),zu=new U(0,1,0),Hu=new U(0,0,1),Gu={type:"added"},Xp={type:"removed"},$s={type:"childadded",child:null},Tc={type:"childremoved",child:null},en=class s extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new yn,i=new Qi,n=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new wt},normalMatrix:{value:new ke}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Bu,e)}rotateY(e){return this.rotateOnAxis(zu,e)}rotateZ(e){return this.rotateOnAxis(Hu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bu,e)}translateY(e){return this.translateOnAxis(zu,e)}translateZ(e){return this.translateOnAxis(Hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ba.copy(e):Ba.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Pr,Ba,this.up):Pn.lookAt(Ba,Pr,this.up),this.quaternion.setFromRotationMatrix(Pn),n&&(Pn.extractRotation(n.matrixWorld),Xs.setFromRotationMatrix(Pn),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gu),$s.child=e,this.dispatchEvent($s),$s.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xp),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gu),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,Wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new U(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ji=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($p)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ji;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},za={h:0,s:0,l:0};function Ac(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ki){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=it.workingColorSpace){if(e=Op(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ac(a,r,e+1/3),this.g=Ac(a,r,e),this.b=Ac(a,r,e-1/3)}return it.colorSpaceToWorking(this,n),this}setStyle(e,t=ki){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ki){let i=Fd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ki){return it.workingToColorSpace(fi.copy(this),e),Math.round(st(fi.r*255,0,255))*65536+Math.round(st(fi.g*255,0,255))*256+Math.round(st(fi.b*255,0,255))}getHexString(e=ki){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(fi.copy(this),t);let i=fi.r,n=fi.g,r=fi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(fi.copy(this),t),e.r=fi.r,e.g=fi.g,e.b=fi.b,e}getStyle(e=ki){it.workingToColorSpace(fi.copy(this),e);let t=fi.r,i=fi.g,n=fi.b;return e!==ki?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(za);let i=bc(jn.h,za.h,t),n=bc(jn.s,za.s,t),r=bc(jn.l,za.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new xe;xe.NAMES=Fd;var Ss=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},rn=new U,In=new U,Rc=new U,Ln=new U,Ys=new U,Ks=new U,Vu=new U,Cc=new U,Pc=new U,Ic=new U,Lc=new at,Dc=new at,Nc=new at,is=class s{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),rn.subVectors(e,t),n.cross(rn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){rn.subVectors(n,t),In.subVectors(i,t),Rc.subVectors(e,t);let a=rn.dot(rn),o=rn.dot(In),l=rn.dot(Rc),c=In.dot(In),h=In.dot(Rc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return Lc.setScalar(0),Dc.setScalar(0),Nc.setScalar(0),Lc.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,i),Nc.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Lc,r.x),a.addScaledVector(Dc,r.y),a.addScaledVector(Nc,r.z),a}static isFrontFacing(e,t,i,n){return rn.subVectors(i,t),In.subVectors(e,t),rn.cross(In).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),rn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;Ys.subVectors(n,i),Ks.subVectors(r,i),Cc.subVectors(e,i);let l=Ys.dot(Cc),c=Ks.dot(Cc);if(l<=0&&c<=0)return t.copy(i);Pc.subVectors(e,n);let h=Ys.dot(Pc),u=Ks.dot(Pc);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Ys,a);Ic.subVectors(e,r);let f=Ys.dot(Ic),m=Ks.dot(Ic);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Ks,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Vu.subVectors(r,n),o=(u-h)/(u-h+(f-m)),t.copy(n).addScaledVector(Vu,o);let g=1/(p+x+d);return a=x*g,o=d*g,t.copy(i).addScaledVector(Ys,a).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ns=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ha.copy(i.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),Ga.subVectors(this.max,Ir),Zs.subVectors(e.a,Ir),Js.subVectors(e.b,Ir),js.subVectors(e.c,Ir),Qn.subVectors(Js,Zs),es.subVectors(js,Js),xs.subVectors(Zs,js);let t=[0,-Qn.z,Qn.y,0,-es.z,es.y,0,-xs.z,xs.y,Qn.z,0,-Qn.x,es.z,0,-es.x,xs.z,0,-xs.x,-Qn.y,Qn.x,0,-es.y,es.x,0,-xs.y,xs.x,0];return!Oc(t,Zs,Js,js,Ga)||(t=[1,0,0,0,1,0,0,0,1],!Oc(t,Zs,Js,js,Ga))?!1:(Va.crossVectors(Qn,es),t=[Va.x,Va.y,Va.z],Oc(t,Zs,Js,js,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dn=[new U,new U,new U,new U,new U,new U,new U,new U],an=new U,Ha=new ns,Zs=new U,Js=new U,js=new U,Qn=new U,es=new U,xs=new U,Ir=new U,Ga=new U,Va=new U,_s=new U;function Oc(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){_s.fromArray(s,r);let o=n.x*Math.abs(_s.x)+n.y*Math.abs(_s.y)+n.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zt=new U,Wa=new Ge,Yp=0,Ut=class extends _n{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Id,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Up(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fp(e,this.array)}};var Hr=class extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gr=class extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},Kp=new ns,Lr=new U,Uc=new U,lr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kp.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Lr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(Uc)),this.expandByPoint(Lr.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zp=0,Zi=new wt,Fc=new en,Qs=new U,Fi=new ns,Dr=new ns,jt=new U,vt=class s extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dp(e)?Gr:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zi.makeRotationFromQuaternion(e),this.applyMatrix4(Zi),this}rotateX(e){return Zi.makeRotationX(e),this.applyMatrix4(Zi),this}rotateY(e){return Zi.makeRotationY(e),this.applyMatrix4(Zi),this}rotateZ(e){return Zi.makeRotationZ(e),this.applyMatrix4(Zi),this}translate(e,t,i){return Zi.makeTranslation(e,t,i),this.applyMatrix4(Zi),this}scale(e,t,i){return Zi.makeScale(e,t,i),this.applyMatrix4(Zi),this}lookAt(e){return Fc.lookAt(e),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(Fi.min,Dr.min),Fi.expandByPoint(jt),jt.addVectors(Fi.max,Dr.max),Fi.expandByPoint(jt)):(Fi.expandByPoint(Dr.min),Fi.expandByPoint(Dr.max))}Fi.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)jt.fromBufferAttribute(o,c),l&&(Qs.fromBufferAttribute(e,c),jt.add(Qs)),n=Math.max(n,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ut(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new U,l[I]=new U;let h=new U,u=new U,d=new U,f=new Ge,m=new Ge,x=new Ge,p=new U,g=new U;function _(I,C,L){c[I]=c[C]=c[L]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,L),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(N),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(N),o[I].add(p),o[C].add(p),o[L].add(p),l[I].add(g),l[C].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,C=S.length;I<C;++I){let L=S[I],N=L.start,V=L.count;for(let A=N,k=N+V;A<k;A+=3)_(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let y=new U,T=new U,E=new U,v=new U;function w(I){E.fromBufferAttribute(n,I),v.copy(E);let C=o[I];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),T.crossVectors(v,C);let N=T.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,N)}for(let I=0,C=i.count;I<C;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new Ut(d,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kc=new U,Jp=new U,jp=new ke,on=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=kc.subVectors(i,t).cross(Jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(kc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jp.getNormalMatrix(e),n=this.coplanarPoint(kc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qp=0,ws=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ra(),this.name="",this.type="Material",this.blending=dr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new on().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Nn=new U,Bc=new U,qa=new U,Xa=new U,bo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Bc.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=Xa.dot(this.direction),l=-Xa.dot(qa),c=Xa.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Bc).addScaledVector(qa,d),f}intersectSphere(e,t){if(e.radius<0)return null;Nn.subVectors(e.center,this.origin);let i=Nn.dot(this.direction),n=Nn.dot(Nn)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,p=t.z-a.z,g=i.x-a.x,_=i.y-a.y,S=i.z-a.z,y=Math.abs(l),T=Math.abs(c),E=Math.abs(h),v,w,I,C,L,N,V,A,k,q,W,ne;if(y>=T&&y>=E?(I=l,N=u,k=m,ne=g,l>=0?(v=c,w=h,C=d,L=f,V=x,A=p,q=_,W=S):(v=h,w=c,C=f,L=d,V=p,A=x,q=S,W=_)):T>=E?(I=c,N=d,k=x,ne=_,c>=0?(v=h,w=l,C=f,L=u,V=p,A=m,q=S,W=g):(v=l,w=h,C=u,L=f,V=m,A=p,q=g,W=S)):(I=h,N=f,k=p,ne=S,h>=0?(v=l,w=c,C=u,L=d,V=m,A=x,q=g,W=_):(v=c,w=l,C=d,L=u,V=x,A=m,q=_,W=g)),I===0)return null;let $=v/I,ee=w/I,ie=1/I,Re=C-$*N,We=L-ee*N,J=V-$*k,ve=A-ee*k,Se=q-$*ne,De=W-ee*ne,_e=Se*ve-De*J,Xe=Re*De-We*Se,Ft=J*We-ve*Re;if(n){if(_e<0||Xe<0||Ft<0)return null}else if((_e<0||Xe<0||Ft<0)&&(_e>0||Xe>0||Ft>0))return null;let Oe=_e+Xe+Ft;if(Oe===0)return null;let ft=ie*(_e*N+Xe*k+Ft*ne);return(Oe>0?ft<0:ft>0)?null:this.at(ft/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mo=class extends ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wu=new wt,ys=new bo,$a=new lr,qu=new U,Ya=new U,Ka=new U,Za=new U,zc=new U,Ja=new U,Xu=new U,ja=new U,si=class extends en{constructor(e=new vt,t=new Mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(zc.fromBufferAttribute(u,e),a?Ja.addScaledVector(zc,h):Ja.addScaledVector(zc.sub(t),h))}t.add(Ja)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!($a.containsPoint(ys.origin)===!1&&(ys.intersectSphere($a,qu)===null||ys.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&(Wu.copy(r).invert(),ys.copy(e.ray).applyMatrix4(Wu),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,T=S;y<T;y+=3){let E=o.getX(y),v=o.getX(y+1),w=o.getX(y+2);n=Qa(this,g,e,i,c,h,u,E,v,w),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);n=Qa(this,a,e,i,c,h,u,_,S,y),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,T=S;y<T;y+=3){let E=y,v=y+1,w=y+2;n=Qa(this,g,e,i,c,h,u,E,v,w),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=p,S=p+1,y=p+2;n=Qa(this,a,e,i,c,h,u,_,S,y),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}};function e0(s,e,t,i,n,r,a,o){let l;if(e.side===qt?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===Di,o),l===null)return null;ja.copy(o),ja.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ja);return c<t.near||c>t.far?null:{distance:c,point:ja.clone(),object:s}}function Qa(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,Ya),s.getVertexPosition(l,Ka),s.getVertexPosition(c,Za);let h=e0(s,e,t,i,Ya,Ka,Za,Xu);if(h){let u=new U;is.getBarycoord(Xu,Ya,Ka,Za,u),n&&(h.uv=is.getInterpolatedAttribute(n,o,l,c,u,new Ge)),r&&(h.uv1=is.getInterpolatedAttribute(r,o,l,c,u,new Ge)),a&&(h.normal=is.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};is.getNormal(Ya,Ka,Za,d.normal),h.face=d,h.barycoord=u}return h}var So=class extends Pi{constructor(e=null,t=1,i=1,n,r,a,o,l,c=Qt,h=Qt,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends Ut{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var bs=new lr,t0=new Ge(.5,.5),eo=new U,Es=class{constructor(e=new on,t=new on,i=new on,n=new on,r=new on,a=new on){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ji,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],S=r[13],y=r[14],T=r[15];if(n[0].setComponents(c-a,f-h,g-m,T-_).normalize(),n[1].setComponents(c+a,f+h,g+m,T+_).normalize(),n[2].setComponents(c+o,f+u,g+x,T+S).normalize(),n[3].setComponents(c-o,f-u,g-x,T-S).normalize(),i)n[4].setComponents(l,d,p,y).normalize(),n[5].setComponents(c-l,f-d,g-p,T-y).normalize();else if(n[4].setComponents(c-l,f-d,g-p,T-y).normalize(),t===Ji)n[5].setComponents(c+l,f+d,g+p,T+y).normalize();else if(t===Fr)n[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=t0.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(eo.x=n.normal.x>0?e.max.x:e.min.x,eo.y=n.normal.y>0?e.max.y:e.min.y,eo.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$u=new wt,wo=class s{constructor(){this.coordinateSystem=Ji,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];$u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Es),i[n].setFromProjectionMatrix($u,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Es),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Vr=class extends Pi{constructor(e=[],t=Ps,i,n,r,a,o,l,c,h){super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Fn=class extends Pi{constructor(e,t,i=ln,n,r,a,o=Qt,l=Qt,c,h=Un,u=1){if(h!==Un&&h!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wr=class extends Fn{constructor(e,t=ln,i=Ps,n,r,a=Qt,o=Qt,l,c=Un){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qr=class extends Pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ri=class s extends vt{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function m(x,p,g,_,S,y,T,E,v,w,I){let C=y/v,L=T/w,N=y/2,V=T/2,A=E/2,k=v+1,q=w+1,W=0,ne=0,$=new U;for(let ee=0;ee<q;ee++){let ie=ee*L-V;for(let Re=0;Re<k;Re++){let We=Re*C-N;$[x]=We*_,$[p]=ie*S,$[g]=A,c.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[g]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(Re/v),u.push(1-ee/w),W+=1}}for(let ee=0;ee<w;ee++)for(let ie=0;ie<v;ie++){let Re=d+ie+k*ee,We=d+ie+k*(ee+1),J=d+(ie+1)+k*(ee+1),ve=d+(ie+1)+k*ee;l.push(Re,We,ve),l.push(We,J,ve),ne+=6}o.addGroup(f,ne,I),f+=ne,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xr=class s extends vt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new Ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mi=class s extends vt{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=i/2,g=0;_(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(f,2));function _(){let y=new U,T=new U,E=0,v=(t-e)/i;for(let w=0;w<=r;w++){let I=[],C=w/r,L=C*(t-e)+e;for(let N=0;N<=n;N++){let V=N/n,A=V*l+o,k=Math.sin(A),q=Math.cos(A);T.x=L*k,T.y=-C*i+p,T.z=L*q,u.push(T.x,T.y,T.z),y.set(k,v,q).normalize(),d.push(y.x,y.y,y.z),f.push(V,1-C),I.push(m++)}x.push(I)}for(let w=0;w<n;w++)for(let I=0;I<r;I++){let C=x[I][w],L=x[I+1][w],N=x[I+1][w+1],V=x[I][w+1];(e>0||I!==0)&&(h.push(C,L,V),E+=3),(t>0||I!==r-1)&&(h.push(L,N,V),E+=3)}c.addGroup(g,E,0),g+=E}function S(y){let T=m,E=new Ge,v=new U,w=0,I=y===!0?e:t,C=y===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,p*C,0),d.push(0,C,0),f.push(.5,.5),m++;let L=m;for(let N=0;N<=n;N++){let A=N/n*l+o,k=Math.cos(A),q=Math.sin(A);v.x=I*q,v.y=p*C,v.z=I*k,u.push(v.x,v.y,v.z),d.push(0,C,0),E.x=k*.5+.5,E.y=q*.5*C+.5,f.push(E.x,E.y),m++}for(let N=0;N<n;N++){let V=T+N,A=L+N;y===!0?h.push(A,A+1,V):h.push(A+1,A,V),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gi=class s extends mi{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ts=class s extends vt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new U,y=new U,T=new U;for(let E=0;E<t.length;E+=3)f(t[E+0],S),f(t[E+1],y),f(t[E+2],T),l(S,y,T,_)}function l(_,S,y,T){let E=T+1,v=[];for(let w=0;w<=E;w++){v[w]=[];let I=_.clone().lerp(y,w/E),C=S.clone().lerp(y,w/E),L=E-w;for(let N=0;N<=L;N++)N===0&&w===E?v[w][N]=I:v[w][N]=I.clone().lerp(C,N/L)}for(let w=0;w<E;w++)for(let I=0;I<2*(E-w)-1;I++){let C=Math.floor(I/2);I%2===0?(d(v[w][C+1]),d(v[w+1][C]),d(v[w][C])):(d(v[w][C+1]),d(v[w+1][C+1]),d(v[w+1][C]))}}function c(_){let S=new U;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(_),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let _=new U;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let y=p(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(y,1-T)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let S=a[_+0],y=a[_+2],T=a[_+4],E=Math.max(S,y,T),v=Math.min(S,y,T);E>.9&&v<.1&&(S<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,S){let y=_*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function m(){let _=new U,S=new U,y=new U,T=new U,E=new Ge,v=new Ge,w=new Ge;for(let I=0,C=0;I<r.length;I+=9,C+=6){_.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),E.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),T.copy(_).add(S).add(y).divideScalar(3);let L=p(T);x(E,C+0,_,L),x(v,C+2,S,L),x(w,C+4,y,L)}}function x(_,S,y,T){T<0&&_.x===1&&(a[S]=_.x-1),y.x===0&&y.z===0&&(a[S]=T/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},$r=class s extends Ts{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Ii=class s extends Ts{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Vt=class s extends Ts{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Wt=class s extends vt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*d-a;for(let S=0;S<c;S++){let y=S*u-r;m.push(y,-_,0),x.push(0,0,1),p.push(S/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let S=_+c*g,y=_+c*(g+1),T=_+1+c*(g+1),E=_+1+c*g;f.push(S,y,E),f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Li=class s extends vt{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){let _=[],S=g/i,y=a+S*o,T=e*Math.cos(y),E=Math.sqrt(e*e-T*T),v=0;g===0&&a===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let I=w/t,C=n+I*r;u.x=-E*Math.cos(C),u.y=T,u.z=E*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(I+v,1-S),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let S=h[g][_+1],y=h[g][_],T=h[g+1][_],E=h[g+1][_+1];(g!==0||a>0)&&f.push(S,y,E),(g!==i-1||l<Math.PI)&&f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Yr=class s extends Ts{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Mt=class s extends vt{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new U,f=new U,m=new U;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let g=0;g<=n;g++){let _=g/n*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=n;p++){let g=(n+1)*x+p-1,_=(n+1)*(x-1)+p-1,S=(n+1)*(x-1)+p,y=(n+1)*x+p;l.push(g,_,y),l.push(_,S,y)}this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ds(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(Yu(n))n.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Yu(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function xi(s){let e={};for(let t=0;t<s.length;t++){let i=Ds(s[t]);for(let n in i)e[n]=i[n]}return e}function Yu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function i0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function bh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var kd={clone:Ds,merge:xi},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=i0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new xe().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ge().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new at().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(n.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Eo=class extends vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var To=class extends ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ao=class extends ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function er(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function to(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ss=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ro=class extends ss{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:r=e,o=2*t-i;break;case Wc:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:a=e,l=2*i-t;break;case Wc:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(n-t),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,_=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,S=(-1-f)*p+(1.5+f)*x+.5*m,y=f*p-f*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+_*a[c+T]+S*a[l+T]+y*a[u+T];return r}},Co=class extends ss{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Po=class extends ss{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Io=class extends ss{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(n-t),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=f*d+m*2,_=u[g],S=u[g+1],y=e*d+m*2,T=h[y],E=h[y+1],v=a0(i,t,_,T,n);r[m]=Bd(v,x,S,E,p)}return r}};function Bd(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function r0(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function a0(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){let o=Bd(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;let l=r0(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=er(t,this.TimeBufferType),this.values=er(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:er(e.times,Array),values:er(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),to(e.settings)&&(i.settings={inTangents:er(e.settings.inTangents,Array),outTangents:er(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Io(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case go:t=this.InterpolantFactoryMethodLinear;break;case so:t=this.InterpolantFactoryMethodSmooth;break;case Hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return so;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;to(this.settings)&&(Ku(this.settings.inTangents,e),Ku(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;to(this.settings)&&(Zu(this.settings.inTangents,e),Zu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Np(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===so,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,to(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ku(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function Zu(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}Bi.prototype.ValueTypeName="";Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=go;var rs=class extends Bi{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Or;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Bi{constructor(e,t,i,n){super(e,t,i,n)}};Lo.prototype.ValueTypeName="color";var Do=class extends Bi{constructor(e,t,i,n){super(e,t,i,n)}};Do.prototype.ValueTypeName="number";var No=class extends ss{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Qi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kr=class extends Bi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Bi{constructor(e,t,i){super(e,t,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Or;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Bi{constructor(e,t,i,n){super(e,t,i,n)}};Oo.prototype.ValueTypeName="vector";var Uo=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zd=new Uo,Fo=class{constructor(e){this.manager=e!==void 0?e:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=new U,no=new Qi,vn=new U,As=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(io,no,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,no,vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(io,no,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,no,vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new U,Ju=new Ge,ju=new Ge,Si=class extends As{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,ju),t.subVectors(ju,Ju)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yc*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ko=class extends As{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Zr=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var tr=-90,ir=1,hr=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Si(tr,ir,e,t);n.layers=this.layers,this.add(n);let r=new Si(tr,ir,e,t);r.layers=this.layers,this.add(r);let a=new Si(tr,ir,e,t);a.layers=this.layers,this.add(a);let o=new Si(tr,ir,e,t);o.layers=this.layers,this.add(o);let l=new Si(tr,ir,e,t);l.layers=this.layers,this.add(l);let c=new Si(tr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Bo=class extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",o0=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",l0="[^"+Mh.replace("\\.","")+"]",c0=/((?:WC+[\/:])*)/.source.replace("WC",Sh),h0=/(WCOD+)?/.source.replace("WCOD",l0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),f0=new RegExp("^"+c0+h0+u0+d0+"$"),p0=["material","materials","bones","map"],qc=class{constructor(e,t,i){let n=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o0,"")}static parseTrackName(e){let t=f0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);p0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=qc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);var Xc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};function wh(s,e,t,i){let n=m0(i);switch(t){case uh:return s*e;case fh:return s*e/n.components*n.byteLength;case Xo:return s*e/n.components*n.byteLength;case os:return s*e*2/n.components*n.byteLength;case $o:return s*e*2/n.components*n.byteLength;case dh:return s*e*3/n.components*n.byteLength;case hn:return s*e*4/n.components*n.byteLength;case Yo:return s*e*4/n.components*n.byteLength;case Qr:case ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ta:case ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zo:case jo:return Math.max(s,16)*Math.max(e,8)/4;case Ko:case Jo:return Math.max(s,8)*Math.max(e,8)/2;case Qo:case el:case il:case nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case tl:case na:case sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case hl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ul:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case pl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ml:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case _l:case yl:case bl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ml:case Sl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case sa:case wl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(s){switch(s){case zi:case oh:return{byteLength:1,components:1};case pr:case lh:case Hi:return{byteLength:2,components:1};case Wo:case qo:return{byteLength:2,components:4};case ln:case Vo:case cn:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cf(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function S0(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var w0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L0=`#ifdef USE_BATCHING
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
#endif`,D0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,k0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,bm=`uniform sampler2D dfgLUT;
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
}`,Mm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,$m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform float backgroundBlurriness;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Wg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,$g=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,ev=`uniform vec3 color;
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
}`,tv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:w0,alphahash_pars_fragment:E0,alphamap_fragment:T0,alphamap_pars_fragment:A0,alphatest_fragment:R0,alphatest_pars_fragment:C0,aomap_fragment:P0,aomap_pars_fragment:I0,batching_pars_vertex:L0,batching_vertex:D0,begin_vertex:N0,beginnormal_vertex:O0,bsdfs:U0,iridescence_fragment:F0,bumpmap_pars_fragment:k0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:G0,color_fragment:V0,color_pars_fragment:W0,color_pars_vertex:q0,color_vertex:X0,common:$0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:K0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:j0,colorspace_fragment:Q0,colorspace_pars_fragment:em,envmap_fragment:tm,envmap_common_pars_fragment:im,envmap_pars_fragment:nm,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:am,fog_pars_vertex:om,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:dm,lights_lambert_pars_fragment:fm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:vm,lights_phong_fragment:xm,lights_phong_pars_fragment:_m,lights_physical_fragment:ym,lights_physical_pars_fragment:bm,lights_fragment_begin:Mm,lights_fragment_maps:Sm,lights_fragment_end:wm,lightprobes_pars_fragment:Em,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Cm,map_fragment:Pm,map_pars_fragment:Im,map_particle_fragment:Lm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Om,morphinstance_vertex:Um,morphcolor_vertex:Fm,morphnormal_vertex:km,morphtarget_pars_vertex:Bm,morphtarget_vertex:zm,normal_fragment_begin:Hm,normal_fragment_maps:Gm,normal_pars_fragment:Vm,normal_pars_vertex:Wm,normal_vertex:qm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:$m,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Zm,opaque_fragment:Jm,packing:jm,premultiplied_alpha_fragment:Qm,project_vertex:eg,dithering_fragment:tg,dithering_pars_fragment:ig,roughnessmap_fragment:ng,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:ag,shadowmap_vertex:og,shadowmask_pars_fragment:lg,skinbase_vertex:cg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:dg,specularmap_fragment:fg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:vg,transmission_pars_fragment:xg,uv_pars_fragment:_g,uv_pars_vertex:yg,uv_vertex:bg,worldpos_vertex:Mg,background_vert:Sg,background_frag:wg,backgroundCube_vert:Eg,backgroundCube_frag:Tg,cube_vert:Ag,cube_frag:Rg,depth_vert:Cg,depth_frag:Pg,distance_vert:Ig,distance_frag:Lg,equirect_vert:Dg,equirect_frag:Ng,linedashed_vert:Og,linedashed_frag:Ug,meshbasic_vert:Fg,meshbasic_frag:kg,meshlambert_vert:Bg,meshlambert_frag:zg,meshmatcap_vert:Hg,meshmatcap_frag:Gg,meshnormal_vert:Vg,meshnormal_frag:Wg,meshphong_vert:qg,meshphong_frag:Xg,meshphysical_vert:$g,meshphysical_frag:Yg,meshtoon_vert:Kg,meshtoon_frag:Zg,points_vert:Jg,points_frag:jg,shadow_vert:Qg,shadow_frag:ev,sprite_vert:tv,sprite_frag:iv},ge={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Sn={basic:{uniforms:xi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:xi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:xi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:xi([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:xi([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new xe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:xi([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:xi([ge.points,ge.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:xi([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:xi([ge.common,ge.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:xi([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:xi([ge.sprite,ge.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:xi([ge.common,ge.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:xi([ge.lights,ge.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Sn.physical={uniforms:xi([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var El={r:0,b:0,g:0},nv=new wt,hf=new ke;hf.set(-1,0,0,0,1,0,0,0,1);function sv(s,e,t,i,n,r){let a=new xe(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let y=_.backgroundBlurriness>0;S=e.get(S,y)}return S}function m(_){let S=!1,y=f(_);y===null?p(a,o):y&&y.isColor&&(p(y,1),S=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(_,S){let y=f(S);y&&y.isCubeTexture?(c===void 0&&(c=new si(new ri(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Ds(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hf),c.material.toneMapped=it.getTransfer(y.colorSpace)!==ut,(h!==y||u!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new si(new Wt(2,2),new vi({name:"BackgroundMaterial",uniforms:Ds(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=it.getTransfer(y.colorSpace)!==ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,S){_.getRGB(El,bh(s)),t.buffers.color.setClear(El.r,El.g,El.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:m,addToRenderList:x,dispose:g}}function rv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(L,N,V,A,k){let q=!1,W=u(L,A,V,N);r!==W&&(r=W,c(r.object)),q=f(L,A,V,k),q&&m(L,A,V,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(L,N,V,A),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,N,V,A){let k=A.wireframe===!0,q=i[N.id];q===void 0&&(q={},i[N.id]=q);let W=L.isInstancedMesh===!0?L.id:0,ne=q[W];ne===void 0&&(ne={},q[W]=ne);let $=ne[V.id];$===void 0&&($={},ne[V.id]=$);let ee=$[k];return ee===void 0&&(ee=d(l()),$[k]=ee),ee}function d(L){let N=[],V=[],A=[];for(let k=0;k<t;k++)N[k]=0,V[k]=0,A[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:A,object:L,attributes:{},index:null}}function f(L,N,V,A){let k=r.attributes,q=N.attributes,W=0,ne=V.getAttributes();for(let $ in ne)if(ne[$].location>=0){let ie=k[$],Re=q[$];if(Re===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Re=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Re=L.instanceColor)),ie===void 0||ie.attribute!==Re||Re&&ie.data!==Re.data)return!0;W++}return r.attributesNum!==W||r.index!==A}function m(L,N,V,A){let k={},q=N.attributes,W=0,ne=V.getAttributes();for(let $ in ne)if(ne[$].location>=0){let ie=q[$];ie===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor));let Re={};Re.attribute=ie,ie&&ie.data&&(Re.data=ie.data),k[$]=Re,W++}r.attributes=k,r.attributesNum=W,r.index=A}function x(){let L=r.newAttributes;for(let N=0,V=L.length;N<V;N++)L[N]=0}function p(L){g(L,0)}function g(L,N){let V=r.newAttributes,A=r.enabledAttributes,k=r.attributeDivisors;V[L]=1,A[L]===0&&(s.enableVertexAttribArray(L),A[L]=1),k[L]!==N&&(s.vertexAttribDivisor(L,N),k[L]=N)}function _(){let L=r.newAttributes,N=r.enabledAttributes;for(let V=0,A=N.length;V<A;V++)N[V]!==L[V]&&(s.disableVertexAttribArray(V),N[V]=0)}function S(L,N,V,A,k,q,W){W===!0?s.vertexAttribIPointer(L,N,V,k,q):s.vertexAttribPointer(L,N,V,A,k,q)}function y(L,N,V,A){x();let k=A.attributes,q=V.getAttributes(),W=N.defaultAttributeValues;for(let ne in q){let $=q[ne];if($.location>=0){let ee=k[ne];if(ee===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),ee!==void 0){let ie=ee.normalized,Re=ee.itemSize,We=e.get(ee);if(We===void 0)continue;let J=We.buffer,ve=We.type,Se=We.bytesPerElement,De=ve===s.INT||ve===s.UNSIGNED_INT||ee.gpuType===Vo;if(ee.isInterleavedBufferAttribute){let _e=ee.data,Xe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Ft=ee.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Oe=0;Oe<$.locationSize;Oe++)g($.location+Oe,_e.meshPerAttribute);L.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Oe=0;Oe<$.locationSize;Oe++)p($.location+Oe);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Oe=0;Oe<$.locationSize;Oe++)S($.location+Oe,Re/$.locationSize,ve,ie,Xe*Se,(Ft+Re/$.locationSize*Oe)*Se,De)}else{if(ee.isInstancedBufferAttribute){for(let _e=0;_e<$.locationSize;_e++)g($.location+_e,ee.meshPerAttribute);L.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let _e=0;_e<$.locationSize;_e++)p($.location+_e);s.bindBuffer(s.ARRAY_BUFFER,J);for(let _e=0;_e<$.locationSize;_e++)S($.location+_e,Re/$.locationSize,ve,ie,Re*Se,Re/$.locationSize*_e*Se,De)}}else if(W!==void 0){let ie=W[ne];if(ie!==void 0)switch(ie.length){case 2:s.vertexAttrib2fv($.location,ie);break;case 3:s.vertexAttrib3fv($.location,ie);break;case 4:s.vertexAttrib4fv($.location,ie);break;default:s.vertexAttrib1fv($.location,ie)}}}}_()}function T(){I();for(let L in i){let N=i[L];for(let V in N){let A=N[V];for(let k in A){let q=A[k];for(let W in q)h(q[W].object),delete q[W];delete A[k]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let V in N){let A=N[V];for(let k in A){let q=A[k];for(let W in q)h(q[W].object),delete q[W];delete A[k]}}delete i[L.id]}function v(L){for(let N in i){let V=i[N];for(let A in V){let k=V[A];if(k[L.id]===void 0)continue;let q=k[L.id];for(let W in q)h(q[W].object),delete q[W];delete k[L.id]}}}function w(L){for(let N in i){let V=i[N],A=L.isInstancedMesh===!0?L.id:0,k=V[A];if(k!==void 0){for(let q in k){let W=k[q];for(let ne in W)h(W[ne].object),delete W[ne];delete k[q]}delete V[A],Object.keys(V).length===0&&delete i[N]}}}function I(){C(),a=!0,r!==n&&(r=n,c(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function av(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ov(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==hn&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==zi&&v!==cn&&!w&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:E}}function lv(s){let e=this,t=null,i=0,n=!1,r=!1,a=new on,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!n||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,S=_*4,y=g.clippingState||null;l.value=y,y=h(m,d,S,f);for(let T=0;T!==S;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,y=f;S!==x;++S,y+=4)a.copy(u[S]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var la=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Vr(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ri(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:Rs});r.uniforms.tEquirect.value=t;let a=new si(n,r),o=t.minFilter;return t.minFilter===Bn&&(t.minFilter=ei),new hr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},Hd=256,cv=3,hv=20,uf=256,df=16,uv=3,dv=new U,fv=new xe,Al=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hr(1,10,null),this._boxMesh=new si(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=dv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(fv));let p=new hr(i,n,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hd,Ud(e))}_fromTexture(e,t){e.mapping===Ps||e.mapping===fr?this._setSize(e.image.length===0?Hd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Gd(e,!1,!1),i=Math.log2(e)-cv;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ps||e.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pv(),this._integrationMaterial=mv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/df);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-uv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(uf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gv());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(r,0,i)}};function Gd(s,e,t){return new la(s,{minFilter:Bn,generateMipmaps:e,type:Hi,colorSpace:Ms,depthBuffer:t})}function ca(s,e,t){return new vi({name:s,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:qt,blending:Rs,depthTest:!1,depthWrite:!1})}function pv(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uf}u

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
	`)}function mv(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:df}},`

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
	`)}function gv(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hv}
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
	`)}function Vd(){return ca("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wd(){return ca("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vv(s){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===zo||f===Ho)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new la(m.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===zo||f===Ho,x=f===Ps||f===fr;if(m||x){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Al(s)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return m&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Al(s)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===zo?d.mapping=Ps:f===Ho&&(d.mapping=fr),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function xv(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Nr("WebGLRenderer: "+i+" extension not supported."),n}}}function _v(s,e,t,i){let n={},r=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)e.update(x[p],s.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,S=p.count>=65535?Gr:Hr,y=new S(Math.ceil(_/3)*6,1),T=y.array;if(x!==null){let v=x.array;g=x.version;for(let w=0,I=0;w<_;w+=3){let C=v[w+0],L=v[w+1],N=v[w+2];T[I++]=C,T[I++]=L,T[I++]=L,T[I++]=N,T[I++]=N,T[I++]=C}}else{g=p.version;for(let v=0,w=0;v<_;v+=3){let I=v+0,C=v+1,L=v+2;T[w++]=I,T[w++]=C,T[w++]=C,T[w++]=L,T[w++]=L,T[w++]=I}}y.version=g;let E=r.get(m);E&&e.remove(E),r.set(m,y)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in n){let x=n[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function yv(s,e,t){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Mv(s,e,t){let i=new WeakMap,n=new at;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*T*4*u),v=new Br(E,y,T,u);v.type=cn,v.needsUpdate=!0;let w=S*4;for(let C=0;C<u;C++){let L=p[C],N=g[C],V=_[C],A=y*T*4*C;for(let k=0;k<L.count;k++){let q=k*w;f===!0&&(n.fromBufferAttribute(L,k),E[A+q+0]=n.x,E[A+q+1]=n.y,E[A+q+2]=n.z,E[A+q+3]=0),m===!0&&(n.fromBufferAttribute(N,k),E[A+q+4]=n.x,E[A+q+5]=n.y,E[A+q+6]=n.z,E[A+q+7]=0),x===!0&&(n.fromBufferAttribute(V,k),E[A+q+8]=n.x,E[A+q+9]=n.y,E[A+q+10]=n.z,E[A+q+11]=V.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new Ge(y,T)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Sv(s,e,t,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var wv={[Qc]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[ih]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function Ev(s,e,t,i,n,r){let a=new pi(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new vt;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));let u=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new si(h,u),f=new ko(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,S=[],y=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let v=0;v<S.length;v++){let w=S[v];w.setSize&&w.setSize(T,E)}},this.setEffects=function(T){S=T,y=S.length>0&&S[0].isRenderPass===!0;let E=a.width,v=a.height;S.length>0&&o===null&&(o=new pi(E,v,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new pi(E,v,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let w=n===!0&&S.some(I=>I.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Fn(E,v),r===!0&&(c.format=zn,c.type=Is)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let I=0;I<S.length;I++){let C=S[I];C.setSize&&C.setSize(E,v),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,E){if(p||T.toneMapping===bn&&S.length===0)return!1;if(_=E,E!==null){let v=E.width,w=E.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return y===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=bn,!0},this.hasRenderPass=function(){return y},this.end=function(T,E){T.toneMapping=g,p=!0;let v=a,w=o;for(let I=0;I<S.length;I++){let C=S[I];C.enabled!==!1&&(C.render(T,w,v,E),C.needsSwap!==!1&&(v=w,w=w===o?l:o))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,u.defines={},it.getTransfer(m)===ut&&(u.defines.SRGB_TRANSFER="");let I=wv[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(_),T.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ff=new Pi,pf=new Fn(1,1),mf=new Wr(1),gf=new Br,vf=new yo,xf=new Vr,qd=[],Xd=[],$d=new Float32Array(16),Yd=new Float32Array(9),Kd=new Float32Array(4);function gr(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=qd[n];if(r===void 0&&(r=new Float32Array(n),qd[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Xt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function $t(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Cl(s,e){let t=Xd[e];t===void 0&&(t=new Int32Array(e),Xd[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Tv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Av(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2fv(this.addr,e),$t(t,e)}}function Rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;s.uniform3fv(this.addr,e),$t(t,e)}}function Cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4fv(this.addr,e),$t(t,e)}}function Pv(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Xt(t,i))return;Kd.set(i),s.uniformMatrix2fv(this.addr,!1,Kd),$t(t,i)}}function Iv(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Xt(t,i))return;Yd.set(i),s.uniformMatrix3fv(this.addr,!1,Yd),$t(t,i)}}function Lv(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Xt(t,i))return;$d.set(i),s.uniformMatrix4fv(this.addr,!1,$d),$t(t,i)}}function Dv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Nv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2iv(this.addr,e),$t(t,e)}}function Ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3iv(this.addr,e),$t(t,e)}}function Uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4iv(this.addr,e),$t(t,e)}}function Fv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function kv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2uiv(this.addr,e),$t(t,e)}}function Bv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3uiv(this.addr,e),$t(t,e)}}function zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4uiv(this.addr,e),$t(t,e)}}function Pl(s){return s.version===0&&(s.compareFunction=vh,s.needsUpdate=!0),s}function Hv(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Pl(pf):r=ff,t.setTexture2D(e||r,n)}function Gv(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||vf,n)}function Vv(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Pl(mf):r=xf,t.setTextureCube(e||r,n)}function Wv(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||gf,n)}function qv(s){switch(s){case 5126:return Tv;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Pv;case 35675:return Iv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Nv;case 35668:case 35672:return Ov;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return kv;case 36295:return Bv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Wv}}function Xv(s,e){s.uniform1fv(this.addr,e)}function $v(s,e){let t=gr(e,this.size,2);s.uniform2fv(this.addr,t)}function Yv(s,e){let t=gr(e,this.size,3);s.uniform3fv(this.addr,t)}function Kv(s,e){let t=gr(e,this.size,4);s.uniform4fv(this.addr,t)}function Zv(s,e){let t=gr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Jv(s,e){let t=gr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function jv(s,e){let t=gr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Qv(s,e){s.uniform1iv(this.addr,e)}function e1(s,e){s.uniform2iv(this.addr,e)}function t1(s,e){s.uniform3iv(this.addr,e)}function i1(s,e){s.uniform4iv(this.addr,e)}function n1(s,e){s.uniform1uiv(this.addr,e)}function s1(s,e){s.uniform2uiv(this.addr,e)}function r1(s,e){s.uniform3uiv(this.addr,e)}function a1(s,e){s.uniform4uiv(this.addr,e)}function o1(s,e,t){let i=this.cache,n=e.length,r=Cl(t,n);Xt(i,r)||(s.uniform1iv(this.addr,r),$t(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Pl(pf):a=ff;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function l1(s,e,t){let i=this.cache,n=e.length,r=Cl(t,n);Xt(i,r)||(s.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||vf,r[a])}function c1(s,e,t){let i=this.cache,n=e.length,r=Cl(t,n);Xt(i,r)||(s.uniform1iv(this.addr,r),$t(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Pl(mf):a=xf;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,r[o])}function h1(s,e,t){let i=this.cache,n=e.length,r=Cl(t,n);Xt(i,r)||(s.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||gf,r[a])}function u1(s){switch(s){case 5126:return Xv;case 35664:return $v;case 35665:return Yv;case 35666:return Kv;case 35674:return Zv;case 35675:return Jv;case 35676:return jv;case 5124:case 35670:return Qv;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return i1;case 5125:return n1;case 36294:return s1;case 36295:return r1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}var Ah=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qv(t.type)}},Rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u1(t.type)}},Ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Zd(s,e){s.seq.push(e),s.map[e.id]=e}function d1(s,e,t){let i=s.name,n=i.length;for(Eh.lastIndex=0;;){let r=Eh.exec(i),a=Eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Zd(t,c===void 0?new Ah(o,s,e):new Rh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Ch(o),Zd(t,u)),t=u}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);d1(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Jd(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var f1=37297,p1=0;function m1(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var jd=new ke;function g1(s){it._getMatrix(jd,it.workingColorSpace,s);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(s)){case Ur:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Qd(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+m1(s.getShaderSource(e),o)}else return r}function v1(s,e){let t=g1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var x1={[Qc]:"Linear",[eh]:"Reinhard",[th]:"Cineon",[ih]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[nh]:"Custom"};function _1(s,e){let t=x1[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tl=new U;function y1(){it.getLuminanceCoefficients(Tl);let s=Tl.x.toFixed(4),e=Tl.y.toFixed(4),t=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function M1(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function S1(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function oa(s){return s!==""}function ef(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(s){return s.replace(w1,E1)}function E1(s,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ph(t)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(s){return s.replace(T1,A1)}function A1(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function sf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var R1={[Jr]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function C1(s){return R1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P1={[fr]:"ENVMAP_MODE_REFRACTION"};function I1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":P1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var L1={[jc]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};function D1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":L1[s.combine]||"ENVMAP_BLENDING_NONE"}function N1(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=C1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=I1(t),u=D1(t),d=b1(t),f=M1(r),m=n.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oa).join(`
`),p.length>0&&(p+=`
`)):(x=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),p=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bn?"#define TONE_MAPPING":"",t.toneMapping!==bn?Je.tonemapping_pars_fragment:"",t.toneMapping!==bn?_1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,v1("linearToOutputTexel",t.outputColorSpace),y1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),a=Ph(a),a=ef(a,t),a=tf(a,t),o=Ph(o),o=ef(o,t),o=tf(o,t),a=nf(a),o=nf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+a,S=g+p+o,y=Jd(n,n.VERTEX_SHADER,_),T=Jd(n,n.FRAGMENT_SHADER,S);n.attachShader(m,y),n.attachShader(m,T),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function E(C){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(m)||"",N=n.getShaderInfoLog(y)||"",V=n.getShaderInfoLog(T)||"",A=L.trim(),k=N.trim(),q=V.trim(),W=!0,ne=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,y,T);else{let $=Qd(n,y,"vertex"),ee=Qd(n,T,"fragment");Fe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+A+`
`+$+`
`+ee)}else A!==""?Ue("WebGLProgram: Program Info Log:",A):(k===""||q==="")&&(ne=!1);ne&&(C.diagnostics={runnable:W,programLog:A,vertexShader:{log:k,prefix:x},fragmentShader:{log:q,prefix:p}})}n.deleteShader(y),n.deleteShader(T),v=new mr(n,m),w=S1(n,m)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(m,f1)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}var O1=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lh(e),t.set(e,i)),i}},Lh=class{constructor(e){this.id=O1++,this.code=e,this.usedTimes=0}};function U1(s){return s===os||s===na||s===sa}function F1(s,e,t,i,n,r){let a=new zr,o=new Ih,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,w,I,C,L,N){let V=C.fog,A=L.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=e.get(v.envMap||k,q),ne=d[v.type],$=i.precision;v.precision!==null&&($=i.getMaxPrecision(v.precision),$!==v.precision&&Ue("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let ee=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ie=ee!==void 0?ee.length:0,Re=0;A.morphAttributes.position!==void 0&&(Re=1),A.morphAttributes.normal!==void 0&&(Re=2),A.morphAttributes.color!==void 0&&(Re=3);let We,J,ve,Se;if(ne){let me=Sn[ne];We=me.vertexShader,J=me.fragmentShader}else{We=v.vertexShader,J=v.fragmentShader;let me=o.getVertexShaderStage(v),pt=o.getFragmentShaderStage(v);o.update(v,me,pt),ve=me.id,Se=pt.id}let De=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),Xe=L.isInstancedMesh===!0,Ft=L.isBatchedMesh===!0,Oe=!!v.map,ft=!!v.matcap,xt=!!W,Qe=xt&&W.isPMREMTexture===!0,ii=!!v.aoMap,Ht=!!v.lightMap,Ei=!!v.bumpMap&&v.wireframe===!1,Pt=!!v.normalMap,dn=!!v.displacementMap,Kt=!!v.emissiveMap,Xi=!!v.metalnessMap,$i=!!v.roughnessMap,Yi=v.anisotropy>0,F=v.clearcoat>0,Ki=v.diffuseRoughness>0,At=v.dispersion>0,Rt=v.retroreflectivity>0,pe=v.iridescence>0,Gt=v.sheen>0,Ne=v.transmission>0,He=Yi&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,b=F&&!!v.clearcoatNormalMap,H=F&&!!v.clearcoatRoughnessMap,se=Ki&&!!v.diffuseRoughnessMap,Q=pe&&!!v.iridescenceMap,oe=pe&&!!v.iridescenceThicknessMap,de=Gt&&!!v.sheenColorMap,K=Gt&&!!v.sheenRoughnessMap,Z=!!v.specularMap,ce=!!v.specularColorMap,P=!!v.specularIntensityMap,j=Ne&&!!v.transmissionMap,Y=Ne&&!!v.thicknessMap,he=!!v.gradientMap,ae=!!v.alphaMap,le=v.alphaTest>0,Ie=!!v.alphaHash,Ze=!!v.extensions,re=bn;v.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(re=s.toneMapping);let Le=Qe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ke={shaderID:ne,shaderType:v.type,shaderName:v.name,vertexShader:We,fragmentShader:J,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:Se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:Ft,batchingColor:Ft&&L._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&L.instanceColor!==null,instancingMorph:Xe&&L.morphTexture!==null,outputColorSpace:De===null?s.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Oe,matcap:ft,envMap:xt,envMapMode:xt&&W.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Le.length-1:null,envMapSize:Qe?Le[0].width:null,aoMap:ii,lightMap:Ht,bumpMap:Ei,normalMap:Pt,displacementMap:dn,emissiveMap:Kt,normalMapObjectSpace:Pt&&v.normalMapType===wd,normalMapTangentSpace:Pt&&v.normalMapType===ph,packedNormalMap:Pt&&v.normalMapType===ph&&U1(v.normalMap.format),metalnessMap:Xi,roughnessMap:$i,anisotropy:Yi,anisotropyMap:He,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:Ki,diffuseRoughnessMap:se,dispersion:At,retroreflection:Rt,iridescence:pe,iridescenceMap:Q,iridescenceThicknessMap:oe,sheen:Gt,sheenColorMap:de,sheenRoughnessMap:K,specularMap:Z,specularColorMap:ce,specularIntensityMap:P,transmission:Ne,transmissionMap:j,thicknessMap:Y,gradientMap:he,opaque:v.transparent===!1&&v.blending===dr&&v.alphaToCoverage===!1,alphaMap:ae,alphaTest:le,alphaHash:Ie,combine:v.combine,mapUv:Oe&&f(v.map.channel),aoMapUv:ii&&f(v.aoMap.channel),lightMapUv:Ht&&f(v.lightMap.channel),bumpMapUv:Ei&&f(v.bumpMap.channel),normalMapUv:Pt&&f(v.normalMap.channel),displacementMapUv:dn&&f(v.displacementMap.channel),emissiveMapUv:Kt&&f(v.emissiveMap.channel),metalnessMapUv:Xi&&f(v.metalnessMap.channel),roughnessMapUv:$i&&f(v.roughnessMap.channel),anisotropyMapUv:He&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(v.sheenRoughnessMap.channel),specularMapUv:Z&&f(v.specularMap.channel),specularColorMapUv:ce&&f(v.specularColorMap.channel),specularIntensityMapUv:P&&f(v.specularIntensityMap.channel),transmissionMapUv:j&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:ae&&f(v.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Pt||Yi),vertexNormals:!!A.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!A.attributes.uv&&(Oe||ae),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||A.attributes.normal===void 0&&Pt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Re,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,decodeVideoTexture:Oe&&v.map.isVideoTexture===!0&&it.getTransfer(v.map.colorSpace)===ut,decodeVideoTextureEmissive:Kt&&v.emissiveMap.isVideoTexture===!0&&it.getTransfer(v.emissiveMap.colorSpace)===ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===dt,flipSided:v.side===qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ze&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&v.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)w.push(I),w.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(p(w,v),g(w,v),w.push(s.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function p(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let w=d[v.type],I;if(w){let C=Sn[w];I=kd.clone(C.uniforms)}else I=v.uniforms;return I}function S(v,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new N1(s,w,v,n),c.push(I),h.set(w,I)),I}function y(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:E}}function k1(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function B1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function rf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function af(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,p,g){let _=s[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},s[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=p,_.group=g),e++,_}function l(d,f,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let S=o(d,f,m,x,p,g);m.transmission>0?i.push(S):m.transparent===!0?n.push(S):t.push(S)}function c(d,f,m,x,p,g){let _=o(d,f,m,x,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?n.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||B1),i.length>1&&i.sort(f||rf),n.length>1&&n.sort(f||rf)}function u(){for(let d=e,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function z1(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new af,s.set(i,[a])):n>=r.length?(a=new af,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function H1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new xe};break;case"SpotLight":t={position:new U,direction:new U,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function G1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var V1=0;function W1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function q1(s){let e=new H1,t=G1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let n=new U,r=new wt,a=new wt;function o(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,_=0,S=0,y=0,T=0,E=0,v=0,w=0,I=0,C=0;c.sort(W1);for(let N=0,V=c.length;N<V;N++){let A=c[N],k=A.color,q=A.intensity,W=A.distance,ne=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===os?ne=A.shadow.map.texture:ne=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=k.r*q,u+=k.g*q,d+=k.b*q;else if(A.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(A.sh.coefficients[$],q);C++}else if(A.isSunLight){let $=e.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let ee=A.shadow,ie=t.get(A);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=ne;let Re=ee.getViewportCount();for(let We=0;We<Re;We++)i.sunShadowMatrix[x+We]=ee.getMatrix(We),i.sunShadowCascade[x+We]=ee._cascadeData[We];x+=Re,m++}i.sun[f]=$,f++}else if(A.isDirectionalLight){let $=e.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let ee=A.shadow,ie=t.get(A);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=ne,i.directionalShadowMatrix[p]=A.shadow.matrix,T++}i.directional[p]=$,p++}else if(A.isSpotLight){let $=e.get(A);$.position.setFromMatrixPosition(A.matrixWorld),$.color.copy(k).multiplyScalar(q),$.distance=W,$.coneCos=Math.cos(A.angle),$.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),$.decay=A.decay,i.spot[_]=$;let ee=A.shadow;if(A.map&&(i.spotLightMap[w]=A.map,w++,ee.updateMatrices(A),A.castShadow&&I++),i.spotLightMatrix[_]=ee.matrix,A.castShadow){let ie=t.get(A);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.spotShadow[_]=ie,i.spotShadowMap[_]=ne,v++}_++}else if(A.isRectAreaLight){let $=e.get(A);$.color.copy(k).multiplyScalar(q),$.halfWidth.set(A.width*.5,0,0),$.halfHeight.set(0,A.height*.5,0),i.rectArea[S]=$,S++}else if(A.isPointLight){let $=e.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),$.distance=A.distance,$.decay=A.decay,A.castShadow){let ee=A.shadow,ie=t.get(A);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=ne,i.pointShadowMatrix[g]=A.shadow.matrix,E++}i.point[g]=$,g++}else if(A.isHemisphereLight){let $=e.get(A);$.skyColor.copy(A.color).multiplyScalar(q),$.groundColor.copy(A.groundColor).multiplyScalar(q),i.hemi[y]=$,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==S||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==T||L.numPointShadows!==E||L.numSpotShadows!==v||L.numSpotMaps!==w||L.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=p,i.spot.length=_,i.rectArea.length=S,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,L.sunLength=f,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=S,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=T,L.numPointShadows=E,L.numSpotShadows=v,L.numSpotMaps=w,L.numLightProbes=C,i.version=V1++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let y=c[_];if(y.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),d++}else if(y.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function of(s){let e=new q1(s),t=[],i=[],n=[];function r(u){h.camera=u,t.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function X1(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new of(s),e.set(n,[o])):r>=a.length?(o=new of(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var $1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y1=`uniform sampler2D shadow_pass;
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
}`,K1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Z1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],lf=new wt,aa=new U,Th=new U;function J1(s,e,t){let i=new Es,n=new Ge,r=new Ge,a=new at,o=new To,l=new Ao,c={},h=t.maxTextureSize,u={[Di]:qt,[qt]:Di,[dt]:dt},d=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:$1,fragmentShader:Y1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new vt;m.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new si(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let g=this.type;this.render=function(E,v,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===td&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let I=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Rs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=g!==this.type;V&&v.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(k=>k.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,k=E.length;A<k;A++){let q=E[A],W=q.shadow;if(W===void 0){Ue("WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);let ne=W.getFrameExtents();n.multiply(ne),r.copy(W.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ne.x),n.x=r.x*ne.x,W.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ne.y),n.y=r.y*ne.y,W.mapSize.y=r.y));let $=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=$,W.map===null||V===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ur){if(q.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new pi(n.x,n.y,{format:os,type:Hi,minFilter:ei,magFilter:ei,generateMipmaps:!1}),W.map.texture.name=q.name+".shadowMap",W.map.depthTexture=new Fn(n.x,n.y,cn),W.map.depthTexture.name=q.name+".shadowMapDepth",W.map.depthTexture.format=Un,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Qt,W.map.depthTexture.magFilter=Qt}else q.isPointLight?(W.map=new la(n.x),W.map.depthTexture=new Wr(n.x,ln)):(W.map=new pi(n.x,n.y),W.map.depthTexture=new Fn(n.x,n.y,ln)),W.map.depthTexture.name=q.name+".shadowMap",W.map.depthTexture.format=Un,this.type===Jr?(W.map.depthTexture.compareFunction=$?gh:mh,W.map.depthTexture.minFilter=ei,W.map.depthTexture.magFilter=ei):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Qt,W.map.depthTexture.magFilter=Qt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==n.x||W.map.height!==n.y)&&W.map.setSize(n.x,n.y);let ee=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();q.isPointLight!==!0&&W.updateMatrices(q,w);let ie=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let Re=0;Re<ee;Re++){let We=W.getCamera(Re);if(q.isPointLight){let J=W.camera,ve=W.matrix,Se=q.distance||J.far;Se!==J.far&&(J.far=Se,J.updateProjectionMatrix()),aa.setFromMatrixPosition(q.matrixWorld),J.position.copy(aa),Th.copy(J.position),Th.add(K1[Re]),J.up.copy(Z1[Re]),J.lookAt(Th),J.updateMatrixWorld(),ve.makeTranslation(-aa.x,-aa.y,-aa.z),lf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W._frustum.setFromProjectionMatrix(lf,J.coordinateSystem,J.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,Re),s.clear();else{Re===0&&(s.setRenderTarget(W.map),s.clear());let J=W.getViewport(Re);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(a)}i=W.getFrustum(Re),y(v,w,We,q,ie,this.type)}W.isPointLightShadow!==!0&&this.type===ur&&_(W,w),W.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(I,C,L)};function _(E,v){let w=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new pi(n.x,n.y,{format:os,type:Hi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(v,null,w,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(v,null,w,f,x,null)}function S(E,v,w,I){let C=null,L=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)C=L;else if(C=w.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=C.uuid,V=v.uuid,A=c[N];A===void 0&&(A={},c[N]=A);let k=A[V];k===void 0&&(k=C.clone(),A[V]=k,v.addEventListener("dispose",T)),C=k}if(C.visible=v.visible,C.wireframe=v.wireframe,I===ur?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=s.properties.get(C);N.light=w}return C}function y(E,v,w,I,C,L){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===ur)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let A=e.update(E),k=E.material;if(Array.isArray(k)){let q=A.groups;for(let W=0,ne=q.length;W<ne;W++){let $=q[W],ee=k[$.materialIndex];if(ee&&ee.visible){let ie=S(E,ee,I,L);E.onBeforeShadow(s,E,v,w,A,ie,$),s.renderBufferDirect(w,null,A,ie,E,$),E.onAfterShadow(s,E,v,w,A,ie,$)}}}else if(k.visible){let q=S(E,k,I,L);E.onBeforeShadow(s,E,v,w,A,q,null),s.renderBufferDirect(w,null,A,q,E,null),E.onAfterShadow(s,E,v,w,A,q,null)}}let V=E.children;for(let A=0,k=V.length;A<k;A++)y(V[A],v,w,I,C,L)}function T(E){E.target.removeEventListener("dispose",T);for(let w in c){let I=c[w],C=E.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function j1(s,e){function t(){let P=!1,j=new at,Y=null,he=new at(0,0,0,0);return{setMask:function(ae){Y!==ae&&!P&&(s.colorMask(ae,ae,ae,ae),Y=ae)},setLocked:function(ae){P=ae},setClear:function(ae,le,Ie,Ze,re){re===!0&&(ae*=Ze,le*=Ze,Ie*=Ze),j.set(ae,le,Ie,Ze),he.equals(j)===!1&&(s.clearColor(ae,le,Ie,Ze),he.copy(j))},reset:function(){P=!1,Y=null,he.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,Y=null,he=null,ae=null;return{setReversed:function(le){if(j!==le){let Ie=e.get("EXT_clip_control");le?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),j=le;let Ze=ae;ae=null,this.setClear(Ze)}},getReversed:function(){return j},setTest:function(le){le?_e(s.DEPTH_TEST):Xe(s.DEPTH_TEST)},setMask:function(le){Y!==le&&!P&&(s.depthMask(le),Y=le)},setFunc:function(le){if(j&&(le=Od[le]),he!==le){switch(le){case ao:s.depthFunc(s.NEVER);break;case oo:s.depthFunc(s.ALWAYS);break;case lo:s.depthFunc(s.LESS);break;case sr:s.depthFunc(s.LEQUAL);break;case co:s.depthFunc(s.EQUAL);break;case ho:s.depthFunc(s.GEQUAL);break;case uo:s.depthFunc(s.GREATER);break;case fo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=le}},setLocked:function(le){P=le},setClear:function(le){ae!==le&&(ae=le,j&&(le=1-le),s.clearDepth(le))},reset:function(){P=!1,Y=null,he=null,ae=null,j=!1}}}function n(){let P=!1,j=null,Y=null,he=null,ae=null,le=null,Ie=null,Ze=null,re=null;return{setTest:function(Le){P||(Le?_e(s.STENCIL_TEST):Xe(s.STENCIL_TEST))},setMask:function(Le){j!==Le&&!P&&(s.stencilMask(Le),j=Le)},setFunc:function(Le,Ke,me){(Y!==Le||he!==Ke||ae!==me)&&(s.stencilFunc(Le,Ke,me),Y=Le,he=Ke,ae=me)},setOp:function(Le,Ke,me){(le!==Le||Ie!==Ke||Ze!==me)&&(s.stencilOp(Le,Ke,me),le=Le,Ie=Ke,Ze=me)},setLocked:function(Le){P=Le},setClear:function(Le){re!==Le&&(s.clearStencil(Le),re=Le)},reset:function(){P=!1,j=null,Y=null,he=null,ae=null,le=null,Ie=null,Ze=null,re=null}}}let r=new t,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,_=null,S=null,y=null,T=null,E=null,v=null,w=new xe(0,0,0),I=0,C=!1,L=null,N=null,V=null,A=null,k=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ne=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec($)[1]),W=ne>=1):$.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=ne>=2);let ee=null,ie={},Re=s.getParameter(s.SCISSOR_BOX),We=s.getParameter(s.VIEWPORT),J=new at().fromArray(Re),ve=new at().fromArray(We);function Se(P,j,Y,he){let ae=new Uint8Array(4),le=s.createTexture();s.bindTexture(P,le),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ie=0;Ie<Y;Ie++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,ae):s.texImage2D(j+Ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ae);return le}let De={};De[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),De[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),De[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(s.DEPTH_TEST),a.setFunc(sr),Ei(!1),Pt($c),_e(s.CULL_FACE),ii(Rs);function _e(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Xe(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Ft(P,j){return d[P]!==j?(s.bindFramebuffer(P,j),d[P]=j,P===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=j),P===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=j),!0):!1}function Oe(P,j){let Y=m,he=!1;if(P){Y=f.get(j),Y===void 0&&(Y=[],f.set(j,Y));let ae=P.textures;if(Y.length!==ae.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let le=0,Ie=ae.length;le<Ie;le++)Y[le]=s.COLOR_ATTACHMENT0+le;Y.length=ae.length,he=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,he=!0);he&&s.drawBuffers(Y)}function ft(P){return x!==P?(s.useProgram(P),x=P,!0):!1}let xt={[Cs]:s.FUNC_ADD,[nd]:s.FUNC_SUBTRACT,[sd]:s.FUNC_REVERSE_SUBTRACT};xt[rd]=s.MIN,xt[ad]=s.MAX;let Qe={[od]:s.ZERO,[ld]:s.ONE,[cd]:s.SRC_COLOR,[Zc]:s.SRC_ALPHA,[md]:s.SRC_ALPHA_SATURATE,[fd]:s.DST_COLOR,[ud]:s.DST_ALPHA,[hd]:s.ONE_MINUS_SRC_COLOR,[Jc]:s.ONE_MINUS_SRC_ALPHA,[pd]:s.ONE_MINUS_DST_COLOR,[dd]:s.ONE_MINUS_DST_ALPHA,[gd]:s.CONSTANT_COLOR,[vd]:s.ONE_MINUS_CONSTANT_COLOR,[xd]:s.CONSTANT_ALPHA,[_d]:s.ONE_MINUS_CONSTANT_ALPHA};function ii(P,j,Y,he,ae,le,Ie,Ze,re,Le){if(P===Rs){p===!0&&(Xe(s.BLEND),p=!1);return}if(p===!1&&(_e(s.BLEND),p=!0),P!==id){if(P!==g||Le!==C){if((_!==Cs||T!==Cs)&&(s.blendEquation(s.FUNC_ADD),_=Cs,T=Cs),Le)switch(P){case dr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kn:s.blendFunc(s.ONE,s.ONE);break;case Yc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Fe("WebGLState: Invalid blending: ",P);break}else switch(P){case dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yc:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",P);break}S=null,y=null,E=null,v=null,w.set(0,0,0),I=0,g=P,C=Le}return}ae=ae||j,le=le||Y,Ie=Ie||he,(j!==_||ae!==T)&&(s.blendEquationSeparate(xt[j],xt[ae]),_=j,T=ae),(Y!==S||he!==y||le!==E||Ie!==v)&&(s.blendFuncSeparate(Qe[Y],Qe[he],Qe[le],Qe[Ie]),S=Y,y=he,E=le,v=Ie),(Ze.equals(w)===!1||re!==I)&&(s.blendColor(Ze.r,Ze.g,Ze.b,re),w.copy(Ze),I=re),g=P,C=!1}function Ht(P,j){P.side===dt?Xe(s.CULL_FACE):_e(s.CULL_FACE);let Y=P.side===qt;j&&(Y=!Y),Ei(Y),P.blending===dr&&P.transparent===!1?ii(Rs):ii(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let he=P.stencilWrite;o.setTest(he),he&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Kt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):Xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ei(P){L!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),L=P)}function Pt(P){P!==Qu?(_e(s.CULL_FACE),P!==N&&(P===$c?s.cullFace(s.BACK):P===ed?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Xe(s.CULL_FACE),N=P}function dn(P){P!==V&&(W&&s.lineWidth(P),V=P)}function Kt(P,j,Y){P?(_e(s.POLYGON_OFFSET_FILL),(A!==j||k!==Y)&&(A=j,k=Y,a.getReversed()&&(j=-j,Y=-Y),s.polygonOffset(j,Y))):Xe(s.POLYGON_OFFSET_FILL)}function Xi(P){P?_e(s.SCISSOR_TEST):Xe(s.SCISSOR_TEST)}function $i(P){P===void 0&&(P=s.TEXTURE0+q-1),ee!==P&&(s.activeTexture(P),ee=P)}function Yi(P,j,Y){Y===void 0&&(ee===null?Y=s.TEXTURE0+q-1:Y=ee);let he=ie[Y];he===void 0&&(he={type:void 0,texture:void 0},ie[Y]=he),(he.type!==P||he.texture!==j)&&(ee!==Y&&(s.activeTexture(Y),ee=Y),s.bindTexture(P,j||De[P]),he.type=P,he.texture=j)}function F(){let P=ie[ee];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ki(){try{s.compressedTexImage2D(...arguments)}catch(P){Fe("WebGLState:",P)}}function At(){try{s.compressedTexImage3D(...arguments)}catch(P){Fe("WebGLState:",P)}}function Rt(){try{s.texSubImage2D(...arguments)}catch(P){Fe("WebGLState:",P)}}function pe(){try{s.texSubImage3D(...arguments)}catch(P){Fe("WebGLState:",P)}}function Gt(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Fe("WebGLState:",P)}}function Ne(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Fe("WebGLState:",P)}}function He(){try{s.texStorage2D(...arguments)}catch(P){Fe("WebGLState:",P)}}function R(){try{s.texStorage3D(...arguments)}catch(P){Fe("WebGLState:",P)}}function b(){try{s.texImage2D(...arguments)}catch(P){Fe("WebGLState:",P)}}function H(){try{s.texImage3D(...arguments)}catch(P){Fe("WebGLState:",P)}}function se(P){return u[P]!==void 0?u[P]:s.getParameter(P)}function Q(P,j){u[P]!==j&&(s.pixelStorei(P,j),u[P]=j)}function oe(P){J.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function de(P){ve.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),ve.copy(P))}function K(P,j){let Y=c.get(j);Y===void 0&&(Y=new WeakMap,c.set(j,Y));let he=Y.get(P);he===void 0&&(he=s.getUniformBlockIndex(j,P.name),s.uniformBlockBinding(j,he,he),Y.set(P,he))}function Z(P,j,Y){let ae=c.get(j).get(P);l[ae]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,ae,Y),l[ae]=Y)}function ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,ie={},d={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,_=null,S=null,y=null,T=null,E=null,v=null,w=new xe(0,0,0),I=0,C=!1,L=null,N=null,V=null,A=null,k=null,J.set(0,0,s.canvas.width,s.canvas.height),ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Xe,bindFramebuffer:Ft,drawBuffers:Oe,useProgram:ft,setBlending:ii,setMaterial:Ht,setFlipSided:Ei,setCullFace:Pt,setLineWidth:dn,setPolygonOffset:Kt,setScissorTest:Xi,activeTexture:$i,bindTexture:Yi,unbindTexture:F,compressedTexImage2D:Ki,compressedTexImage3D:At,texImage2D:b,texImage3D:H,pixelStorei:Q,getParameter:se,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:He,texStorage3D:R,texSubImage2D:Rt,texSubImage3D:pe,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Ne,scissor:oe,viewport:de,reset:ce}}function Q1(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):kr("canvas")}function _(R,b,H){let se=1,Q=He(R);if((Q.width>H||Q.height>H)&&(se=H/Math.max(Q.width,Q.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let oe=Math.floor(se*Q.width),de=Math.floor(se*Q.height);d===void 0&&(d=g(oe,de));let K=b?g(oe,de):d;return K.width=oe,K.height=de,K.getContext("2d").drawImage(R,0,0,oe,de),Ue("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+oe+"x"+de+")."),K}else return"data"in R&&Ue("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function S(R){return R.generateMipmaps}function y(R){s.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(R,b,H,se,Q,oe=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let de;se&&(de=e.get("EXT_texture_norm16"),de||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===s.RED&&(H===s.FLOAT&&(K=s.R32F),H===s.HALF_FLOAT&&(K=s.R16F),H===s.UNSIGNED_BYTE&&(K=s.R8),H===s.UNSIGNED_SHORT&&de&&(K=de.R16_EXT),H===s.SHORT&&de&&(K=de.R16_SNORM_EXT)),b===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.R8UI),H===s.UNSIGNED_SHORT&&(K=s.R16UI),H===s.UNSIGNED_INT&&(K=s.R32UI),H===s.BYTE&&(K=s.R8I),H===s.SHORT&&(K=s.R16I),H===s.INT&&(K=s.R32I)),b===s.RG&&(H===s.FLOAT&&(K=s.RG32F),H===s.HALF_FLOAT&&(K=s.RG16F),H===s.UNSIGNED_BYTE&&(K=s.RG8),H===s.UNSIGNED_SHORT&&de&&(K=de.RG16_EXT),H===s.SHORT&&de&&(K=de.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RG8UI),H===s.UNSIGNED_SHORT&&(K=s.RG16UI),H===s.UNSIGNED_INT&&(K=s.RG32UI),H===s.BYTE&&(K=s.RG8I),H===s.SHORT&&(K=s.RG16I),H===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGB8UI),H===s.UNSIGNED_SHORT&&(K=s.RGB16UI),H===s.UNSIGNED_INT&&(K=s.RGB32UI),H===s.BYTE&&(K=s.RGB8I),H===s.SHORT&&(K=s.RGB16I),H===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),H===s.UNSIGNED_INT&&(K=s.RGBA32UI),H===s.BYTE&&(K=s.RGBA8I),H===s.SHORT&&(K=s.RGBA16I),H===s.INT&&(K=s.RGBA32I)),b===s.RGB&&(H===s.UNSIGNED_SHORT&&de&&(K=de.RGB16_EXT),H===s.SHORT&&de&&(K=de.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),b===s.RGBA){let Z=oe?Ur:it.getTransfer(Q);H===s.FLOAT&&(K=s.RGBA32F),H===s.HALF_FLOAT&&(K=s.RGBA16F),H===s.UNSIGNED_BYTE&&(K=Z===ut?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&de&&(K=de.RGBA16_EXT),H===s.SHORT&&de&&(K=de.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(R,b){let H;return R?b===null||b===ln||b===Is?H=s.DEPTH24_STENCIL8:b===cn?H=s.DEPTH32F_STENCIL8:b===pr&&(H=s.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ln||b===Is?H=s.DEPTH_COMPONENT24:b===cn?H=s.DEPTH_COMPONENT32F:b===pr&&(H=s.DEPTH_COMPONENT16),H}function w(R,b){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Qt&&R.minFilter!==ei?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function I(R){let b=new WeakRef(R);i.get(R).__ref=b,m.add(b),x.register(R,b,b)}function C(R){let b=i.get(R).__ref;b!==void 0&&(m.delete(b),x.unregister(b))}function L(R){V(R.target)}function N(R){A(R.target)}function V(R){R.removeEventListener("dispose",L),C(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function A(R){R.removeEventListener("dispose",N),C(R),ne(R)}function k(){for(let R of m){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?A(b):V(b))}m.clear(),u.clear()}function q(R){let b=i.get(R);if(b.__webglInit===void 0)return;let H=R.source,se=f.get(H);if(se){let Q=se[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&W(R),Object.keys(se).length===0&&f.delete(H)}i.remove(R)}function W(R){let b=i.get(R);s.deleteTexture(b.__webglTexture);let H=R.source,se=f.get(H);delete se[b.__cacheKey],a.memory.textures--}function ne(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&V(H),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let oe=0;oe<b.__webglFramebuffer[Q].length;oe++)s.deleteFramebuffer(b.__webglFramebuffer[Q][oe]);else s.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)s.deleteFramebuffer(b.__webglFramebuffer[Q]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let se=R.textures;for(let Q=0,oe=se.length;Q<oe;Q++){let de=i.get(se[Q]);de.__webglTexture&&(s.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(se[Q])}i.remove(R)}let $=0;function ee(){$=0}function ie(){return $}function Re(R){$=R}function We(){let R=$;return R>=n.maxTextures&&Ue("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),$+=1,R}function J(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ve(R,b){let H=i.get(R);if(R.isVideoTexture&&Gt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let se=R.image;if(se===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(H,R,b);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+b)}function Se(R,b){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Ht(H,R,b);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+b)}function De(R,b){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Ht(H,R,b);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+b)}function _e(R,b){let H=i.get(R);if(R.version>0&&H.__version!==R.version){Ei(H,R,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+b)}let Xe={[po]:s.REPEAT,[xn]:s.CLAMP_TO_EDGE,[mo]:s.MIRRORED_REPEAT},Ft={[Qt]:s.NEAREST,[Md]:s.NEAREST_MIPMAP_NEAREST,[jr]:s.NEAREST_MIPMAP_LINEAR,[ei]:s.LINEAR,[Go]:s.LINEAR_MIPMAP_NEAREST,[Bn]:s.LINEAR_MIPMAP_LINEAR},Oe={[Td]:s.NEVER,[vh]:s.ALWAYS,[Ad]:s.LESS,[mh]:s.LEQUAL,[Rd]:s.EQUAL,[gh]:s.GEQUAL,[Cd]:s.GREATER,[Pd]:s.NOTEQUAL};function ft(R,b){if(b.type===cn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ei||b.magFilter===Go||b.magFilter===jr||b.magFilter===Bn||b.minFilter===ei||b.minFilter===Go||b.minFilter===jr||b.minFilter===Bn)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Xe[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Xe[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Xe[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Ft[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Ft[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Oe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qt||b.minFilter!==jr&&b.minFilter!==Bn||b.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function xt(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",L),I(b));let se=b.source,Q=f.get(se);Q===void 0&&(Q={},f.set(se,Q));let oe=J(b);if(oe!==R.__cacheKey){Q[oe]===void 0&&(Q[oe]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[oe].usedTimes++;let de=Q[R.__cacheKey];de!==void 0&&(Q[R.__cacheKey].usedTimes--,de.usedTimes===0&&W(b)),R.__cacheKey=oe,R.__webglTexture=Q[oe].texture}return H}function Qe(R,b,H){return Math.floor(Math.floor(R/H)/b)}function ii(R,b,H,se){let oe=R.updateRanges;if(oe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,H,se,b.data);else{oe.sort((P,j)=>P.start-j.start);let de=0;for(let P=1;P<oe.length;P++){let j=oe[de],Y=oe[P],he=j.start+j.count,ae=Qe(Y.start,b.width,4),le=Qe(j.start,b.width,4);Y.start<=he+1&&ae===le&&Qe(Y.start+Y.count-1,b.width,4)===ae?j.count=Math.max(j.count,Y.start+Y.count-j.start):(++de,oe[de]=Y)}oe.length=de+1;let K=t.getParameter(s.UNPACK_ROW_LENGTH),Z=t.getParameter(s.UNPACK_SKIP_PIXELS),ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let P=0,j=oe.length;P<j;P++){let Y=oe[P],he=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),le=he%b.width,Ie=Math.floor(he/b.width),Ze=ae,re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,le),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(s.TEXTURE_2D,0,le,Ie,Ze,re,H,se,b.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,K),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(s.UNPACK_SKIP_ROWS,ce)}}function Ht(R,b,H){let se=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(se=s.TEXTURE_3D);let Q=xt(R,b),oe=b.source;t.bindTexture(se,R.__webglTexture,s.TEXTURE0+H);let de=i.get(oe);if(oe.version!==de.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let re=it.getPrimaries(it.workingColorSpace),Le=b.colorSpace===Hn?null:it.getPrimaries(b.colorSpace),Ke=b.colorSpace===Hn||re===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let Z=_(b.image,!1,n.maxTextureSize);Z=Ne(b,Z);let ce=r.convert(b.format,b.colorSpace),P=r.convert(b.type),j=E(b.internalFormat,ce,P,b.normalized,b.colorSpace,b.isVideoTexture);ft(se,b);let Y,he=b.mipmaps,ae=b.isVideoTexture!==!0,le=de.__version===void 0||Q===!0,Ie=oe.dataReady,Ze=w(b,Z);if(b.isDepthTexture)j=v(b.format===zn,b.type),le&&(ae?t.texStorage2D(s.TEXTURE_2D,1,j,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,j,Z.width,Z.height,0,ce,P,null));else if(b.isDataTexture)if(he.length>0){ae&&le&&t.texStorage2D(s.TEXTURE_2D,Ze,j,he[0].width,he[0].height);for(let re=0,Le=he.length;re<Le;re++)Y=he[re],ae?Ie&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Y.width,Y.height,ce,P,Y.data):t.texImage2D(s.TEXTURE_2D,re,j,Y.width,Y.height,0,ce,P,Y.data);b.generateMipmaps=!1}else ae?(le&&t.texStorage2D(s.TEXTURE_2D,Ze,j,Z.width,Z.height),Ie&&ii(b,Z,ce,P)):t.texImage2D(s.TEXTURE_2D,0,j,Z.width,Z.height,0,ce,P,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ae&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ze,j,he[0].width,he[0].height,Z.depth);for(let re=0,Le=he.length;re<Le;re++)if(Y=he[re],b.format!==hn)if(ce!==null)if(ae){if(Ie)if(b.layerUpdates.size>0){let Ke=wh(Y.width,Y.height,b.format,b.type);for(let me of b.layerUpdates){let pt=Y.data.subarray(me*Ke/Y.data.BYTES_PER_ELEMENT,(me+1)*Ke/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,me,Y.width,Y.height,1,ce,pt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,Z.depth,ce,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,j,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,Z.depth,ce,P,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,j,Y.width,Y.height,Z.depth,0,ce,P,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ae&&le&&t.texStorage2D(s.TEXTURE_2D,Ze,j,he[0].width,he[0].height);for(let re=0,Le=he.length;re<Le;re++)Y=he[re],b.format!==hn?ce!==null?ae?Ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,Y.width,Y.height,ce,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,re,j,Y.width,Y.height,0,Y.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ie&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Y.width,Y.height,ce,P,Y.data):t.texImage2D(s.TEXTURE_2D,re,j,Y.width,Y.height,0,ce,P,Y.data)}else if(b.isDataArrayTexture)if(ae){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ze,j,Z.width,Z.height,Z.depth),Ie)if(b.layerUpdates.size>0){let re=wh(Z.width,Z.height,b.format,b.type);for(let Le of b.layerUpdates){let Ke=Z.data.subarray(Le*re/Z.data.BYTES_PER_ELEMENT,(Le+1)*re/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Le,Z.width,Z.height,1,ce,P,Ke)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ce,P,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,j,Z.width,Z.height,Z.depth,0,ce,P,Z.data);else if(b.isData3DTexture)ae?(le&&t.texStorage3D(s.TEXTURE_3D,Ze,j,Z.width,Z.height,Z.depth),Ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ce,P,Z.data)):t.texImage3D(s.TEXTURE_3D,0,j,Z.width,Z.height,Z.depth,0,ce,P,Z.data);else if(b.isFramebufferTexture){if(le)if(ae)t.texStorage2D(s.TEXTURE_2D,Ze,j,Z.width,Z.height);else{let re=Z.width,Le=Z.height;for(let Ke=0;Ke<Ze;Ke++)t.texImage2D(s.TEXTURE_2D,Ke,j,re,Le,0,ce,P,null),re>>=1,Le>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let re=s.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),Z.parentNode!==re){re.appendChild(Z),u.add(b),re.onpaint=Le=>{let Ke=Le.changedElements;for(let me of u)Ke.includes(me.image)&&(me.needsUpdate=!0)},re.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{let Ke=s.RGBA,me=s.RGBA,pt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ke,me,pt,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(ae&&le){let re=He(he[0]);t.texStorage2D(s.TEXTURE_2D,Ze,j,re.width,re.height)}for(let re=0,Le=he.length;re<Le;re++)Y=he[re],ae?Ie&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,ce,P,Y):t.texImage2D(s.TEXTURE_2D,re,j,ce,P,Y);b.generateMipmaps=!1}else if(ae){if(le){let re=He(Z);t.texStorage2D(s.TEXTURE_2D,Ze,j,re.width,re.height)}Ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce,P,Z)}else t.texImage2D(s.TEXTURE_2D,0,j,ce,P,Z);S(b)&&b.mipmapsAutoUpdate===!0&&y(se),de.__version=oe.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ei(R,b,H){if(b.image.length!==6)return;let se=xt(R,b),Q=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+H);let oe=i.get(Q);if(Q.version!==oe.__version||se===!0){t.activeTexture(s.TEXTURE0+H);let de=it.getPrimaries(it.workingColorSpace),K=b.colorSpace===Hn?null:it.getPrimaries(b.colorSpace),Z=b.colorSpace===Hn||de===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ce=b.isCompressedTexture||b.image[0].isCompressedTexture,P=b.image[0]&&b.image[0].isDataTexture,j=[];for(let me=0;me<6;me++)!ce&&!P?j[me]=_(b.image[me],!0,n.maxCubemapSize):j[me]=P?b.image[me].image:b.image[me],j[me]=Ne(b,j[me]);let Y=j[0],he=r.convert(b.format,b.colorSpace),ae=r.convert(b.type),le=E(b.internalFormat,he,ae,b.normalized,b.colorSpace),Ie=b.isVideoTexture!==!0,Ze=oe.__version===void 0||se===!0,re=Q.dataReady,Le=w(b,Y);ft(s.TEXTURE_CUBE_MAP,b);let Ke;if(b.isDepthTexture){if(le=v(b.format===zn,b.type),Ze)if(Ie)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,le,Y.width,Y.height);else for(let me=0;me<6;me++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,le,Y.width,Y.height,0,he,ae,null)}else if(ce){Ie&&Ze&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,le,Y.width,Y.height);for(let me=0;me<6;me++){Ke=j[me].mipmaps;for(let pt=0;pt<Ke.length;pt++){let Zt=Ke[pt];b.format!==hn?he!==null?Ie?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,pt,0,0,Zt.width,Zt.height,he,Zt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,pt,le,Zt.width,Zt.height,0,Zt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,pt,0,0,Zt.width,Zt.height,he,ae,Zt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,pt,le,Zt.width,Zt.height,0,he,ae,Zt.data)}}}else{if(Ke=b.mipmaps,Ie&&Ze){Ke.length>0&&Le++;let me=He(j[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,le,me.width,me.height)}for(let me=0;me<6;me++)if(P){Ie?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,j[me].width,j[me].height,he,ae,j[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,le,j[me].width,j[me].height,0,he,ae,j[me].data);for(let pt=0;pt<Ke.length;pt++){let Vn=Ke[pt].image[me].image;Ie?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,pt+1,0,0,Vn.width,Vn.height,he,ae,Vn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,pt+1,le,Vn.width,Vn.height,0,he,ae,Vn.data)}}else{Ie?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,he,ae,j[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,le,he,ae,j[me]);for(let pt=0;pt<Ke.length;pt++){let Zt=Ke[pt];Ie?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,pt+1,0,0,he,ae,Zt.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,pt+1,le,he,ae,Zt.image[me])}}}S(b)&&b.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),oe.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Pt(R,b,H,se,Q,oe){let de=r.convert(H.format,H.colorSpace),K=r.convert(H.type),Z=E(H.internalFormat,de,K,H.normalized,H.colorSpace),ce=i.get(b),P=i.get(H);if(P.__renderTarget=b,!ce.__hasExternalTextures){let j=Math.max(1,b.width>>oe),Y=Math.max(1,b.height>>oe);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,oe,Z,j,Y,b.depth,0,de,K,null):t.texImage2D(Q,oe,Z,j,Y,0,de,K,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),pe(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,Q,P.__webglTexture,0,Rt(b)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,Q,P.__webglTexture,oe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function dn(R,b,H){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){let se=b.depthTexture,Q=se&&se.isDepthTexture?se.type:null,oe=v(b.stencilBuffer,Q),de=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pe(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt(b),oe,b.width,b.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt(b),oe,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,oe,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,R)}else{let se=b.textures;for(let Q=0;Q<se.length;Q++){let oe=se[Q],de=r.convert(oe.format,oe.colorSpace),K=r.convert(oe.type),Z=E(oe.internalFormat,de,K,oe.normalized,oe.colorSpace);pe(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt(b),Z,b.width,b.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt(b),Z,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Z,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Kt(R,b,H){let se=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(b.depthTexture);Q.__renderTarget=b;let oe=se?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||oe.width!==b.width||oe.height!==b.height)&&(oe.width=b.width,oe.height=b.height,b.depthTexture.needsUpdate=!0),se?_e(b.depthTexture,0):ve(b.depthTexture,0);let de=Q.__webglTexture,K=Rt(b),Z=se?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,ce=b.depthTexture.format===zn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===Un)pe(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,Z,de,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ce,Z,de,0);else if(b.depthTexture.format===zn)pe(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,Z,de,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ce,Z,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xi(R){let b=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),se){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,se.removeEventListener("dispose",Q)};se.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=se}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)Kt(b.__webglFramebuffer[se],R,se);else R.texture.mipmaps.length>0?Kt(b.__webglFramebuffer[0],R,0):Kt(b.__webglFramebuffer,R,0);else if(H){b.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[se]),b.__webglDepthbuffer[se]===void 0)b.__webglDepthbuffer[se]=s.createRenderbuffer(),dn(b.__webglDepthbuffer[se],R,!1);else{let Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,oe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),dn(b.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function $i(R,b,H){let se=i.get(R);b!==void 0&&Pt(se.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Xi(R)}function Yi(R){let b=R.texture,H=i.get(R),se=i.get(b);R.addEventListener("dispose",N),I(R);let Q=R.textures,oe=R.isWebGLCubeRenderTarget===!0,de=Q.length>1;if(de||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=b.version,a.memory.textures++),oe){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let Z=0;Z<b.mipmaps.length;Z++)H.__webglFramebuffer[K][Z]=s.createFramebuffer()}else H.__webglFramebuffer[K]=s.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)H.__webglFramebuffer[K]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(de)for(let K=0,Z=Q.length;K<Z;K++){let ce=i.get(Q[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&pe(R)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let Z=Q[K];H.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let ce=r.convert(Z.format,Z.colorSpace),P=r.convert(Z.type),j=E(Z.internalFormat,ce,P,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),Y=Rt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,j,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,H.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),dn(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(oe){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),ft(s.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Pt(H.__webglFramebuffer[K][Z],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else Pt(H.__webglFramebuffer[K],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(b)?y(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(de){for(let K=0,Z=Q.length;K<Z;K++){let ce=Q[K],P=i.get(ce),j=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(j,P.__webglTexture),ft(j,ce),Pt(H.__webglFramebuffer,R,ce,s.COLOR_ATTACHMENT0+K,j,0),S(ce)&&y(j)}t.unbindTexture()}else{let K=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(K,se.__webglTexture),ft(K,b),b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Pt(H.__webglFramebuffer[Z],R,b,s.COLOR_ATTACHMENT0,K,Z);else Pt(H.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,K,0);S(b)?y(K):b.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Xi(R)}function F(R){let b=R.textures;for(let H=0,se=b.length;H<se;H++){let Q=b[H];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let oe=T(R),de=i.get(Q).__webglTexture;t.bindTexture(oe,de),y(oe),t.unbindTexture()}}}let Ki=[];function At(R){if(R.samples>0){if(pe(R)===!1){let b=R.textures,H=R.width,se=R.height,Q=s.COLOR_BUFFER_BIT,oe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=i.get(R),K=b.length>1;if(K)for(let ce=0;ce<b.length;ce++)t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ce=0;ce<b.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let P=i.get(b[ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,H,se,0,0,H,se,Q,s.NEAREST),l===!0&&(Ki.length=0,Ki.push(s.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ki.push(oe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ki))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<b.length;ce++){t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let P=i.get(b[ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,P,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Rt(R){return Math.min(n.maxSamples,R.samples)}function pe(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Gt(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ne(R,b){let H=R.colorSpace,se=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Ms&&H!==Hn&&(it.getTransfer(H)===ut?(se!==hn||Q!==zi)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",H)),b}function He(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=ee,this.getTextureUnits=ie,this.setTextureUnits=Re,this.setTexture2D=ve,this.setTexture2DArray=Se,this.setTexture3D=De,this.setTextureCube=_e,this.rebindTextures=$i,this.setupRenderTarget=Yi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Xi,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=pe,this.dispose=k}function ex(s,e){function t(i,n=Hn){let r,a=it.getTransfer(n);if(i===zi)return s.UNSIGNED_BYTE;if(i===Wo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===qo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ch)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===hh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===oh)return s.BYTE;if(i===lh)return s.SHORT;if(i===pr)return s.UNSIGNED_SHORT;if(i===Vo)return s.INT;if(i===ln)return s.UNSIGNED_INT;if(i===cn)return s.FLOAT;if(i===Hi)return s.HALF_FLOAT;if(i===uh)return s.ALPHA;if(i===dh)return s.RGB;if(i===hn)return s.RGBA;if(i===Un)return s.DEPTH_COMPONENT;if(i===zn)return s.DEPTH_STENCIL;if(i===fh)return s.RED;if(i===Xo)return s.RED_INTEGER;if(i===os)return s.RG;if(i===$o)return s.RG_INTEGER;if(i===Yo)return s.RGBA_INTEGER;if(i===Qr||i===ea||i===ta||i===ia)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ko||i===Zo||i===Jo||i===jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qo||i===el||i===tl||i===il||i===nl||i===na||i===sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qo||i===el)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===il)return r.COMPRESSED_R11_EAC;if(i===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===na)return r.COMPRESSED_RG11_EAC;if(i===sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===vl||i===xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ll)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ul)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ml)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===yl||i===bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_l)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ml||i===Sl||i===sa||i===wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ix=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new vi({vertexShader:tx,fragmentShader:ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new si(new Wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends _n{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new Dh,g={},_=t.getContextAttributes(),S=null,y=null,T=[],E=[],v=new Ge,w=null,I=null,C=new Si;C.viewport=new at;let L=new Si;L.viewport=new at;let N=[C,L],V=new Bo,A=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ve=T[J];return ve===void 0&&(ve=new or,T[J]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(J){let ve=T[J];return ve===void 0&&(ve=new or,T[J]=ve),ve.getGripSpace()},this.getHand=function(J){let ve=T[J];return ve===void 0&&(ve=new or,T[J]=ve),ve.getHandSpace()};function q(J){let ve=E.indexOf(J.inputSource);if(ve===-1)return;let Se=T[ve];Se!==void 0&&(Se.update(J.inputSource,J.frame,c||a),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",ne);for(let J=0;J<T.length;J++){let ve=E[J];ve!==null&&(E[J]=null,T[J].disconnect(ve))}A=null,k=null,p.reset();for(let J in g)delete g[J];if(e.setRenderTarget(S),f=null,d=null,u=null,n=null,y=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(S=e.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",W),n.addEventListener("inputsourceschange",ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,De=null,_e=null;_.depth&&(_e=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=_.stencil?zn:Un,De=_.stencil?Is:ln);let Xe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Xe),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pi(d.textureWidth,d.textureHeight,{format:hn,type:zi,depthTexture:new Fn(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,Se),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pi(f.framebufferWidth,f.framebufferHeight,{format:hn,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),We.setContext(n),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ne(J){for(let ve=0;ve<J.removed.length;ve++){let Se=J.removed[ve],De=E.indexOf(Se);De>=0&&(E[De]=null,T[De].disconnect(Se))}for(let ve=0;ve<J.added.length;ve++){let Se=J.added[ve],De=E.indexOf(Se);if(De===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=E.length){E.push(Se),De=Xe;break}else if(E[Xe]===null){E[Xe]=Se,De=Xe;break}if(De===-1)break}let _e=T[De];_e&&_e.connect(Se)}}function $(J,ve){ve===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ve.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let ve=J.near,Se=J.far;p.texture!==null&&(p.depthNear>0&&(ve=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),V.near=L.near=C.near=ve,V.far=L.far=C.far=Se,(A!==V.near||k!==V.far)&&(n.updateRenderState({depthNear:V.near,depthFar:V.far}),A=V.near,k=V.far),V.layers.mask=J.layers.mask|6,C.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;let De=J.parent,_e=V.cameras;$(V,De);for(let Xe=0;Xe<_e.length;Xe++)$(_e[Xe],De);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),ee(J,V,De)};function ee(J,ve,Se){Se===null?J.matrix.copy(ve.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(ve.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ve.projectionMatrix),J.projectionMatrixInverse.copy(ve.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=vo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(J){return g[J]};let ie=null;function Re(J,ve){if(h=ve.getViewerPose(c||a),m=ve,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let De=!1;Se.length!==V.cameras.length&&(V.cameras.length=0,De=!0);for(let Oe=0;Oe<Se.length;Oe++){let ft=Se[Oe],xt=null;if(f!==null)xt=f.getViewport(ft);else{let ii=u.getViewSubImage(d,ft);xt=ii.viewport,Oe===0&&(e.setRenderTargetTextures(y,ii.colorTexture,ii.depthStencilTexture),e.setRenderTarget(y))}let Qe=N[Oe];Qe===void 0&&(Qe=new Si,Qe.layers.enable(Oe),Qe.viewport=new at,N[Oe]=Qe),Qe.matrix.fromArray(ft.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(ft.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(xt.x,xt.y,xt.width,xt.height),Oe===0&&(V.matrix.copy(Qe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),De===!0&&V.cameras.push(Qe)}let _e=n.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Oe=u.getDepthInformation(Se[0]);Oe&&Oe.isValid&&Oe.texture&&p.init(Oe,n.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Oe=0;Oe<Se.length;Oe++){let ft=Se[Oe].camera;if(ft){let xt=g[ft];xt||(xt=new qr,g[ft]=xt);let Qe=u.getCameraImage(ft);xt.sourceTexture=Qe}}}}for(let Se=0;Se<T.length;Se++){let De=E[Se],_e=T[Se];De!==null&&_e!==void 0&&_e.update(De,ve,c||a)}ie&&ie(J,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),m=null}let We=new cf;We.setAnimationLoop(Re),this.setAnimationLoop=function(J){ie=J},this.dispose=function(){}}},nx=new wt,_f=new ke;_f.set(-1,0,0,0,1,0,0,0,1);function sx(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,bh(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,_,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===qt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===qt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=e.get(g),S=_.envMap,y=_.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(_f),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function rx(s,e,t,i){let n={},r={};function a(_,S){let y=S.program;i.uniformBlockBinding(_,y,n[_.id])}function o(_,S){let y=n[_.id];y===void 0&&(m(_),y=l(_),n[_.id]=y,_.addEventListener("dispose",p));let T=S.program;i.updateUBOMapping(_,T);let E=e.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let S=s.createBuffer(),y=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(_){let S=n[_.id],y=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,v=y.length;E<v;E++){let w=y[E];if(Array.isArray(w))for(let I=0,C=w.length;I<C;I++)h(w[I],E,I,T);else h(w,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,S,y,T){if(d(_,S,y,T)===!0){let E=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let I=0;I<v.length;I++){let C=v[I],L=x(C,!0);u(C,_.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,_.__data)}}function u(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function d(_,S,y,T){let E=_.value,v=S+"_"+y;if(Array.isArray(E)){T[v]===void 0&&(T[v]=[]);let w=T[v],I=!1;for(let C=0;C<E.length;C++)f(E[C],w,C)===!0&&(I=!0);return I}return f(E,T,v)}function f(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let T=S[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(_){let S=_.uniforms,y=0,T=16;for(let v=0,w=S.length;v<w;v++){let I=Array.isArray(S[v])?S[v]:[S[v]];for(let C=0,L=I.length;C<L;C++){let N=I[C],V=Array.isArray(N.value)?N.value:[N.value],A=Array.isArray(S[v])||Array.isArray(N.value),k=y;for(let W=0,ne=V.length;W<ne;W++){let $=V[W],ee=x($,A),ie=y%T,Re=ie%ee.boundary,We=ie+Re;y+=Re,We!==0&&T-We<ee.storage&&(y+=T-We),W===0&&(k=y),y+=ee.storage}let q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((y-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let E=y%T;return E>0&&(y+=T-E),_.__size=y,_.__cache={},this}function x(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let S=_.target;S.removeEventListener("dispose",p),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function g(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:g}}var ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mn=null;function ox(){return Mn===null&&(Mn=new So(ax,16,16,os,Hi),Mn.name="DFG_LUT",Mn.minFilter=ei,Mn.magFilter=ei,Mn.wrapS=xn,Mn.wrapT=xn,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}var Rl=class{constructor(e={}){let{canvas:t=Ld(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=zi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=f,p=new Set([Yo,$o,Xo]),g=new Set([zi,ln,pr,Is,Wo,qo]),_=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,E=null,v=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,N=null,V=null,A=null,k=null;this._outputColorSpace=ki;let q=0,W=0,ne=null,$=-1,ee=null,ie=new at,Re=new at,We=null,J=new xe(0),ve=0,Se=t.width,De=t.height,_e=1,Xe=null,Ft=null,Oe=new at(0,0,Se,De),ft=new at(0,0,Se,De),xt=!1,Qe=new Es,ii=new wo,Ht=!1,Ei=!1,Pt=new wt,dn=new U,Kt=new at,Xi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$i=!1;function Yi(){return ne===null?_e:1}let F=i;function Ki(M,D){return t.getContext(M,D)}let At,Rt,pe,Gt,Ne,He,R,b,H,se,Q,oe,de,K,Z,ce,P,j,Y,he,ae,le,Ie;try{let M={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",me,!1),F===null){let D="webgl2";if(F=Ki(D,M),F===null)throw Ki(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(M){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Fe("WebGLRenderer: "+M.message),M}function Ze(){At=new xv(F),At.init(),ae=new ex(F,At),Rt=new ov(F,At,e,ae),pe=new j1(F,At),Rt.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),V=F.createFramebuffer(),A=F.createFramebuffer(),k=F.createFramebuffer(),Gt=new bv(F),Ne=new k1,He=new Q1(F,At,pe,Ne,Rt,ae,Gt),R=new vv(C),b=new S0(F),le=new rv(F,b),H=new _v(F,b,Gt,le),se=new Sv(F,H,b,le,Gt),j=new Mv(F,Rt,He),Z=new lv(Ne),Q=new F1(C,R,At,Rt,le,Z),oe=new sx(C,Ne),de=new z1,K=new X1(At),P=new sv(C,R,pe,se,m,l),ce=new J1(C,se,Rt),Ie=new rx(F,Gt,Rt,pe),Y=new av(F,At,Gt),he=new yv(F,At,Gt),Gt.programs=Q.programs,C.capabilities=Rt,C.extensions=At,C.properties=Ne,C.renderLists=de,C.shadowMap=ce,C.state=pe,C.info=Gt}x!==zi&&(I=new Ev(x,t.width,t.height,o,n,r));let re=new Nh(C,F);this.xr=re,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=At.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=At.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(M){M!==void 0&&(_e=M,this.setSize(Se,De,!1))},this.getSize=function(M){return M.set(Se,De)},this.setSize=function(M,D,X=!0){if(re.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=M,De=D,t.width=Math.floor(M*_e),t.height=Math.floor(D*_e),X===!0&&(t.style.width=M+"px",t.style.height=D+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(Se*_e,De*_e).floor()},this.setDrawingBufferSize=function(M,D,X){Se=M,De=D,_e=X,t.width=Math.floor(M*X),t.height=Math.floor(D*X),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(x===zi){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ie)},this.getViewport=function(M){return M.copy(Oe)},this.setViewport=function(M,D,X,z){M.isVector4?Oe.set(M.x,M.y,M.z,M.w):Oe.set(M,D,X,z),pe.viewport(ie.copy(Oe).multiplyScalar(Yi()).round())},this.getScissor=function(M){return M.copy(ft)},this.setScissor=function(M,D,X,z){M.isVector4?ft.set(M.x,M.y,M.z,M.w):ft.set(M,D,X,z),pe.scissor(Re.copy(ft).multiplyScalar(Yi()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(M){pe.setScissorTest(xt=M)},this.setOpaqueSort=function(M){Xe=M},this.setTransparentSort=function(M){Ft=M},this.getClearColor=function(M){return M.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,X=!0){let z=0;if(M){let G=!1;if(ne!==null){let fe=ne.texture.format;G=p.has(fe)}if(G){let fe=ne.texture.type,Me=g.has(fe),ue=P.getClearColor(),ye=P.getClearAlpha(),Ce=ue.r,qe=ue.g,et=ue.b;Me?(_[0]=Ce,_[1]=qe,_[2]=et,_[3]=ye,F.clearBufferuiv(F.COLOR,0,_)):(S[0]=Ce,S[1]=qe,S[2]=et,S[3]=ye,F.clearBufferiv(F.COLOR,0,S))}else z|=F.COLOR_BUFFER_BIT}D&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),N=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",me,!1),P.dispose(),de.dispose(),K.dispose(),He.dispose(),Ne.dispose(),R.dispose(),se.dispose(),H.dispose(),le.dispose(),Ie.dispose(),Q.dispose(),re.dispose(),re.removeEventListener("sessionstart",nu),re.removeEventListener("sessionend",su),cs.stop()};function Le(M){M.preventDefault(),_h("WebGLRenderer: Context Lost."),L=!0}function Ke(){_h("WebGLRenderer: Context Restored."),L=!1;let M=Gt.autoReset,D=ce.enabled,X=ce.autoUpdate,z=ce.needsUpdate,G=ce.type;Ze(),Gt.autoReset=M,ce.enabled=D,ce.autoUpdate=X,ce.needsUpdate=z,ce.type=G}function me(M){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function pt(M){let D=M.target;D.removeEventListener("dispose",pt),Zt(D)}function Zt(M){Vn(M),Ne.remove(M)}function Vn(M){let D=Ne.get(M).programs;D!==void 0&&(D.forEach(function(X){Q.releaseProgram(X)}),M.isShaderMaterial&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,X,z,G,fe){D===null&&(D=Xi);let Me=G.isMesh&&G.matrixWorld.determinantAffine()<0,ue=dp(M,D,X,z,G);pe.setMaterial(z,Me);let ye=X.index,Ce=1;if(z.wireframe===!0){if(ye=H.getWireframeAttribute(X),ye===void 0)return;Ce=2}let qe=X.drawRange,et=X.attributes.position,we=qe.start*Ce,tt=(qe.start+qe.count)*Ce;fe!==null&&(we=Math.max(we,fe.start*Ce),tt=Math.min(tt,(fe.start+fe.count)*Ce)),ye!==null?(we=Math.max(we,0),tt=Math.min(tt,ye.count)):et!=null&&(we=Math.max(we,0),tt=Math.min(tt,et.count));let kt=tt-we;if(kt<0||kt===1/0)return;le.setup(G,z,ue,X,ye);let bt,_t=Y;if(ye!==null&&(bt=b.get(ye),_t=he,_t.setIndex(bt)),G.isMesh)z.wireframe===!0?(pe.setLineWidth(z.wireframeLinewidth*Yi()),_t.setMode(F.LINES)):_t.setMode(F.TRIANGLES);else if(G.isLine){let li=z.linewidth;li===void 0&&(li=1),pe.setLineWidth(li*Yi()),G.isLineSegments?_t.setMode(F.LINES):G.isLineLoop?_t.setMode(F.LINE_LOOP):_t.setMode(F.LINE_STRIP)}else G.isPoints?_t.setMode(F.POINTS):G.isSprite&&_t.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(At.get("WEBGL_multi_draw"))_t.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let li=G._multiDrawStarts,Ee=G._multiDrawCounts,bi=G._multiDrawCount,ot=ye?b.get(ye).bytesPerElement:1,hs=Ne.get(z).currentProgram.getUniforms();for(let ci=0;ci<bi;ci++)hs.setValue(F,"_gl_DrawID",ci),_t.render(li[ci]/ot,Ee[ci])}else if(G.isInstancedMesh)_t.renderInstances(we,kt,G.count);else if(X.isInstancedBufferGeometry){let li=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,li);_t.renderInstances(we,kt,Ee)}else _t.render(we,kt)};function iu(M,D,X,z){N!==null&&M.isNodeMaterial&&N.setObject(z,M),Ht===!0&&Z.setState(M,X,!1),M.transparent===!0&&M.side===dt&&M.forceSinglePass===!1?(M.side=qt,M.needsUpdate=!0,br(M,D,z),M.side=Di,M.needsUpdate=!0,br(M,D,z),M.side=dt):br(M,D,z)}this.compile=function(M,D,X=null){X===null&&(X=M),N!==null&&N.renderStart(M,D,X),E=K.get(X),E.init(D),w.push(E),X.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),M!==X&&M.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),Ei=this.localClippingEnabled,Ht=Z.init(this.clippingPlanes,Ei),Ht===!0&&Z.setGlobalState(this.clippingPlanes,D),N!==null&&ce.render(E.state.shadowsArray,X,D);let z=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let fe=G.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){let ue=fe[Me];iu(ue,X,D,G),z.add(ue)}else iu(fe,X,D,G),z.add(fe)}),E=w.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(M,D,X=null){let z=this.compile(M,D,X);return new Promise(G=>{function fe(){if(z.forEach(function(Me){let ye=Ne.get(Me).currentProgram;(ye===void 0||ye.isReady())&&z.delete(Me)}),z.size===0){G(M);return}setTimeout(fe,10)}At.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let rc=null;function hp(M){rc&&rc(M)}function nu(){cs.stop()}function su(){cs.start()}let cs=new cf;cs.setAnimationLoop(hp),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(M){rc=M,re.setAnimationLoop(M),M===null?cs.stop():cs.start()},re.addEventListener("sessionstart",nu),re.addEventListener("sessionend",su),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(M,D);let X=re.enabled===!0&&re.isPresenting===!0,z=I!==null&&(ne===null||X)&&I.begin(C,ne);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(D),D=re.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,D,ne),E=K.get(M,w.length),E.init(D),E.state.textureUnits=He.getTextureUnits(),w.push(E),Pt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ii.setFromArrayCamera(D):Qe.setFromProjectionMatrix(Pt,Ji,D.reversedDepth),Ei=this.localClippingEnabled,Ht=Z.init(this.clippingPlanes,Ei),T=de.get(M,v.length),T.init(),v.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Me=C.xr.getDepthSensingMesh();Me!==null&&ac(Me,D,-1/0,C.sortObjects)}ac(M,D,0,C.sortObjects),T.finish(),N!==null&&N.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(Xe,Ft),$i=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,$i&&P.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&Z.beginShadows();let G=E.state.shadowsArray;if(ce.render(G,M,D),Ht===!0&&Z.endShadows(),(z&&I.hasRenderPass())===!1){let Me=T.opaque,ue=T.transmissive;if(E.setupLights(),D.isArrayCamera){let ye=D.cameras;if(ue.length>0)for(let Ce=0,qe=ye.length;Ce<qe;Ce++){let et=ye[Ce];au(Me,ue,M,et)}$i&&P.render(M);for(let Ce=0,qe=ye.length;Ce<qe;Ce++){let et=ye[Ce];ru(T,M,et,et.viewport)}}else ue.length>0&&au(Me,ue,M,D),$i&&P.render(M),ru(T,M,D)}ne!==null&&W===0&&(He.updateMultisampleRenderTarget(ne),He.updateRenderTargetMipmap(ne)),z&&I.end(C),M.isScene===!0&&M.onAfterRender(C,M,D),le.resetDefaultState(),$=-1,ee=null,w.pop(),w.length>0?(E=w[w.length-1],He.setTextureUnits(E.state.textureUnits),Ht===!0&&Z.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,N!==null&&N.renderEnd()};function ac(M,D,X,z){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Me=D.isArrayCamera?ii:Qe;if(!M.frustumCulled||M.intersectsFrustum(Me)){z&&Kt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Pt);let ue=se.update(M),ye=M.material;ye.visible&&T.push(M,ue,ye,X,Kt.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Me=D.isArrayCamera?ii:Qe;if(!M.frustumCulled||M.intersectsFrustum(Me)){let ue=se.update(M),ye=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Kt.copy(M.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Kt.copy(ue.boundingSphere.center)),Kt.applyMatrix4(M.matrixWorld).applyMatrix4(Pt)),Array.isArray(ye)){let Ce=ue.groups;for(let qe=0,et=Ce.length;qe<et;qe++){let we=Ce[qe],tt=ye[we.materialIndex];tt&&tt.visible&&T.push(M,ue,tt,X,Kt.z,we,D)}}else ye.visible&&T.push(M,ue,ye,X,Kt.z,null,D)}}}let fe=M.children;for(let Me=0,ue=fe.length;Me<ue;Me++)ac(fe[Me],D,X,z)}function ru(M,D,X,z){let{opaque:G,transmissive:fe,transparent:Me}=M;E.setupLightsView(X),Ht===!0&&Z.setGlobalState(C.clippingPlanes,X),z&&pe.viewport(ie.copy(z)),G.length>0&&_a(G,D,X),fe.length>0&&_a(fe,D,X),Me.length>0&&_a(Me,D,X),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function au(M,D,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let we=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new pi(1,1,{generateMipmaps:!0,type:we?Hi:zi,minFilter:Bn,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let fe=E.state.transmissionRenderTarget[z.id],Me=z.viewport||ie;fe.setSize(Me.z*C.transmissionResolutionScale,Me.w*C.transmissionResolutionScale);let ue=C.getRenderTarget(),ye=C.getActiveCubeFace(),Ce=C.getActiveMipmapLevel();C.setRenderTarget(fe),C.getClearColor(J),ve=C.getClearAlpha(),ve<1&&C.setClearColor(16777215,.5),C.clear(),$i&&P.render(X);let qe=C.toneMapping;C.toneMapping=bn;let et=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),Ht===!0&&Z.setGlobalState(C.clippingPlanes,z),_a(M,X,z),He.updateMultisampleRenderTarget(fe),He.updateRenderTargetMipmap(fe),At.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let tt=0,kt=D.length;tt<kt;tt++){let bt=D[tt],{object:_t,geometry:li,material:Ee,group:bi}=bt;if(Ee.side===dt&&_t.layers.test(z.layers)){let ot=Ee.side;Ee.side=qt,Ee.needsUpdate=!0,ou(_t,X,z,li,Ee,bi),Ee.side=ot,Ee.needsUpdate=!0,we=!0}}we===!0&&(He.updateMultisampleRenderTarget(fe),He.updateRenderTargetMipmap(fe))}C.setRenderTarget(ue,ye,Ce),C.setClearColor(J,ve),et!==void 0&&(z.viewport=et),C.toneMapping=qe}function _a(M,D,X){let z=D.isScene===!0?D.overrideMaterial:null;for(let G=0,fe=M.length;G<fe;G++){let Me=M[G],{object:ue,geometry:ye,group:Ce}=Me,qe=Me.material;qe.allowOverride===!0&&z!==null&&(qe=z),ue.layers.test(X.layers)&&ou(ue,D,X,ye,qe,Ce)}}function ou(M,D,X,z,G,fe){N!==null&&G.isNodeMaterial&&N.setObject(M,G),M.onBeforeRender(C,D,X,z,G,fe),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(C,D,X,z,M,fe),G.transparent===!0&&G.side===dt&&G.forceSinglePass===!1?(G.side=qt,G.needsUpdate=!0,C.renderBufferDirect(X,D,z,G,M,fe),G.side=Di,G.needsUpdate=!0,C.renderBufferDirect(X,D,z,G,M,fe),G.side=dt):C.renderBufferDirect(X,D,z,G,M,fe),M.onAfterRender(C,D,X,z,G,fe)}function lu(M){let D=0;for(let X of M)X.texture!==null&&D++;return D}function br(M,D,X){D.isScene!==!0&&(D=Xi);let z=Ne.get(M),G=E.state.lights,fe=E.state.shadowsArray,Me=G.state.version,ue=Q.getParameters(M,G.state,fe,D,X,E.state.lightProbeGridArray),ye=Q.getProgramCacheKey(ue),Ce=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;z.envMap=R.get(M.envMap||z.environment,qe),z.envMapRotation=z.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Ce===void 0&&(M.addEventListener("dispose",pt),Ce=new Map,z.programs=Ce,z.programVariants=new Map);let et=Ce.get(ye);if(et!==void 0){if(z.currentProgram===et&&z.lightsStateVersion===Me)return hu(M,ue),et}else ue.uniforms=Q.getUniforms(M),N!==null&&M.isNodeMaterial&&N.build(M,X,ue),M.onBeforeCompile(ue,C),et=Q.acquireProgram(ue,ye),Ce.set(ye,et),z.uniforms=ue.uniforms;let we=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(we.clippingPlanes=Z.uniform),hu(M,ue),z.needsLights=pp(M),z.lightsStateVersion=Me,z.needsLights&&(we.ambientLightColor.value=G.state.ambient,we.lightProbe.value=G.state.probe,we.sunLights.value=G.state.sun,we.sunLightShadows.value=G.state.sunShadow,we.directionalLights.value=G.state.directional,we.directionalLightShadows.value=G.state.directionalShadow,we.spotLights.value=G.state.spot,we.spotLightShadows.value=G.state.spotShadow,we.rectAreaLights.value=G.state.rectArea,we.ltc_1.value=G.state.rectAreaLTC1,we.ltc_2.value=G.state.rectAreaLTC2,we.pointLights.value=G.state.point,we.pointLightShadows.value=G.state.pointShadow,we.hemisphereLights.value=G.state.hemi,we.sunShadowMatrix.value=G.state.sunShadowMatrix,we.sunShadowCascade.value=G.state.sunShadowCascade,we.directionalShadowMatrix.value=G.state.directionalShadowMatrix,we.spotLightMatrix.value=G.state.spotLightMatrix,we.spotLightMap.value=G.state.spotLightMap,we.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=lu(E.state.lightProbeGridArray),z.currentProgram=et,z.uniformsList=null,et}function up(M,D,X,z,G){let fe=Ne.get(M),Me=fe.currentProgram.id+","+z+","+G,ue=fe.programVariants.get(Me);return ue===void 0?(ue=br(M,D,X),fe.programVariants.set(Me,ue)):(fe.currentProgram=ue,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=G),ue}function cu(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=mr.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function hu(M,D){let X=Ne.get(M);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function dp(M,D,X,z,G){D.isScene!==!0&&(D=Xi),He.resetTextureUnits();let fe=D.fog,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,ue=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:it.workingColorSpace,ye=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ce=R.get(z.envMap||Me,ye),qe=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,et=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),we=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,kt=!!X.morphAttributes.color,bt=bn;z.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(bt=C.toneMapping);let _t=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,li=_t!==void 0?_t.length:0,Ee=Ne.get(z),bi=E.state.lights;if(Ht===!0&&(Ei===!0||M!==ee)){let It=M===ee&&z.id===$;Z.setState(z,M,It)}let ot=!1,hs=!1;z.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==bi.state.version||G.isBatchedMesh&&Ee.batching===!1||!G.isBatchedMesh&&Ee.batching===!0||G.isBatchedMesh&&Ee.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ee.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ee.instancing===!1||!G.isInstancedMesh&&Ee.instancing===!0||G.isSkinnedMesh&&Ee.skinning===!1||!G.isSkinnedMesh&&Ee.skinning===!0||G.isInstancedMesh&&Ee.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ee.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ee.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ee.instancingMorph===!1&&G.morphTexture!==null||Ee.envMap!==Ce||z.fog===!0&&Ee.fog!==fe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Z.numPlanes||Ee.numIntersection!==Z.numIntersection)||Ee.vertexAlphas!==qe||Ee.vertexTangents!==et||Ee.morphTargets!==we||Ee.morphNormals!==tt||Ee.morphColors!==kt||Ee.morphTargetsCount!==li||Ee.numLightProbeGrids!==lu(E.state.lightProbeGridArray)?ot=!0:(Ee.outputColorSpace!==ue||Ee.toneMapping!==bt)&&(hs=!0):(ot=!0,Ee.__version=z.version);let ci=Ee.currentProgram;(ot===!0||hs===!0)&&(ci=hs===!0?up(z,D,G,ue,bt):br(z,D,G),N&&z.isNodeMaterial&&N.onUpdateProgram(z,ci,Ee));let ya=!1,Wn=!1,us=!1,rt=ci.getUniforms(),ni=Ee.uniforms;if(pe.useProgram(ci.program)&&(ya=!0,Wn=!0,us=!0),z.id!==$&&($=z.id,Wn=!0),ya||ee!==M){pe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),rt.setValue(F,"projectionMatrix",M.projectionMatrix),rt.setValue(F,"viewMatrix",M.matrixWorldInverse);let Jt=rt.map.cameraPosition;Jt!==void 0&&Jt.setValue(F,dn.setFromMatrixPosition(M.matrixWorld)),Rt.logarithmicDepthBuffer&&rt.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&rt.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),ee!==M&&(ee=M,Wn=!0,us=!0)}if(Ee.needsLights&&(bi.state.sunShadowMap.length>0&&rt.setValue(F,"sunShadowMap",bi.state.sunShadowMap,He),bi.state.directionalShadowMap.length>0&&rt.setValue(F,"directionalShadowMap",bi.state.directionalShadowMap,He),bi.state.spotShadowMap.length>0&&rt.setValue(F,"spotShadowMap",bi.state.spotShadowMap,He),bi.state.pointShadowMap.length>0&&rt.setValue(F,"pointShadowMap",bi.state.pointShadowMap,He)),G.isSkinnedMesh){rt.setOptional(F,G,"bindMatrix"),rt.setOptional(F,G,"bindMatrixInverse");let It=G.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),rt.setValue(F,"boneTexture",It.boneTexture,He))}G.isBatchedMesh&&(rt.setOptional(F,G,"batchingTexture"),rt.setValue(F,"batchingTexture",G._matricesTexture,He),rt.setOptional(F,G,"batchingIdTexture"),rt.setValue(F,"batchingIdTexture",G._indirectTexture,He),rt.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&rt.setValue(F,"batchingColorTexture",G._colorsTexture,He));let tn=X.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&j.update(G,X,ci),(Wn||Ee.receiveShadow!==G.receiveShadow)&&(Ee.receiveShadow=G.receiveShadow,rt.setValue(F,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(ni.envMapIntensity.value=D.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=ox()),Wn){if(rt.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ee.needsLights&&fp(ni,us),fe&&z.fog===!0&&oe.refreshFogUniforms(ni,fe),oe.refreshMaterialUniforms(ni,z,_e,De,E.state.transmissionRenderTarget[M.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let It=y,Jt=0;for(let Tn of E.state.lightProbeGridArray)Tn.texture!==null&&(It.textures[Jt]=Tn.texture,It.min[Jt]=Tn.boundingBox.min,It.max[Jt]=Tn.boundingBox.max,It.resolution[Jt]=Tn.resolution,Jt++);for(let Tn in It)It[Tn].length=Jt;ni.probesSH.value=It.textures,ni.probesMin.value=It.min,ni.probesMax.value=It.max,ni.probesResolution.value=It.resolution}mr.upload(F,cu(Ee),ni,He)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(mr.upload(F,cu(Ee),ni,He),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&rt.setValue(F,"center",G.center),rt.setValue(F,"modelViewMatrix",G.modelViewMatrix),rt.setValue(F,"normalMatrix",G.normalMatrix),rt.setValue(F,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let It=z.uniformsGroups;for(let Jt=0,Tn=It.length;Jt<Tn;Jt++){let du=It[Jt];Ie.update(du,ci),Ie.bind(du,ci)}}return ci}function fp(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function pp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(M,D,X){let z=Ne.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ne.get(M.texture).__webglTexture=D,Ne.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let X=Ne.get(M);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,X=0){ne=M,q=D,W=X;let z=null,G=!1,fe=!1;if(M){let ue=Ne.get(M);if(ue.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(F.FRAMEBUFFER,ue.__webglFramebuffer),ie.copy(M.viewport),Re.copy(M.scissor),We=M.scissorTest,pe.viewport(ie),pe.scissor(Re),pe.setScissorTest(We),$=-1;return}else if(ue.__webglFramebuffer===void 0)He.setupRenderTarget(M);else if(ue.__hasExternalTextures)He.rebindTextures(M,Ne.get(M.texture).__webglTexture,Ne.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let qe=M.depthTexture;if(ue.__boundDepthTexture!==qe){if(qe!==null&&Ne.has(qe)&&(M.width!==qe.image.width||M.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(M)}}let ye=M.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(fe=!0);let Ce=Ne.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ce[D])?z=Ce[D][X]:z=Ce[D],G=!0):M.samples>0&&He.useMultisampledRTT(M)===!1?z=Ne.get(M).__webglMultisampledFramebuffer:Array.isArray(Ce)?z=Ce[X]:z=Ce,ie.copy(M.viewport),Re.copy(M.scissor),We=M.scissorTest}else ie.copy(Oe).multiplyScalar(_e).floor(),Re.copy(ft).multiplyScalar(_e).floor(),We=xt;if(X!==0&&(z=V),pe.bindFramebuffer(F.FRAMEBUFFER,z)&&pe.drawBuffers(M,z),pe.viewport(ie),pe.scissor(Re),pe.setScissorTest(We),G){let ue=Ne.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ue.__webglTexture,X)}else if(fe){let ue=D;for(let ye=0;ye<M.textures.length;ye++){let Ce=Ne.get(M.textures[ye]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ye,Ce.__webglTexture,X,ue)}}else if(M!==null&&X!==0){let ue=Ne.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ue.__webglTexture,X)}$=-1};function uu(M){let D=Ne.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=Rt.textureFormatReadable(M.format),D.__typeReadable=Rt.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,X,z,G,fe,Me,ue=0){if(!(M&&M.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Me!==void 0&&(ye=ye[Me],Array.isArray(ye)&&(ye=ye[0])),ye){pe.bindFramebuffer(F.FRAMEBUFFER,ye);try{let Ce=M.textures[ue],qe=Ce.format,et=Ce.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ue);let we=uu(Ce);if(we.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-z&&X>=0&&X<=M.height-G&&F.readPixels(D,X,z,G,ae.convert(qe),ae.convert(et),fe)}finally{let Ce=ne!==null?Ne.get(ne).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(M,D,X,z,G,fe,Me,ue=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Me!==void 0&&(ye=ye[Me],Array.isArray(ye)&&(ye=ye[0])),ye)if(D>=0&&D<=M.width-z&&X>=0&&X<=M.height-G){pe.bindFramebuffer(F.FRAMEBUFFER,ye);let Ce=M.textures[ue],qe=Ce.format,et=Ce.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ue);let we=uu(Ce);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.bufferData(F.PIXEL_PACK_BUFFER,fe.byteLength,F.STREAM_READ),F.readPixels(D,X,z,G,ae.convert(qe),ae.convert(et),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let kt=ne!==null?Ne.get(ne).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,kt);let bt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nd(F,bt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,fe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(tt),F.deleteSync(bt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,X=0){let z=Math.pow(2,-X),G=Math.floor(M.image.width*z),fe=Math.floor(M.image.height*z),Me=D!==null?D.x:0,ue=D!==null?D.y:0;He.setTexture2D(M,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Me,ue,G,fe),pe.unbindTexture()},this.copyTextureToTexture=function(M,D,X=null,z=null,G=0,fe=0){let Me,ue,ye,Ce,qe,et,we,tt,kt,bt=M.isCompressedTexture?M.mipmaps[fe]:M.image;if(X!==null)Me=X.max.x-X.min.x,ue=X.max.y-X.min.y,ye=X.isBox3?X.max.z-X.min.z:1,Ce=X.min.x,qe=X.min.y,et=X.isBox3?X.min.z:0;else{let rt=Math.pow(2,-G);Me=Math.floor(bt.width*rt),ue=Math.floor(bt.height*rt),M.isDataArrayTexture?ye=bt.depth:M.isData3DTexture?ye=Math.floor(bt.depth*rt):ye=1,Ce=0,qe=0,et=0}z!==null?(we=z.x,tt=z.y,kt=z.z):(we=0,tt=0,kt=0);let _t=ae.convert(D.format),li=ae.convert(D.type),Ee;D.isData3DTexture?(He.setTexture3D(D,0),Ee=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(He.setTexture2DArray(D,0),Ee=F.TEXTURE_2D_ARRAY):(He.setTexture2D(D,0),Ee=F.TEXTURE_2D),pe.activeTexture(F.TEXTURE0),pe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),pe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),pe.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let bi=pe.getParameter(F.UNPACK_ROW_LENGTH),ot=pe.getParameter(F.UNPACK_IMAGE_HEIGHT),hs=pe.getParameter(F.UNPACK_SKIP_PIXELS),ci=pe.getParameter(F.UNPACK_SKIP_ROWS),ya=pe.getParameter(F.UNPACK_SKIP_IMAGES);pe.pixelStorei(F.UNPACK_ROW_LENGTH,bt.width),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt.height),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ce),pe.pixelStorei(F.UNPACK_SKIP_ROWS,qe),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,et);let Wn=M.isDataArrayTexture||M.isData3DTexture,us=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let rt=Ne.get(M),ni=Ne.get(D),tn=Ne.get(rt.__renderTarget),It=Ne.get(ni.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,tn.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Jt=0;Jt<ye;Jt++)Wn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(M).__webglTexture,G,et+Jt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(D).__webglTexture,fe,kt+Jt)),F.blitFramebuffer(Ce,qe,Ce+Me,qe+ue,we,tt,we+Me,tt+ue,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||Ne.has(M)){let rt=Ne.get(M),ni=Ne.get(D);pe.bindFramebuffer(F.READ_FRAMEBUFFER,A),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let tn=0;tn<ye;tn++)Wn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rt.__webglTexture,G,et+tn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,rt.__webglTexture,G),us?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ni.__webglTexture,fe,kt+tn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ni.__webglTexture,fe),G!==0?F.blitFramebuffer(Ce,qe,Ce+Me,qe+ue,we,tt,we+Me,tt+ue,F.COLOR_BUFFER_BIT,F.NEAREST):us?F.copyTexSubImage3D(Ee,fe,we,tt,kt+tn,Ce,qe,Me,ue):F.copyTexSubImage2D(Ee,fe,we,tt,Ce,qe,Me,ue);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else us?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(Ee,fe,we,tt,kt,Me,ue,ye,_t,li,bt.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Ee,fe,we,tt,kt,Me,ue,ye,_t,bt.data):F.texSubImage3D(Ee,fe,we,tt,kt,Me,ue,ye,_t,li,bt):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,fe,we,tt,Me,ue,_t,li,bt.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,fe,we,tt,bt.width,bt.height,_t,bt.data):F.texSubImage2D(F.TEXTURE_2D,fe,we,tt,Me,ue,_t,li,bt);pe.pixelStorei(F.UNPACK_ROW_LENGTH,bi),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ot),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,hs),pe.pixelStorei(F.UNPACK_SKIP_ROWS,ci),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,ya),fe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(Ee),pe.unbindTexture()},this.initRenderTarget=function(M){Ne.get(M).__webglFramebuffer===void 0&&He.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?He.setTextureCube(M,0):M.isData3DTexture?He.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?He.setTexture2DArray(M,0):He.setTexture2D(M,0),pe.unbindTexture()},this.resetState=function(){q=0,W=0,ne=null,pe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Ve={uTime:{value:0},uDist:{value:0},uCurve:{value:new Ge},uA:{value:new xe},uB:{value:new xe},uC:{value:new xe},uFog:{value:new xe},uOD:{value:0},uSpeed:{value:0},uTwist:{value:new at(0,1,0,0)},uHill:{value:0},uLevel:{value:0},uBeat:{value:0},uWarn:{value:0},uCalm:{value:0},uCB:{value:0},uSun:{value:new U(0,1,0)},uSunC:{value:new xe},uAmb:{value:new xe}},Il=`
  uniform float uTime, uDist, uOD, uSpeed, uBeat, uWarn, uLevel, uCalm, uCB;
  uniform vec3 uA, uB, uC, uFog;
  float hash(float n){ return fract(sin(n*127.1)*43758.5453); }
  float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x), mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x), f.y); }
`,lx=`
  uniform vec2 uCurve; uniform float uMirror, uHill; uniform vec4 uTwist;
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
    w.xy += uCurve * d * d;
    // Terrain shifts: the land ahead rolls in hills and dips, flattening out before it reaches you.
    w.y += uHill*(hill(uDist + d) - hill(uDist))*smoothstep(0., 45., d);
    return projectionMatrix * viewMatrix * vec4(w, 1.);
  }
`,cx=`
  uniform float uMirror; varying float vDepth;
  // Fine detail becomes flicker once it is smaller than a pixel, so patterns settle to a flat tone with distance.
  float near(float a, float b){ return smoothstep(b, a, vDepth); }
  // New hazards and orbs melt in out of the haze instead of popping.
  float arrive(){ return smoothstep(332., 270., vDepth); }
  vec3 fog(vec3 c, float range){
    float q = vDepth/range, f = exp(-q*q);
    if(uMirror < 0.) c *= .42;
    return mix(uFog, c, f);
  }
`;function yf({vs:s,fs:e,uniforms:t={},mirror:i=!1,...n}){return new vi({uniforms:{...Ve,uMirror:{value:i?-1:1},...t},vertexShader:Il+lx+s,fragmentShader:Il+cx+e,side:i?dt:Di,...n})}var Nt={transparent:!0,depthWrite:!1,blending:kn},Oh=new Set;function Ye(s,e,t,{reflect:i=!0,order:n=2}={}){let r=new si(e,yf(t));if(r.frustumCulled=!1,r.renderOrder=n,s.add(r),i){let a=new si(e,yf({...t,mirror:!0}));a.frustumCulled=!1,a.renderOrder=n-10,s.add(a),r.userData.mirror=a,Oh.add(a)}return r}var Lt=class{constructor(e,t,i,n=!0){let r=this.geo=new Zr;r.index=e.index;for(let a in e.attributes)r.setAttribute(a,e.attributes[a]);this.max=i,this.n=0,this.a={};for(let[a,o]of Object.entries(t)){let l=new cr(new Float32Array(i*o),o);n&&l.setUsage(Ls),r.setAttribute(a,l),this.a[a]=l}r.instanceCount=0}reset(){this.n=0}set(e,t,i,n,r,a){let o=this.a[e],l=t*o.itemSize,c=o.array;c[l]=i,o.itemSize>1&&(c[l+1]=n),o.itemSize>2&&(c[l+2]=r),o.itemSize>3&&(c[l+3]=a)}next(){return this.n<this.max?this.n++:-1}commit(){this.geo.instanceCount=this.n;for(let e in this.a){let t=this.a[e];t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}}};function Gi(s){let e=s.index?s.toNonIndexed():s;e.computeVertexNormals();let t=e.attributes.position.count,i=new Float32Array(t*3);for(let n=0;n<t;n++)i[n*3+n%3]=1;return e.setAttribute("bary",new Ut(i,3)),e}var nt=(s,e,t,i)=>s+(e-s)*(1-Math.exp(-t*i));var hx="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Uh=(s,e,t={})=>new vi({vertexShader:hx,fragmentShader:s,uniforms:e,depthTest:!1,depthWrite:!1,...t}),Ll=class{constructor(e){this.r=e,this.scene=new Ss,this.cam=new As,this.quad=new si(new Wt(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let t=()=>({value:null});this.down=Uh(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c = min(max(texture2D(tex, vUv + o*px).rgb, vec3(0.)), vec3(24.)); return first > .5 ? c/(1. + .6*max(c.r, max(c.g, c.b))) : c; } // tame lone bright pixels, or the glow twinkles
      void main(){
        vec3 c = s(vec2(0))*.25 + (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125
               + (s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;
        if(first > .5){ float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.35, 1.1, l); }
        gl_FragColor = vec4(c, 1.);
      }`,{tex:t(),px:{value:new Ge},first:{value:0}}),this.up=Uh(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float gain;
      vec3 s(vec2 o){ return texture2D(tex, vUv + o*px).rgb; }
      void main(){
        vec3 c = s(vec2(0))*4. + (s(vec2(-1,0))+s(vec2(1,0))+s(vec2(0,-1))+s(vec2(0,1)))*2.
               + s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1));
        gl_FragColor = vec4(c/16.*gain, 1.);
      }`,{tex:t(),px:{value:new Ge},gain:{value:1}},{blending:kn,transparent:!0}),this.u={uCRT:{value:1},tex:t(),bloom:t(),uBloom:{value:.9},uBlur:{value:0},uChroma:{value:0},uCenter:{value:new Ge(.5,.55)},uFlash:{value:new at(1,1,1,0)},uVig:{value:1},uHurt:{value:0},uTime:{value:0},uAspect:{value:1.7},uShock:{value:new at(.5,.4,0,0)},uOD:{value:0},uStyle:{value:0},uTint:{value:new xe},uSat:{value:1},uFade:{value:1},uWarp:{value:0},uRain:{value:0},uDmg:{value:0},uWet:{value:0},uNova:{value:0},uCalm:{value:0},uFilter:{value:0}},this.comp=Uh(`
      varying vec2 vUv;
      uniform sampler2D tex, bloom; uniform vec2 uCenter; uniform vec4 uFlash, uShock; uniform vec3 uTint;
      uniform float uDmg, uWet, uCRT, uBloom, uBlur, uChroma, uVig, uHurt, uTime, uAspect, uOD, uStyle, uSat, uFade, uWarp, uRain, uNova, uCalm, uFilter;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec2 cu = vUv - .5; cu *= 1. + dot(cu*vec2(uAspect*.6, 1.), cu*vec2(uAspect*.6, 1.))*.07*uCRT; // a gently curved tube
        vec2 uv = cu + .5, q = (uv - uCenter)*vec2(uAspect, 1.); float r = length(q);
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
      }`,this.u,{defines:{SAMPLES:8}}),this.mips=[],this.bloomOn=!0}configure({samples:e,msaa:t,bloom:i}){this.comp.defines.SAMPLES=e,this.comp.needsUpdate=!0,this.msaa=t,this.bloomOn=i,this.w&&this.resize(this.w,this.h,!0)}resize(e,t,i){if(e=Math.max(2,Math.round(e)),t=Math.max(2,Math.round(t)),!i&&e===this.w&&t===this.h)return;this.w=e,this.h=t,this.rt?.dispose(),this.mips.forEach(o=>o.dispose()),this.mips=[];let n={type:Hi,minFilter:ei,magFilter:ei};this.rt=new pi(e,t,{...n,samples:this.msaa,depthBuffer:!0});let r=e,a=t;for(let o=0;o<6;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.mips.push(new pi(r,a,{...n,depthBuffer:!1}));this.u.uAspect.value=e/t}draw(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}render(e,t){let i=this.r;if(i.autoClear=!0,i.setRenderTarget(this.rt),i.render(e,t),this.bloomOn){let r=this.rt,a=this.down.uniforms,o=this.up.uniforms;this.mips.forEach((l,c)=>{a.tex.value=r.texture,a.px.value.set(1/r.width,1/r.height),a.first.value=c?0:1,this.draw(this.down,l),r=l}),i.autoClear=!1;for(let l=this.mips.length-1;l>0;l--){let c=this.mips[l];o.tex.value=c.texture,o.px.value.set(1/c.width,1/c.height),o.gain.value=.82,this.draw(this.up,this.mips[l-1])}i.autoClear=!0}this.u.tex.value=this.rt.texture,this.u.bloom.value=this.mips[0].texture;let n=this.u.uBloom.value;this.bloomOn||(this.u.uBloom.value=0),this.draw(this.comp,null),this.u.uBloom.value=n}};var Dl=`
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
`;var xr=s=>{let e=s.index?s.toNonIndexed():s;return e.computeVertexNormals(),e},vr=s=>xr(s.translate(0,.5,0)),bf=(s,e=12)=>new Mt(.42,.08,6,e,s);function ux(){let s=[],t=n=>[n,.34*Math.sin(n*2.3)-.62*n*n*n,.17*Math.sin(Math.PI*Math.min(1,n*.92+.08))];for(let n=0;n<5;n++){let[r,a,o]=t(n/5),[l,c,h]=t((n+1)/5);for(let u of[-1,1])s.push(r,a,0,l,c,0,l,c-h*.5,u*h,r,a,0,l,c-h*.5,u*h,r,a-o*.5,u*o)}let i=new vt;return i.setAttribute("position",new $e(s,3)),i.computeVertexNormals(),i}var dx={box:()=>vr(new ri(1,1,1)),cyl:()=>vr(new mi(.42,.5,1,7)),rod:()=>vr(new mi(.5,.5,1,10)),hex:()=>vr(new mi(.5,.5,1,6)),cone:()=>vr(new gi(.5,1,8)),pyr:()=>vr(new gi(.7071,1,4).rotateY(Math.PI/4)),dome:()=>xr(new Li(.5,12,5,0,Math.PI*2,0,Math.PI/2).scale(1,2,1)),ball:()=>xr(new Ii(.5,2)),gem:()=>xr(new Vt(.5)),ring:()=>xr(bf(Math.PI*2,18)),arch:()=>xr(bf(Math.PI)),frond:ux},Yt=class{constructor(){this.lists={}}add(e,t,i,n,r,a,{yaw:o=0,tilt:l=0,sway:c=0,spin:h=0,bob:u=0,glow:d=0,stripe:f=0,ph:m=t*1.7+n*.37}={}){(this.lists[e]||=[]).push([t,i,n,o,r,a,d,c,h,u,l,f,m])}build(e,t){for(let i in this.lists){let n=this.lists[i],r=new Lt(dx[i](),{iPos:4,iSize:4,iCol:4,iMove:4,iPh:1},n.length,!1);n.forEach(([a,o,l,c,h,u,d,f,m,x,p,g,_],S)=>{r.set("iPh",S,_),r.set("iPos",S,a,o,l,c),r.set("iSize",S,h[0],h[1],h[2],g),r.set("iCol",S,u[0],u[1],u[2],d),r.set("iMove",S,f,m,x,p)}),r.n=n.length,r.commit(),Ye(e,r.geo,{uniforms:{uLoop:{value:t},uSun:Ve.uSun,uSunC:Ve.uSunC,uAmb:Ve.uAmb},side:i==="frond"?dt:Di,vs:fx,fs:px},{reflect:!1,order:1})}}},fx=`
  attribute vec4 iPos, iSize, iCol, iMove; attribute float iPh; uniform float uLoop; varying vec3 vN, vL; varying vec4 vC; varying float vSt;
  void main(){
    float z = mod(iPos.z + uDist, uLoop) - uLoop + 40., ph = iPh;
    vec3 q = position*iSize.xyz, n = normal/iSize.xyz; float c = cos(iMove.w), s = sin(iMove.w); mat2 t = mat2(c,s,-s,c); q.xy = t*q.xy; n.xy = t*n.xy;
    float a = iPos.w + uTime*iMove.y; c = cos(a); s = sin(a); mat2 y = mat2(c,s,-s,c); q.xz = y*q.xz; n.xz = y*n.xz;
    float lift = q.y*q.y/max(iSize.y*iSize.y, 1.); q.x += sin(uTime*1.3 + ph)*iMove.x*min(lift, 1.5); q.y += sin(uTime*.9 + ph)*iMove.z;
    vN = n; vL = position; vC = iCol; vSt = iSize.w; gl_Position = place(vec3(iPos.xy, z) + q);
  }`,px=`
  varying vec3 vN, vL; varying vec4 vC; varying float vSt; uniform vec3 uSun, uSunC, uAmb;
  void main(){
    vec3 n = normalize(vN), col = vC.rgb; if(!gl_FrontFacing) n = -n;
    if(vSt > .5){ float k = fract(vL.y*vSt + atan(vL.z, vL.x)*.159); col = mix(col, vec3(.80,.80,.76), mix(.5, smoothstep(.46,.52,k)*smoothstep(1.,.94,k), near(50., 140.))); }
    float l = max(0., dot(n, uSun)*.6 + .4);
    vec3 c = col*(uAmb*(.75 + .25*n.y) + uSunC*l*l) + vC.rgb*vC.w;
    gl_FragColor = vec4(fog(c, 235.), 1.);
  }`;var O=(s,e,t)=>[s,e,t],Be=(s,e,t=.2)=>{let i=s.range(1-t,1+t);return[e[0]*i,e[1]*i,e[2]*i]},wf={coast:{sky:4,a:"#4fe3ff",b:"#ff8a3c",c:"#ffc46b",fog:[.42,.13,.085],sun:[[.15,.45,-.9],[.95,.5,.28],[.24,.17,.26]],air:{color:[1,.7,.4],size:.07,fall:-.2,drift:.8,alpha:.35}},reef:{sky:5,a:"#4ff0ff",b:"#3ad6b8",c:"#ffd27a",fog:[.012,.135,.185],sun:[[.2,1,.1],[.42,.75,.72],[.1,.23,.28]],air:{color:[.6,.95,1],size:.16,fall:-2.4,drift:.7,alpha:.35,ring:1}},dune:{sky:6,a:"#6fe9ff",b:"#ffb35c",c:"#ff8f4a",fog:[.4,.205,.09],sun:[[-.45,.6,-.5],[.95,.62,.34],[.24,.17,.15]],air:{color:[.9,.62,.35],size:.07,fall:.2,drift:7,alpha:.4}},frost:{sky:7,a:"#7fe8ff",b:"#8fb8ff",c:"#d8ecff",fog:[.27,.36,.49],sun:[[.4,.6,-.5],[.52,.52,.58],[.22,.28,.4]],air:{color:[.92,.96,1],size:.13,fall:3.2,drift:1.8,alpha:.75}},candy:{sky:8,a:"#5ff5ff",b:"#8dffb0",c:"#ffe27a",fog:[.17,.35,.36],sun:[[-.3,.8,.5],[.62,.6,.55],[.26,.26,.34]],air:{color:[1,.95,.7],size:.12,fall:.8,drift:1.2,alpha:.5}},haunt:{sky:9,a:"#8dffcf",b:"#8ae05a",c:"#ffae4a",fog:[.034,.072,.052],sun:[[.35,.7,-.6],[.26,.36,.26],[.05,.075,.1]],air:{color:[.75,1,.45],size:.1,fall:-.3,drift:1,alpha:.7}},caldera:{sky:10,a:"#ffc48a",b:"#ff7a2a",c:"#ffb04a",fog:[.155,.036,.014],sun:[[0,.25,-1],[.75,.25,.1],[.11,.07,.08]],air:{color:[1,.45,.1],size:.1,fall:-3.2,drift:1.6,alpha:.9}},cloud:{sky:12,a:"#5fe8ff",b:"#7fb8ff",c:"#ffd88a",fog:[.085,.15,.3],sun:[[.35,.75,-.5],[.8,.74,.62],[.22,.27,.4]],air:{color:[1,1,1],size:.22,fall:.3,drift:3.2,alpha:.22}},lunar:{sky:13,a:"#8fe9ff",b:"#a6b4ff",c:"#ffd27a",fog:[.016,.018,.03],sun:[[-.6,.45,-.4],[.95,.95,.9],[.07,.08,.12]],air:{color:[.8,.85,1],size:.06,fall:-.15,drift:.4,alpha:.3}},sakura:{sky:14,a:"#7ff0ff",b:"#ff8fc0",c:"#ffc27a",fog:[.36,.17,.2],sun:[[.1,.3,-.95],[.95,.62,.55],[.22,.16,.24]],air:{color:[1,.62,.78],size:.14,fall:1.1,drift:2.4,alpha:.8}},rust:{sky:15,a:"#6fe6ff",b:"#ff9a3c",c:"#ffcf6a",fog:[.17,.085,.04],sun:[[.3,.5,-.8],[.8,.46,.22],[.12,.09,.08]],air:{color:[1,.55,.2],size:.08,fall:-1.2,drift:1.4,alpha:.75}},storm:{sky:16,a:"#7fe8ff",b:"#ffe14a",c:"#d8e2ff",fog:[.06,.07,.1],sun:[[-.2,.7,-.6],[.42,.46,.58],[.1,.11,.15]],air:{color:[.75,.82,1],size:.06,fall:9,drift:3,alpha:.55}},savanna:{sky:17,a:"#6fe9ff",b:"#ff8a3a",c:"#ffd06a",fog:[.38,.14,.05],sun:[[0,.22,-1],[1,.52,.22],[.22,.13,.11]],air:{color:[1,.7,.35],size:.06,fall:-.1,drift:2.2,alpha:.3}},vapor:{sky:18,a:"#5ff0ff",b:"#ff8ee0",c:"#b89cff",fog:[.34,.2,.42],sun:[[.3,.6,-.7],[.8,.62,.78],[.3,.24,.38]],air:{color:[1,.8,1],size:.1,fall:-.15,drift:.6,alpha:.35}},swamp:{sky:19,a:"#7fffc8",b:"#9dff3a",c:"#ffcf5a",fog:[.035,.075,.035],sun:[[.3,.5,-.7],[.3,.42,.22],[.06,.1,.06]],air:{color:[.7,1,.3],size:.09,fall:-.6,drift:.7,alpha:.8}},canopy:{sky:11,a:"#7dffd8",b:"#b6e04a",c:"#ffe08a",fog:[.13,.19,.065],sun:[[.3,.8,-.45],[.6,.56,.28],[.1,.16,.1]],air:{color:[.9,1,.5],size:.09,fall:-.2,drift:.8,alpha:.65}}};function Mf(s,e,t,i,n){let r=e.range(-.22,.22),a=[t-Math.sin(r)*n,Math.cos(r)*n];s.add("cyl",t,0,i,[.55,n,.55],Be(e,O(.17,.085,.05)),{tilt:r});for(let o=0,l=e.next()*6;o<8;o++){let c=e.range(3.4,4.6);s.add("frond",a[0],a[1]-.1,i,[c,c*.8,c],Be(e,O(.045,.16,.085),.35),{yaw:l+o*.785,sway:.25})}}function mx(s,e,t,i,n){let r=Be(e,O(.035,.115,.095),.3);s.add("cyl",t,0,i,[n*.08,n*.3,n*.08],O(.07,.04,.03));for(let a=0;a<3;a++){let o=n*(.48-a*.12),l=n*(.14+a*.24);s.add("cone",t,l,i,[o,n*.42,o],r,{yaw:a}),s.add("cone",t,l+n*.2,i,[o*.56,n*.235,o*.56],O(.55,.63,.72),{yaw:a})}}function gx(s,e,t,i,n){let r=O(.03,.034,.036),a=e.range(-.12,.12);s.add("cyl",t,0,i,[.8,n*.62,.8],r,{tilt:a});for(let o=0;o<6;o++){let l=n*e.range(.28,.6),c=n*e.range(.25,.5);s.add("cyl",t-Math.sin(a)*l,l,i,[.3,c,.3],r,{tilt:e.range(.5,1.15)*(o%2?1:-1),yaw:e.range(-1,1)})}}function vx(s,e,t,i,n){s.add("cyl",t,0,i,[n*.11,n,n*.11],Be(e,O(.085,.062,.036)));for(let r=0;r<4;r++)s.add("ball",t+e.range(-.2,.2)*n,n*e.range(.78,1.08),i+e.range(-.2,.2)*n,[n*e.range(.45,.7),n*e.range(.22,.34),n*e.range(.45,.7)],Be(e,O(.045,.13,.035),.4));for(let r=0;r<2;r++)s.add("rod",t+e.range(-.25,.25)*n,n*.35,i,[.12,n*.5,.12],O(.05,.12,.03),{sway:.5})}function Fh(s,e,t,i,n){let r=O(.085,.125,.075),a=O(.13,.16,.09),o={ph:e+t,sway:0},l=Math.PI/2;s.add("ball",e,7*i,t,[5.2*i,5.6*i,11*i],r,o),s.add("ball",e,6.2*i,t+.5*i,[4.6*i,4.4*i,9.4*i],a,o);for(let[c,h]of[[-1.6,-3.2],[1.6,-3.2],[-1.6,3.4],[1.6,3.4]])s.add("cyl",e+c*i,0,t+h*i,[1.9*i,6.4*i,1.9*i],r,o);s.add("cyl",e,8*i,t+3.6*i,[1.7*i,11.5*i,1.7*i],r,{...o,tilt:-.55,yaw:l,sway:.06}),s.add("ball",e,17.4*i,t+10.4*i,[1.9*i,1.7*i,3.6*i],r,{...o,sway:.06}),s.add("ball",e+.55*i,17.9*i,t+11.6*i,[.35*i,.35*i,.35*i],O(.9,.8,.3),{...o,glow:.4,sway:.06}),s.add("ball",e-.55*i,17.9*i,t+11.6*i,[.35*i,.35*i,.35*i],O(.9,.8,.3),{...o,glow:.4,sway:.06}),s.add("cone",e,6.6*i,t-4.6*i,[2.8*i,14*i,2.8*i],r,{...o,tilt:1.42,yaw:l});for(let c=0;c<5;c++)s.add("pyr",e,9.1*i-Math.abs(c-2)*.4*i,t+(c-2)*2.2*i,[.9*i,1.3*i,.9*i],O(.35,.16,.06),o)}function Sf(s,e,t,i,n){let r=O(.035,.085,.13),a={bob:1.2,ph:e+i};s.add("ball",e,t,i,[7*n,6*n,22*n],r,a),s.add("ball",e,t-.9*n,i+2*n,[6*n,5*n,17*n],O(.16,.24,.27),a),s.add("ball",e,t+.4*n,i-11*n,[2.4*n,2.2*n,9*n],r,a);for(let o of[-1,1])s.add("ball",e+o*2.4*n,t+.5*n,i-15*n,[5*n,.6*n,2.4*n],r,a),s.add("ball",e+o*4.4*n,t-1.6*n,i+4*n,[5*n,.6*n,2.2*n],r,a)}var be=(s,e)=>{for(let t=0;t<s;t++)e(t%2?1:-1,t/s,t)},Ef={coast(s){let e=new ht(101),t=640,i=new Yt;be(46,(n,r)=>Mf(i,e,n*e.range(9.5,13),r*t+e.range(-3,3),e.range(8,13))),be(30,(n,r)=>{if(n>0)Mf(i,e,e.range(18,60),r*t,e.range(8,15));else{let a=e.range(6,22);i.add("dome",-e.range(55,150),-.5,r*t,[a*1.5,a*e.range(.3,.9),a],Be(e,O(.13,.07,.1)))}});for(let n=0;n<7;n++){let r=e.range(30,60);i.add("dome",e.range(95,150),-1,n*92,[r,r*e.range(.35,.6),r*1.4],Be(e,O(.12,.085,.075)))}for(let n=0;n<6;n++){let r=e.range(34,52),a=n*106+40,o=e.range(9,14),l=e.range(12,26);i.add("box",r,0,a,[o,l,o],O(.36,.22,.2));for(let c=2.4;c<l;c+=3)i.add("box",r,c,a,[o*1.06,.8,o*1.06],O(.9,.46,.16),{glow:.25})}for(let n=0;n<6;n++){let r=-e.range(26,70),a=n*107+20,o={bob:.25};i.add("ball",r,.3,a,[2.4,1.6,7],O(.5,.45,.42),o),i.add("rod",r,.5,a,[.15,8,.15],O(.4,.3,.2),o),i.add("pyr",r,1.8,a+1.2,[.2,6,4.4],O(.85,.65,.5),o)}be(32,(n,r,a)=>{a%4<2&&(i.add("rod",n*8,0,r*t,[.12,2.2,.12],O(.4,.3,.25)),i.add("cone",n*8,1.9,r*t,[2.6,.9,2.6],a%8<4?O(.75,.32,.08):O(.06,.42,.5)))}),i.build(s,t)},reef(s){let e=new ht(103),t=600,i=new Yt,n=[O(.62,.2,.1),O(.55,.38,.08),O(.1,.42,.34),O(.2,.22,.52)];be(150,(r,a)=>{let o=r*e.range(8.6,34),l=a*t+e.range(-4,4),c=e.pick(n),h=e.range(1,4.6),u=e.int(0,3);if(u===0)for(let d=0;d<5;d++)i.add("cone",o,0,l,[h*.22,h*e.range(.7,1.2),h*.22],Be(e,c),{tilt:e.range(-.7,.7),yaw:e.next()*6});else if(u===1)i.add("dome",o,0,l,[h,h*.55,h],Be(e,c));else if(u===2)i.add("cyl",o,0,l,[h*.2,h*.6,h*.2],Be(e,c)),i.add("ball",o,h*.65,l,[h*1.2,h*.25,h*1.2],Be(e,c));else for(let d=0;d<3;d++)i.add("cyl",o+d*.5,0,l+d%2*.6,[.5,h*e.range(.5,1),.5],Be(e,c))}),be(70,(r,a)=>{let o=r*e.range(9.5,46),l=e.range(6,19);for(let c=0;c<2;c++)i.add("cone",o+c*.8,0,a*t+c,[.6,l*(1-c*.2),.25],Be(e,O(.05,.22,.1)),{sway:2.2})}),be(44,(r,a)=>{let o=e.range(6,20);i.add("dome",r*e.range(34,110),-1,a*t,[o,o*e.range(.6,1.8),o],Be(e,O(.06,.12,.15)))}),be(26,(r,a)=>{let o=r*e.range(8,34),l=e.range(7,20),c=a*t,h=e.range(1.4,3.6),u=e.chance(.5)?O(.3,.75,.85):O(.75,.55,.85),d=o+c;i.add("dome",o,l,c,[h,h*.7,h],u,{glow:.35,bob:1.4,ph:d});for(let f=0;f<5;f++)i.add("cone",o+Math.cos(f*1.26)*h*.28,l+.05,c+Math.sin(f*1.26)*h*.28,[.16,h*1.4,.16],u,{tilt:Math.PI,glow:.2,bob:1.4,ph:d})});for(let r=0;r<8;r++){let a=(r%2?1:-1)*e.range(10,24),o=e.range(5,13),l=r*75,c=e.pick([O(.9,.55,.1),O(.75,.8,.85)]);for(let h=0;h<12;h++)i.add("gem",a+e.range(-4,4),o+e.range(-1.6,1.6),l+e.range(-5,5),[.22,.5,1.1],c,{bob:.8})}for(let r=0;r<2;r++)i.add("arch",0,-1,r*300+90,[38,36,30],O(.085,.15,.16));Sf(i,-34,24,220,1.5),Sf(i,46,30,500,1.9),i.build(s,t)},dune(s){let e=new ht(107),t=640,i=new Yt,n=O(.42,.24,.11);for(let[r,a,o]of[[-78,60,70],[92,190,92],[-110,330,110],[70,470,60],[-64,560,44]])i.add("pyr",r,-1,a,[o,o*.64,o],O(.4,.22,.1)),i.add("pyr",r,o*.5-1,a,[o*.222,o*.145,o*.222],O(.85,.6,.2),{glow:.2});be(56,(r,a,o)=>{let l=r*e.range(10.5,15),c=a*t,h=e.chance(.35)?e.range(2,5):9;i.add("box",l,0,c,[2.2,.8,2.2],Be(e,n)),i.add("rod",l,.8,c,[1.5,h,1.5],Be(e,n,.1)),h===9&&(i.add("box",l,9.8,c,[2.3,.9,2.3],Be(e,n)),o%4<2&&i.add("box",l,10.7,c+t/56,[2,1.1,t/28+2],Be(e,n)))}),be(14,(r,a)=>{let o=r*e.range(18,26),l=a*t+12;i.add("box",o,0,l,[2,15,2],O(.34,.19,.09)),i.add("pyr",o,15,l,[2,2.2,2],O(.9,.62,.2),{glow:.3})}),be(40,(r,a)=>{let o=e.range(18,50);i.add("dome",r*e.range(40,120),-2,a*t,[o,e.range(4,12),o*.8],Be(e,O(.36,.19,.085),.1),{yaw:e.next()*3})}),be(34,(r,a)=>{let o=r*e.range(8.4,30),l=a*t+5,c=e.range(2,4),h=Be(e,O(.09,.16,.07));i.add("cyl",o,0,l,[.7,c,.7],h);for(let u of[-1,1])i.add("cyl",o,c*.45,l,[.4,1,.4],h,{tilt:u*1.5}),i.add("cyl",o+u*.95,c*.45,l,[.4,c*.4,.4],h)});for(let r of[0,320]){for(let a of[-1,1])i.add("box",a*14,0,r,[6,19,7],O(.38,.21,.1)),i.add("box",a*14,19,r,[7,1.6,8],n),i.add("box",a*14,4,r+3.6,[2.4,9,.5],O(.95,.55,.15),{glow:.25});i.add("box",0,17,r,[24,4,5],O(.38,.21,.1)),i.add("ball",0,23,r,[4,4,1],O(1,.65,.2),{glow:.5})}i.build(s,t)},frost(s){let e=new ht(109),t=640,i=new Yt,n=O(.46,.55,.66),r=O(1,.62,.22);be(110,(a,o)=>mx(i,e,a*(e.chance(.5)?e.range(10.5,22):e.range(24,75)),o*t+e.range(-3,3),e.range(7,19))),be(60,(a,o)=>{let l=e.range(3,20);i.add("dome",a*(6.6+l/2+e.range(0,60)),-.4,o*t,[l,l*e.range(.12,.3),l*1.2],Be(e,n,.1))}),be(34,(a,o)=>{let l=a*e.range(8.5,14),c=e.range(2,6);for(let h=0;h<3;h++)i.add("cone",l+h*.6,0,o*t+4,[c*.22,c*(1-h*.28),c*.22],O(.22,.48,.66),{tilt:(h-1)*.3,glow:.15})});for(let a=0;a<10;a++){let o=a%2?1:-1,l=o*e.range(19,30),c=a*64+20;i.add("box",l,0,c,[7,4,8],O(.16,.085,.05)),i.add("pyr",l,4,c,[9.6,4.4,10.6],O(.6,.68,.78)),i.add("box",l+2,6,c,[1,3,1],O(.2,.14,.12));for(let h of[-2,2])i.add("box",l-o*3.55,1.3,c+h,[.2,1.4,1.4],r,{glow:.8}),i.add("box",l+h,1.3,c+4.05,[1.3,1.4,.2],r,{glow:.8})}be(40,(a,o)=>{i.add("rod",a*7.6,0,o*t,[.16,2.4,.16],O(.12,.08,.06)),i.add("ball",a*7.6,2.5,o*t,[.5,.5,.5],O(1,.7,.3),{glow:.9})});for(let a=0;a<5;a++)i.add("cone",(a%2?1:-1)*e.range(80,130),-3,a*128,[80,e.range(45,75),80],O(.2,.26,.36));i.build(s,t)},candy(s){let e=new ht(113),t=600,i=new Yt,n=[O(.1,.5,.3),O(.68,.46,.08),O(.1,.34,.62),O(.62,.22,.1),O(.5,.5,.52)],r=O(.75,.75,.7);be(60,(a,o)=>{let l=a*e.range(9,26),c=o*t,h=e.range(4,12),u=e.range(2.4,5.4),d=h+u*.4;i.add("rod",l,0,c,[.3,h,.3],r),i.add("ball",l,d,c,[u,u,u*.34],e.pick(n)),i.add("ring",l,d,c,[u*.72,u*.72,u*.95],r),i.add("ball",l,d,c,[u*.24,u*.24,u*.42],r)}),be(40,(a,o,l)=>{let c=a*8.6,h=o*t+6,u=4.4,d=l%4<2?n[3]:n[0];i.add("rod",c,0,h,[.5,u,.5],d,{stripe:5}),i.add("arch",c+a*.85,u,h,[2.02,2.3,1.6],d,{stripe:3})}),be(70,(a,o)=>{let l=e.range(2,7);i.add("dome",a*e.range(13,60),0,o*t+3,[l,l*.85,l],Be(e,e.pick(n),.15))}),be(22,(a,o)=>{let l=a*e.range(24,46),c=o*t,h=e.range(7,13);i.add("ring",l,h*.46,c,[h,h,h*1.1],O(.48,.27,.11)),i.add("ring",l,h*.46,c+.3,[h*1.01,h*1.01,h*.95],e.pick(n))}),be(16,(a,o)=>{let l=a*e.range(42,85),c=o*t,h=e.range(12,22);i.add("cone",l,h*1.5,c,[h,h*1.5,h],O(.46,.27,.11),{tilt:Math.PI}),i.add("ball",l,h*1.6,c,[h*1.1,h,h*1.1],O(.62,.6,.5)),i.add("ball",l,h*2.15,c,[h*.85,h*.8,h*.85],e.pick(n)),i.add("ball",l,h*2.65,c,[h*.2,h*.2,h*.2],O(.7,.12,.08))});for(let a of[80,380])i.add("arch",0,0,a,[30,34,20],n[3],{stripe:4});i.build(s,t)},haunt(s){let e=new ht(127),t=640,i=new Yt,n=O(.03,.034,.045),r=O(.022,.024,.036),a=O(1,.62,.12);be(64,(o,l)=>gx(i,e,o*e.range(10,34),l*t+e.range(-3,3),e.range(8,17))),be(90,(o,l)=>{let c=o*e.range(7.6,20),h=l*t+2,u=e.range(1,2.2),d=Be(e,O(.11,.13,.13)),f=e.range(-.18,.18);e.chance(.6)?i.add("box",c,0,h,[1.2,u,.35],d,{tilt:f}):(i.add("box",c,0,h,[.35,u*1.4,.3],d,{tilt:f}),i.add("box",c-Math.sin(f)*u,u*.85,h,[1.3,.35,.3],d,{tilt:f}))}),be(40,(o,l)=>{let c=o*e.range(7.8,16),h=l*t+7,u=e.range(.9,1.9);i.add("ball",c,u*.4,h,[u,u*.8,u],O(.7,.24,.03),{glow:.2}),i.add("cyl",c,u*.72,h,[u*.16,u*.3,u*.16],O(.06,.12,.04));for(let d of[-.2,.2])i.add("gem",c+d*u,u*.48,h+u*.45,[u*.2,u*.2,u*.16],a,{glow:1});i.add("box",c,u*.18,h+u*.43,[u*.5,u*.1,u*.12],a,{glow:1})});for(let[o,l,c]of[[-46,110,1],[50,300,1.25],[-58,470,1.4],[42,600,.9]]){i.add("box",o,0,l,[22*c,15*c,14*c],n),i.add("pyr",o,15*c,l,[25*c,9*c,17*c],r);for(let h of[-1,1]){let u=o+h*12*c;i.add("box",u,0,l,[6*c,23*c,6*c],n),i.add("pyr",u,23*c,l,[7.4*c,12*c,7.4*c],r);for(let d=0;d<3;d++)i.add("box",u,(4+d*6.5)*c,l+3.05*c,[1.5*c,2.8*c,.2],a,{glow:.55})}for(let h=0;h<8;h++)e.chance(.7)&&i.add("box",o+(h%4-1.5)*4.4*c,(3+(h>>2)*6)*c,l+7.05*c,[1.8*c,3*c,.2],a,{glow:.5})}be(20,(o,l)=>{let c=o*e.range(9,24),h=e.range(3.5,8.5),u=l*t+12,d=e.range(1.6,2.8),f=O(.5,.7,.62),m={bob:1.1,glow:.2,ph:c+u};i.add("ball",c,h,u,[d,d,d],f,m),i.add("rod",c,h-d*.85,u,[d*.98,d*.85,d*.98],f,m);for(let x=0;x<4;x++){let p=x/4*Math.PI*2+.4;i.add("cone",c+Math.cos(p)*d*.3,h-d*.85,u+Math.sin(p)*d*.3,[d*.42,d*.38,d*.42],f,{...m,tilt:Math.PI})}for(let x of[-.2,.2])i.add("ball",c+x*d,h+d*.08,u+d*.44,[d*.17,d*.26,d*.12],O(.01,.01,.02),{bob:1.1,ph:c+u});i.add("ball",c,h-d*.22,u+d*.45,[d*.14,d*.18,d*.1],O(.01,.01,.02),{bob:1.1,ph:c+u})});for(let o of[-1,1]){for(let l=0;l<t;l+=5)i.add("rod",o*6.9,0,l,[.1,1.5,.1],n),i.add("cone",o*6.9,1.5,l,[.24,.4,.24],n);for(let l=0;l<t;l+=40)i.add("box",o*6.9,1.1,l,[.08,.08,40],n)}i.build(s,t)},caldera(s){let e=new ht(131),t=600,i=new Yt,n=O(.075,.055,.058),r=O(1,.3,.03),a=O(.05,.034,.036);be(120,(o,l)=>{let c=o*e.range(9,20),h=l*t+e.range(-2,2),u=e.range(2,11);for(let d=0;d<3;d++)i.add("hex",c+o*d*1.6,0,h+d%2*1.5,[1.9,u*e.range(.6,1.3),1.9],Be(e,n,.35))}),be(46,(o,l)=>{let c=e.range(14,44),h=e.range(8,18);i.add("cone",o*e.range(26,62),-1,l*t,[h,c,h],Be(e,O(.06,.042,.045),.3),{tilt:e.range(-.15,.15),yaw:e.next()*6})});for(let[o,l,c]of[[-105,80,90],[120,250,110],[-120,430,105]])i.add("cone",o,-2,l,[c,c*.6,c],a),i.add("cone",o,c*.4,l,[c*.33,c*.205,c*.33],r,{glow:.4});be(26,(o,l)=>{let c=o*e.range(12,30),h=l*t,u=e.range(8,20);i.add("box",c,0,h,[5,u,3],Be(e,n)),i.add("box",c,0,h+1.4,[1.4,u*.98,.5],r,{glow:.75}),i.add("dome",c,-.1,h+2.5,[5,.5,5],r,{glow:.6})}),be(50,(o,l)=>{let c=e.range(.8,3.2);i.add("gem",o*e.range(8,30),c*.2,l*t+5,[c,c*1.2,c],Be(e,n,.3),{yaw:e.next()*6,tilt:e.next()})});for(let o of[50,250,450])for(let l of[-1,1])i.add("cone",l*13,-1,o,[7,26,7],n,{tilt:l*.32}),i.add("cone",l*15,-1,o+8,[5,17,5],n,{tilt:l*.3});i.build(s,t)},canopy(s){let e=new ht(137),t=640,i=new Yt,n=O(.2,.19,.13);be(60,(r,a)=>vx(i,e,r*e.range(15,46),a*t+e.range(-3,3),e.range(14,30))),be(110,(r,a)=>{let o=r*e.range(8.4,15),l=a*t,c=e.range(1.4,2.6),h=e.next()*6;for(let u=0;u<5;u++)i.add("frond",o,.2,l,[c,c*1.1,c],Be(e,O(.055,.19,.045),.35),{yaw:h+u*1.26,sway:.2})}),be(44,(r,a)=>{let o=r*e.range(9.5,26),l=a*t+6,c=e.range(1.4,6.5);i.add("cyl",o,0,l,[c*.2,c,c*.2],O(.42,.4,.28)),i.add("dome",o,c*.9,l,[c*1.05,c*.45,c*1.05],e.pick([O(.6,.32,.06),O(.12,.5,.44),O(.55,.16,.07)]),{glow:.12})});for(let[r,a,o]of[[-50,130,1],[58,330,1.3],[-62,520,1.5]]){for(let l=0;l<6;l++)i.add("box",r,l*4*o,a,[(34-l*5)*o,4*o,(34-l*5)*o],Be(e,n,.12));i.add("box",r,24*o,a,[7*o,5*o,7*o],n),i.add("box",r,25*o,a+3.55*o,[2*o,3.4*o,.2],O(.9,.75,.2),{glow:.6});for(let l=0;l<12;l++)i.add("box",r,l*2*o,a+(18.4-l*1.28)*o,[5*o,2*o,1.3*o],O(.27,.25,.17))}for(let r of[20,340]){for(let a of[-1,1])i.add("box",a*10.5,0,r,[3.4,11,3.4],n),i.add("box",a*10.5,5.5,r+1.75,[1.4,2.4,.2],O(.15,.8,.6),{glow:.4});i.add("box",0,11,r,[26,2.6,4],n),i.add("box",0,13.6,r,[12,2,3.4],n);for(let a=0;a<9;a++){let o=2+a%3*.6;i.add("rod",(a-4)*2.6,11-o,r+1.6,[.12,o,.12],O(.05,.14,.035))}}Fh(i,-27,240,1.15,-1),Fh(i,31,440,1.35,1),Fh(i,25,70,.75,1),i.build(s,t)},cloud(s){let e=new ht(139),t=640,i=new Yt,n=O(.13,.15,.21),r=O(.16,.42,.14),a=O(.3,.24,.22);be(70,(o,l)=>{let c=e.range(4,12);i.add("ball",o*e.range(9,40),e.range(-2.5,.5),l*t+e.range(-4,4),[c*1.6,c*.5,c],Be(e,n,.08))}),be(18,(o,l,c)=>{let h=o*e.range(26,70),u=e.range(10,30),d=l*t,f=e.range(8,18),m={bob:1.4,ph:h+d};i.add("cone",h,u-f*1.3,d,[f,f*1.3,f],Be(e,a),{...m,tilt:Math.PI}),i.add("dome",h,u-.2,d,[f*1.04,f*.12,f*1.04],r,m);for(let x=0;x<3;x++){let p=e.next()*6,g=e.range(0,f*.3);i.add("cyl",h+Math.cos(p)*g,u,d+Math.sin(p)*g,[.5,f*.35,.5],O(.2,.12,.07),m),i.add("ball",h+Math.cos(p)*g,u+f*.4,d+Math.sin(p)*g,[f*.3,f*.24,f*.3],Be(e,O(.12,.36,.1),.2),m)}c%3===0&&(i.add("box",h,u,d,[f*.3,f*.25,f*.3],O(.75,.7,.62),m),i.add("pyr",h,u+f*.25,d,[f*.42,f*.2,f*.42],O(.55,.16,.1),m))}),be(14,(o,l)=>{let c=o*e.range(16,44),h=e.range(12,26),u=l*t+20,d=e.range(4,6),f=e.pick([O(.8,.2,.12),O(.95,.6,.1),O(.15,.45,.8),O(.6,.2,.6)]),m={bob:1.6,ph:c*3+u};i.add("ball",c,h,u,[d,d*1.15,d],f,{...m,stripe:6}),i.add("cone",c,h-d*.95,u,[d*.5,d*.4,d*.5],f,{...m,tilt:Math.PI}),i.add("box",c,h-d*1.45,u,[1,.9,1],O(.35,.22,.12),m)});for(let o=0;o<9;o++){let l=e.range(40,90);i.add("ball",(o%2?1:-1)*e.range(90,160),e.range(-8,4),o*72,[l*1.4,l*.4,l],O(.17,.2,.27))}for(let o of[60,380])i.add("ring",0,12,o,[34,34,18],O(.85,.75,.45),{glow:.15}),i.add("ring",0,12,o,[30,30,10],O(.3,.7,.95),{glow:.35});be(30,(o,l)=>{i.add("rod",o*7.8,-1,l*t,[.18,2.8,.18],O(.85,.82,.75)),i.add("ball",o*7.8,1.9,l*t,[.6,.6,.6],O(1,.85,.5),{glow:.8,bob:.2})}),i.build(s,t)},lunar(s){let e=new ht(149),t=640,i=new Yt,n=O(.18,.18,.2),r=O(.07,.07,.085),a=O(.5,.85,1);be(60,(o,l)=>{let c=o*e.range(10,60),h=l*t,u=e.range(4,16);i.add("dome",c,-.1,h,[u,u*.07,u],Be(e,n,.1)),i.add("dome",c,-.05,h,[u*.78,u*.072,u*.78],r)}),be(60,(o,l)=>{let c=e.range(.8,3);i.add("gem",o*e.range(8,30),c*.25,l*t+3,[c,c*.8,c],Be(e,n,.25),{yaw:e.next()*6,tilt:e.next()})});for(let o=0;o<6;o++){let l=o%2?1:-1,c=l*e.range(20,34),h=o*106+30,u=e.range(8,13);i.add("dome",c,0,h,[u,u*.45,u],O(.55,.58,.62)),i.add("dome",c,0,h,[u*.7,u*.62,u*.7],O(.25,.45,.6),{glow:.35}),i.add("rod",c-l*u*.5,1,h,[1.4,1.4,14],O(.6,.6,.64),{tilt:Math.PI/2});for(let d=0;d<6;d++){let f=d/6*6.28;i.add("box",c+Math.cos(f)*u*.5,1,h+Math.sin(f)*u*.5,[1.2,.6,1.2],a,{glow:.9})}i.add("rod",c+l*6,0,h+8,[.25,9,.25],O(.6,.6,.62)),i.add("dome",c+l*6,9,h+8,[3.5,.8,3.5],O(.8,.8,.82),{tilt:.6,spin:.4})}for(let[o,l]of[[-48,200],[54,520]]){i.add("box",o,0,l,[14,1,14],O(.22,.22,.24)),i.add("rod",o,1,l,[3.4,26,3.4],O(.82,.82,.85)),i.add("cone",o,27,l,[3.4,7,3.4],O(.8,.22,.12));for(let c=0;c<4;c++)i.add("pyr",o+Math.cos(c*1.57)*2.2,1,l+Math.sin(c*1.57)*2.2,[1.4,6,.3],O(.8,.22,.12),{yaw:c*1.57});for(let c=0;c<5;c++)i.add("box",o+4,c*5.5+1,l,[.4,.5,.4],O(1,.2,.15),{glow:1});i.add("box",o+4,0,l,[1.2,28,1.2],O(.35,.35,.38))}be(40,(o,l,c)=>{i.add("rod",o*7.6,0,l*t,[.14,1.6,.14],O(.5,.5,.55)),i.add("box",o*7.6,1.6,l*t,[.4,.4,.4],c%4?a:O(1,.3,.2),{glow:1})});for(let o=0;o<6;o++){let l=e.range(60,120);i.add("dome",(o%2?1:-1)*e.range(110,170),-2,o*110,[l,l*e.range(.25,.45),l*1.3],O(.17,.17,.19))}be(6,(o,l)=>{let c=o*e.range(14,30),h=l*t+50;i.add("box",c,.8,h,[2.6,1,3.6],O(.75,.74,.7)),i.add("dome",c,1.8,h+.6,[1.6,.6,1.4],O(.3,.55,.7),{glow:.3});for(let u of[-1,1])for(let d of[-1,1])i.add("ring",c+u*1.5,.55,h+d*1.3,[1.1,1.1,.8],O(.15,.15,.16),{yaw:Math.PI/2})}),i.build(s,t)},sakura(s){let e=new ht(151),t=640,i=new Yt,n=O(.62,.08,.05),r=O(.16,.08,.07),a=[O(.95,.52,.66),O(.85,.4,.58),O(.98,.7,.78)],o=(l,c,h)=>{let u=e.range(-.2,.2);i.add("cyl",l,0,c,[h*.09,h*.75,h*.09],r,{tilt:u});for(let d=0;d<6;d++)i.add("ball",l-Math.sin(u)*h*.7+e.range(-.35,.35)*h,h*e.range(.65,.95),c+e.range(-.3,.3)*h,[h*e.range(.3,.5),h*e.range(.22,.32),h*e.range(.3,.5)],Be(e,e.pick(a),.1),{sway:.15})};be(64,(l,c)=>o(l*e.range(10,40),c*t+e.range(-3,3),e.range(6,11))),be(70,(l,c)=>{let h=l*e.range(8.6,30),u=c*t;for(let d=0;d<4;d++)i.add("rod",h+d*.45,0,u+d%2*.4,[.22,e.range(5,11),.22],Be(e,O(.16,.36,.1)),{sway:.4})});for(let l of[20,180,340,500]){for(let c of[-1,1])i.add("cyl",c*9.5,0,l,[1.1,11,1.1],n),i.add("box",c*9.5,0,l,[1.6,.8,1.6],O(.1,.08,.08));i.add("box",0,8,l,[21,.8,.8],n),i.add("box",0,10.6,l,[25,1,1.4],O(.08,.06,.06)),i.add("box",0,10,l,[23,.7,1.1],n),i.add("box",0,8.8,l+.5,[2.4,1.6,.2],O(.9,.75,.3),{glow:.3})}for(let[l,c,h]of[[-46,110,1],[52,300,1.2],[-58,470,1.4],[44,610,1]]){for(let u=0;u<5;u++){let d=(12-u*1.6)*h,f=u*5.6*h;i.add("box",l,f,c,[d*.7,4*h,d*.7],O(.55,.42,.32)),i.add("pyr",l,f+3.6*h,c,[d*1.25,2.2*h,d*1.25],O(.12,.1,.12)),i.add("box",l,f+1.2*h,c+d*.36,[d*.4,1.4*h,.2],O(1,.7,.35),{glow:.55})}i.add("rod",l,28*h,c,[.3,6*h,.3],O(.7,.55,.2))}be(36,(l,c)=>{let h=l*8,u=c*t+9;i.add("box",h,0,u,[.9,.6,.9],O(.4,.4,.42)),i.add("rod",h,.6,u,[.4,1,.4],O(.4,.4,.42)),i.add("box",h,1.6,u,[.8,.7,.8],O(1,.66,.3),{glow:.9}),i.add("pyr",h,2.3,u,[1.3,.6,1.3],O(.35,.35,.38))}),be(16,(l,c)=>{let h=l*e.range(14,30),u=e.range(5,9),d=c*t+30;i.add("rod",h,u,d,[.02,3,.02],O(.1,.1,.1)),i.add("ball",h,u-.6,d,[1.1,1.5,1.1],O(1,.42,.2),{glow:.8,bob:.3})});for(let l=0;l<5;l++){let c=e.range(70,110);i.add("cone",(l%2?1:-1)*e.range(100,160),-2,l*128,[c,c*.45,c],O(.3,.16,.24))}i.build(s,t)},rust(s){let e=new ht(157),t=640,i=new Yt,n=O(.16,.1,.08),r=O(.22,.2,.21),a=O(1,.42,.08),o=O(.85,.6,.05);for(let l=0;l<10;l++){let c=l%2?1:-1,h=c*e.range(30,70),u=l*64+10,d=e.range(30,55);i.add("cyl",h,0,u,[5,d,5],Be(e,n)),i.add("cyl",h,d,u,[4.4,.8,4.4],a,{glow:.8});for(let f=1;f<4;f++)i.add("rod",h,d*f/4,u,[5.4,.6,5.4],o);i.add("box",h,d+.5,u,[.5,.5,.5],O(1,.15,.1),{glow:1})}be(36,(l,c)=>{let h=l*e.range(12,30),u=c*t,d=e.int(1,3);for(let f=0;f<d;f++)i.add("box",h+e.range(-.4,.4),f*2.6,u,[2.4,2.6,6],e.pick([O(.45,.1,.06),O(.08,.2,.35),O(.5,.32,.06),O(.12,.28,.14)]),{stripe:3})}),be(60,(l,c)=>{let h=e.range(1,3.5);i.add(e.pick(["gem","box","cyl"]),l*e.range(8.5,22),0,c*t+4,[h,h*.8,h*1.3],Be(e,e.pick([n,r]),.3),{yaw:e.next()*6,tilt:e.range(-.5,.5)})});for(let[l,c]of[[-26,90],[30,300],[-30,500]]){let h=Math.sign(l);i.add("box",l,0,c,[3,34,3],o,{stripe:2}),i.add("box",l-h*12,34,c,[36,2.4,2.4],o),i.add("box",l+h*6,32,c,[6,4,4],r),i.add("rod",l-h*22,18,c,[.15,16,.15],O(.1,.1,.1)),i.add("box",l-h*22,15,c,[3.5,3,3.5],O(.3,.3,.32),{bob:.6})}for(let l of[40,250,460]){for(let c of[-1,1])i.add("box",c*10,0,l,[1.4,9,1.4],r);i.add("rod",0,9.6,l,[1.6,22,1.6],n,{tilt:Math.PI/2}),i.add("rod",0,8.4,l+2,[1,22,1],O(.3,.32,.2),{tilt:Math.PI/2});for(let c of[-6,0,6])i.add("box",c,8.8,l-1,[.5,.5,.5],a,{glow:1})}be(10,(l,c)=>{let h=l*e.range(24,40),u=c*t+32;i.add("box",h,0,u,[12,7,10],n),i.add("box",h-l*6.05,.5,u,[.2,5,6],a,{glow:.9})}),be(40,(l,c,h)=>{i.add("rod",l*7.4,0,c*t,[.3,1.4,.3],h%2?o:O(.1,.1,.1))}),i.build(s,t)},storm(s){let e=new ht(163),t=640,i=new Yt,n=O(.035,.06,.04),r=O(.3,.32,.36),a=O(1,.85,.2);be(26,(o,l)=>{let c=o*e.range(16,46),h=l*t+e.range(-6,6),u=e.range(14,24),d={spin:e.range(2.5,4)*(e.chance(.5)?1:-1)};i.add("rod",c,0,h,[.5,u,.5],r),i.add("ring",c,u*.72,h,[5,u*.45,5],O(.75,.78,.82),d),i.add("ring",c,u*.72,h,[5,u*.45,5],O(.62,.66,.72),{...d,yaw:1.57}),i.add("ball",c,u,h,[.6,.6,.6],O(1,.12,.08),{glow:1})});for(let o=0;o<6;o++){let l=o%2?1:-1,c=l*24,h=o*107+30;for(let u of[-1.6,1.6])i.add("box",c+u,0,h,[.35,22,.35],r,{tilt:-u*.05});for(let u of[13,18])i.add("box",c,u,h,[9,.4,.4],r);for(let u of[-4,4])i.add("gem",c+u,12.4,h,[.5,1.2,.5],a,{glow:.8})}be(48,(o,l)=>{let c=e.range(8,30);i.add("dome",o*e.range(14,120),-.6,l*t,[c,c*e.range(.08,.22),c*1.3],Be(e,n,.3))}),be(60,(o,l)=>{let c=o*e.range(8,16),h=e.range(.5,1.4);for(let u=0;u<3;u++)i.add("cone",c+u*.3,0,l*t,[.18,h,.18],O(.1,.13,.06),{sway:1.6,tilt:(u-1)*.25})});for(let[o,l]of[[-60,150],[70,420]])i.add("cyl",o,0,l,[6,30,6],O(.18,.18,.22)),i.add("ball",o,31,l,[8,5,8],r),i.add("ring",o,31,l,[12,12,2],a,{glow:.9,spin:1.2});be(24,(o,l,c)=>{i.add("rod",o*7.6,0,l*t,[.2,3.4,.2],r),i.add("box",o*7.6,3.4,l*t,[.3,.3,.3],c%3?a:O(1,.15,.1),{glow:1})}),i.build(s,t)},savanna(s){let e=new ht(167),t=640,i=new Yt,n=O(.1,.06,.035),r=O(.1,.14,.035),a=O(.42,.24,.08),o=O(.2,.17,.16);be(40,(h,u)=>{let d=h*(e.chance(.6)?e.range(10,24):e.range(30,90)),f=u*t+e.range(-4,4),m=e.range(5,10),x=e.range(-.25,.25);i.add("cyl",d,0,f,[.6,m,.6],n,{tilt:x});let p=d-Math.sin(x)*m;i.add("ball",p,m,f,[m*1.3,m*.22,m*1.1],Be(e,r,.3)),i.add("ball",p+m*.3,m*1.06,f+1,[m*.8,m*.16,m*.7],Be(e,r,.3))});let l=(h,u,d)=>{let f={ph:h+u},m=O(.55,.32,.08);for(let[x,p]of[[-.5,-1],[.5,-1],[-.5,1],[.5,1]])i.add("rod",h+x*d,0,u+p*d,[.35*d,3.6*d,.35*d],m,f);i.add("ball",h,4.1*d,u,[1.6*d,1.5*d,3*d],m,{...f,stripe:0}),i.add("rod",h,4.2*d,u+1.2*d,[.45*d,4.6*d,.45*d],m,{...f,tilt:0,yaw:0}),i.add("ball",h,8.9*d,u+1.6*d,[.7*d,.7*d,1.5*d],m,f);for(let x=0;x<5;x++)i.add("ball",h+(x%2-.5)*.7*d,(3.6+x*.25)*d,u+(x-2)*.55*d,[.45*d,.4*d,.45*d],O(.2,.1,.03),f)},c=(h,u,d)=>{let f={ph:h+u,bob:.08};i.add("ball",h,3.4*d,u,[3.4*d,3*d,4.6*d],o,f);for(let[m,x]of[[-.9,-1.3],[.9,-1.3],[-.9,1.3],[.9,1.3]])i.add("cyl",h+m*d,0,u+x*d,[1*d,2.6*d,1*d],o,f);i.add("ball",h,4.2*d,u+2.6*d,[1.8*d,1.8*d,1.6*d],o,f);for(let m of[-1,1])i.add("ball",h+m*1.2*d,4.2*d,u+2.3*d,[1.6*d,2*d,.3*d],o,f);i.add("cone",h,1.2*d,u+3.2*d,[.6*d,2.8*d,.6*d],o,{...f,sway:.15});for(let m of[-.5,.5])i.add("cone",h+m*d,3.4*d,u+3.3*d,[.2*d,1.2*d,.2*d],O(.8,.75,.6),{...f,tilt:Math.PI*.7})};l(-18,60,1.2),l(-21,66,1),l(24,300,1.3),l(-30,470,1.1),c(28,150,1.4),c(-34,380,1.6),c(36,560,1.2),be(36,(h,u)=>{let d=h*e.range(9,40),f=e.range(2,6);i.add("cone",d,0,u*t+9,[f*.6,f,f*.6],Be(e,O(.36,.17,.07),.15))}),be(120,(h,u)=>{let d=h*e.range(7.6,30),f=e.range(.5,1.3);i.add("cone",d,0,u*t,[.6,f,.6],Be(e,O(.42,.3,.08),.25),{sway:.4})});for(let h=0;h<6;h++){let u=h%2?1:-1,d=u*e.range(20,34),f=h*106+50;i.add("cyl",d,0,f,[5,2.6,5],a),i.add("cone",d,2.6,f,[6.4,3.4,6.4],O(.48,.34,.12)),i.add("box",d-u*2.4,0,f,[.3,1.6,1.1],O(1,.5,.15),{glow:.6})}be(10,(h,u)=>{let d=e.range(20,40);i.add("dome",h*e.range(70,130),-1,u*t,[d,d*.5,d],O(.3,.13,.06))}),i.build(s,t)},vapor(s){let e=new ht(173),t=600,i=new Yt,n=O(.72,.66,.74),r=O(.85,.42,.68),a=O(.25,.62,.66),o=O(.52,.42,.85);be(40,(l,c,h)=>{let u=l*10.5,d=c*t;i.add("box",u,0,d,[1.8,.6,1.8],n),i.add("rod",u,.6,d,[1.2,8,1.2],n,{stripe:0}),i.add("box",u,8.6,d,[1.9,.6,1.9],n),h%2&&i.add("box",u,9.2,d+t/40,[1.4,.8,t/20+1.4],h%4<2?r:a)});for(let[l,c,h]of[[-30,80,1],[34,260,1.3],[-38,430,1.5],[30,560,.9]]){i.add("box",l,0,c,[9*h,6*h,9*h],n),i.add("cyl",l,6*h,c,[3.2*h,4*h,3.2*h],n),i.add("ball",l,13*h,c,[7.5*h,9*h,8*h],n),i.add("ball",l,16.5*h,c-.6*h,[8*h,5*h,8.5*h],O(.64,.58,.68)),i.add("cone",l,11.6*h,c+4.1*h,[1.2*h,2.6*h,1.4*h],n,{tilt:.2});for(let u of[-1.4,1.4])i.add("box",l+u*h,13.6*h,c+3.6*h,[2*h,.5*h,.4],O(.02,.02,.04));i.add("box",l,13.6*h,c+3.7*h,[5.2*h,.25*h,.4],O(.02,.02,.04))}be(30,(l,c)=>{let h=l*e.range(13,30),u=c*t+7,d=e.range(7,11);i.add("cyl",h,0,u,[.5,d,.5],O(.62,.45,.6));for(let f=0;f<7;f++)i.add("frond",h,d-.1,u,[3.6,3,3.6],f%2?a:O(.35,.7,.62),{yaw:f*.9,sway:.2})}),be(36,(l,c)=>{let h=e.range(1.4,3.6);i.add(e.pick(["gem","ring","box","pyr"]),l*e.range(12,40),e.range(6,22),c*t,[h,h,h],e.pick([r,a,o]),{glow:.35,spin:e.range(-1,1),bob:1.2})}),be(20,(l,c)=>{let h=l*e.range(40,90),u=e.range(10,40);i.add("box",h,0,c*t,[12,u,12],e.pick([r,o,a,n]),{stripe:0});for(let d=3;d<u;d+=4)i.add("box",h,d,c*t,[12.2,.4,12.2],O(1,.8,1),{glow:.5})}),be(40,(l,c,h)=>i.add("ball",l*7.6,.3,c*t,[.6,.6,.6],h%2?r:a,{glow:.8})),i.build(s,t)},swamp(s){let e=new ht(179),t=640,i=new Yt,n=O(.06,.045,.03),r=O(.12,.16,.08),a=O(.55,1,.15),o=O(.3,.16,.06);be(60,(l,c)=>{let h=l*e.range(10,40),u=c*t+e.range(-4,4),d=e.range(8,16);i.add("cone",h,0,u,[d*.28,d*.3,d*.28],n),i.add("cyl",h,0,u,[d*.12,d,d*.12],n),i.add("ball",h,d,u,[d*.8,d*.3,d*.8],Be(e,O(.05,.1,.04),.3));for(let f=0;f<4;f++)i.add("cone",h+e.range(-.3,.3)*d,d*.92,u+e.range(-.3,.3)*d,[.6,d*.4,.6],r,{tilt:Math.PI,sway:.6})}),be(50,(l,c,h)=>{let u=l*e.range(8,20),d=c*t+3,f=e.range(-.4,.4);i.add("cyl",u,0,d,[1.1,1.5,1.1],h%3?o:O(.6,.45,.05),{tilt:f}),i.add("dome",u+.8,0,d+.8,[2.4,.2,2.4],a,{glow:.9})});for(let l=0;l<8;l++){let c=l%2?1:-1,h=c*e.range(20,36),u=l*80+20;for(let[d,f]of[[-2,-2],[2,-2],[-2,2],[2,2]])i.add("rod",h+d,0,u+f,[.3,3,.3],n);i.add("box",h,3,u,[6,4,6],Be(e,O(.11,.08,.05))),i.add("pyr",h,7,u,[7.5,2.4,7.5],O(.16,.1,.06)),i.add("box",h-c*3.05,4.4,u,[.2,1.2,1.2],O(1,.7,.2),{glow:.8})}be(46,(l,c)=>i.add("ball",l*e.range(8,30),e.range(1,5),c*t+e.range(0,10),[.22,.22,.22],a,{glow:1,bob:.8})),be(70,(l,c)=>{let h=e.range(1,3);i.add("dome",l*e.range(8,26),-.05,c*t,[h,.15,h],Be(e,O(.08,.2,.05),.3))});for(let l of[100,420]){for(let c of[-1,1])i.add("box",c*12,0,l,[1.6,10,1.6],o);i.add("rod",0,10.4,l,[2.2,26,2.2],o,{tilt:Math.PI/2}),i.add("cone",3,7.2,l,[.6,3,.6],a,{glow:1,tilt:Math.PI})}be(40,(l,c)=>{i.add("rod",l*7.4,0,c*t,[.25,1.6,.25],n)}),i.build(s,t)}};var xx=new ri(1,1,1),Nl=s=>new xe(s),kh={meridian:{sky:0,a:"#19e3ff",b:"#ff2fa8",c:"#7b3cff",fog:"#0a0620"},hexcore:{sky:1,a:"#7d6bff",b:"#18d8ff",c:"#ff2fa8",fog:"#07051c"},prism:{sky:2,a:"#a56bff",b:"#ff46b8",c:"#22dcff",fog:"#0b0824"},blackline:{sky:3,a:"#dfe9ff",b:"#ff2f9a",c:"#8f9cc8",fog:"#06070d"},...wf},Rf={};for(let s in kh){let e=kh[s];Rf[s]={sky:e.sky,tint:mt[s].tint,a:Nl(e.a),b:Nl(e.b),c:Nl(e.c),fog:Array.isArray(e.fog)?new xe().setRGB(...e.fog):Nl(e.fog)}}var Ul=s=>Rf[s],Cf=`
  uniform float uLoop;
  float scroll(float z){ return mod(z + uDist, uLoop) - uLoop + 40.; }   // recycled once behind the camera
`;function _x(s){let e={value:0},t=new si(new Li(900,32,20),new vi({uniforms:{...Ve,uSky:e},side:qt,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position = p.xyww; }",fragmentShader:`${Il} varying vec3 vD; uniform float uSky; ${Dl}
      void main(){ vec3 d = normalize(vD), c = sky(d, uSky, uA, uB, uC, uFog);
        c += (uA*.5+vec3(.3))*exp(-abs(d.y)*22.)*uOD*.4*smoothstep(0.,.3,-d.z); gl_FragColor = vec4(c, 1.); }`}));return t.frustumCulled=!1,t.renderOrder=-100,s.add(t),e}function yx(s){let e=new Wt(1,1,40,110);e.rotateX(-Math.PI/2);let t={uStyle:{value:0},uPlayer:{value:0},uGloss:{value:1},uPB:{value:-1}};return{mesh:Ye(s,e,{uniforms:t,transparent:!0,vs:"varying vec3 vW; void main(){ float s = .5 - position.z; s = s*s; vec3 w = vec3(position.x*420., 0., 24. - s*480.); w.x *= mix(.4,1.,s); vW = w; gl_Position = place(w); }",fs:`
      varying vec3 vW; uniform float uStyle, uPlayer, uGloss, uPB;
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
        float f = exp(-vDepth*vDepth/55225.);
        float alpha = mix(1., mix(.93,.98,smoothstep(20.,120.,vDepth)), uGloss);
        if(uStyle > 3.5 && ax > 5.7) alpha = 1.;
        gl_FragColor = vec4(mix(uFog, c, f), mix(1., alpha, f));
      }`},{reflect:!1,order:0}),u:t}}function bx(s,e){let t=new Wt(1,1),i=new Lt(t,{i0:4},e,!1),n=new ht(4);for(let o=0;o<e;o++){let l=n.range(-.25,Math.PI+.25),c=n.range(6.5,26);i.set("i0",o,Math.cos(l)*c,Math.max(.3,Math.sin(l)*c*.7+.6),n.range(0,260),n.next())}i.n=e,i.commit();let r={value:4},a={value:0};return Ye(s,i.geo,{uniforms:{uLen:r,uAmt:a},...Nt,side:dt,vs:`attribute vec4 i0; uniform float uLen; varying vec2 vU; varying float vS;
      void main(){ vU = uv; vS = i0.w; float z = mod(i0.z + uDist*(1.15 + i0.w*.5), 260.) - 240.;
        vec2 side = normalize(vec2(-i0.y + 1.5, i0.x)); vec3 w = vec3(i0.xy + side*position.x*(.025 + .03*i0.w), z + position.y*uLen*(.5 + i0.w));
        gl_Position = place(w); }`,fs:`varying vec2 vU; varying float vS; uniform float uAmt;
      void main(){ float a = smoothstep(0.,.5,vU.y)*smoothstep(1.,.5,vU.y)*smoothstep(200.,60.,vDepth);
        vec3 c = vS < .55 ? uA : (vS < .85 ? vec3(.9,.95,1.) : uB); gl_FragColor = vec4(c*a*uAmt*(.35+uOD*1.1), 1.); }`},{reflect:!1,order:6}),{len:r,amt:a}}function Mx(s,e){let t=new Lt(new Wt(1,1),{i0:4},e,!1),i=new ht(8);for(let a=0;a<e;a++)t.set("i0",a,i.next(),i.next(),i.next(),i.next());t.n=e,t.commit();let n={uTint:{value:new xe},uAir:{value:new at},uRing:{value:0}};return{mesh:Ye(s,t.geo,{uniforms:n,transparent:!0,depthWrite:!1,side:dt,vs:`attribute vec4 i0; uniform vec4 uAir; varying vec2 vU; varying float vA;
      void main(){ vU = uv*2.-1.; float z = mod(i0.z*130. + uDist*.85, 130.) - 122., k = .6 + i0.w*.8;
        vec3 w = vec3(mod(i0.x*90. + uTime*uAir.z*k, 90.) - 45. + sin(uTime*1.1 + i0.w*40.)*.6, mod(i0.y*26. - uTime*uAir.y*k, 26.), z);
        w.x += (w.x < 0. ? -6.2 : 6.2)*smoothstep(8.,0.,abs(w.x));           // keep the racing line clear
        vA = smoothstep(122.,70.,-z)*smoothstep(-2.,10.,-z)*smoothstep(0.,2.,w.y)*smoothstep(26.,20.,w.y);
        vec3 e = normalize(cross(vec3(0.,1.,0.), cameraPosition - w)); float sz = max(uAir.x*k, -z*.0022);
        gl_Position = place(w + e*position.x*sz*2. + vec3(0.,position.y*sz*2.,0.)); }`,fs:`varying vec2 vU; varying float vA; uniform vec3 uTint; uniform vec4 uAir; uniform float uRing;
      void main(){ float r = length(vU), a = mix(smoothstep(1.,.2,r), smoothstep(.3,.1,abs(r-.7)) + .15*step(r,.7), uRing); gl_FragColor = vec4(uTint, a*vA*uAir.w*(1.-uOD*.5)); }`},{reflect:!1,order:6}),u:n}}var Sx=`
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
  }`,wx=Cf+`
  attribute vec4 iPos, iInfo; attribute vec3 iSize; varying vec3 vP, vS, vN; varying vec4 vI;
  void main(){ float sz = scroll(iPos.z), thin = iInfo.x > .5 && iInfo.x < 1.5 ? max(0., -sz)*.0034 : 0.;
    vec3 size = max(iSize, vec3(thin)); vI = iInfo; vI.z = min(1., (min(iSize.x, iSize.y) + .02)/max(min(size.x, size.y), .01)); // thin lights keep at least a pixel of width, dimmed to match
    vP = position; vS = size; vN = normal; float a = iPos.w, c = cos(a), s = sin(a);
    vec3 q = position*size; q.xy = mat2(c,s,-s,c)*q.xy;
    gl_Position = place(vec3(iPos.xy, 0.) + vec3(q.xy, q.z + sz)); }`;function Ol(s,e,t){let i=new Lt(xx,{iPos:4,iSize:3,iInfo:4},t.length,!1);t.forEach((n,r)=>{i.set("iPos",r,n[0],n[1],n[2],n[3]),i.set("iSize",r,n[4],n[5],n[6]),i.set("iInfo",r,n[7],n[8],0,0)}),i.n=t.length,i.commit(),Ye(s,i.geo,{uniforms:{uLoop:{value:e}},vs:wx,fs:Sx},{order:1})}var Ex={vs:Cf+`attribute vec4 iPos, iInfo; attribute vec3 iSize, bary; varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vB = bary; vSeed = iInfo.y; vH = position.y; float t = iPos.w + uTime*iInfo.z, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
      vec3 q = position*iSize; q.xz = m*q.xz; float k = iInfo.w, ck = cos(k), sk = sin(k); q.xy = mat2(ck,sk,-sk,ck)*q.xy;
      vN = normal; vN.xz = m*vN.xz; gl_Position = place(vec3(iPos.x, iPos.y + sin(uTime*.7 + iInfo.y*30.)*.6, scroll(iPos.z)) + q); }`,fs:`varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vec3 tint = vSeed < .4 ? uA : (vSeed < .75 ? uB : uC); vec3 w = fwidth(vB); vec3 l = smoothstep(vec3(0.), w*1.6 + .012, vB);
      float e = mix(.3, 1. - min(l.x, min(l.y, l.z)), near(40., 130.)); float li = .5 + .5*dot(normalize(vN), normalize(vec3(.5,.7,.6)));
      vec3 c = tint*(.05 + .42*li*li*li) + uC*.07*(1.-li) + mix(tint,vec3(1.),.35)*e*1.2 + tint*smoothstep(.5,0.,abs(vH))*.12*(1.+uBeat*.3);
      c = mix(vec3(dot(c, vec3(.3,.5,.2))), c, .65)*.45; gl_FragColor = vec4(fog(c, 255.), 1.); }`},Tf={meridian(s){let e=new ht(11),t=640,i=[];for(let n=0;n<210;n++){let r=n%2?1:-1,a=e.weighted([[0,3],[1,3],[2,2]]),o=e.range(6,13),l=e.range(8,20),c=[e.range(8,26),e.range(22,58),e.range(50,125)][a],h=r*([e.range(17,24),e.range(34,52),e.range(66,120)][a]+o/2),u=n/210*t+e.range(-6,6),d=e.next();i.push([h,c/2,u,0,o,c,l,0,d]),a&&e.chance(.35)&&i.push([h,c+3.5,u,0,.35,7,.35,1,d]),a<2&&e.chance(.4)&&i.push([h-r*(o/2+.5),c*e.range(.4,.75),u,0,.7,c*.3,2.6,2,e.next()])}for(let n=0;n<t;n+=160)for(let[r,a,o,l,c]of[[-10.5,5.5,.16,.45,12],[10.5,5.5,-.16,.45,12],[0,11.6,0,18.4,.45],[0,12.6,0,13,.16]])i.push([r,a,n,o,l,c,.5,1,n%320?.1:.6]);for(let n=0;n<t;n+=16)for(let r of[-1,1])i.push([r*8.2,.9,n,0,.12,1.8,.12,1,n%64?.1:.6]);Ol(s,t,i)},hexcore(s){let e=new ht(23),t=480,i=[],n=15;for(let r=0;r<t;r+=24){let a=r%96===0;for(let o=0;o<6;o++){let l=o*Math.PI/3+Math.PI/2,c=Math.cos(l)*n,h=5.5+Math.sin(l)*n;if(i.push([c,h,r,l+Math.PI/2,n*1.16,a?.34:.16,a?.6:.2,1,a?.6:.1]),o!==3){for(let u=-1;u<=1;u++)if(e.chance(.8)){let d=l+Math.PI/2;i.push([c*1.1+Math.cos(d)*u*5.6,h+Math.sin(l)*1.5+Math.sin(d)*u*5.6,r+12,d,5.2,e.range(.5,2),21,3,e.next()])}}}}for(let r=0;r<t;r+=12)for(let a of[-1,1])i.push([a*8.4,.35,r,0,.3,.7,5,1,r%48?.9:.6]);Ol(s,t,i)},prism(s){let e=new ht(31),t=600,i=190,n=new Lt(Gi(new Vt(1)),{iPos:4,iSize:3,iInfo:4},i,!1);for(let a=0;a<i;a++){let o=a%2?1:-1,l=e.chance(.3),c=l?e.range(4,10):e.range(.7,2.6),h=c*e.range(1.8,4.2),u=!l&&e.chance(.35);n.set("iPos",a,o*(l?e.range(26,95):e.range(11,40)),u?e.range(9,30):h*e.range(.25,.8),a/i*t,e.next()*6),n.set("iSize",a,c,h,c),n.set("iInfo",a,0,e.next(),u?e.range(-.8,.8):0,e.range(-.35,.35))}n.n=i,n.commit(),Ye(s,n.geo,{uniforms:{uLoop:{value:t}},...Ex},{order:1});let r=[];for(let a=0;a<t;a+=150)for(let o of[-1,1])r.push([o*6.3,8.2,a,o*.65,.3,19,.3,1,.1],[o*4.6,14,a+3,o*.65,.14,12,.14,1,.6]);for(let a=0;a<t;a+=15)for(let o of[-1,1])r.push([o*7.6,.5,a,.78,.42,.42,.42,1,.9]);Ol(s,t,r)},blackline(s){let e=new ht(47),t=600,i=[];for(let n=0;n<150;n++){let r=n%2?1:-1,a=e.range(10,80),o=e.range(1.2,3);i.push([r*e.range(13,80),a/2-2,n/150*t,e.chance(.2)?r*.3:0,o,a,e.range(8,26),3,e.chance(.07)?.6:.1])}for(let n=0;n<t;n+=50){let r=n%200===0,a=r?12:10,o=r?.6:.1;i.push([-a,7,n,0,.14,14,.14,1,o],[a,7,n,0,.14,14,.14,1,o],[0,14,n,0,a*2,.14,.14,1,o])}Ol(s,t,i)},...Ef},Fl=class{constructor(e){this.scene=e,this.sky=_x(e),this.floor=yx(e),this.streaks=bx(e,160),this.air=Mx(e,420),this.groups={},this.id=null,this.target=Ul("meridian"),this.curveT=0;for(let t in Tf){let i=this.groups[t]=new ji;Tf[t](i),i.visible=!1,e.add(i)}}set(e){if(this.id===e)return;this.id&&(this.groups[this.id].visible=!1),this.id=e,this.groups[e].visible=!0,this.target=Ul(e);let t=kh[e],i=t.air;this.sky.value=t.sky,this.floor.u.uStyle.value=t.sky,t.sun&&(Ve.uSun.value.set(...t.sun[0]).normalize(),Ve.uSunC.value.setRGB(...t.sun[1]),Ve.uAmb.value.setRGB(...t.sun[2])),this.air.mesh.visible=!!i,i&&(this.air.u.uTint.value.setRGB(...i.color),this.air.u.uAir.value.set(i.size,i.fall,i.drift,i.alpha),this.air.u.uRing.value=i.ring||0),this.snap()}snap(){for(let[e,t]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]])Ve[e].value.copy(this.target[t])}update(e,{od:t,odPal:i,speed:n,playerX:r,curve:a,bend:o=1}){for(let[h,u]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]]){let d=Ve[h].value,f=this.target[u],m=1-Math.exp(-e*(t>.5?9:2.5));i&&t>.02?(Af.copy(f).lerp(i[u],Math.min(1,t*1.1)),d.lerp(Af,m)):d.lerp(f,m)}this.curveT+=e*.12*a*(.7+o*.3);let l=Ve.uCurve.value,c=this.curveT;l.x=nt(l.x,(Math.sin(c*2.1)+Math.sin(c*1.27+1))*22e-5*a*o,2,e),l.y=nt(l.y,(-16e-5+Math.sin(c*1.7)*13e-5*o)*a,2,e),this.floor.u.uPlayer.value=r,this.streaks.len.value=2+n*9+t*12,this.streaks.amt.value=Math.max(0,n*.8-.15)+t*.7}},Af=new xe;var Tx=2.72,Ax=5.6,Rx=5.3,Cx=2.85,Bh=330,zh=(s="")=>`varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow, uX;
  void main(){ vU = position.xy; vec3 w = vec3(uX, ${Rx.toFixed(2)}, uZ) + (position*vec3(${Tx}, ${Ax}, 1.)${s})*uGrow; vW = w; gl_Position = place(w); }`,kl=class{constructor(e){let t=()=>({value:new xe});this.sides=[-1,1].map(n=>{let r={uZ:{value:0},uGrow:{value:0},uOn:{value:0},uX:{value:n*Cx},uK:{value:0},uPA:t(),uPB:t(),uPC:t(),uPF:t(),uTint:t()},a=Ye(e,new Xr(1,48),{uniforms:r,depthWrite:!1,vs:zh(),fs:`varying vec2 vU; varying vec3 vW; uniform float uK, uOn; uniform vec3 uPA, uPB, uPC, uPF, uTint; ${Dl}
          void main(){ float r = length(vU); vec3 d = normalize(vec3(vU.x*.55, vU.y*.42 + .22, -1.)); d.xy += vU*.04*sin(r*9. - uTime*2.)*smoothstep(.35,1.,r);
            vec3 c = sky(normalize(d), uK, uPA, uPB, uPC, uPF)*1.2 + uTint*(pow(r,5.)*.6 + .04);
            gl_FragColor = vec4(c*(.72 + .28*uOn), 1.); }`},{reflect:!1,order:1.5}),o=Ye(e,new Mt(1,.07,8,72),{uniforms:r,vs:zh(),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float a = atan(vU.y, vU.x), s = smoothstep(.1,.2,abs(fract(a*1.9099 + uTime*.35) - .5)); gl_FragColor = vec4(mix(uTint, vec3(1.), .35)*(.7 + s*.6 + uOn*.7), 1.); }`}),l=Ye(e,new Wt(2,2),{uniforms:r,...Nt,vs:zh(" + vec3(position.xy*vec2(1.7, 2.2), 0.)"),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float r = length(vU*vec2(1.62,1.54)), a = exp(-abs(r-1.)*5.)*step(1.,r)*smoothstep(1.55,1.1,r); gl_FragColor = vec4(uTint*a*(.22+.3*uOn)*arrive(), 1.); }`},{reflect:!1,order:5});return{u:r,meshes:[a,o,l]}});let i=this.frame={uZ:{value:0},uGrow:{value:0},uX:{value:0},uTint:t(),uTint2:t()};this.sides.push({u:null,meshes:[Ye(e,new Mt(1,.035,6,96),{uniforms:i,vs:"varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow; void main(){ vU = position.xy; vec3 w = vec3(0., 5., uZ) + position*vec3(9.6, 10.4, 12.)*uGrow; vW = w; gl_Position = place(w); }",fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint, uTint2;
        void main(){ gl_FragColor = vec4(mix(uFog, mix(mix(uTint, uTint2, smoothstep(-.35,.35,vU.x)), vec3(1.), .12)*.95, arrive()), 1.); }`},{reflect:!1})]}),this.show(!1)}show(e){for(let t of this.sides)for(let i of t.meshes)i.visible=e,i.userData.mirror&&(i.userData.mirror.visible=e&&this.reflect!==!1)}update(e,t,i,n){let r=e?e.s-t:1e9,a=r>-2&&r<Bh;if(this.show(a),!a)return;let o=this.frame;o.uZ.value=-r,o.uGrow.value=Math.min(1,(Bh-r)/60),o.uTint.value.set(i(e.worlds[0]).tint),o.uTint2.value.set(i(e.worlds[1]).tint),this.sides.forEach(({u:l},c)=>{if(!l)return;let h=i(e.worlds[c]);l.uZ.value=-r,l.uGrow.value=Math.min(1,(Bh-r)/60),l.uK.value=h.sky,l.uTint.value.set(h.tint),l.uOn.value+=((n===c?1:0)-l.uOn.value)*.18,l.uPA.value.copy(h.a),l.uPB.value.copy(h.b),l.uPC.value.copy(h.c),l.uPF.value.copy(h.fog)})}};function ha(s,e=!1){let t=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new vt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Pf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=Pf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Pf(s){let e,t,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ut(a,t,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,l);l+=h.count*t}return n!==void 0&&(o.gpuType=n),o}var Px={magnet:()=>new Mt(.46,.17,5,12,Math.PI*1.2).rotateZ(-Math.PI*.1+Math.PI),double:()=>ha([new Vt(.36).translate(-.3,0,0),new Vt(.36).translate(.3,0,0)]),warp:()=>ha([new gi(.42,.5,6).translate(0,.25,0).rotateX(Math.PI),new gi(.42,.5,6).translate(0,.25,0)].map(s=>s.toNonIndexed())).translate(0,0,0),barrier:()=>new $r(.5),charge:()=>new Vt(.4).scale(.6,1.5,.6)},If={meridian:[0,"#3a2a6a","#ffd28a"],coast:[1,"#b0703c","#ffb35a"],reef:[2,"#e0607a","#ffd6a8"],dune:[3,"#b98a50","#4a2e14"],frost:[4,"#86bde6","#e4f6ff"],candy:[5,"#fff0f6","#ff3b7a"],haunt:[6,"#9aa0aa","#78d850"],caldera:[7,"#2a1410","#ff6a1a"],canopy:[8,"#9a9870","#5fb02a"],cloud:[9,"#e6ecf6","#ffc94a"],lunar:[10,"#c0c6d4","#ffcf6a"],sakura:[11,"#8e1c26","#ffcc55"],rust:[12,"#7a3a1a","#ffcc22"],hexcore:[13,"#2a2050","#ffd45c"],prism:[14,"#7a5ad0","#ff8ad8"],blackline:[15,"#c8cfe0","#ffffff"],storm:[16,"#3a4258","#ffe14a"],savanna:[17,"#a8642a","#f0c060"],vapor:[18,"#d8c8e8","#ff8ee0"],swamp:[19,"#3c4a22","#9dff3a"]},te=(s,e,t=0,i=0,n=0,r=0,a=0)=>{s=s.index?s.toNonIndexed():s,s.rotateX(r),s.rotateZ(a),s.translate(t,i,n),s.setAttribute("tone",new $e(new Float32Array(s.attributes.position.count).fill(e),1));for(let o of Object.keys(s.attributes))["position","normal","tone"].includes(o)||s.deleteAttribute(o);return s},Et=(s,e,t)=>new ri(s,e,t),_i=(s,e,t,i=10)=>new mi(s,e,t,i),yi=(s,e,t=10)=>new gi(s,e,t),ai=(s,e=1)=>new Ii(s,e),Lf={meridian:()=>[te(Et(.7,.3,.7),0,0,.15),te(Et(.07,1.5,.07),0,.15,1.05),te(ai(.12),2,.15,1.85),te(Et(.5,.2,.05),2,-.1,.5,.36)],coast:()=>[te(_i(.04,.04,1.2),3,0,.6),te(yi(.8,.4,12),1,0,1.3),te(yi(.81,.36,12),3,0,1.27)],reef:()=>[te(yi(.16,1.1,6),1,0,.5,0,0,.35),te(yi(.14,.9,6),1,.25,.4,.15,0,-.4),te(yi(.12,.7,6),1,-.3,.3,-.1,.3,.6),te(ai(.1,0),2,.1,1.02)],dune:()=>[te(new gi(.75,.9,4).rotateY(Math.PI/4),0,0,.45),te(new gi(.18,.22,4).rotateY(Math.PI/4),2,0,.82)],frost:()=>[te(Et(1.06,.22,1.06),3,0,.05),te(ai(.45,1).scale(1.1,.5,1),3,.1,.15),...[-.35,-.05,.3].map((s,e)=>te(yi(.07,.4+e*.12,5),3,s,-.2-e*.06,.52,Math.PI))],candy:()=>[te(new Li(.42,12,6,0,Math.PI*2,0,Math.PI/2).scale(1,1.3,1),1),te(ai(.13),2,0,.62),te(_i(.015,.015,.3,4),4,.05,.85,0,0,-.3)],haunt:()=>[te(new mi(.42,.42,.22,14,1,!1,-Math.PI/2,Math.PI),0,0,0,0,Math.PI/2,0),te(Et(.84,.3,.22),0,0,0),te(Et(.07,.6,.07),1,0,.75),te(Et(.34,.07,.07),1,0,.88)],caldera:()=>[te(yi(.22,1,5),0,-.25,.5,0,0,.25),te(yi(.26,1.3,5),0,.15,.62,.1,0,-.15),te(yi(.18,.7,5),0,.35,.35,-.2,.2,-.5),te(ai(.1,0),2,.02,1.25),te(ai(.08,0),2,-.38,.96)],canopy:()=>[te(ai(.45,0),1,-.15,.3),te(ai(.35,0),1,.25,.42,.1),te(ai(.3,0),1,0,.7,-.1),te(yi(.04,.9,4),1,.4,-.2,.52,Math.PI)],cloud:()=>[te(new Li(.45,14,6,0,Math.PI*2,0,Math.PI/2),1),te(_i(.02,.02,.5,4),1,0,.6),te(ai(.07),2,0,.88)],lunar:()=>[te(_i(.05,.05,.6),0,0,.3),te(yi(.5,.22,14),0,0,.72,0,Math.PI+.5),te(_i(.02,.02,.4,4),4,0,.8,.05,.5),te(ai(.06),2,0,.95,.15)],sakura:()=>[te(new gi(.8,.32,4).rotateY(Math.PI/4),4,0,.16),te(Et(.5,.25,.5),0,0,.42),te(new gi(.6,.26,4).rotateY(Math.PI/4),4,0,.66),te(_i(.03,.03,.4,4),1,0,.95),te(ai(.07),2,0,1.17)],rust:()=>[te(_i(.22,.26,.18),4,0,.09),te(_i(.18,.18,.3,10),2,0,.33),te(new Li(.18,10,5,0,Math.PI*2,0,Math.PI/2),2,0,.48),te(Et(.06,.06,.06),4,0,.66)],hexcore:()=>[te(_i(.34,.4,.3,6),0,0,.15),te(new Mt(.28,.04,4,6),2,0,.45,0,Math.PI/2),te(_i(.12,.12,.5,6),2,0,.55)],prism:()=>[te(new Vt(.3).scale(.8,2.4,.8),2,0,.6),te(new Vt(.2).scale(.8,2,.8),1,.3,.3,.1,0,-.5),te(new Vt(.18).scale(.8,2,.8),1,-.3,.25,-.1,0,.5)],blackline:()=>[te(Et(1.02,.06,1.02),3,0,.03),te(Et(.04,.5,.04),3,0,.3)],storm:()=>[te(_i(.04,.06,1.3,6),0,0,.65),te(ai(.16,1),2,0,1.4),te(new Mt(.22,.025,4,12),2,0,1,0,Math.PI/2)],savanna:()=>[te(_i(.38,.38,.25,12),0,0,.12),te(yi(.7,.7,12),1,0,.6),te(_i(.02,.02,.3,4),4,0,1.05)],vapor:()=>[te(Et(.45,.2,.45),0,0,.1),te(_i(.12,.14,.25,8),0,0,.32),te(ai(.3,2).scale(.9,1.1,1),0,0,.7),te(Et(.5,.08,.06),4,0,.72,.28),te(new Li(.31,10,5,0,Math.PI*2,0,Math.PI/2.4),1,0,.75,-.03)],swamp:()=>[te(_i(.32,.32,.7,12),0,0,.35),te(new Mt(.32,.03,4,14),1,0,.2,0,Math.PI/2),te(new Mt(.32,.03,4,14),1,0,.55,0,Math.PI/2),te(new Li(.3,12,4,0,Math.PI*2,0,Math.PI/2).scale(1,.35,1),2,0,.7),te(yi(.07,.45,6),2,.2,.35,.3,Math.PI)]},ls=(s,e)=>new Li(s,12,4,0,Math.PI*2,0,Math.PI/2).scale(1,e/s,1),Hh=s=>new mi(s,s,.02,16),Vi=(s,e)=>Array.from({length:s},(t,i)=>e(i,i/s*Math.PI*2)),Df={meridian:()=>[te(Et(1.08,.02,.06),2,0,.01,.52),te(Et(1.08,.02,.06),2,0,.01,-.52)],coast:()=>Vi(7,(s,e)=>te(ls(.16+s%3*.05,.07),3,Math.cos(e)*.55,0,Math.sin(e)*.55)),reef:()=>[...Vi(5,(s,e)=>te(yi(.07,.35+s%2*.2,5),1,Math.cos(e)*.58,.15,Math.sin(e)*.58)),...Vi(4,(s,e)=>te(ai(.05,0),2,Math.cos(e+.5)*.5,.5+s*.25,Math.sin(e+.5)*.5))],dune:()=>[te(ls(.62,.32).scale(1,1,.6),0,-.3,0,.15),te(ls(.5,.22).scale(1,1,.7),0,.35,0,-.2)],frost:()=>[te(ls(.6,.35).scale(1,1,.7),3,-.2,0,.3),te(ls(.45,.25),3,.4,0,-.25),te(ls(.3,.18),3,-.45,0,-.4)],candy:()=>Vi(14,(s,e)=>te(Et(.12,.04,.04),s%2?1:2,Math.cos(e*3.1)*(.35+s%4*.08),.02,Math.sin(e*2.3)*.6,0,e)),haunt:()=>[te(new Mt(.62,.05,4,18),2,0,.03,0,Math.PI/2),...Vi(5,(s,e)=>te(Et(.16,.1+s%2*.08,.14),0,Math.cos(e)*.62,.05,Math.sin(e)*.62,e,0))],caldera:()=>[te(Hh(.7).scale(1,1,.75),2,0,.01),...Vi(6,(s,e)=>te(yi(.1,.22,5),0,Math.cos(e)*.68,.1,Math.sin(e)*.52))],canopy:()=>Vi(5,(s,e)=>te(new Mt(.3,.035,4,8,Math.PI),1,Math.cos(e)*.5,0,Math.sin(e)*.5,0,0).rotateY(e)),cloud:()=>Vi(6,(s,e)=>te(ai(.2+s%2*.08,1),3,Math.cos(e)*.55,.05,Math.sin(e)*.55)),lunar:()=>[te(new Mt(.66,.08,4,20),0,0,.02,0,Math.PI/2),...Vi(4,(s,e)=>te(ai(.07,0),0,Math.cos(e+1)*.8,.03,Math.sin(e+1)*.8))],sakura:()=>Vi(12,(s,e)=>te(ls(.07,.015).scale(1.6,1,1),s%3?3:1,Math.cos(e*2.7)*(.3+s%3*.13),.01,Math.sin(e*1.9)*.6)),rust:()=>[te(Et(.4,.06,.25),4,-.45,.08,.35,0,.3),te(Et(.3,.05,.3),0,.5,.06,-.3,0,-.25),te(_i(.06,.06,.5,6),0,.3,.05,.5,0,Math.PI/2)],hexcore:()=>[te(new Mt(.62,.03,4,6),2,0,.02,0,Math.PI/2),te(new Mt(.45,.025,4,6),2,0,.02,0,Math.PI/2)],prism:()=>Vi(5,(s,e)=>te(new Vt(.12).scale(.7,2.4,.7),2,Math.cos(e)*.62,.15,Math.sin(e)*.62,.3*Math.cos(e),.3*Math.sin(e))),blackline:()=>[te(Et(1.12,.01,.02),3,0,.005,.56),te(Et(1.12,.01,.02),3,0,.005,-.56),te(Et(.02,.01,1.12),3,.56,.005),te(Et(.02,.01,1.12),3,-.56,.005)],storm:()=>[te(Hh(.75).scale(1,1,.8),4,0,.01),te(new Mt(.7,.02,4,20),2,0,.02,0,Math.PI/2)],savanna:()=>Vi(6,(s,e)=>te(yi(.09,.35+s%3*.12,4),1,Math.cos(e)*.6,.15,Math.sin(e)*.6,.2*Math.sin(e),.2*Math.cos(e))),vapor:()=>[te(Et(1.12,.12,1.12),3,0,.06),te(Et(1.16,.04,1.16),1,0,.12)],swamp:()=>[te(Hh(.72).scale(1,1,.8),2,0,.01),...Vi(3,(s,e)=>te(ls(.08,.06),2,Math.cos(e)*.45,.02,Math.sin(e)*.4))]},Nf=s=>{let e=ha((Df[s]||Df.meridian)());return e.computeVertexNormals(),e},Of=s=>{let e=ha((Lf[s]||Lf.meridian)());return e.computeVertexNormals(),e},_r=`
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
`,Uf=`
  attribute vec4 iPos; attribute vec4 iSize; varying vec3 vP, vS, vN; varying float vKind;
  void main(){ vP = position; vS = iSize.xyz; vN = normal; vKind = iSize.w;
    gl_Position = place(iPos.xyz + vec3(0., iSize.y*.5, -iSize.z*.5) + position*iSize.xyz); }`,Gh={orb:()=>new Ii(.36,1),shard:()=>new Vt(.42).scale(.72,1.25,.72),cube:()=>new ri(.5,.5,.5).rotateX(.615).rotateZ(Math.PI/4),halo:()=>new Mt(.34,.085,4,6),delta:()=>new Yr(.5),star:()=>{let s=new Ii(.2,0).attributes.position,e=[];for(let i=0;i<s.count;i+=3){let n=[0,1,2].map(a=>new U().fromBufferAttribute(s,i+a)),r=n[0].clone().add(n[1]).add(n[2]).normalize().multiplyScalar(.52);for(let a=0;a<3;a++)e.push(...n[a],...n[(a+1)%3],...r)}let t=new vt;return t.setAttribute("position",new $e(e,3)),t}},Bl=class{constructor(e){this.skinU={uSkin:{value:0},uBody:{value:new xe},uTrim:{value:new xe}},this.setSkin("meridian");let t=new ri(1,1,1),i={iPos:4,iSize:4};this.solid=new Lt(t,i,120),Ye(e,this.solid.geo,{uniforms:this.skinU,vs:Uf,fs:_r+`varying vec3 vP, vS, vN; varying float vKind;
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
        }`}),this.field=new Lt(t,i,120),Ye(e,this.field.geo,{uniforms:this.skinU,transparent:!0,depthWrite:!1,side:dt,vs:Uf,fs:_r+`varying vec3 vP, vS, vN; varying float vKind;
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
        }`},{order:4}),this.ball=new Lt(Gi(new Ii(1,0)),{iPos:4,iSpin:4},40),Ye(e,this.ball.geo,{uniforms:this.skinU,vs:`attribute vec4 iPos, iSpin; attribute vec3 bary; varying vec3 vB, vN; varying float vK;
        void main(){ vB = bary; vK = iSpin.w; float a = iSpin.y, c = cos(a), s = sin(a); mat2 m = mat2(c,s,-s,c);
          vec3 q = position; q.yz = m*q.yz; vN = normal; vN.yz = m*vN.yz; q *= iSpin.x;
          if(iSpin.w > .5){ q.xy += position.xy*.0; } gl_Position = place(iPos.xyz + q); }`,fs:_r+`varying vec3 vB, vN; varying float vK;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.22,.0,length(vB-.3333));
          vec3 sk = mix(uBody*.75, skin(normalize(vN).xy*2.2 + normalize(vN).zz, 1. + normalize(vN).y, 2.), nr);
          vec3 c = mix(sk*(.3 + (.5+.5*n.y)*.5), HOT*.4, .2) + mix(HOT,vec3(1.),.3)*e*2.0 + HOT*core*(1.+uBeat*.3)*1.2*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mover=new Lt(Gi(new Vt(1)),{iPos:4},24),Ye(e,this.mover.geo,{uniforms:this.skinU,vs:`attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
        void main(){ vB = bary; float t = uTime*3.4 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*vec3(1.18,1.36,1.18); q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:_r+`varying vec3 vB, vN;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.25,.0,length(vB-.3333));
          vec3 sk = mix(uBody*.75, skin(normalize(vN).xy*2. + normalize(vN).zz, 1. + normalize(vN).y, 2.), nr);
          vec3 c = mix(sk*(.3 + (.5+.5*n.y)*.5), HOT*.45, .22) + mix(HOT,vec3(1.),.25)*e*2.2 + HOT*core*(1.+uBeat*.3)*1.4*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mark=new Lt(new Wt(1,1,1,24).rotateX(-Math.PI/2),i,240),Ye(e,this.mark.geo,{uniforms:this.skinU,...Nt,vs:`attribute vec4 iPos, iSize; varying vec2 vP, vS; varying vec2 vK;
        void main(){ vP = position.xz*iSize.xz; vS = iSize.xz*.5; vK = vec2(iSize.w, iPos.w); gl_Position = place(vec3(iPos.x,.03,iPos.z) + position*vec3(iSize.x,1.,iSize.z)); }`,fs:_r+`varying vec2 vP, vS; varying vec2 vK;
        void main(){ vec3 c = vK.x < .5 ? HOT : (vK.x < 1.5 ? JUMPC : (vK.x < 2.5 ? SLIDEC : HOT)); float a;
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
          gl_FragColor = vec4(charged(c)*a*exp(-vDepth*vDepth/62500.), 1.); }`},{reflect:!1,order:3}),this.core=new Lt(Gi(Gh.orb()),{iPos:4,iLook:4},260),this.coreMesh=Ye(e,this.core.geo,this.coreSpec={vs:`attribute vec4 iPos, iLook; attribute vec3 bary; varying vec3 vB, vN; varying vec4 vL;
        void main(){ vB = bary; vL = iLook; float t = uTime*2.6 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*iLook.x; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:`varying vec3 vB, vN; varying vec4 vL;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float nr = near(35., 110.), e = mix(.35, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 tint = vL.y > 1.5 ? vec3(1.,.70,.12) : mix(vec3(.06,.72,1.), vec3(1.,.14,.62), vL.y); tint = mix(tint, vec3(1.,.97,1.), uOD*.6);
          float f = mix(.75, .5+.5*normalize(vN).z, nr); vec3 c = tint*(.12 + f*f*.6) + mix(tint,vec3(1.),.25)*e*.6 + vec3(.12)*pow(max(f,0.),6.)*nr;
          gl_FragColor = vec4(fog(c*mix(.55, 1., near(60., 200.)), 290.), 1.); }`}),this.halo=new Lt(new Wt(1,1),{iPos:4,iLook:4},260),Ye(e,this.halo.geo,{...Nt,side:dt,vs:`attribute vec4 iPos, iLook; varying vec2 vU; varying vec4 vL;
        void main(){ vU = uv*2.-1.; vL = iLook; gl_Position = place(iPos.xyz + vec3(position.xy*iLook.x*(2.1+uBeat*.2), .0)); }`,fs:`varying vec2 vU; varying vec4 vL;
        void main(){ float r = length(vU); float a = exp(-r*r*5.)*.20*near(60., 200.);
          if(vL.y > .5){ float an = atan(vU.y,vU.x)+uTime*1.5; a += smoothstep(.07,.0,abs(r-.72))*step(.3,fract(an*.955))*1.1; }
          vec3 tint = vL.y > 1.5 ? vec3(1.,.72,.15) : mix(vec3(.1,.75,1.), vec3(1.,.2,.8), vL.y); gl_FragColor = vec4(tint*a*smoothstep(1.,.8,r)*exp(-vDepth*vDepth/62500.)*(1.+uOD*.5), 1.); }`},{order:5}),this.pow=Ar.map(n=>{let r=Px[n](),a=new Lt(Gi(r.index?r.toNonIndexed():r),{iPos:4},8);return Ye(e,a.geo,{uniforms:{uPc:{value:new xe(ui[n].tint)}},vs:`attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
          void main(){ vB = bary; float t = uTime*2.2 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
            vec3 q = position*1.25; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:`uniform vec3 uPc; varying vec3 vB, vN;
          void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), f = .5+.5*normalize(vN).z;
            vec3 c = uPc*(.25 + f*.7) + mix(uPc, vec3(1.), .5)*e*(1.4 + .6*sin(uTime*8.)) + vec3(.2)*pow(f, 8.);
            gl_FragColor = vec4(fog(c, 300.), 1.); }`},{reflect:!1,order:3}),a}),this.cage=new Lt(new Wt(1,1),{iPos:4,iCol:4},24),Ye(e,this.cage.geo,{...Nt,side:dt,vs:`attribute vec4 iPos, iCol; varying vec2 vU; varying vec4 vC;
        void main(){ vU = uv*2.-1.; vC = iCol; gl_Position = place(iPos.xyz + vec3(position.xy*iPos.w, 0.)); }`,fs:`varying vec2 vU; varying vec4 vC;
        void main(){ float r = length(vU), an = atan(vU.y, vU.x);
          float ring = smoothstep(.05, .0, abs(r - .78))*step(.45, fract(an*1.273 + uTime*.9)) + smoothstep(.035, .0, abs(r - .62))*step(.5, fract(-an*.955 + uTime*1.4))*.8;
          float a = (exp(-r*r*4.)*.35 + ring*1.3)*smoothstep(1., .85, r)*(.85 + .15*sin(uTime*10.));
          gl_FragColor = vec4(vC.rgb*a*exp(-vDepth*vDepth/62500.), 1.); }`},{order:5}),this.powC=Ar.map(n=>new xe(ui[n].tint)),this.top=new Lt(Of("meridian"),{iPos:4,iSize:4},120),this.foot=new Lt(Nf("meridian"),{iPos:4,iSize:4},120);for(let n of[this.top,this.foot])Ye(e,n.geo,{uniforms:this.skinU,vs:`uniform float uSkin; attribute vec4 iPos, iSize; attribute float tone; varying vec3 vN; varying float vT, vY;
        void main(){ vN = normal; vT = tone; vY = position.y; vec3 p = position; float t = uTime + iPos.x*.7 + iPos.z*.13, k = iPos.w;
          // each world's toppers move in their own way (k = 1 for toppers, 0 for footings)
          if(k > .5){
            if(abs(uSkin - 5.) < .5){ float j = sin(t*7.); p.xz *= 1. + .1*j; p.y *= 1. - .12*j; }                                  // jelly
            else if(abs(uSkin - 6.) < .5) p.y += .15 + .12*sin(t*2.2);                                                                // a ghostly float
            else if(abs(uSkin - 9.) < .5 || abs(uSkin - 2.) < .5) p.y += .08*sin(t*1.7);                                            // bobbing
            else if(abs(uSkin - 14.) < .5 || abs(uSkin - 13.) < .5 || abs(uSkin - 10.) < .5){ float a = t*.9, c = cos(a), s = sin(a); p.xz = mat2(c,s,-s,c)*p.xz; } // turning
            else if(abs(uSkin - 8.) < .5 || abs(uSkin - 17.) < .5) p.x += p.y*.08*sin(t*1.3);                                       // swaying in the wind
          }
          gl_Position = place(iPos.xyz + p*iSize.xyz); }`,fs:_r+`varying vec3 vN; varying float vT, vY;
        void main(){ vec3 n = normalize(vN); float l = .45 + .55*max(0., dot(n, normalize(vec3(.3,.9,.5)))), nr = near(30., 200.);
          vec3 base = vT < .5 ? uBody : vT < 1.5 ? uTrim : vT < 2.5 ? uTrim : vT < 3.5 ? vec3(.95) : vec3(.03,.03,.04);
          vec3 c = base*l*.95 + (vT > 1.5 && vT < 2.5 ? uTrim*(1.3 + uBeat*.6) : vec3(0.)) + HOT*.12*smoothstep(.15,.0,vY)*nr;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`});this.y={y0:0,y1:0,k:1}}setSkin(e){let t=If[e]||If.meridian,i=this.skinU;if(this.skinId=e,i.uSkin.value=t[0],i.uBody.value.set(t[1]),i.uTrim.value.set(t[2]),!!this.top)for(let[n,r]of[[this.top,Of(e)],[this.foot,Nf(e)]]){let a=n.geo;for(let o of["position","normal","tone"])a.setAttribute(o,r.attributes[o]);a.index=null,a.setDrawRange(0,r.attributes.position.count)}}setOrb(e){let t=Gi((Gh[e]||Gh.orb)());for(let i in this.core.geo.attributes)this.core.a[i]||this.core.geo.deleteAttribute(i);for(let i in t.attributes)this.core.geo.setAttribute(i,t.attributes[i]);this.core.geo.setDrawRange(0,t.attributes.position.count)}update(e,t,i=null){let n=(p,g,_,S,y)=>i&&Math.abs(p-i.x)<S+2.2&&Math.abs(_-y/2-i.z)<y/2+2.6&&g<i.y+1.4,{solid:r,field:a,mover:o,mark:l,core:c,halo:h,ball:u}=this,d=this.y,f=this.top,m=this.foot;for(let p of[r,a,o,l,c,h,u,f,m,this.cage,...this.pow])p.reset();let x=(p,g,_,S,y,T,E,v,w)=>{let I=p.next();I>=0&&(p.set("iPos",I,g,_,S,y),p.set("iSize",I,T,E,v,w))};for(let p of e.gen.obstacles){if(p.dead)continue;let g=p.s-e.dist;if(g>335)break;let _=p.roll?-g*(1+p.roll):-g,S=Tr(p,g);La(p,g,d);let y=p.hw*2,T=d.y1-d.y0;if(!n(S,d.y0,_,p.hw,p.len)){if(p.type==="low"||p.type==="high")x(a,S,d.y0,_,0,y,T,p.len,p.type==="low"?3:4),x(l,S,0,_-p.len/2,1,y*1.1,1,5,p.type==="low"?1:2);else if(p.type==="mover"){let E=o.next();E>=0&&o.set("iPos",E,S,1.42,_-p.len/2,p.id),x(l,S,0,_-p.len/2,1,4.4,1,5,0)}else if(p.type==="roller"){let E=u.next();E>=0&&(u.set("iPos",E,S,1.45,_-p.len/2,0),u.set("iSpin",E,1.65,(e.dist+g*2)*-.6%6.2832,0,0)),x(l,S,0,-g-p.len/2,1,4.2,1,5,0)}else if(p.type==="pendulum"){let E=u.next();E>=0&&(u.set("iPos",E,S,1.6,_-p.len/2,0),u.set("iSpin",E,1.45,t*.6%6.2832,0,1)),x(r,S,3,_-p.len/2+.06,0,.12,9,.12,2),x(l,S,0,_-p.len/2,1,4.2,1,5,0)}else if(p.type==="laser")x(a,S,d.y0,_,0,y,T,p.len,3),x(a,S,.45,_,0,y,.08,.08,3),x(l,S,0,_-p.len/2,1,y*1.1,1,5,1);else if(p.type==="strike"){x(a,S,d.y0,_,0,y*.7,30,p.len,7);let E=Math.min(1,Math.max(0,(p.settle1*2-g)/(p.settle1*.35))),v=Math.min(Math.max(g,0),80);v>1&&E>0&&x(l,S,0,-g+v/2,E,y*1.02,1,v,7),x(l,S,0,_-p.len/2,1,y*1.3,1,p.len+3,0)}else if(p.type==="pit")x(r,S,0,_,0,y,.05,p.len,6),x(a,S,0,_,0,y,.42,.12,3),x(a,S,0,_-p.len+.12,0,y,.7,.12,3),x(l,S,0,_-p.len/2,1,y*1.1,1,5,1);else{if(T>.02&&x(r,S,d.y0,_,0,y,T,p.len,p.type==="popup"||p.type==="drop"?1:p.type==="wall"||p.type==="crusher"?2:0),T>.3&&d.y0<.3&&p.type!=="wall"){let E=m.next();E>=0&&(m.set("iPos",E,S,0,_-p.len/2,0),m.set("iSize",E,y*1.08,1,p.len+.9,0))}if(T>.3&&p.type!=="wall"){let E=f.next(),v=Math.min(y,2.4)*.5;E>=0&&(f.set("iPos",E,S,d.y1-.02,_-p.len/2,1),f.set("iSize",E,v*1.9,v*1.5,Math.min(v*1.9,p.len*1.1),0))}T>.4&&x(l,S,0,_-p.len/2,1,4.2,1,p.len+4.5,0)}if(p.type==="mover"||p.type==="popup"||p.type==="crusher"||p.type==="drop"||p.type==="roller"||p.type==="pendulum"||p.type==="laser"){let E=Math.min(9,e.speed*.14);x(l,p.x,0,_-p.len/2,Math.min(1,Math.max(0,(p.settle1*1.5-g)/(p.settle1*.4))),2,1,E,5)}}}for(let p of e.gen.pads){let g=p.s-e.dist;if(g>300)break;g>-4&&x(l,p.x,0,-g+1.6,p.got?.25:1,2.4,1,3.2,6)}for(let p of e.gen.orbs){if(p.got)continue;let g=p.s-e.dist;if(g>300)break;if(n(p.px,p.py-.4,-g,.4,.4))continue;let _=c.next();if(_<0)break;h.next();let S=(p.prism?1.9:1)*Math.min(1,(300-g)/40),y=p.prism?Math.sin(t*3+p.id)*.12:0;c.set("iPos",_,p.px,p.py+y,-g,p.id*.35),c.set("iLook",_,S*(p.strike?1.7:1),p.strike?2:p.prism?1:0,0,0),h.set("iPos",_,p.px,p.py+y,-g,0),h.set("iLook",_,S*(p.strike?1.7:1),p.strike?2:p.prism?1:0,0,0)}for(let p of e.gen.pows){if(p.got)continue;let g=p.s-e.dist;if(g>300)break;if(g<-3)continue;let _=Ar.indexOf(p.kind),S=this.pow[_],y=S.next(),T=this.cage.next(),E=Math.sin(t*3+p.id)*.15,v=this.powC[_];y>=0&&S.set("iPos",y,p.x,p.y+E,-g,p.id),T>=0&&(this.cage.set("iPos",T,p.x,p.y+E,-g,3.4),this.cage.set("iCol",T,v.r,v.g,v.b,0))}for(let p of[r,a,o,l,c,h,u,f,this.cage,...this.pow])p.commit()}};var Te={ico:(s,e=1)=>new Ii(s,e),oct:s=>new Vt(s),ring:(s,e)=>new Mt(s,e,5,18),box:(s,e,t)=>new ri(s,e,t),cyl:(s,e,t,i=8)=>new mi(s,e,t,i),cone:(s,e,t=6)=>new gi(s,e,t)},Ae=(s,e,t=[0,0,0],i=0,n=0,r=0,a=0)=>({g:s,o:e,r:t,ax:i,sp:n,look:r,sway:Array.isArray(a)?a:[a*3,a%1]}),Ix=[{tint:"#ff2f9a",glow:"#ffd2ee",parts:[Ae(Te.ico(2.6,1),[0,0,0],[0,0,0],2,.4,2),Ae(Te.ring(5.4,.45),[0,0,0],[0,0,0],1,.7,1),Ae(Te.ring(7.2,.35),[0,0,0],[0,0,.5],1,-.45,1),...[[-1,1],[1,1],[-1,-1],[1,-1]].map(([s,e])=>Ae(Te.oct(1.5),[s*9.5,e*3.5,1],[0,0,0],2,1.6,0)),Ae(Te.box(22,.6,2.4),[0,-.2,1.5],[0,0,0],0,0,0),Ae(Te.box(.6,12,1.6),[0,0,1.5],[0,0,0],0,0,0)]},{tint:"#ff8a2a",glow:"#ffe3b0",parts:[Ae(Te.box(13,4.5,9),[0,0,0]),Ae(Te.box(9,2.6,7),[0,3.4,-.5]),Ae(Te.cone(5.5,3.5,4),[0,-1.2,5.8],[Math.PI/2,Math.PI/4,0],0,0,0),...[-1,1].map(s=>Ae(Te.cyl(.9,.9,9),[s*3,3.6,5],[Math.PI/2,0,0],0,0,1)),...[-1,1].map(s=>Ae(Te.cyl(2.6,2.6,2,10),[s*7.4,-1.6,0],[0,0,Math.PI/2],3,4,0)),Ae(Te.ico(1.4,1),[0,3.6,3.2],[0,0,0],2,.6,2)]},{tint:"#3dffb0",glow:"#d0fff0",parts:[Ae(Te.ico(4.2,1),[0,-1,0],[0,0,0],2,.2,0),...[-1,0,1].flatMap((s,e)=>[0,1,2,3].map(t=>Ae(Te.ico(1.6-t*.15,1),[s*(2.2+t*1.5),2+t*2.1,1+t*.6],[0,0,0],0,0,0,e*10+(t+1)*.22))),...[-1,0,1].map((s,e)=>Ae(Te.cone(1.4,3.2,5),[s*8.2,10.6,4],[Math.PI/2,0,0],0,0,2,e*10+.88)),...[-1,1].map(s=>Ae(Te.cone(1.6,5,4),[s*5,-2,-2],[0,0,s*2.2],0,0,1))]},{tint:"#6d8bff",glow:"#e2e8ff",parts:[Ae(Te.oct(1).scale(13,1.3,6),[0,0,0]),Ae(Te.oct(1).scale(5,1.9,4),[0,.7,1]),...[-1,1].map(s=>Ae(Te.oct(.9),[s*2.2,.9,3.6],[0,0,0],2,1.2,2)),...[-1,1].flatMap(s=>[0,1,2].map(e=>Ae(Te.box(2.6,.25,.35),[s*(4.5+e*1.6),.3,2.2-e*.6],[0,s*.35,0],0,0,1))),...[0,1,2,3,4].map(s=>Ae(Te.cone(.55-s*.08,2.6,4),[0,0,-6-s*2.3],[-Math.PI/2,0,0],0,0,s===4?1:0,[-s*.7,.15+s*.12])),...[-1,1].map(s=>Ae(Te.cone(1.2,4,4),[s*12.6,0,-1],[0,0,-s*Math.PI/2],0,0,0,30+s+.3))]},{tint:"#ffb43a",glow:"#fff0c8",parts:[Ae(Te.box(8,9,7),[0,0,0]),Ae(Te.box(9,1.4,7.6),[0,2.2,.4]),Ae(Te.box(3.2,2.4,1.2),[0,-2.4,3.6]),...[-1,1].map(s=>Ae(Te.box(2.2,.9,.6),[s*2,.9,3.7],[0,0,s*.2],0,0,2)),...[-2,-1,0,1,2].map(s=>Ae(Te.cone(.9,3-Math.abs(s)*.6,4),[s*1.8,5.6-Math.abs(s)*.3,0],[0,0,0],2,.8,1)),...[-1,1].flatMap(s=>[Ae(Te.box(4.2,4.6,4.2),[s*10,-2.5,2],[0,0,s*.2],0,0,0,40+(s+1)*5+.7),Ae(Te.box(4.4,1,1),[s*10,-.6,4.2],[0,0,s*.2],0,0,1,40+(s+1)*5+.7)])]},{tint:"#ff4b3a",glow:"#ffd9c8",parts:[Ae(Te.ico(2.2,1).scale(1.1,.9,1.5),[-9,0,3],[0,0,0],0,0,0,[.9,.9]),Ae(Te.cone(1.6,3.6,5),[-9,-.2,6],[Math.PI/2,0,0],0,0,0,[.9,.9]),...[-1,1].map(s=>Ae(Te.oct(.6),[-9+s*1.1,.8,5],[0,0,0],2,2,2,[.9,.9])),...[-1,1].map(s=>Ae(Te.cone(.5,3.4,4),[-9+s*1.5,2.3,1.6],[-.7,0,-s*.5],0,0,1,[.9,.9])),...[0,1,2,3,4,5,6,7].flatMap(s=>[Ae(Te.ico(1.9-s*.13,1),[-6.4+s*2.5,0,1-s*.3],[0,0,0],0,0,0,[-(s+1)*.8,.95]),Ae(Te.ring(1.95-s*.13,.22),[-6.4+s*2.5,0,1-s*.3],[0,Math.PI/2,0],3,1.5,1,[-(s+1)*.8,.95])])]},{tint:"#ffe14a",glow:"#fffbe0",parts:[Ae(Te.ico(2.4,1),[0,0,1],[0,0,0],2,1.4,2),...[[-4.6,.6,0,3.4],[4.6,.4,0,3.4],[-2.4,2.6,-1,3],[2.6,2.8,-1,3.2],[0,3.6,-1.6,3.4],[-7.6,-.6,-1,2.4],[7.6,-.4,-1,2.6],[0,-2.2,-2,3]].map(([s,e,t,i],n)=>Ae(Te.ico(i,1),[s,e,t],[0,0,0],2,.15+n*.03,0,50+n+.12)),Ae(Te.ring(6.6,.3),[0,.5,0],[Math.PI/2,0,0],1,.9,1),...[-6,-2,2,6].map((s,e)=>Ae(Te.cone(.6,5.5,4),[s,-5.2-e%2*1.2,.5],[Math.PI,0,(e-1.5)*.15],2,3,1,60+e+.2))]},{tint:"#ff8a3a",glow:"#ffe1b8",parts:[Ae(Te.box(9,6,13),[0,0,0]),Ae(Te.box(10,1.4,11),[0,3.4,-.5]),Ae(Te.box(6,4.6,4.6),[0,.6,8.2]),Ae(Te.cone(1.5,5.6,5),[0,2.6,11.6],[Math.PI/2-.5,0,0],0,0,1),Ae(Te.cone(.8,2.6,5),[0,4.2,9.6],[Math.PI/2-.9,0,0],0,0,1),...[-1,1].map(s=>Ae(Te.oct(.6),[s*2.2,1.6,10.5],[0,0,0],2,2,2)),...[-1,1].flatMap(s=>[-1,1].map(e=>Ae(Te.box(2.4,5.5,2.4),[s*3.6,-5,e*4.2],[0,0,0],0,0,0,[(s+e*2)*.8+70,.4]))),...[-1,1].map(s=>Ae(Te.box(.6,7.5,.6),[s*4.2,4.6,-3],[.35,0,s*.25],0,0,1))]},{tint:"#ff71ce",glow:"#e0fbff",parts:[Ae(Te.box(14,10,2.2),[0,0,-1.4]),Ae(Te.box(12.6,8.6,.4),[0,0,-.2],[0,0,0],0,0,1),Ae(Te.ico(2.6,1).scale(.85,1.05,.9),[0,.8,1.6]),Ae(Te.box(3.6,1.6,2.4),[0,-2.4,1.2]),...[-1,1].map(s=>Ae(Te.box(1.1,.35,.3),[s*1,1.3,3.8],[0,0,0],0,0,2)),...[0,1,2,3].map(s=>Ae(Te.cone(1.5,2.4,4),[Math.cos(s*1.571)*10,Math.sin(s*1.571)*7,1.5],[0,0,0],2,1.5,s%2,80+s*1.5+.35)),Ae(Te.ring(9.5,.2),[0,0,0],[0,0,0],1,.4,1),Ae(Te.box(2.4,3.6,2.4),[0,-6.6,-1.4])]},{tint:"#9dff3a",glow:"#eaffd0",parts:[Ae(Te.box(10,3,14),[0,0,0]),Ae(Te.box(9,1.6,9),[0,-2.6,2.6],[.35,0,0]),...[-1,1].map(s=>Ae(Te.box(3,2.2,3),[s*3.4,2.2,-3.4])),...[-1,1].map(s=>Ae(Te.oct(.9),[s*3.4,2.8,-1.8],[0,0,0],2,1,2)),...[-3.6,-1.2,1.2,3.6].flatMap(s=>[Ae(Te.cone(.5,1.6,4),[s,-1.8,6.6],[Math.PI,0,0],0,0,1),Ae(Te.cone(.5,1.6,4),[s*.9,-2.4,6.2],[.35,0,0],0,0,1)]),...[-1,0,1].map(s=>Ae(Te.cyl(1.1,1.1,2.6,8),[s*3,3.2+(s?0:.8),-5.5],[0,0,s*.4],2,.6,s?0:1,90+s+.15)),Ae(Te.cone(1.2,7,4),[0,-.4,-10.5],[-Math.PI/2,0,0],0,0,0,[2,.5])]}],Lx=`
  attribute vec3 bary; uniform vec4 uBoss, uPart; uniform vec3 uOff, uRot; uniform vec2 uSway; varying vec3 vB, vN; varying float vLook;
  mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1,0,0, 0,c,s, 0,-s,c); }
  mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0,-s, 0,1,0, s,0,c); }
  mat3 rz(float a){ float c=cos(a),s=sin(a); return mat3(c,s,0, -s,c,0, 0,0,1); }
  void main(){
    vB = bary; vLook = uPart.w;
    float t = uTime*uPart.y; mat3 sp = uPart.x > 2.5 ? rx(t) : uPart.x > 1.5 ? ry(t) : uPart.x > .5 ? rz(t) : mat3(1.);
    mat3 r = rz(uRot.z)*ry(uRot.y)*rx(uRot.x);
    vec3 off = uOff; if(uSway.y > 0.){ off.x += sin(uTime*1.7 + uSway.x)*uSway.y*2.2; off.y += cos(uTime*1.3 + uSway.x)*uSway.y*1.2; }
    vec3 q = r*(sp*position) + off; vN = r*(sp*normal);
    float roll = uBoss.w; q.xy = mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*q.xy;
    gl_Position = place(uBoss.xyz + q*2.1);
  }`,Dx=`
  uniform vec3 uTint, uGlow; uniform float uHit, uHP; varying vec3 vB, vN; varying float vLook;
  void main(){
    vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), n = .5+.5*normalize(vN).y;
    vec3 c = vec3(.035,.03,.05)*(.6+n) + uTint*e*(.9 + uBeat*.4);
    if(vLook > .5) c = uTint*(1.1 + .5*sin(uTime*6.)) + uGlow*e;
    if(vLook > 1.5) c = mix(uGlow, uTint, .35)*(1.6 + .8*sin(uTime*9.)) * (.4 + .6*uHP);
    c += vec3(1.)*uHit*1.6;
    gl_FragColor = vec4(fog(c, 520.), 1.);
  }`,zl=class{constructor(e){this.group=new ji,e.add(this.group),this.u={uBoss:{value:new at(0,40,-400,0)},uHit:{value:0},uHP:{value:1},uTint:{value:new xe},uGlow:{value:new xe}},this.models=Ix.map(i=>{let n=new ji;n.visible=!1,this.group.add(n);for(let r of i.parts){let a={...this.u,uPart:{value:new at(r.ax,r.sp,1,r.look)},uOff:{value:new U(...r.o)},uRot:{value:new U(...r.r)},uSway:{value:new Ge(...r.sway)}};Ye(n,Gi(r.g),{vs:Lx,fs:Dx,uniforms:a},{reflect:!1,order:2})}return{g:n,tint:new xe(i.tint),glow:new xe(i.glow)}}),this.kind=-1,this.t=0,this.state="off",this.pos=new U(0,40,-400),this.hit=0,this.beam=0;let t=new ri(1,1,1).translate(0,0,-.5);this.bu={uP0:{value:new U},uP1:{value:new U},uOn:{value:0}},Ye(this.group,t,{uniforms:this.bu,transparent:!0,depthWrite:!1,blending:kn,vs:"uniform vec3 uP0, uP1; varying float vT; void main(){ vT = -position.z; vec3 p = mix(uP0, uP1, vT); p.xy += position.xy*mix(.5, 2.2, vT); gl_Position = place(p); }",fs:"uniform float uOn; varying float vT; void main(){ gl_FragColor = vec4(vec3(1.,.82,.3)*uOn*(1.2 - vT*.5), 1.); }"},{reflect:!1,order:6})}get z(){return this.pos.z}update(e,t,i){let n=t.boss;if(n&&this.state==="off"&&(this.kind=n.kind,this.state="in",this.t=0,this.pos.set(0,46,-420),this.models.forEach((l,c)=>{l.g.visible=c===n.kind}),this.u.uTint.value.copy(this.models[n.kind].tint),this.u.uGlow.value.copy(this.models[n.kind].glow)),this.state==="off")return null;this.t+=e,n&&this.state==="in"&&n.down&&(this.state="down"),!n&&this.state==="in"&&(this.state="out");let r=Math.sin(this.t*.7)*4+Math.sin(this.t*1.9)*1,a=11+Math.sin(this.t*1.3)*.7;this.state==="in"?(this.pos.x=nt(this.pos.x,r,2,e),this.pos.y=nt(this.pos.y,a,1.6,e),this.pos.z=nt(this.pos.z,-68,1.3,e)):this.state==="out"?(this.pos.y+=e*18,this.pos.z-=e*160,this.pos.z<-600&&this.off()):this.state==="down"&&(this.pos.y-=e*(6+this.t),this.pos.z+=e*30,this.u.uBoss.value.w+=e*1.5,this.pos.y<-14&&this.off()),this.hit=Math.max(0,this.hit-e*5),this.beam=Math.max(0,this.beam-e*4);let o=this.u;return o.uBoss.value.x=this.pos.x,o.uBoss.value.y=this.pos.y,o.uBoss.value.z=this.pos.z,this.state==="in"&&(o.uBoss.value.w=Math.sin(this.t*.9)*.12),o.uHit.value=this.hit,o.uHP.value=n?n.hp/n.max:0,this.bu.uP0.value.set(i.x,i.y+.4,-1),this.bu.uP1.value.copy(this.pos),this.bu.uOn.value=this.beam,this.pos}struck(){this.hit=1,this.beam=1}off(){this.state="off",this.models.forEach(e=>{e.g.visible=!1}),this.u.uBoss.value.w=0,this.bu.uOn.value=0}};var Vh=320,Hl=9,Gl=36,Vl=class{constructor(e){this.u={uAmt:{value:0},uP1:{value:new xe},uP2:{value:new xe},uRun:{value:0},uTier:{value:0}};let t=new mi(15,15,Vh,64,1,!0).rotateX(Math.PI/2).translate(0,2.5,-Vh/2);Ye(e,t,{...Nt,side:qt,uniforms:this.u,vs:"varying vec3 vW; void main(){ vW = position; gl_Position = place(position); }",fs:`uniform float uAmt, uRun, uTier; uniform vec3 uP1, uP2; varying vec3 vW;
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
        }`.replace(/LEN/g,Vh.toFixed(1))},{reflect:!1,order:4}),this.rings=[];let i=new Mt(9.5,.16,3,6).rotateZ(Math.PI/6);for(let l=0;l<Hl;l++){let c={...this.u,uZ:{value:-l*Gl}};Ye(e,i,{...Nt,uniforms:c,vs:`uniform float uZ, uTier, uRun; void main(){ float a = step(3.5, uTier)*(uRun*2. + uZ*.03); vec3 p = position; p.xy = mat2(cos(a), -sin(a), sin(a), cos(a))*p.xy;
          gl_Position = place(p + vec3(0., 3.2, uZ)); }`,fs:`uniform float uAmt, uZ, uTier, uRun; uniform vec3 uP1, uP2;
          void main(){ vec3 col = uTier > 3.5 ? .55 + .45*cos(6.283*(uZ*.01 + uRun*.3 + vec3(0.,.33,.67))) : uP1; float f = smoothstep(2., 20., -uZ)*smoothstep(${(Hl*Gl).toFixed(1)}, ${(Hl*Gl*.6).toFixed(1)}, -uZ);
            gl_FragColor = vec4(mix(col, vec3(1.), .3)*2.2*f*uAmt, 1.); }`},{reflect:!1,order:4}),this.rings.push(c.uZ)}this.au={uPos:{value:new U},uOd:{value:0},uBar:{value:0},uPop:{value:0},uP1:this.u.uP1},Ye(e,new Ii(1,3),{...Nt,uniforms:this.au,vs:`uniform vec3 uPos; uniform float uPop; varying vec3 vN, vV, vP;
        void main(){ vP = position; vec3 w = uPos + position*vec3(1.55, 1.05, 2.0)*(1. + uPop*1.5); vN = normal;
          vec4 v = modelViewMatrix*vec4(w, 1.); vV = -v.xyz; gl_Position = place(w); }`,fs:`uniform float uOd, uBar, uPop; uniform vec3 uP1; varying vec3 vN, vV, vP;
        void main(){
          float fr = pow(1. - abs(dot(normalize(vN), normalize(vec3(0., .25, 1.)))), 2.2);
          vec2 g = vec2(atan(vP.z, vP.x)*3., vP.y*5.); vec2 c = fract(g) - .5; float cell = smoothstep(.36, .46, max(abs(c.x)*1.15 + abs(c.y)*.6, abs(c.y)*1.2));
          float wave = .6 + .4*sin(vP.y*9. - uTime*7.);
          vec3 od = mix(uP1, vec3(1.), .25)*fr*wave*uOd*1.1;
          vec3 bar = vec3(.25, 1., .6)*(fr*.6 + cell*fr*.9 + cell*.05)*uBar;
          gl_FragColor = vec4((od + bar)*(1. - uPop*.6), 1.);
        }`},{reflect:!1,order:6});let n=7,r=9,a=new Float32Array(n*r*6*3),o=new Float32Array(n*r*6*2);this.ag=new vt,this.ag.setAttribute("position",new Ut(a,3).setUsage(Ls)),this.ag.setAttribute("fade",new Ut(o,2)),this.arcU={uArc:{value:0},uP1:this.u.uP1},this.arcN=n,this.arcS=r,this.arcT=0,Ye(e,this.ag,{...Nt,side:dt,uniforms:this.arcU,vs:"attribute vec2 fade; varying vec2 vF; void main(){ vF = fade; gl_Position = place(position); }",fs:"uniform float uArc; uniform vec3 uP1; varying vec2 vF; void main(){ float x = abs(vF.y), core = smoothstep(.35, 0., x), glow = (1. - x)*(1. - x); gl_FragColor = vec4((mix(uP1, vec3(1.), .3)*glow*1.2 + vec3(1.)*core*1.6)*vF.x*uArc, 1.); }"},{reflect:!1,order:7}),this.bu={uBlast:{value:0},uR:{value:45},uNovaC:{value:0},uP1:this.u.uP1},Ye(e,new Mt(1,.06,4,48),{...Nt,uniforms:this.bu,vs:`uniform float uBlast, uR; varying float vA; void main(){ float k = 1. - pow(1. - uBlast, 2.);
        vec3 p = position*(2.5 + k*9.); p.y = max(p.y, -.2); vA = 1. - uBlast; gl_Position = place(p + vec3(0., 1.4, -k*uR)); }`,fs:`uniform float uBlast, uNovaC; uniform vec3 uP1; varying float vA;
        void main(){ vec3 c = mix(mix(uP1, vec3(1.), .5), .6 + .4*cos(6.283*(uBlast*2. + vec3(0.,.33,.67))), uNovaC); gl_FragColor = vec4(c*3.*vA*step(.001, uBlast), 1.); }`},{reflect:!1,order:7}),this.blastT=0,this.run=0,this.amt=0,this.pop=0}blast(e,t){this.blastT=1,this.bu.uR.value=e,this.bu.uNovaC.value=t?1:0}arcs(e,t){let i=this.ag.attributes.position.array,n=this.ag.attributes.fade.array,r=this.arcN,a=this.arcS,o=0,l=0;for(let c=0;c<r;c++){let h=t&&Math.random()<.8,u=Math.random()*Math.PI*2,d=1.4+Math.random()*2.2,f=.05+Math.random()*.04,m=e.x+Math.cos(u)*.7,x=e.y+.45+Math.sin(u)*.35,p=(Math.random()-.3)*1.6,g=Math.cos(u)*d/a,_=Math.sin(u)*d/a*.8,S=(Math.random()-.5)*d/a;for(let y=0;y<a;y++){let T=m+g+(Math.random()-.5)*.38,E=Math.max(.05,x+_+(Math.random()-.5)*.38),v=p+S+(Math.random()-.5)*.25,w=-(E-x),I=T-m,C=Math.hypot(w,I)||1,L=w/C*f,N=I/C*f,V=h?1-y/a:0,A=[[m-L,x-N,p],[m+L,x+N,p],[T+L,E+N,v],[m-L,x-N,p],[T+L,E+N,v],[T-L,E-N,v]],k=[-1,1,1,-1,1,-1];for(let q=0;q<6;q++){let W=A[q];i[o++]=W[0],i[o++]=W[1],i[o++]=W[2],n[l++]=V,n[l++]=k[q]}m=T,x=E,p=v}}this.ag.attributes.position.needsUpdate=!0,this.ag.attributes.fade.needsUpdate=!0}update(e,t,i,n){let r=t.odBlend,a=t.odTier||0;this.u.uTier.value=a,this.arcU.uArc.value=nt(this.arcU.uArc.value,t.od>0&&a>=1?1:0,8,e),this.arcU.uArc.value>.01&&(this.arcT-=e)<=0&&(this.arcT=.045,this.arcs(i,t.od>0)),this.blastT=Math.max(0,this.blastT-e*1.6),this.bu.uBlast.value=this.blastT>0?1-this.blastT:0,this.amt=nt(this.amt,t.od>0?1:0,t.od>0?5:2.5,e),this.u.uAmt.value=this.amt*(.85+.15*Math.sin(this.run*40)),this.u.uP1.value.copy(n.a),this.u.uP2.value.copy(n.b),this.run+=e*(.8+r*1.6),this.u.uRun.value=this.run;for(let l of this.rings)l.value+=t.speed*e*1.25,l.value>4&&(l.value-=Hl*Gl);this.pop=Math.max(0,this.pop-e*2.5);let o=this.au;o.uPos.value.set(i.x,i.y+.45,.1),o.uOd.value=nt(o.uOd.value,r,8,e),o.uBar.value=nt(o.uBar.value,t.bubble?1:this.pop,10,e),o.uPop.value=this.pop>0?1-this.pop:0}burst(){this.pop=1}};function wi(s,e=0,t=e){let i=[],n=[],r=([l,c,h,u,d,f=0])=>[[f,h,l],[f+c*.62,u+(h-u)*.62,l],[f+c,u,l],[f+c*.5,d,l],[f-c*.5,d,l],[f-c,u,l],[f-c*.62,u+(h-u)*.62,l]],a=(l,c,h,u)=>{i.push(...l,...c,...h),n.push(u,u,u)};for(let l=0;l<s.length-1;l++){let c=r(s[l]),h=r(s[l+1]);for(let u=0;u<7;u++){let d=(u+1)%7;a(c[u],h[u],h[d],e),a(c[u],h[d],c[d],e)}}let o=r(s[s.length-1]);for(let l=1;l<6;l++)a(o[0],o[l],o[l+1],t);return{pos:i,glow:n}}function oi(s,e,t=0){let i=[],n=[],r=s.map(l=>[l[0],l[1]+e,l[2]]),a=s.map(l=>[l[0],l[1]-e,l[2]]),o=(l,c,h)=>{i.push(...l,...c,...h),n.push(t,t,t)};for(let l=1;l<s.length-1;l++)o(r[0],r[l],r[l+1]),o(a[0],a[l+1],a[l]);for(let l=0;l<s.length;l++){let c=(l+1)%s.length;o(r[l],a[l],a[c]),o(r[l],a[c],r[c])}return{pos:i,glow:n}}var Wl=(s,e=-.25,t=1.15,i=.15,n=.5)=>wi([[e,.04,.34,.28,.22,s*n],[e+.4,i,.42,.28,.14,s*n],[t-.2,i,.4,.28,.16,s*n],[t,i*.73,.36,.28,.2,s*n]],0,1),ua=(s,e,t,i,n,r=.45,a=.38)=>{let o=oi([[0,0,t],[0,0,i],[n,0,i+.2],[n,0,i-.08]],.018);for(let l=0;l<o.pos.length;l+=3){let[c,h]=[o.pos[l],o.pos[l+1]];o.pos[l]=s*(e+c*r+h),o.pos[l+1]=a+c*.9}return o},da=s=>{let e=new vt;return e.setAttribute("position",new $e(s.flatMap(t=>t.pos),3)),e.setAttribute("glow",new $e(s.flatMap(t=>t.glow),1)),Gi(e)},Ff={vector:()=>Bf(),dart:()=>{let s=[wi([[-2.45,.02,.2,.17,.15],[-1.6,.12,.31,.21,.13],[-.4,.21,.44,.26,.1],[.7,.23,.43,.26,.12],[1.1,.17,.36,.27,.17]],0,1),wi([[-1.25,.02,.33,.31,.3],[-.8,.1,.5,.4,.36],[-.1,.1,.52,.42,.36],[.35,.02,.44,.4,.36]],.55)];for(let e of[-1,1])s.push(oi([[e*.2,.25,.35],[e*.98,.2,-.2],[e*1.04,.2,.08],[e*.24,.25,.85]],.022),oi([[e*.95,.2,-.24],[e*1.06,.2,-.22],[e*1.08,.2,.1],[e*1,.2,.1]],.04,1),Wl(e,.1,1.15,.12),ua(e,.36,.55,1.05,.5,.2));return da(s)},manta:()=>{let s=[wi([[-1.7,.04,.22,.2,.17],[-.9,.3,.36,.24,.12],[.3,.4,.4,.26,.1],[1.1,.3,.34,.26,.15]],0,1),wi([[-.8,.02,.36,.34,.32],[-.35,.16,.54,.44,.38],[.25,.14,.55,.45,.38],[.7,.03,.46,.43,.38]],.55)];for(let e of[-1,1])s.push(oi([[e*.3,.25,-1.2],[e*1.62,.17,.42],[e*1.5,.17,.9],[e*.35,.25,.95]],.03),oi([[e*1.5,.17,.3],[e*1.66,.17,.42],[e*1.55,.17,.95],[e*1.47,.17,.92]],.045,1),oi([[e*.4,.27,-1],[e*1.2,.21,.15],[e*1.12,.21,.2],[e*.38,.27,-.9]],.02,1),Wl(e,.05,1.12,.13),ua(e,.42,.5,1,.36,.3));return da(s)},bulwark:()=>{let s=[wi([[-1.75,.22,.34,.28,.14],[-1.25,.46,.56,.34,.06],[.45,.52,.62,.34,.06],[1.12,.44,.56,.34,.1]],0,1),wi([[-1.05,.02,.58,.56,.54],[-.65,.16,.76,.66,.58],[-.1,.16,.78,.68,.58],[.25,.03,.7,.66,.58]],.55)];for(let e of[-1,1])s.push(oi([[e*.5,.32,-1.1],[e*.86,.3,-.6],[e*.9,.3,.9],[e*.52,.32,1]],.09),oi([[e*.86,.33,-.55],[e*.93,.33,-.5],[e*.95,.33,.85],[e*.88,.33,.88]],.05,1),Wl(e,-.2,1.16,.2,.55),ua(e,.3,.45,.95,.32,.15,.6));return da(s)},phantom:()=>{let s=[wi([[-.95,.02,.42,.4,.38],[-.5,.15,.6,.48,.38],[.2,.15,.6,.48,.38],[.7,.04,.5,.46,.38]],.55),wi([[-.6,.1,.4,.34,.3],[.9,.12,.42,.34,.3],[1.1,.1,.38,.32,.3]],0,1)];for(let e of[-1,1])s.push(wi([[-2,.02,.25,.22,.2,e*.55],[-1.3,.13,.36,.25,.12,e*.55],[.6,.17,.4,.26,.1,e*.55],[1.15,.13,.36,.27,.16,e*.55]],0,1),oi([[e*.1,.3,-.5],[e*.5,.3,-.7],[e*.6,.3,.5],[e*.1,.3,.7]],.025),oi([[e*.68,.24,-.3],[e*1.25,.2,.55],[e*1.2,.2,.85],[e*.68,.24,.75]],.022),oi([[e*1.18,.2,.5],[e*1.28,.2,.56],[e*1.24,.2,.9],[e*1.16,.2,.86]],.04,1),ua(e,.55,.5,1,.45,-.35,.4));return da(s)},comet:()=>{let s=[wi([[-2.1,.02,.22,.19,.16],[-1.3,.16,.36,.23,.12],[-.2,.26,.48,.28,.08],[.75,.3,.5,.28,.08],[1.18,.24,.44,.3,.12]],0,1),wi([[-1,.02,.4,.38,.36],[-.55,.13,.58,.47,.4],[.05,.13,.6,.48,.4],[.55,.03,.5,.46,.4]],.55)];for(let e of[-1,1])s.push(oi([[e*.28,.27,-.5],[e*1.3,.2,.85],[e*1.22,.2,1.1],[e*.3,.27,.95]],.025),oi([[e*.3,.29,-.55],[e*1.33,.22,.82],[e*1.28,.22,.86],[e*.27,.29,-.45]],.03,1),Wl(e,-.4,1.18,.17),ua(e,.38,.6,1.08,.55,.6));return da(s)}},Wh=s=>(Ff[s]||Ff.vector)();function Bf(){let s=[wi([[-1.95,.02,.2,.18,.16],[-1.2,.17,.34,.22,.12],[-.3,.3,.5,.28,.08],[.6,.32,.48,.28,.1],[1.05,.2,.38,.28,.16]],0,1),wi([[-.95,.02,.38,.36,.34],[-.45,.13,.57,.46,.4],[.15,.13,.6,.48,.4],[.7,.03,.5,.46,.4]],.55)];for(let t of[-1,1])s.push(oi([[t*.26,.27,-.75],[t*.95,.2,.45],[t*1.02,.2,.95],[t*.3,.27,.8]],.025),oi([[t*.93,.2,.2],[t*1.06,.2,.5],[t*1.08,.2,1.25],[t*.98,.2,1.1]],.05,1),oi([[t*.17,.27,-1.35],[t*.4,.23,-.95],[t*.2,.27,-.85]],.02,1),wi([[-.25,.04,.34,.28,.22,t*.5],[.15,.15,.42,.28,.14,t*.5],[.95,.15,.4,.28,.16,t*.5],[1.15,.11,.36,.28,.2,t*.5]],0,1),(()=>{let i=oi([[0,0,.35],[0,0,1.1],[.46,0,1.3],[.46,0,1.02]],.018);for(let n=0;n<i.pos.length;n+=3){let[r,a]=[i.pos[n],i.pos[n+1]];i.pos[n]=t*(.46+r*.45+a),i.pos[n+1]=.38+r*.9}return i})());let e=new vt;return e.setAttribute("position",new $e(s.flatMap(t=>t.pos),3)),e.setAttribute("glow",new $e(s.flatMap(t=>t.glow),1)),Gi(e)}var kf={ion:{style:0,off:[-.5,.5],width:.16,len:1},helix:{style:1,off:[0,0],width:.13,len:1.2,helix:.62},ribbon:{style:2,off:[0],width:1,len:1.1},spectrum:{style:3,off:[-.95,-.32,.32,.95],width:.13,len:1.25},pulse:{style:4,off:[-1,1],width:.3,len:1.1},comet:{style:5,off:[-.5,0,.5],width:.42,len:1.5},prismatic:{style:6,off:[0],width:.85,len:1.4}},wn=44,ql=class{constructor(e){this.group={x:0,y:0,roll:0,pitch:0,yaw:0,squash:1},this.m={value:new wt},this.heat={value:0},this.vis={value:1},this.shield={value:0},this.fxU={uReady:{value:0},uDamage:{value:0},uBrake:{value:0},uWeather:{value:new U}},this.lastSpeed=0,this.brakeT=0;let t="uniform mat4 uM; vec3 ship(vec3 p){ return (uM*vec4(p,1.)).xyz; }";this.meshes=[],this.paint={uHull:{value:new xe},uS1:{value:new xe},uS2:{value:new xe},uPaint:{value:new U(-1,0,0)},uShow:{value:0}};let i=this.body=Ye(e,Bf(),{uniforms:{uM:this.m,uHeat:this.heat,uVis:this.vis,uShield:this.shield,...this.paint,...this.fxU},side:dt,vs:t+`attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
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
          gl_FragColor = vec4(uMirror < 0. ? c*.42 : c, 1.); }`},{order:3}),n=[],r=[];for(let[g,_]of[[-.5,.17],[.5,.17],[0,.2]])for(let S of[0,1]){let y=S?[[g-_,.28],[g+_,.28]]:[[g,.28-_],[g,.28+_]],T=1.08,E=[[...y[0],T,0,0],[...y[1],T,1,0],[...y[1],T+1,1,1],[...y[0],T+1,0,1]];for(let v of[0,1,2,0,2,3])n.push(E[v][0],E[v][1],E[v][2]),r.push(E[v][3],E[v][4])}let a=new vt;a.setAttribute("position",new $e(n,3)),a.setAttribute("uv",new $e(r,2)),this.flame={value:1};let o=Ye(e,a,{uniforms:{uM:this.m,uLen:this.flame,uVis:this.vis},...Nt,side:dt,vs:t+"uniform float uLen; varying vec2 vU; void main(){ vU = uv; vec3 p = position; p.z = 1.08 + (p.z-1.08)*uLen; gl_Position = place(ship(p)); }",fs:`varying vec2 vU; uniform float uVis; void main(){ if(uVis < .5) discard; float r = abs(vU.x-.5)*2., t = vU.y;
        float n = noise(vec2(vU.x*4., t*5. - uTime*26.)); float a = smoothstep(1.-t*.75,0.,r)*pow(max(0.,1.-t),1.4)*(.65+.7*n);
        gl_FragColor = vec4(mix(uA, vec3(1.), smoothstep(.55,1.2,a)*.7 + uOD*.3)*a*(.6+uOD*.7), 1.); }`},{order:6}),l=[];for(let g of[-.46,.46])for(let _ of[0,1,2,0,2,3]){let S=[[-1,-1],[1,-1],[1,1],[-1,1]][_];l.push(g,.34,1.12,S[0],S[1])}let c=new vt;c.setAttribute("position",new $e(l.filter((g,_)=>_%5<3),3)),c.setAttribute("uv",new $e(l.filter((g,_)=>_%5>=3),2));let h=Ye(e,c,{uniforms:{uM:this.m,uVis:this.vis,uBrake:this.fxU.uBrake},...Nt,vs:t+"uniform float uBrake; varying vec2 vU; void main(){ vU = uv; vec3 w = ship(position); vec4 q = place(w); q.xy += uv*(.13 + uBrake*.26)*vec2(1., 1.5)*projectionMatrix[1][1]*.9; gl_Position = q; }",fs:`varying vec2 vU; uniform float uVis, uBrake; void main(){ if(uVis < .5) discard; float r = length(vU), a = exp(-r*r*5.)*(.25 + uBrake*1.6) + exp(-vU.y*vU.y*60.)*exp(-vU.x*vU.x*1.5)*uBrake*.7;
        gl_FragColor = vec4(vec3(1.,.08,.12)*a + vec3(1.,.7,.7)*exp(-r*r*40.)*uBrake, 1.); }`},{reflect:!1,order:7}),u=this.aura=Ye(e,i.geometry,{uniforms:{uM:this.m,uVis:this.vis,uReady:this.fxU.uReady},...Nt,side:Di,vs:t+"uniform float uReady; varying vec3 vN, vW, vL; void main(){ vL = position; vec3 p = position + normal*(.05 + .05*sin(uTime*9.))*uReady; vN = mat3(uM)*normal; vW = ship(p); gl_Position = place(vW); }",fs:`varying vec3 vN, vW, vL; uniform float uVis, uReady; void main(){ if(uVis < .5 || uReady < .02) discard;
        float fr = pow(1. - abs(dot(normalize(vN), normalize(cameraPosition - vW))), 2.2), run = .5 + .5*sin(vL.z*9. - uTime*16.);
        gl_FragColor = vec4(mix(uA, vec3(1.), .3)*fr*uReady*(.9 + .9*run), 1.); }`},{reflect:!1,order:5});this.meshes.push(i,o,h,u),this.hist=[],this.trailMeshes=[];let d=4,f=this.tg=new vt,m=d*(wn+1)*2,x=[];f.setAttribute("position",new Ut(new Float32Array(m*3),3).setUsage(Ls));let p=new Float32Array(m*3);for(let g=0;g<d;g++)for(let _=0;_<=wn;_++)for(let S=0;S<2;S++){let y=(g*(wn+1)+_)*2+S;p.set([S*2-1,_/wn,g],y*3),_<wn&&!S&&x.push(y,y+1,y+2,y+1,y+3,y+2)}f.setAttribute("tuv",new Ut(p,3)),f.setIndex(x),this.tStyle={value:0},this.trail=Ye(e,f,{uniforms:{uStyle:this.tStyle,uVis:this.vis},...Nt,side:dt,vs:"attribute vec3 tuv; varying vec3 vT; void main(){ vT = tuv; gl_Position = place(position); }",fs:`varying vec3 vT; uniform float uStyle, uVis;
        void main(){ if(uVis < .5) discard; float r = abs(vT.x), t = vT.y, a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t); vec3 c = uA;
          if(uStyle < .5) a *= exp(-r*r*3.);
          else if(uStyle < 1.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : uB; }
          else if(uStyle < 2.5){ a *= .16 + smoothstep(.12,.0,abs(r-.93))*.9 + .3*step(.7,fract(t*16.-uTime*5.)); c = mix(uA,uB,t); }
          else if(uStyle < 3.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : (vT.z < 1.5 ? uC*1.3 : (vT.z < 2.5 ? uB : vec3(.9,.95,1.))); }
          else if(uStyle < 4.5){ a *= step(.42,fract(t*9. - uTime*3.5 + r*.22))*smoothstep(1.,.75,r)*1.1; c = mix(uB,vec3(1.),.15); }
          else { a *= exp(-r*r*4.)*(.35+.9*noise(vec2(vT.x*3.+vT.z*7., t*13.-uTime*16.))); c = mix(vec3(1.),uA,smoothstep(0.,.35,t)); c = mix(c,uB,smoothstep(.3,1.,t)); }
          if(uStyle > 5.5){ a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t)*(.5+.5*smoothstep(1.,.7,r)); c = .55+.45*cos(6.283*(vT.x*.42+t*.8-uTime*.5+vec3(0.,.67,.33))); }
          c = mix(c, vec3(1.), uOD*.35); gl_FragColor = vec4(c*a*(.30+uOD*.45), 1.); }`},{order:5}),this.setTrail("ion")}setPaint(e){let t=Cn[e]||Cn.stock,i=this.paint;i.uHull.value.set(t[2]),i.uS1.value.set(t[3]),i.uS2.value.set(t[4]),i.uPaint.value.set(t[5],{4:.9,0:.35,7:.15,6:.1}[t[5]]??.3,0)}setCraft(e){if(this.craft===e)return;this.craft=e;let t=Wh(e),i=this.body.geometry;this.body.geometry=t,this.body.userData.mirror.geometry=t,this.aura.geometry=t,i.dispose()}setTrail(e){this.t=kf[e]||kf.ion,this.tStyle.value=this.t.style,this.tg.setDrawRange(0,this.t.off.length*wn*6)}reset(){this.hist.length=0}update(e,t,{time:i,visible:n,hover:r=1,weather:a=null}){let o=t.p,l=this.group,c=o.slide>0;l.x=o.x,l.y=nt(l.y,o.y+(c?.02:.3+Math.sin(i*5)*.035*r),o.ground?22:60,e),l.roll=nt(l.roll,Math.max(-.95,Math.min(.95,-o.vx*.032)),16,e),l.yaw=nt(l.yaw,Math.max(-.4,Math.min(.4,-o.vx*.012)),14,e),l.pitch=nt(l.pitch,o.ground?c?-.05:0:Math.max(-.4,Math.min(.45,o.vy*.026)),14,e),l.squash=nt(l.squash,c?.6:1,24,e),this.m.value.compose(zf.set(l.x,l.y,0),Hf.setFromEuler(Nx.set(l.pitch,l.yaw,l.roll)),Gf.set(c?1.2:1.12,l.squash*1.12,1.08));let h=t.invuln>0&&t.alive&&Math.sin(i*48)<-.2&&!t.mode.zen;this.vis.value=n&&!h?1:0,this.heat.value=nt(this.heat.value,t.invuln>0?1:0,8,e),this.shield.value=nt(this.shield.value,t.grace>0?1.2*(.5+.5*Math.sin(i*30)):t.shield?.12:0,12,e),this.flame.value=.8+Ve.uSpeed.value*1.3+t.odBlend*1.8+Math.sin(i*70)*.08;let u=this.fxU,d=e>0?(this.lastSpeed-t.speed)/e:0;this.lastSpeed=t.speed,d>2.5||t.pw?.warp>0||t.over&&t.alive?this.brakeT=.35:this.brakeT=Math.max(0,this.brakeT-e),u.uBrake.value=nt(u.uBrake.value,this.brakeT>0?1:o.slide>0?.45:0,18,e),u.uReady.value=nt(u.uReady.value,t.energy>=100&&!(t.od>0)&&t.alive?1:0,6,e);let f=t.mode.zen?0:Math.max(t.invuln>0?1:0,(t.mode.shield||0)>0&&t.shield===0?.75:0);for(u.uDamage.value=nt(u.uDamage.value,f,f>u.uDamage.value?20:.8,e),this.damage=u.uDamage.value,a&&u.uWeather.value.lerp(a,1-Math.exp(-e*1.5)),this.trail.visible=n,this.trail.userData.mirror.visible=n,this.hist.unshift({t:i,x:l.x,y:l.y+.28,r:l.roll});this.hist.length>2&&this.hist[this.hist.length-2].t<i-1.1;)this.hist.pop();let m=this.tg.attributes.position,x=m.array,p=this.t,g=.5*p.len,_=17+t.odBlend*6,S=0,y=0;for(let T=0;T<=wn;T++){let E=T/wn*g,v=i-E;for(;S<this.hist.length-2&&this.hist[S+1].t>v;)S++;let w=this.hist[S],I=this.hist[S+1]||w,C=w.t>I.t?Math.min(1,Math.max(0,(w.t-v)/(w.t-I.t))):0,L=w.x+(I.x-w.x)*C,N=w.y+(I.y-w.y)*C,V=w.r+(I.r-w.r)*C,A=1.15+E*_,k=Math.cos(V),q=Math.sin(V);for(let W=0;W<p.off.length;W++){y=(W*(wn+1)+T)*6;let ne=p.off[W],$=0,ee=p.width*(p.style===2?1-T/wn*.5:1);if(p.helix){let ie=v*17+W*Math.PI;ne=Math.cos(ie)*p.helix,$=Math.sin(ie)*p.helix*.5}x[y]=L+(ne-ee)*k-$*q,x[y+1]=Math.max(.06,N+(ne-ee)*q+$*k),x[y+2]=A,x[y+3]=L+(ne+ee)*k-$*q,x[y+4]=Math.max(.06,N+(ne+ee)*q+$*k),x[y+5]=A}}m.needsUpdate=!0}},zf=new U,Hf=new Qi,Nx=new yn,Gf=new U,Xl=class{constructor(e){this.m={value:new wt},this.fade={value:0},this.craft=null,this.mesh=Ye(e,Wh("vector"),{uniforms:{uM:this.m,uFade:this.fade},...Nt,side:dt,vs:`uniform mat4 uM; attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
        void main(){ vL = position; vB = bary; vG = glow; vN = mat3(uM)*normal; vW = (uM*vec4(position,1.)).xyz; gl_Position = place(vW); }`,fs:`varying vec3 vB, vN, vW, vL; varying float vG; uniform float uFade;
        void main(){ if(uFade < .01) discard;
          vec3 n = normalize(vN), v = normalize(cameraPosition - vW); float fr = pow(1. - abs(dot(n, v)), 2.);
          vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.5 + .02, vB); float e = 1. - min(l.x, min(l.y, l.z));
          float scan = .55 + .45*step(.5, fract(vL.z*5. - uTime*2.5));
          vec3 c = mix(vec3(.45,.95,1.), uB, .3)*(fr*1.4 + e*1.3 + .12)*scan + vec3(1.,.5,.85)*smoothstep(.7, 1., vG)*1.2;
          gl_FragColor = vec4(fog(c, 420.)*uFade, 1.); }`},{reflect:!1,order:7})}setCraft(e){if(this.craft===e)return;this.craft=e;let t=this.mesh.geometry;this.mesh.geometry=Wh(e),t.dispose()}update(e,t,i){if(!e){this.fade.value=0;return}let n=e.dist-t.dist,r=e.x-t.p.x,a=Math.min(1,Math.max(0,(Math.abs(n)-1.5)/5,(Math.abs(r)-.9)/1.4));this.fade.value=e.done?Math.max(0,this.fade.value-.03):Math.max(.18,a)*(n<-9?0:1)*Math.min(1,(330-n)/60);let o=e.slide?.6:1;this.m.value.compose(zf.set(e.x,e.y+(e.slide?.02:.3+Math.sin(i*5+1)*.03),-n),Hf.identity(),Gf.set(1.12,1.12*o,1.08))}};var yr=3e3,yt={spark:0,shard:1,ring:2,pixel:3,glow:4},$l=class{constructor(e){this.inst=new Lt(new Wt(1,1),{p0:4,p1:4,p2:4,p3:4},yr),this.inst.n=yr,this.inst.commit(),this.head=0,this.lo=yr,this.hi=-1,this.density=1,Ye(e,this.inst.geo,{...Nt,side:dt,vs:`attribute vec4 p0, p1, p2, p3; varying vec2 vU; varying vec4 vC; varying float vSh, vT;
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
          gl_FragColor = vec4(vC.rgb*vC.a*a*(uMirror < 0. ? .4 : 1.), 1.); }`},{order:7})}emit(e,t,i,n,r,a,o,l,c,h,u=0,d=.25,f=0){let m=this.head,x=this.inst;this.head=(m+1)%yr,x.set("p0",m,e,t,i,Ve.uTime.value),x.set("p1",m,n,r,a,o),x.set("p2",m,l.r*c,l.g*c,l.b*c,h),x.set("p3",m,d,Ve.uDist.value,f,u),this.lo=Math.min(this.lo,m),this.hi=Math.max(this.hi,m)}burst(e,t){e=Math.round(e*this.density);let{x:i,y:n,z:r=0,w:a=0,h:o=0,d:l=0,speed:c=8,up:h=0,back:u=0,life:d=.6,colors:f,gain:m=1.6,size:x=.4,shape:p=0,scroll:g=.25,gravity:_=0}=t;for(let S=0;S<e;S++){let y=Math.random()*6.283,T=Math.acos(Math.random()*2-1),E=c*(.35+Math.random()*.9);this.emit(i+(Math.random()-.5)*a,n+(Math.random()-.5)*o,r-Math.random()*l,Math.sin(T)*Math.cos(y)*E,Math.cos(T)*E+h,Math.sin(T)*Math.sin(y)*E+u,d*(.5+Math.random()*.8),f[Math.random()*f.length|0],m*(.6+Math.random()*.7),x*(.5+Math.random()),p,g,_)}}flush(){if(!(this.hi<0)){for(let e in this.inst.a){let t=this.inst.a[e];t.clearUpdateRanges(),t.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),t.needsUpdate=!0}this.lo=yr,this.hi=-1}}clear(){this.inst.a.p1.array.fill(0),this.lo=0,this.hi=yr-1}};var ma={low:{name:"LOW",pr:.75,samples:1,msaa:0,reflect:!1,particles:.4},medium:{name:"MEDIUM",pr:1,samples:4,msaa:2,reflect:!0,particles:.75},high:{name:"HIGH",pr:1.5,samples:8,msaa:4,reflect:!0,particles:1},ultra:{name:"ULTRA",pr:2,samples:12,msaa:4,reflect:!0,particles:1.5}},Tt=s=>new xe(s),fa=(s,e,t,i)=>({a:Tt(s),b:Tt(e),c:Tt(t),fog:Tt(i)}),Vf={hyperlight:{style:0,pal:fa("#8df2ff","#19c8ff","#3b6bff","#061233"),tint:Tt("#2fd0ff")},singularity:{style:1,pal:fa("#b98cff","#7a35ff","#ff4fd0","#10042c"),tint:Tt("#8a3dff")},fracture:{style:2,pal:fa("#ff6cc0","#ff2f9a","#b34dff","#1c0418"),tint:Tt("#ff2f8a")},whiteout:{style:3,pal:fa("#ffffff","#ffd2ec","#b9c0e0","#15161f"),tint:Tt("#cfd6ff")},solar:{style:0,pal:fa("#ffd58a","#ff9a2e","#ff5a2a","#2a0d02"),tint:Tt("#ff9a3a")}},Ox={sparks:yt.spark,shards:yt.shard,rings:yt.ring,pixels:yt.pixel},qi=Tt("#2fe4ff"),ti=Tt("#ff2f8e"),Gn=Tt("#9a5cff"),ze=Tt("#ffffff"),Wf=new xe(1,.72,.15),qh={block:[ti,ti,ze],popup:[ti,ze],wall:[ti,Gn],mover:[ti,ze,Gn],low:[qi,ze],high:[Gn,ze],pit:[qi,ze],crusher:[ti,Gn,ze],drop:[ti,ze],roller:[ti,ze,Gn],pendulum:[ti,ze],laser:[qi,ze]},Kl=class{constructor(e){this.r=new Rl({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.r.outputColorSpace=Ms,this.scene=new Ss,this.cam=new Si(72,16/9,.1,1200),this.env=new Fl(this.scene),this.portals=new kl(this.scene),this.ents=new Bl(this.scene),this.boss=new zl(this.scene),this.warp=new Vl(this.scene),this.ship=new ql(this.scene),this.ghost=new Xl(this.scene),this.parts=new $l(this.scene),this.post=new Ll(this.r),this.fx={trauma:0,flash:0,flashC:ze,shock:0,shockR:9,punch:0,hurt:0,kick:0,chroma:0},this.opt={blur:.25,shake:.5,flash:.6,bloom:.45,fov:66},this.camT=0,this.garage=0,this.offset=0,this.orbit=0,this.look=new U(0,1.2,-14),this.spin=2.3,this.gP=new U(5,1.4,-1),this.gL=new U(0,.8,-1.5),this.time=0,this.scale=1,this.dead=!1,this.fxShape=0,this.x=0,this.y=0,this.setOD("hyperlight")}setOD(e){this.odStyle=Vf[e]||Vf.hyperlight,this.post.u.uStyle.value=this.odStyle.style,this.post.u.uTint.value.copy(this.odStyle.tint)}equip(e){this.env.set(e.env),this.ship.setPaint(e.paint),this.ship.setCraft(e.craft),this.ship.setTrail(e.trail),this.ents.setOrb(e.orb),this.fxShape=Ox[e.fx]??0,this.setOD(e.od)}configure(e){let t=this.q=ma[e.quality]||ma.high;Object.assign(this.opt,{blur:e.blur,shake:e.shake,flash:e.calm?Math.min(e.flash,.2):e.flash,bloom:e.bloom,fov:e.fov}),this.calm=!!e.calm,Ve.uCalm.value=this.calm?1:0,Ve.uCB.value=e.cb?1:0,this.post.u.uCalm.value=Ve.uCalm.value,this.post.configure({samples:e.blur>.01?t.samples:1,msaa:t.msaa,bloom:e.bloom>.01}),this.parts.density=t.particles,this.env.floor.u.uGloss.value=t.reflect?1:0,this.reflect=this.portals.reflect=t.reflect;for(let i of Oh)i.visible=t.reflect;this.resize()}resize(){let e=window.innerWidth||1280,t=window.innerHeight||720;this.r.setPixelRatio(1);let i=window.devicePixelRatio||1,n=this.q.pr,r=(n>1.5?Math.min(2,i*1.25):n>1?Math.min(i,n):n)*this.scale;this.r.setSize(e*r,t*r,!1),this.post.resize(e*r,t*r),this.cam.aspect=e/t,this.w=e,this.h=t}setScale(e){this.scale=e,this.resize()}shake(e){this.fx.trauma=Math.min(1,this.fx.trauma+e)}flash(e,t){this.fx.flashC=e,this.fx.flash=Math.max(this.fx.flash,t)}shock(e=1){this.fx.shock=e,this.fx.shockR=0}reset(){this.dead=!1,this.ship.reset(),this.boss.off(),this.parts.clear(),Object.assign(this.fx,{hurt:0,trauma:0,chroma:0}),this.env.floor.u.uPB.value=-1}on(e,t){let i=t.p,n=this.parts,r=i.y+.5,a=this.fx,o=this.fxShape;switch(e.type){case"orb":{let l=e.prism?[ti,ze,Gn]:[qi,ze];n.burst(e.prism?46:9,{x:e.o.px,y:e.o.py,z:-.6,speed:e.prism?11:6,back:-6,life:e.prism?.7:.4,colors:l,size:(e.prism?.45:.3)*(o===yt.ring?.7:1),gain:1.7,shape:o,scroll:.12}),n.emit(e.o.px,e.o.py,-.7,0,0,0,.26,l[0],1.1,e.prism?1.1:.5,yt.ring,.05),e.prism&&(this.flash(ti,.1),a.punch+=.35,this.shake(.12));break}case"near":{let l=i.x+e.side*.95;n.burst(26,{x:l,y:e.side?.9:r+(e.o.type==="high"?.5:-.3),z:.2,h:e.side?1.6:.2,w:e.side?.1:1.6,speed:5,back:16,up:2,life:.5,colors:qh[e.o.type],size:.42,gain:2.2,shape:yt.spark,scroll:.35,gravity:-9}),a.kick=-e.side*1.4,a.punch+=.4,a.chroma=Math.max(a.chroma,.6),this.shake(.2),this.flash(ze,.07);break}case"perfect":this.flash(qi,.14),a.punch+=.5,n.burst(50,{x:i.x,y:r,speed:12,life:.7,colors:[qi,ze,Gn],size:.4,shape:o,scroll:.05}),n.emit(i.x,r,0,0,0,-8,.6,ze,1,2.4,yt.ring,0);break;case"mult":e.up&&(a.punch+=.3,n.emit(i.x,r,0,0,0,-4,.45,Gn,1.3,1.6,yt.ring,0));break;case"ready":n.emit(i.x,r,0,0,0,0,.6,qi,1.2,2,yt.ring,0),this.flash(qi,.08);break;case"overdrive":{let l=e.tier||0;if(this.flash(ze,.75),this.shock(1.5+l*.15),a.punch+=2.4+l*.3,a.chroma=2.2+l*.4,this.shake(.85),l>=1)for(let c=0;c<l+1;c++)n.emit(i.x,r,0,0,0,0,.5+c*.12,c%2?this.odStyle.pal.b:ze,1.4,3.5+c*2.2,yt.ring,0);l>=4&&n.burst(120,{x:i.x,y:r,speed:34,life:1.1,colors:[Tt("#ff3fa8"),Tt("#ffd21a"),Tt("#4dff3a"),Tt("#19e3ff"),Tt("#9a5cff")],size:.55,gain:2.6,shape:o,scroll:.05})}n.burst(170,{x:i.x,y:r,speed:26,life:.9,colors:[ze,this.odStyle.pal.a,this.odStyle.pal.b],size:.6,gain:2.4,shape:o,scroll:.1});for(let l=0;l<4;l++)n.emit(i.x,r,-l*4,0,0,-20-l*14,.8,l%2?ze:this.odStyle.pal.a,1.3,3+l,yt.ring,0);break;case"odend":this.shock(.6),a.punch-=1.2,a.chroma=.8;break;case"blast":{this.warp.blast(e.range,e.nova),this.shock(e.nova?2:1.3),this.shake(e.nova?.7:.45),a.chroma=Math.max(a.chroma,e.nova?2.5:1.4),e.nova&&(this.flash(ze,.55),a.punch+=1.5),n.burst(e.nova?160:90,{x:i.x,y:.6,z:-2,w:7,h:.4,speed:9,back:-60,up:3,life:.8,colors:e.nova?[ze,Tt("#ff3fa8"),Tt("#ffd21a"),Tt("#19e3ff")]:[ze,this.odStyle.pal.a,this.odStyle.pal.b],size:.5,gain:2.4,shape:o,scroll:.1});break}case"smash":{let l=e.o,c=Math.min(l.hw*2,6);n.burst(34,{x:e.x,y:(l.y0+Math.min(l.y1,3))/2,z:-1,w:c,h:Math.min(3,l.y1-l.y0),speed:13,back:-18,up:4,life:.85,colors:qh[l.type],size:.75,gain:1.7,shape:yt.shard,scroll:.45,gravity:-20}),n.burst(16,{x:i.x,y:r,z:-1.4,speed:20,back:6,life:.4,colors:[ze,this.odStyle.pal.a],size:.5,gain:2.4,scroll:.3}),n.emit(i.x,r,-1.5,0,0,0,.35,ze,1.3,1.9,yt.ring,.1),this.shake(.3),a.chroma=Math.max(a.chroma,.9),this.flash(ze,.09),a.punch+=.25;break}case"hit":case"ghost":{let l=e.type==="ghost",c=e.o;n.burst(l?20:60,{x:e.x,y:1.2,z:-.8,w:Math.min(4,c.hw*2),h:1.8,speed:l?5:15,back:l?0:-8,up:2,life:.8,colors:qh[c.type],size:l?.4:.6,gain:l?1:2,shape:yt.shard,scroll:.3,gravity:l?0:-16}),l||(this.shake(.8),a.hurt=1,a.chroma=2.4,this.flash(ti,.35),a.punch-=1.4,this.shock(.8));break}case"scrape":n.burst(18,{x:e.x,y:.7,z:-.4,h:.5,speed:4,back:18,up:3,life:.4,colors:[ti,ze],size:.35,gain:2.2,scroll:.3,gravity:-14}),this.shake(.15);break;case"death":this.dead=!0,this.shake(1),a.hurt=1,a.chroma=3,this.flash(ze,.8),this.shock(1.8),a.punch-=2,n.burst(150,{x:i.x,y:r,speed:17,back:-4,up:3,life:1.6,colors:[ze,qi,ti],size:.75,gain:2,shape:yt.shard,scroll:.2,gravity:-9}),n.burst(120,{x:i.x,y:r,speed:28,life:1.1,colors:[ze,qi,Ve.uA.value.clone()],size:.6,gain:2.6,scroll:.1});for(let l=0;l<3;l++)n.emit(i.x,r,0,0,0,0,.9+l*.3,l?ti:ze,1.4,3+l*2,yt.ring,0);n.emit(i.x,r,0,0,0,0,.5,ze,3,9,yt.glow,0);break;case"portal":{let l=Tt(mt[e.world].tint);this.env.set(e.world),this.flash(l.clone().multiplyScalar(.7),.8),this.shock(1.4),a.punch+=2.2,a.chroma=1.4,this.shake(.4);for(let c=0;c<5;c++)n.emit(i.x,r+.6,-c*5,0,0,-16-c*12,.8,c%2?ze:l,1.1,3+c,yt.ring,0);n.burst(120,{x:i.x,y:r,speed:22,life:.9,colors:[ze,l],size:.5,gain:1.8,shape:o,scroll:.1});break}case"best":this.flash(ze,.3),a.punch+=.8,n.burst(110,{x:i.x,y:r+1,z:-3,w:8,speed:15,up:6,life:1.3,colors:[ze,qi,ti,Gn],size:.5,shape:yt.shard,scroll:.05,gravity:-14});break;case"shield":n.emit(i.x,r,0,0,0,0,.6,qi,1.2,1.8,yt.ring,0);break;case"land":a.thump=Math.min(1,(e.v||0)/14),n.burst(8,{x:i.x,y:.1,z:.2,w:1.4,speed:4,back:8,life:.3,colors:[Ve.uA.value.clone()],size:.3,scroll:.3}),this.shake(.05);break;case"jump":n.emit(i.x,.15,.4,0,0,0,.3,qi,.7,1.1,yt.ring,.3);break;case"power":{let l=Tt(ui[e.kind].tint);this.flash(l,.07),a.punch+=.6,a.chroma=Math.max(a.chroma,.8),n.burst(50,{x:i.x,y:r,z:-1,speed:7,back:-14,up:3,life:.55,colors:[l,ze],size:.36,gain:1.6,shape:yt.shard,scroll:.05});for(let c=0;c<3;c++)n.emit(i.x,r,-c*1.5,0,0,-3-c*4,.55,c%2?ze:l,1.3,2+c,yt.ring,0);break}case"bubble":this.warp.burst(),this.flash(Tt("#46ff9c"),.12),this.shake(.4),a.chroma=1.6,n.burst(60,{x:i.x,y:r,z:-1,speed:9,back:-12,up:3,life:.6,colors:[Tt("#46ff9c"),ze],size:.4,gain:1.6,shape:yt.shard,scroll:.2});break;case"bossIn":this.shake(.25),this.flash(ti,.12);break;case"strike":{this.boss.struck();let l=this.boss.pos;n.burst(30,{x:l.x,y:l.y,z:l.z,w:3,h:3,speed:14,life:.6,colors:[Wf,ze],size:1.2,gain:2,scroll:0}),this.shake(.08);break}case"bossDown":{let l=this.boss.pos;for(let c=0;c<3;c++)n.burst(80,{x:l.x,y:l.y,z:l.z,w:10,h:6,d:6,speed:26,life:1.4,colors:[Wf,ze,ti],size:1.6,gain:2.4,scroll:0,gravity:9});this.flash(ze,.5),this.shock(1),this.shake(.6);break}}}update(e,t,i,{mode:n,beat:r,intensity:a}){let o=this.fx,l=this.opt,c=i.p,h=i.odBlend,u=this.cam;this.time+=e,Ve.uTime.value=this.time,Ve.uDist.value=i.dist,Ve.uBeat.value=r*(this.calm?.2:1);let d=Math.min(1,Math.max(0,(ms(i.speed)-330)/820));Ve.uSpeed.value=nt(Ve.uSpeed.value,d,6,t);let f=i.od>0&&i.od<1.2&&!this.calm?.82+.18*Math.sin(this.time*15):1;Ve.uOD.value=h*f;let m=n==="game",x=m&&i.mode.heat||0;this.hyper=nt(this.hyper||0,m&&i.hyper?1:0,4,t),this.stretchK=nt(this.stretchK||0,m&&i.stretch?1:0,2,t),this.env.update(t,{od:h,odPal:this.odStyle.pal,speed:Ve.uSpeed.value,playerX:c.x,curve:n==="garage"?.2:1,bend:1+x*.9+this.stretchK*.3});let p=null;if(m){for(let A of i.gen.phrases)if(A.twist&&A.twist.b>i.dist-5&&A.twist.a-i.dist<700){p=A.twist;break}}Ve.uTwist.value.set(p?p.a-i.dist:0,p?p.b-i.dist:1,p?p.turns*Math.PI*2:0,x*8e-4*Math.sin(this.time*.31)*Math.min(1,l.shake*2+.3));let g=m?(i.mode.length?.45+.55*x:Math.min(1,.3+i.dist/4e3))*(i.mode.zen?.6:1):.35;if(Ve.uHill.value=nt(Ve.uHill.value,(kx[this.env.id]??3)*g,1.2,t),this.ents.skinId!==this.env.id&&this.ents.setSkin(this.env.id),Ve.uLevel.value=x,this.ents.update(i,this.time,n==="garage"?this.cam.position:null),this.portals.update(n==="game"?i.portal:null,i.dist,Ul,i.portalSide),this.ship.update(e,i,{time:this.time,visible:!this.dead,weather:Xf[this.env.id]||qf}),this.ghost.update(m&&this.ghostState?this.ghostState:null,i,this.time),this.bossPos=this.boss.update(e,i,c),this.warp.update(e,i,this.ship.group,this.odStyle.pal),!this.dead&&e>0){c.slide>0&&Math.random()<e*70&&this.parts.burst(2,{x:c.x,y:.1,z:.9,w:1.1,speed:2.5,back:12,up:4,life:.35,colors:[ze,Ve.uA.value.clone()],size:.3,gain:2,scroll:.3,gravity:-18});let A=Yl[this.env.id];A&&c.ground&&m&&Math.random()<e*A[1]*(.4+Ve.uSpeed.value)&&this.parts.burst(1,{x:c.x,y:.06,z:1.1,w:1.3,speed:2.5,back:10,up:A[2],life:A[5],colors:A[0],size:A[4],gain:A[6],scroll:.5,gravity:A[3]});let k=this.ship.damage||0;k>.2&&m&&Math.random()<e*40*k&&this.parts.burst(1,{x:c.x+(Math.random()-.5)*.6,y:c.y+.45,z:.9,w:.3,speed:1.2,back:6,up:2.5,life:1,colors:Ux,size:.9,gain:.6,scroll:.6,gravity:1.5}),k>.2&&m&&Math.random()<e*14*k&&this.parts.burst(2,{x:c.x,y:c.y+.35,z:.6,w:.8,speed:4,back:6,up:3,life:.35,colors:Fx,size:.18,gain:2.4,scroll:.3,gravity:-16}),m&&this.ship.fxU.uReady.value>.5&&Math.random()<e*22&&this.parts.burst(1,{x:c.x,y:c.y+.35,z:.2,w:1.6,h:.5,d:1.6,speed:1.5,life:.4,colors:[this.odStyle.pal.a,ze],size:.22,gain:2.4,scroll:.15}),h>.4&&Math.random()<e*90&&this.parts.burst(2,{x:c.x,y:c.y+.5,z:1.2,w:1.8,h:.5,speed:3,back:18,life:.5,colors:[this.odStyle.pal.a,ze],size:.4,gain:2,shape:this.fxShape===yt.ring?0:this.fxShape,scroll:.2})}this.parts.flush();for(let[A,k]of[["trauma",1.5],["flash",5.5],["hurt",1.8],["chroma",3.2]])o[A]=A==="trauma"?Math.max(0,o[A]-k*t):o[A]*Math.exp(-k*t);o.punch*=Math.exp(-4.5*t),o.kick*=Math.exp(-6*t),o.thump=(o.thump||0)*Math.exp(-9*t),o.shockR+=t*1.7,o.shock*=Math.exp(-2.6*t);let _=n==="game";this.camT=nt(this.camT,_?1:0,_?5.5:3,t),this.garage=nt(this.garage,n==="garage"?1:0,4,t),this.x=nt(this.x,c.x,11,t),this.y=nt(this.y,c.y,7,t),this.orbit+=t*(n==="garage"?.32:.1);let S=this.camT,y=this.garage,T=this.dead?-1.4:0,E=y>.01?-.55+Math.sin(this.orbit)*1.1*y-.1:-.62+Math.sin(this.orbit)*.1,v=5.6-y*1.7;if(Xh.set(c.x*.6+Math.sin(E)*v,1.35+y*.45+Math.sin(this.orbit*1.3)*.12,Math.cos(E)*v),$h.set(c.x*.6,.75-y*.25,-1.5+y*1.4),y>.01){this.spin+=t*.28;let A=this.spin,k=this.x,q=this.y,W=4.9+Math.sin(A*.5)*.5;this.gP.set(k+Math.sin(A)*W,1.05+Math.sin(A*.7+1)*.5+q*.6,Math.cos(A)*W+.2),this.gL.set(k,.48+q*.8,.2),this.gF=33,Xh.lerp(this.gP,y),$h.lerp(this.gL,y)}this.ship.paint.uShow.value=y,$f.set(this.x*.78,5.3+this.y*.25-(c.slide>0?.35:0)-h*.35,7.6+T+h*.5),Yf.set(this.x*.6,.55+this.y*.15,-14),u.position.lerpVectors(Xh,$f,S),this.look.lerpVectors($h,Yf,S),u.position.y-=(o.thump||0)*.28*l.shake*S;let w=o.trauma*o.trauma*l.shake,I=this.time*31,C=(Ve.uSpeed.value*.012+h*.03)*l.shake*S;u.position.x+=(Math.sin(I*1.1)+Math.sin(I*2.3))*(.22*w+C*.4),u.position.y+=(Math.sin(I*1.7+2)+Math.sin(I*2.9))*(.2*w+C*.4),u.position.y=Math.max(.4,u.position.y),u.lookAt(this.look),u.rotateZ((-c.vx*.0024+o.kick*.035*l.shake)*S+Math.sin(I*1.3)*.035*w);let L=Math.min(1,this.w/this.h/1.6);if(u.fov=46+(l.fov-46)*S-(46-(this.gF||46))*y*(1-S)+S*(Ve.uSpeed.value*9+h*12-o.punch*4.5*(o.punch>0?1:.6))+(1-L)*14,u.fov+=S*(Ve.uBeat.value*x*3.2+this.hyper*9+this.stretchK*2),u.fov=Math.max(30,Math.min(128,u.fov)),this.offset=(1-S)*(this.w>900?.17+y*.07:.05),this.offset>.002?u.setViewOffset(this.w,this.h,-this.w*this.offset,0,this.w,this.h):u.view&&u.clearViewOffset(),this.photo){let A=this.photo,k=this.ship.group;pa.set(k.x,k.y+.45,0),u.position.set(pa.x+Math.sin(A.yaw)*Math.cos(A.pitch)*A.dist,pa.y+Math.sin(A.pitch)*A.dist,pa.z+Math.cos(A.yaw)*Math.cos(A.pitch)*A.dist),u.position.y=Math.max(.12,u.position.y),u.lookAt(pa),u.rotateZ(A.roll),u.fov=A.fov,u.view&&u.clearViewOffset()}u.updateProjectionMatrix(),u.updateMatrixWorld();let N=this.post.u;Yh.set(Ve.uCurve.value.x*14400,1.2+Ve.uCurve.value.y*14400,-120).project(u);let V=A=>Number.isFinite(A)?Math.max(-1,Math.min(2,A)):.5;N.uCenter.value.set(V(Yh.x*.5+.5),V(Yh.y*.5+.5)),N.uTime.value=this.time,N.uOD.value=h,N.uBloom.value=l.bloom*(.62+h*.3+Ve.uBeat.value*(.05+x*.1)+this.stretchK*.08),N.uBlur.value=l.blur*S*(Ve.uSpeed.value*.16+h*.2+this.hyper*.15+Math.max(0,o.punch)*.06),N.uChroma.value=(4e-4+Ve.uSpeed.value*6e-4+h*.003+o.chroma*.011)*(h>.2&&this.odStyle.style===2?1.8:1),N.uFlash.value.set(o.flashC.r,o.flashC.g,o.flashC.b,Math.min(.85,o.flash*l.flash)),N.uHurt.value=o.hurt*(.3+.7*l.flash),N.uDmg.value=(this.ship.damage||0)*l.flash*S,N.uWet.value=nt(N.uWet.value,(Xf[this.env.id]||qf).x*(m?1:.4)*S,1.5,t),N.uShock.value.set(this.scr(0),this.scr(1),o.shockR,o.shock),N.uRain.value=nt(N.uRain.value,i.od>0&&i.odTier>=4?1:Math.max(this.hyper*.8,this.stretchK*x*.7),4,t),this.nova=nt(this.nova||0,i.od>0&&i.odTier>=5?h:0,3,t),N.uNova.value=this.nova*Math.min(1,l.flash*2+(this.calm?0:.3)),N.uSat.value=nt(N.uSat.value,this.dead?.25:(this.env.air.mesh.visible?1.25:1)*(1-i.warpBlend*.35),3,t),N.uWarp.value=i.warpBlend}scr(e){return e?Kh.y*.5+.5:(Kh.set(this.ship.group.x,this.ship.group.y+.3,0).project(this.cam),Kh.x*.5+.5)}render(){this.post.render(this.scene,this.cam)}snap(){return this.render(),new Promise(e=>this.r.domElement.toBlob(e,"image/png"))}warm(){this.r.compile(this.scene,this.cam);let e=this.ents;for(let i of[e.solid,e.field,e.mover,e.mark,e.core,e.halo,e.ball,e.top,e.cage,...e.pow])i.geo.instanceCount||(i.geo.instanceCount=1);for(let i of this.boss.models)i.g.visible=!0;let t=this.env.id;this.portals.show(!0);for(let i in mt)this.env.set(i),this.render();this.portals.show(!1),this.env.set(t),this.boss.off()}},Wi=(s,e,t)=>new U(s,e,t),qf=Wi(0,0,0),Xf={coast:Wi(.45,0,0),reef:Wi(.8,0,0),storm:Wi(1,0,0),swamp:Wi(.7,0,0),cloud:Wi(.35,.15,0),frost:Wi(.15,1,0),lunar:Wi(0,.2,0),caldera:Wi(0,0,1),rust:Wi(0,0,.45),dune:Wi(0,0,.3),savanna:Wi(0,0,.25),haunt:Wi(.2,.1,0)},Yl={meridian:[["#19e3ff","#ff2f9a"],10,2,-8,.18,.4,1.6],coast:[["#bff6ff","#ffffff"],45,5,-14,.26,.45,1.1],reef:[["#7ffff0","#e0ffff"],30,3,6,.22,.8,1.1],dune:[["#e8b25c","#ffd9a0"],50,3,-4,.5,.8,.55],frost:[["#ffffff","#cfe9ff"],50,4,-6,.35,.7,.9],candy:[["#ff7ad9","#8dffb0","#ffe14a","#7fd8ff"],28,6,-18,.22,.5,1.4],haunt:[["#9be36b","#d0ffd0"],14,2,3,.6,1.1,.7],caldera:[["#ff7a2a","#ffd24a"],32,6,4,.22,.7,2],canopy:[["#b6e04a","#5fbf3a"],12,3,-3,.4,1.2,.8],cloud:[["#ffffff","#e6f6ff"],30,2,0,.7,.7,.45],lunar:[["#c9d4ff","#ffffff"],26,5,-2,.35,1.3,.7],sakura:[["#ff9ec8","#ffd6e8"],14,3,-2,.4,1.4,.9],rust:[["#ff9a3c","#ffe0a0"],32,5,-22,.18,.4,2],hexcore:[["#7d6bff","#c8c0ff"],20,4,0,.2,.4,2],prism:[["#b98cff","#9ff0ff","#ffffff"],20,4,-2,.25,.6,1.8],blackline:[["#ffffff"],18,3,0,.18,.35,2],storm:[["#cfe6ff","#ffffff"],50,5,-18,.2,.35,1.1],savanna:[["#ff8a3a","#e8b25c"],38,3,-4,.45,.8,.55],vapor:[["#ff9ee8","#9ff0ff"],20,3,-1,.25,.8,1.4],swamp:[["#9dff3a","#d8ff9a"],32,4,-12,.3,.5,1.1]};for(let s in Yl)Yl[s][0]=Yl[s][0].map(e=>new xe(e));var Ux=[new xe("#5a5460"),new xe("#8a8490")],Fx=[new xe("#ffd27a"),new xe("#ff7a2a")],kx={meridian:2,coast:3.5,reef:4,dune:8,frost:6,candy:5,haunt:4,caldera:6,canopy:5,cloud:7,lunar:4.5,sakura:4,rust:3,hexcore:.5,prism:4,blackline:2,storm:5,savanna:6.5,vapor:3,swamp:3},pa=new U,Xh=new U,$f=new U,$h=new U,Yf=new U,Yh=new U,Kh=new U;var Ns=s=>1+(Math.random()*2-1)*s,Kf={whoosh:["chipnoise",1.6,.55],glass:["chiphat",.8,.8],crunch:["chipnoise",.7,.9],riser:["chipnoise",2.2,.35],crash:["chipnoise",.5,.5],bell:["chiphat",1.4,.7]},ga=class{constructor(e=null){this.vol={master:.8,music:.75,sfx:.85},e&&this.build(e)}init(){if(!this.ctx)try{this.build(new AudioContext({latencyHint:"interactive"}))}catch{return}this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume()}get ready(){return!!this.ctx}build(e){this.ctx=e,this.S=Au(e);let t=(a,o)=>{let l=e.createGain();return l.gain.value=a,l.connect(o),l},i=e.createDynamicsCompressor();i.threshold.value=-8,i.ratio.value=12,i.knee.value=6,i.attack.value=.002,i.release.value=.14,i.connect(e.destination),this.lim=i,this.master=t(this.vol.master,i),this.musicBus=t(1,this.master),this.sfxBus=t(1,this.master);let n=e.createConvolver();n.buffer=Ru(e),n.connect(t(.5,this.master)),this.send=n,this.musicSend=t(1,n),this.sfxSend=t(.35,n),this.sfxBus.connect(this.sfxSend),this.music=new Na(e,this.S,this.musicBus,this.musicSend),this.eng=t(0,this.sfxBus),this.engF=e.createBiquadFilter(),this.engF.type="lowpass",this.engF.frequency.value=240,this.engF.connect(this.eng),this.engO=[0,7].map(a=>{let o=e.createOscillator();return o.type="sawtooth",o.detune.value=a*2,o.frequency.value=48,o.connect(this.engF),o.start(),o}),this.wind=t(0,this.sfxBus),this.windF=e.createBiquadFilter(),this.windF.type="bandpass",this.windF.Q.value=.7,this.windF.frequency.value=700,this.windF.connect(this.wind);let r=e.createBufferSource();r.buffer=this.S.noise,r.loop=!0,r.connect(this.windF),r.start(),this.last={},this.setVolumes(this.vol)}setVolumes(e){if(Object.assign(this.vol,e),!this.ctx)return;let t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master**1.5,t,.03);for(let i of[this.musicBus,this.musicSend])i.gain.setTargetAtTime(this.vol.music**1.5*.8,t,.03);this.sfxBus.gain.setTargetAtTime(this.vol.sfx**1.5,t,.03)}suspend(e){this.paused=e,this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}hit(e,t,{rate:i=1,pan:n=0,when:r=0,cut:a=0}={}){if(!this.ctx)return;let o=this.ctx,l=o.createBufferSource(),c=o.createGain(),h=o.createStereoPanner();if(this.retro&&Kf[e]){let[u,d,f]=Kf[e];e=u,i*=d,t*=f}if(l.buffer=this.S[e],l.playbackRate.value=i,c.gain.value=t,h.pan.value=n,a){let u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=a,l.connect(u),u.connect(c)}else l.connect(c);c.connect(h),h.connect(this.sfxBus),l.start(o.currentTime+r)}note(e,t,i,{type:n="sine",when:r=0,pan:a=0,to:o=null,det:l=0}={}){if(!this.ctx)return;t*=2,this.retro&&(n=n==="sawtooth"?"square":n==="sine"?"triangle":n,l=0,n==="square"&&(t*=.45));let c=this.ctx,h=c.currentTime+r,u=c.createOscillator(),d=c.createGain(),f=c.createStereoPanner();if(u.type=n,u.detune.value=l,u.frequency.setValueAtTime(Kn(e),h),o!==null&&this.retro){let m=Math.max(2,Math.round(i*30));for(let x=1;x<=m;x++)u.frequency.setValueAtTime(Kn(e+(o-e)*x/m),h+i*x/m)}else o!==null&&u.frequency.exponentialRampToValueAtTime(Kn(o),h+i);d.gain.setValueAtTime(0,h),d.gain.linearRampToValueAtTime(t,h+.004),d.gain.exponentialRampToValueAtTime(6e-4,h+i),f.pan.value=a,u.connect(d),d.connect(f),f.connect(this.sfxBus),u.start(h),u.stop(h+i+.02)}limit(e,t){let i=performance.now();return i-(this.last[e]||0)<t?!0:(this.last[e]=i,!1)}get penta(){return this.music?.scale||[0,3,5,7,10]}get root(){return(this.music?.key||30)+48}duckMusic(e,t,i=.25){let n=this.music.out.gain,r=this.ctx.currentTime;n.cancelScheduledValues(r),n.setTargetAtTime(e,r,.015),n.setTargetAtTime(1,r+t,i)}orb(e,t,i){if(t){[0,7,12,19,24].forEach((o,l)=>this.note(this.root+o,.15,.5,{type:"triangle",when:l*.045,pan:i*.5})),this.hit("glass",.16,{rate:1.3});return}if(this.limit("orb",34))return;let n=e-1,r=n<15?n:10+[0,2,1,3,4,2][n%6],a=this.penta[r%5]+12*Math.floor(r/5);this.note(this.root+a,.2,.22,{pan:i}),this.note(this.root+a+12,.07,.11,{type:"triangle",pan:i}),this.note(this.root+a+24,.02,.05,{type:"square",pan:i})}near(e,t){this.hit("whoosh",.62,{rate:1.15*Ns(.08)+e*.05,pan:t*.75}),this.note(this.root+12+this.penta[Math.min(4,e-1)],.13,.28,{type:"triangle",when:.03,pan:t*.3}),this.note(this.root+(e>1?24:19)+(e>1?this.penta[Math.min(4,e-1)]:0),.09,.32,{type:"triangle",when:.085,pan:t*.3})}mult(e,t){if(!e){this.note(this.root-5,.1,.3,{type:"triangle",to:this.root-12});return}let i=this.penta;[0,i[1],i[3],i[4],12,12+i[1],12+i[3]].slice(0,2+Math.min(5,t-1)).forEach((r,a)=>{this.note(this.root+r,.1,.45,{type:"sawtooth",when:a*.035,det:-6}),this.note(this.root+r,.1,.45,{type:"triangle",when:a*.035})}),this.hit("clap",.25,{rate:1.2})}overdrive(e=0){this.hit("impact",1.15),this.hit("crash",.4,{rate:.8}),this.note(62,.24,1,{type:"sine",to:24});for(let[t,i]of[0,7,12,19,24].entries())for(let n of[-14,12])this.note(this.root-12+i,.075,1.1,{type:"sawtooth",det:n,when:t*.012,pan:n/20});this.hit("whoosh",.9,{rate:.5,when:.3}),this.hit("impact",.9,{rate:.7,when:.38}),this.note(this.root-24,.2,1.6,{type:"sawtooth",when:.38,to:this.root-12}),this.duckMusic(.12,.42,.05);for(let t=1;t<=e;t++)this.note(this.root+12+[0,7,12,19,24][t-1],.06,1.2,{type:t>3?"square":"triangle",when:.38+t*.06,pan:(t%2?-1:1)*.4});e>=5&&this.hit("riser",.5,{rate:1.4,when:.4})}blast(e){this.hit("impact",e?1.3:1,{rate:e?.55:.8}),this.hit("crash",e?.6:.35,{rate:.7}),this.hit("crunch",.7,{rate:.6,when:.05}),this.note(this.root-12,.18,.9,{type:"sawtooth",to:this.root-36})}power(e){let t={magnet:[0,4,7,12],double:[0,12,0,12,24],warp:[24,19,12,7,0],barrier:[0,7,12,19],charge:[0,5,7,12,17,19,24]}[e]||[0,12];t.forEach((i,n)=>this.note(this.root+12+i,.11,.35,{type:n%2?"square":"triangle",when:n*.045,pan:(n/t.length-.5)*.8})),this.hit("riser",.25,{rate:2.2}),this.hit("bell",.3,{rate:1.2})}bubble(){this.hit("glass",.9,{rate:.9}),this.hit("impact",.5,{rate:1.6}),[12,7,0].forEach((e,t)=>this.note(this.root+12+e,.1,.3,{type:"triangle",when:t*.05}))}powerEnd(){this.note(this.root+12,.06,.25,{type:"triangle",to:this.root})}odend(){this.note(this.root+12,.14,.6,{type:"sawtooth",to:this.root-24}),this.hit("whoosh",.5,{rate:.55})}ready_(){[0,7,12].forEach((e,t)=>this.note(this.root+12+e,.15,.4,{type:"square",when:t*.07})),this.hit("riser",.28,{rate:2})}smash(e,t){this.limit("smash",40)||(this.hit("crunch",.75,{rate:Ns(.12),pan:t}),this.hit("glass",.4,{rate:Ns(.2),pan:t}),this.note(this.root-24+this.penta[e%5],.22,.2,{type:"triangle"}))}warn(e,t){if(!this.limit("warn",110))if(e==="mover")this.note(this.root+18,.12,.07,{type:"square",pan:t}),this.note(this.root+24,.12,.07,{type:"square",pan:t,when:.09});else if(e==="popup")for(let i of[0,.07,.14])this.note(this.root-11,.15,.05,{type:"square",pan:t,when:i});else this.note(this.root,.1,.24,{type:"sawtooth",to:this.root+13,pan:t})}jump(){this.hit("whoosh",.24,{rate:1.9*Ns(.06)}),this.note(this.root-12,.09,.16,{type:"triangle",to:this.root})}pad(){this.hit("whoosh",.5,{rate:1.6}),[0,7,12].forEach((e,t)=>this.note(this.root+12+e,.09,.14,{type:"square",when:t*.035}))}bossIn(){this.hit("impact",1);for(let e=0;e<4;e++)this.note(this.root+(e%2?6:0),.12,.3,{type:"square",when:e*.32,to:this.root+(e%2?0:6)});this.note(this.root-24,.2,1.4,{type:"sawtooth",to:this.root-12})}strike(){this.hit("crunch",.8,{rate:1.3}),this.hit("impact",.6,{rate:1.4}),this.note(this.root+24,.12,.25,{type:"square",to:this.root+12})}bossDown(){this.hit("impact",1.3,{rate:.6}),this.hit("crash",.7,{rate:.6}),this.hit("crunch",1,{rate:.5,when:.1}),this.best()}land(){this.hit("softkick",.35,{rate:1.5})}slide(){this.hit("whoosh",.34,{rate:.95*Ns(.06),cut:2600})}lane(e){this.limit("lane",60)||this.hit("whoosh",.13,{rate:2.3*Ns(.08),pan:e*.35})}scrape(e){this.hit("crunch",.3,{rate:1.7*Ns(.1),pan:e})}collide(){this.hit("impact",.85,{rate:1.25}),this.hit("crunch",.85,{rate:.75}),this.hit("glass",.4,{rate:.7}),this.duckMusic(.2,.35,.3)}death(){this.hit("impact",1.3,{rate:.8}),this.hit("crunch",1,{rate:.5}),this.hit("glass",.6,{rate:.5,when:.05}),this.note(50,.2,1.4,{type:"sawtooth",to:22}),this.music.stop(.9)}ghost(){this.note(this.root-12,.07,.4,{type:"sine",to:this.root-17})}shield(){[0,5,12].forEach((e,t)=>this.note(this.root+e,.1,.4,{when:t*.06,type:"triangle"}))}perfect(){let e=this.penta;[12,12+e[1],12+e[3],24,24+e[1]].forEach((t,i)=>this.note(this.root+t,.1,.5,{type:"triangle",when:i*.05,pan:(i-2)*.25})),this.hit("crash",.14,{rate:1.5})}approach(){this.hit("riser",.5,{rate:1.15}),this.note(this.root-12,.05,.9,{type:"sawtooth",to:this.root+7})}portal(){this.hit("impact",.9),this.hit("whoosh",.8,{rate:.6}),this.hit("glass",.2,{rate:1.5}),this.note(80,.1,.5,{to:36})}sector(){this.hit("impact",.6,{rate:1.1}),this.hit("riser",.3,{rate:1.6}),[0,12,19].forEach(e=>this.note(this.root+e,.09,.9,{type:"sawtooth"}))}best(){[0,7,12,16,19,24,28,31].forEach((e,t)=>this.note(this.root+e,.11,.8,{type:"triangle",when:t*.06,pan:Math.sin(t)*.5})),this.hit("crash",.35)}tick(e){this.note(this.root+(e?12:24),.12,.12,{type:"square"})}unlock(){[0,4,7,12,16].forEach((e,t)=>this.note(this.root+12+e,.09,.6,{type:"triangle",when:t*.07}))}hover(){this.limit("hover",35)||this.note(this.root+12,.035,.05,{type:"triangle"})}click(){this.hit("bell",.16,{rate:1.5}),this.hit("softkick",.3,{rate:1.8})}back(){this.hit("bell",.12,{rate:1})}launch(){this.hit("impact",.8),this.hit("whoosh",.7,{rate:.7}),this.hit("crash",.3)}update({running:e,speed:t,od:i,intensity:n}){if(!this.ctx)return;this.music.set(n,i,t),this.music.tick();let r=this.ctx.currentTime,a=e?1:0;this.eng.gain.setTargetAtTime(a*(.05+i*.03),r,.1),this.engF.frequency.setTargetAtTime(170+t*340+i*600,r,.1);for(let o of this.engO)o.frequency.setTargetAtTime(40+t*42+i*26,r,.1);this.wind.gain.setTargetAtTime(a*(.012+t*.05+i*.05),r,.12),this.windF.frequency.setTargetAtTime(500+t*1500+i*1400,r,.12)}};var Pe=s=>Math.floor(s).toLocaleString("en-US"),Zf=20,Bx=s=>{let e=(180+s*9+.9)*Math.PI/180,t=e+7.2*Math.PI/180,i=n=>`${(60+50*Math.cos(n)).toFixed(2)} ${(60+50*Math.sin(n)).toFixed(2)}`;return`<path d="M${i(e)}A50 50 0 0 1 ${i(t)}"/>`},zx={magnet:"MAGNET",double:"x2 SCORE",warp:"WARP",barrier:"BARRIER"},Zl=class{constructor(e){e.innerHTML=`
      <div class="h-tl"><div class="lab">SCORE</div><div class="h-score" data-h="score">0</div>
        <div class="h-best"><i data-h="bestbar"></i></div><div class="h-bestt" data-h="best"></div></div>
      <div class="h-tr"><div class="lab" data-h="sector">WORLD 1</div><div class="h-dist"><b data-h="dist">0</b><span>M</span></div></div>
      <div class="h-time" data-h="time"></div><div class="h-ghost" data-h="ghost"></div>
      <div class="h-bl"><div class="h-speed"><b data-h="speed">0</b><span>KM/H</span></div><div class="h-sbar"><i data-h="sbar"></i></div></div>
      <div class="h-br" data-h="cbox"><div class="h-mult" data-h="mult">x1</div><div class="h-combo"><b data-h="combo">0</b> COMBO</div>
        <div class="h-cbar"><i data-h="cbar"></i></div><div class="h-nbar"><i data-h="nbar"></i></div></div>
      <div class="h-od" data-h="od"><div class="h-pws" data-h="pws"></div>
        <div class="h-dial"><svg viewBox="0 0 120 62"><path class="h-spin" d="M21 60A39 39 0 0 1 99 60"/><path class="h-spin2" d="M27 60A33 33 0 0 1 93 60"/><g class="h-segs">${Array.from({length:Zf},(t,i)=>Bx(i)).join("")}</g></svg>
          <b data-h="odv">0</b><span data-h="odl">OVERDRIVE</span></div>
        <div class="h-side"><span class="h-shield" data-h="shield"></span></div></div>
      <div class="h-gate" data-h="gate"><div></div><div></div></div><div class="h-hint" data-h="hint"></div><div class="h-banner" data-h="banner"></div><div class="h-bossbar" data-h="bossbar"><b data-h="bossname"></b><i><s data-h="bosshp"></s></i></div><div class="h-pops" data-h="pops"></div><div class="h-toasts" data-h="toasts"></div><div class="h-frame"></div>`,this.root=e,this.e={},this.c={},e.querySelectorAll("[data-h]").forEach(t=>{this.e[t.dataset.h]=t}),this.segs=[...e.querySelectorAll(".h-segs path")],this.chips={},this.shown=0}txt(e,t){this.c[e]!==t&&(this.c[e]=t,this.e[e].textContent=t)}bar(e,t){t=Math.round(Math.max(0,Math.min(1,t))*400)/400,this.c["b"+e]!==t&&(this.c["b"+e]=t,this.e[e].style.transform=`scaleX(${t})`)}cls(e,t,i){let n=t+(e.dataset.h||"root");this.c[n]!==i&&(this.c[n]=i,e.classList.toggle(t,i))}reset(e,t){this.best=t,this.shown=0,this.e.pops.innerHTML="",this.e.banner.className="h-banner",this.e.banner.innerHTML="",this.hint(null),this.gate(null),this.e.time.style.display=e.mode.limit?"":"none",this.e.pws.innerHTML="",this.chips={},this.txt("best",t?`BEST ${Pe(t)}`:"SET A RECORD"),this.cls(this.root,"zen",!!e.mode.zen),this.cls(this.root,"record",!1)}update(e,t){this.shown+=(e.score-this.shown)*(1-Math.exp(-t*14)),e.score-this.shown<2&&(this.shown=e.score);{let c=String(Math.floor(this.shown)),h=Math.max(0,8-c.length);this.c.score!==c&&(this.c.score=c,this.e.score.innerHTML=`<i>${"0".repeat(h)}</i>${c}`)}this.bar("bestbar",this.best?e.score/this.best:1);{let c=e.boss;if(this.cls(this.e.bossbar,"on",!!c&&!c.down),c){this.txt("bossname",`${c.name}   ${c.hp} HITS LEFT`);let h=`${c.hp/c.max*100}%`;this.c.bw!==h&&(this.c.bw=h,this.e.bosshp.style.width=h)}}this.txt("dist",Pe(e.dist)),this.txt("sector",e.mode.length?`${mt[e.world].name}  ${Math.min(99,Math.floor(e.dist/e.mode.length*100))}%`:mt[e.world].name),this.txt("speed",String(Math.round(ms(e.speed)/3)*3)),this.bar("sbar",(ms(e.speed)-250)/1100),this.txt("mult",`x${e.multTotal}`),this.txt("combo",String(e.combo));let i=e.mult,n=ds[i-1],r=ds[i];this.bar("nbar",r?(e.combo-n)/(r-n):1),this.bar("cbar",e.od>0?1:e.combo?e.comboT/Us:0),this.cls(this.e.cbox,"off",e.combo===0),this.cls(this.e.cbox,"low",e.combo>0&&e.od<=0&&e.comboT<1.3),this.c.tier!==i&&(this.c.tier=i,this.e.cbox.style.setProperty("--t",(i-1)/7));let a=e.od>0,o=a?e.od/Ti.time:e.energy/100,l=Math.ceil(o*Zf-.001);this.c.seg!==l&&(this.c.seg=l,this.segs.forEach((c,h)=>c.classList.toggle("on",h<l))),this.cls(this.root,"od",a),this.cls(this.e.od,"ready",!a&&e.energy>=100),this.cls(this.root,"odready",!a&&e.energy>=100&&e.alive),this.cls(this.e.od,"ending",a&&e.od<1.5),this.txt("odl",a?`LV${(e.odTier||0)+1} OVERDRIVE`:e.energy>=100?"PRESS E":"ENERGY"),this.txt("odv",a?e.od.toFixed(1):String(Math.floor(e.energy))),this.powers(e),this.txt("shield",e.mode.shield?e.shield?"SHIELD UP":e.mode.regen?`SHIELD ${Math.floor(e.shieldT/e.mode.regen*100)}%`:"SHIELD LOST":""),this.cls(this.e.shield,"down",!!e.mode.shield&&!e.shield),e.mode.limit&&(this.txt("time",e.timeLeft.toFixed(e.timeLeft<10?1:0)),this.cls(this.e.time,"low",e.timeLeft<10))}powers(e){let t=Object.keys(e.pw).filter(n=>e.pw[n]>0);e.bubble&&t.push("barrier");let i=this.e.pws;for(let n in this.chips)if(!t.includes(n)){let r=this.chips[n].el;r.classList.add("gone"),setTimeout(()=>r.remove(),250),delete this.chips[n]}for(let n of t){if(!this.chips[n]){let o=document.createElement("div");o.className="chip",o.style.setProperty("--c",ui[n].tint),o.innerHTML=`<b>${zx[n]}</b><i><s></s></i>`,i.append(o),this.chips[n]={el:o,bar:o.querySelector("s"),v:-1}}let r=this.chips[n],a=n==="barrier"?1:Math.round(e.pw[n]/ui[n].time*200)/200;r.v!==a&&(r.v=a,r.bar.style.transform=`scaleX(${a})`,r.el.classList.toggle("low",n!=="barrier"&&e.pw[n]<1.8))}}bump(e){let t=this.e[e];t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}pop(e,t,i,n,r="",a=""){let o=this.e.pops;for(;o.childElementCount>5;)o.firstChild.remove();let l=document.createElement("div");l.className=`pop ${r}`,l.style.left=`${i}px`,l.style.top=`${n}px`,a&&l.style.setProperty("--c",a),l.innerHTML=`<b>${e}</b>${t?`<span>${t}</span>`:""}`,l.addEventListener("animationend",()=>l.remove()),o.append(l)}gate(e,t){let i=this.e.gate,n=e?e[0].id+e[1].id:"";this.c.gate!==n&&(this.c.gate=n,e&&e.forEach((r,a)=>{i.children[a].style.setProperty("--c",r.tint),i.children[a].innerHTML=`<b>${r.name}</b><span>${r.genre}</span>`}),i.classList.toggle("show",!!e)),e&&this.c.gside!==t&&(this.c.gside=t,i.children[0].classList.toggle("on",t===0),i.children[1].classList.toggle("on",t===1))}ghost(e,t){let i=this.e.ghost;if(!e){this.cls(i,"show",!1);return}if(this.cls(i,"show",!0),e.done){this.txt("ghost",e.finished?"GHOST FINISHED":`GHOST OUT AT ${Pe(e.final)} M`),this.cls(i,"ahead",!e.finished);return}let n=Math.round(t.dist-e.dist);this.txt("ghost",`GHOST  ${n>=0?"+":""}${Pe(n)} M`),this.cls(i,"ahead",n>=0)}struck(){let e=this.e.bossbar;e.classList.remove("hit"),e.offsetWidth,e.classList.add("hit")}bannerOn(){return performance.now()<this.bannerT}banner(e,t,i="",n=""){this.bannerT=performance.now()+1050;let r=this.e.banner;r.style.setProperty("--c",n||"#fff"),r.className="h-banner",r.offsetWidth,r.innerHTML=`<b>${e}</b>${t?`<span>${t}</span>`:""}`,r.className=`h-banner show ${i}`}toast(e,t){let i=document.createElement("div");i.className="toast",i.innerHTML=`<b>${e}</b><span>${t}</span>`,i.addEventListener("animationend",()=>i.remove());let n=this.e.toasts;for(;n.childElementCount>2;)n.firstChild.remove();n.append(i)}hint(e){let t=e?e.key+e.text:"";this.c.hint!==t&&(this.c.hint=t,this.e.hint.innerHTML=e?`${e.key.split(" ").map(i=>`<kbd>${i}</kbd>`).join("")}<span>${e.text}</span>`:"",this.e.hint.classList.toggle("show",!!e))}};var Hx=[...lc,"levels"],Jf={easy:"#46ff9c",medium:"#ffd45c",hard:"#ff3b5c"},Gx={O:"M19 7H53V60L41 73H7V20Z",V:"M5 0L30 71L55 0",E:"M56 7H7V73H56M9 40H46",R:"M7 80V7H42L53 18V35L44 45H9M33 45L54 80",D:"M7 7H39L53 21V59L39 73H7Z",I:"M7 0V80"};function Vx(){let s=0,e="";return[..."OVERDRIVE"].forEach((t,i)=>{let n=t==="I"?14:60;e+=`<path d="${Gx[t]}" transform="translate(${s} 0)" stroke="url(#${i<4?"lg1":"lg2"})"/>`,s+=n+13}),`<svg class="logo" viewBox="-70 -6 690 92" role="img" aria-label="OVERDRIVE"><defs>
    <linearGradient id="lg1" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#7defff"/></linearGradient>
    <linearGradient id="lg2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset="0" stop-color="#ff8fcf"/><stop offset=".5" stop-color="#ff2f9a"/><stop offset="1" stop-color="#8a3dff"/></linearGradient>
    <mask id="cut" maskUnits="userSpaceOnUse" x="-80" y="-10" width="760" height="110"><rect x="-80" y="-10" width="760" height="110" fill="#fff"/><g fill="#000"><rect class="slit" x="-80" y="52" width="760" height="3.4"/><rect x="-80" y="61" width="760" height="2.2"/></g></mask></defs>
    <g transform="skewX(-14)" mask="url(#cut)"><g fill="none" stroke-width="14" stroke-linejoin="miter">${e}</g></g>
    <g transform="skewX(-14)" class="dash"><rect x="-52" y="18" width="46" height="5" fill="#19e3ff"/><rect x="-30" y="32" width="26" height="5" fill="#fff"/><rect x="-62" y="67" width="54" height="5" fill="#ff2f9a"/></g></svg>`}var Wx=[["GRAPHICS",[["quality","Quality","pick",Object.keys(ma).map(s=>[s,ma[s].name])],["dynamic","Adaptive resolution","bool"],["bloom","Bloom",0,1],["blur","Motion blur",0,1],["fov","Field of view",55,95],["fullscreen","Fullscreen","bool"],["fps","Show frame rate","bool"]]],["ACCESSIBILITY",[["cb","Colour-blind hazard symbols","bool"],["calm","Reduced flashing","bool"],["shake","Camera shake",0,1],["flash","Screen flashes",0,1]]],["RETRO",[["crt","CRT scanlines","bool"],["retro","Chiptune sound effects","bool"]]],["AUDIO",[["master","Master",0,1],["music","Music",0,1],["sfx","Effects",0,1]]],["REPLAYS",[["ghosts","Race against your ghosts","bool"],["clips","Keep the last 15 seconds for clips (C)","bool"]]],["CONTROLS",[["mouse","Mouse steering","bool"],["sens","Mouse sensitivity",.4,2],["rumble","Controller vibration","bool"]]]],Zh=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,qx=s=>s>=3600?`${(s/3600).toFixed(1)} h`:`${Math.floor(s/60)} min`,Jl=class{constructor(e,t){this.root=e,this.api=t,this.screen=null,this.cat="paint",this.stab="records",e.addEventListener("click",i=>{let n=i.target.closest("[data-act]");n&&this.act(n.dataset.act,n.dataset.v,n)}),e.addEventListener("mouseover",i=>{let n=i.target.closest(".nav");n&&n!==this.sel&&this.select(n)}),e.addEventListener("input",i=>{i.target.dataset.set&&this.slider(i.target)})}get d(){return this.api.save.data}show(e,t){this.screen=e,this.data=t,this.root.dataset.screen=e||"",this.root.innerHTML=e?`<div class="screen s-${e}">${this[e](t)}</div>`:"",this.sel=null;let i=this.root.querySelector(".nav.first")||this.root.querySelector(".nav");i&&(this.select(i,!0),i.scrollIntoView({block:"nearest"}))}refresh(e){let t=this.sel?.dataset,i=this.root.querySelector(".scroll")?.scrollTop;this.show(this.screen,this.data),this.root.firstChild?.classList.add("still");let n=this.root.querySelector(".scroll");if(n&&i&&(n.scrollTop=i),t&&e!==!1){let r=[...this.root.querySelectorAll(".nav")].find(a=>a.dataset.act===t.act&&a.dataset.v===t.v&&a.dataset.set===t.set);r&&this.select(r,!0)}}select(e,t){this.sel&&this.sel.classList.remove("sel"),this.sel=e,e.classList.add("sel"),t||this.api.audio.hover()}key(e){if(!this.screen)return!1;let t={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]}[e];if(t&&this.sel){if(t[0]&&this.sel.matches("input")){let l=this.sel;return l.value=+l.value+t[0]*(l.max-l.min)*.05,this.slider(l),!0}let i=this.sel.getBoundingClientRect(),n=i.x+i.width/2,r=i.y+i.height/2,a=null,o=1e9;for(let l of this.root.querySelectorAll(".nav")){if(l===this.sel)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-n,u=c.y+c.height/2-r,d=h*t[0]+u*t[1],f=Math.abs(h*t[1])+Math.abs(u*t[0]);d>4&&d+f*(t[0]?4:.6)<o&&(!t[0]||f<40)&&(o=d+f*(t[0]?4:.6),a=l)}return a&&(this.select(a),a.scrollIntoView({block:"nearest"})),!0}return(e==="Enter"||e==="Space"||e==="NumpadEnter")&&this.sel?(this.screen==="over"&&performance.now()-this.shownAt<200||this.sel.matches("input")||this.sel.click(),!0):!1}act(e,t,i){let n=this.api,r=n.audio;if(e!=="play"&&e!=="resume"&&e!=="restart"&&(e==="back"||e==="menu"?r.back():r.click()),e==="mode"){if(this.d.mode===t){n.play();return}this.d.mode=t,n.save.write(),this.refresh()}else if(e==="cat")this.cat=t,n.prog.markSeen(t),n.save.write(),this.refresh(),n.preview(t);else if(e==="equip")n.prog.has(this.cat,t)?(this.d.equipped[this.cat]=t,n.save.write(),n.equip(this.cat),this.refresh()):(i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny"));else if(e==="diff")this.d.levelDiff=t,n.save.write(),this.refresh();else if(e==="deny"||e==="buy"&&!n.buy(t))i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny");else if(e!=="buy")if(e==="stab")this.stab=t,this.refresh();else if(e==="toggle")this.d.settings[t]=!this.d.settings[t],n.settings(t),this.refresh();else if(e==="pick"){let[a,o]=t.split(":");this.d.settings[a]=o,n.settings(a),this.refresh()}else e==="wipe"?i.dataset.arm?(n.save.reset(),n.equip(),this.refresh()):(i.dataset.arm=1,i.textContent="PRESS AGAIN TO ERASE EVERYTHING"):n[e]?.(t)}slider(e){let t=e.dataset.set;this.d.settings[t]=+e.value,e.style.setProperty("--p",(e.value-e.min)/(e.max-e.min)),e.nextElementSibling.textContent=this.val(t,+e.value),this.api.settings(t)}val(e,t){return e==="fov"?`${Math.round(t)}\xB0`:`${Math.round(t*100)}%`}menu(){let{prog:e}=this.api,t=this.d.mode,i=this.d.levelDiff||"medium",n=e.bestFor(ps(t,i)),r=this.api.dailyInfo(),a=this.api.weeklyInfo(),o=e.newCount,l=e.next({...this.d.totals,dist:0,score:0,time:0,near:0,perfect:0,overdrives:0,orbs:0,cleanDist:0,mode:""}),c=t==="levels",h=c?`${gt.length} fixed courses, each wilder than the last. Three stars on every difficulty.`:t==="daily"?`Today: <em>${r.name}</em>. ${r.desc}.`:t==="weekly"?`This week: <em>${a.name}</em> in ${mt[a.world].name}. ${a.desc}. Medals at ${fs.map(m=>Pe(m)).join(" / ")} m pay ${Fs.map(m=>Pe(m)).join(" / ")} FLUX once a week.`:An.includes(t)?ba({...Ni[t]},i).tag:Ni[t].tag,u=c||An.includes(t),d={easy:"Slower, roomier, three shields that recharge",medium:"As designed",hard:`Faster and denser, no shield. ${Math.round(Mr.hard.flux*100-100)}% more FLUX`},f={classic:"CLASSIC",time:"TIME ATTACK",zen:"ZEN",daily:"DAILY",weekly:"WEEKLY",levels:"LEVELS"};return`<div class="col"><div class="brand">${Vx()}</div>
      <button class="nav first play" data-act="play"><b>PLAY</b><span>${c?(()=>{let m=e.nextLevel(i);return`LEVEL ${m+1}  ${gt[m].name}`})():Ni[t].name}</span></button>
      <div class="modes">${Hx.map(m=>`<button class="nav mode ${m===t?"on":""}" data-act="mode" data-v="${m}">${f[m]}</button>`).join("")}</div>
      <div class="diffs ${u?"":"off"}">${u?fn.map(m=>`<button class="nav dif ${m===i?"on":""}" data-act="diff" data-v="${m}" style="--c:${Jf[m]}">${hi[m].name}</button>`).join("")+`<span>${c?hi[i].tag:`${d[i]}.`}</span>`:`<span>${t==="daily"||t==="weekly"?`The ${t==="daily"?"Daily":"Weekly"} is the same for everyone: no difficulty, upgrades or craft perks`:"Zen has no difficulty: nothing can stop you"}</span>`}</div>
      <div class="mtag">${h}<br><span>${c?`${e.levelsDone()} of ${gt.length} finished, ${e.starCount()} of ${gt.length*9} stars <button class="nav alllv" data-act="levelsOpen">ALL LEVELS</button>`:n.score?`${t==="daily"?"Best today":t==="weekly"?`${n.medals?`${Sr[n.medals-1]} medal. `:""}Best this week`:"Your best"} <b>${Pe(n.score)}</b> at ${Pe(n.dist)} m`:"No score yet. Set the first one."}</span></div>
      <nav class="links"><button class="nav" data-act="garage">GARAGE${o?`<i>${o} NEW</i>`:""}</button><button class="nav" data-act="upgrades">UPGRADES<i class="fx">${Pe(this.d.flux||0)} FLUX</i></button><button class="nav" data-act="stats">STATISTICS</button><button class="nav" data-act="ghosts">GHOSTS</button><button class="nav" data-act="jukebox">JUKEBOX</button><button class="nav" data-act="settingsOpen">SETTINGS</button><button class="nav" data-act="quit">QUIT</button></nav></div>
      <div class="keys"><span><kbd>A</kbd><kbd>D</kbd> move</span><span><kbd>SPACE</kbd> jump</span><span><kbd>SHIFT</kbd> or <kbd>S</kbd> slide</span><span><kbd>E</kbd> OVERDRIVE</span><span>Controllers work too</span></div>
      ${l?`<div class="target"><div class="lab">NEXT TARGET</div><b>${l.a.name}</b><span>${l.a.desc}${this.reward(l.a)}</span></div>`:""}`}reward(e){return e.reward?`<em>Unlocks ${Ci[e.reward[0]].items[e.reward[1]][0]} ${Ci[e.reward[0]].name.toLowerCase()}</em>`:""}garage(){let{prog:e}=this.api,t=this.cat,i=this.d.equipped[t];return`<div class="col wide"><h1>GARAGE</h1>
      <div class="tabs">${Object.entries(Ci).map(([n,r])=>{let a=Object.keys(r.items).some(o=>e.isNew(n,o));return`<button class="nav tab ${n===t?"on":""}" data-act="cat" data-v="${n}">${r.name}${a?"<i></i>":""}</button>`}).join("")}</div>
      <div class="items ${t==="env"||t==="paint"?"many":""} ${t==="paint"?"paints":""}">${Object.entries(Ci[t].items).map(([n,[r,a]])=>{let o=e.has(t,n),l=Cr(t,n),c=t==="paint"?`<i class="sw" style="--h:${Cn[n][2]};--s:${Cn[n][3]};--t:${Cn[n][4]}"></i>`:"";return`<button class="nav item ${n===i?"on first":""} ${o?"":"locked"}" data-act="equip" data-v="${n}">${c}<b>${r}</b><span>${o?a:l?`Locked: ${l.desc.toLowerCase()}`:"Locked: reach it through a portal"}</span><u>${n===i?"EQUIPPED":o?"EQUIP":"LOCKED"}</u></button>`}).join("")}</div>
      ${t==="od"?(()=>{let n=this.d.up.core|0;return`<p class="note">Your OVERDRIVE is <b>LV${n+1} ${qn[n].name}</b>. ${n<5?`Next, LV${n+2} ${qn[n+1].name}: ${qn[n+1].adds.toLowerCase()}. Level it up with OVERDRIVE CORE in Upgrades.`:"Maximum level."}</p>`})():""}
      ${t==="env"?`<p class="note">Runs start here; portals take you onward. Now playing: ${Oa[i]} (${mt[i].genre.toLowerCase()})</p>`:""}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>
      <div class="livecam"><i></i>LIVE <b>SHOWROOM</b><span>${Ci.craft.items[this.d.equipped.craft]?.[0]||"VECTOR"}  /  ${Cn[this.d.equipped.paint]?.[0]||"STOCK"} PAINT  /  ${Ci.trail.items[this.d.equipped.trail][0]} TRAIL  /  OVERDRIVE LV${(this.d.up.core|0)+1}</span></div>`}stats(){let e=this.d.totals,t=this.stab==="records",i=vs.filter(a=>this.d.ach[a.id]).length,n=(a,o)=>`<div><dt>${a}</dt><dd>${o}</dd></div>`,r=t?`<table><thead><tr><th>MODE</th><th>SCORE</th><th>DISTANCE</th><th>COMBO</th><th>TOP SPEED</th></tr></thead><tbody>${lc.flatMap(a=>An.includes(a)?fn.map(o=>[a,o]):[[a,null]]).map(([a,o])=>{let l=this.d.best[ps(a,o)];return`<tr><th>${Ni[a].name}${o?` <small style="color:${Jf[o]}">${hi[o].name}</small>`:""}</th>${l?`<td>${Pe(l.score)}</td><td>${Pe(l.dist)} m</td><td>${Pe(l.combo)}</td><td>${Pe(l.speed)} km/h</td>`:'<td colspan="4" class="dim">Not raced yet</td>'}</tr>`}).join("")}</tbody></table>
      <dl>${n("Runs",Pe(e.runs))}${n("Time raced",qx(e.time))}${n("Distance",`${(e.dist/1e3).toFixed(1)} km`)}${n("Energy collected",Pe(e.orbs))}${n("Prisms",Pe(e.prisms))}${n("Near misses",Pe(e.near))}${n("Perfect sequences",Pe(e.perfect))}${n("OVERDRIVES",Pe(e.overdrives))}${n("Hazards smashed",Pe(e.smashes))}${n("Best smash chain",Pe(e.bestSmash))}${n("Highest combo",Pe(e.maxCombo))}${n("Daily courses",Pe(Object.keys(this.d.daily).length))}</dl>`:`<div class="ach">${vs.map(a=>`<div class="${this.d.ach[a.id]?"got":""}"><b>${a.name}</b><span>${a.desc}${this.reward(a)}</span></div>`).join("")}</div>`;return`<div class="col xwide"><h1>STATISTICS</h1><div class="tabs"><button class="nav tab ${t?"on first":""}" data-act="stab" data-v="records">RECORDS</button><button class="nav tab ${t?"":"on first"}" data-act="stab" data-v="ach">ACHIEVEMENTS ${i}/${vs.length}</button></div>
      <div class="scroll">${r}</div><button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}settings(){let e=this.d.settings;return`<div class="col xwide"><h1>SETTINGS</h1><div class="scroll sets">${Wx.map(([t,i])=>`<section><h2>${t}</h2>${i.map(([n,r,a,o])=>`<div class="set"><label>${r}</label>${a==="bool"?`<button class="nav tog ${e[n]?"on":""}" data-act="toggle" data-v="${n}" role="switch" aria-checked="${!!e[n]}">${e[n]?"ON":"OFF"}</button>`:a==="pick"?`<div class="picks">${o.map(([l,c])=>`<button class="nav pick ${e[n]===l?"on":""}" data-act="pick" data-v="${n}:${l}">${c}</button>`).join("")}</div>`:`<input class="nav" type="range" tabindex="-1" aria-label="${r}" data-set="${n}" min="${a}" max="${o}" step="0.01" value="${e[n]}" style="--p:${(e[n]-a)/(o-a)}"><output>${this.val(n,e[n])}</output>`}</div>`).join("")}</section>`).join("")}
      <section><h2>DATA</h2><div class="set"><label>Scores, unlocks and statistics</label><button class="nav pick" data-act="wipe">ERASE PROGRESS</button></div></section></div>
      <button class="nav back first" data-act="back">BACK<kbd>ESC</kbd></button></div>`}pause(){return`<div class="center"><h1>PAUSED</h1><button class="nav first big" data-act="resume">RESUME</button><button class="nav big" data-act="restart">RESTART<kbd>R</kbd></button><button class="nav big" data-act="photo">PHOTO MODE<kbd>P</kbd></button>${this.api.clipsOn()?'<button class="nav big" data-act="saveClip">SAVE CLIP<kbd>C</kbd></button>':""}<button class="nav big" data-act="settingsOpen">SETTINGS</button>${this.data?.zen?'<button class="nav big" data-act="finish">FINISH RUN</button>':""}<button class="nav big" data-act="menu">MAIN MENU</button></div>`}levels(){let{prog:e}=this.api,t=this.d.levelDiff||"medium",i=gt.map((r,a)=>({...r,i:a,open:e.levelOpen(a),r:this.d.levels[a]?.[t]})),n=e.nextLevel(t);return`<div class="col xwide"><h1>LEVELS</h1>
      <div class="tabs">${fn.map(r=>`<button class="nav tab ${r===t?"on":""}" data-act="diff" data-v="${r}">${hi[r].name}</button>`).join("")}<span class="startot">${e.starCount()} / ${gt.length*9} <s>&#9733;</s></span></div>
      <p class="note">${hi[t].tag} Stars: finish, collect 70% of the energy, take no hits.</p>
      <div class="scroll lvscroll">${fu.map(([r,a],o)=>`<h2 class="circ">CIRCUIT ${["I","II","III","IV"][o]}${o===3?"  <span>WORLD GATES: EACH LEVEL CROSSES SEVERAL WORLDS</span>":""}</h2><div class="levels">${i.slice(r,a).map(l=>{let c=mt[l.world],h=l.r?.stars||[0,0,0];return`<button class="nav lvl ${l.open?"":"locked"} ${l.i===n?"first":""}" data-act="${l.open?"playLevel":"deny"}" data-v="${l.i}" style="--c:${c.tint}"><em>${l.i+1}</em><b>${l.name}</b><span>${l.open?l.route?l.route.map(u=>mt[u].name).join(" > "):`${c.name}  /  ${c.genre}`:"Finish the previous level"}</span><i>${h.map(u=>`<s class="${u?"on":""}">&#9733;</s>`).join("")}</i><u>${l.r?.score?Pe(l.r.score):`${Pe(l.len)} m`}</u></button>`}).join("")}</div>`).join("")}
        <h2 class="circ">REMIX  <span>A NEW COURSE EVERY PLAY. CLEAR IT TO RANK UP; ONE CRASH ENDS THE STREAK</span></h2>${(()=>{let r=this.api.remixOpen(),a=this.d.remix||{};return`<div class="levels"><button class="nav lvl remixc ${r?"":"locked"}" data-act="${r?"remix":"deny"}" style="--c:#ff5fd2"><em>?</em><b>${r?`PLAY RANK ${(a.rank||0)+1}`:"REMIX"}</b><span>${r?`Three random worlds, random hazards${a.best?`. Best streak ${a.best}`:""}`:`Finish level ${gt.length?12:""} to unlock`}</span><i></i><u>${r?`${Pe(Math.min(5200,3e3+(a.rank||0)*200))} m`:""}</u></button></div>`})()}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}upgrades(){let e=this.d,t=e.flux||0;return`<div class="col wide"><h1>UPGRADES</h1><div class="flux">FLUX <b>${Pe(t)}</b></div>
      <div class="items ups">${yu.map((i,n)=>{let r=e.up[i.id]|0,a=r>=5,o=Ma[r];return`<button class="nav item ${n?"":"first"} ${a?"on":t<o?"locked":""}" data-act="buy" data-v="${i.id}"><b>${i.name}</b><span>${a?i.show(r):`${i.show(r)}  >  ${i.show(r+1)}`}${i.next&&!a?`<em>Next: ${i.next(r)}</em>`:""}</span><i>${[0,1,2,3,4].map(l=>`<s class="${l<r?"on":""}"></s>`).join("")}</i><u>${a?"MAX":`${Pe(o)} FLUX`}</u></button>`}).join("")}</div>
      <p class="note">Every run earns FLUX; new level stars earn a bonus. Upgrades apply everywhere except the Daily Challenge, which stays the same for everyone.</p>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}over({run:e,res:t,unlocked:i,next:n,cause:r,flux:a=0,level:o=null,vs:l=null,remix:c=null}){let h=(g,_)=>`<div><dt>${g}</dt><dd>${_}</dd></div>`,u=t.previous-e.score,d=o?.got[0],f=c?c.ok?`<div class="pb">REMIX CLEARED  /  STREAK ${c.rank+1}  /  +${Pe(c.bonus)} FLUX</div>`:`<div class="miss">${Pe(e.dist)} of ${Pe(c.len)} m. ${c.rank?`Streak over at ${c.rank}`:"Streak over"}</div>`:o&&!d?`<div class="miss">${Pe(e.dist)} of ${Pe(gt[o.i].len)} m</div>`:t.isBest?'<div class="pb">NEW PERSONAL BEST</div>':`<div class="miss">${u>0?`${Pe(u)} short of your best`:"Matched your best"}</div>`,m=c?`REMIX  RANK ${c.rank+1}  /  ${hi[e.diff]?.name||""}`:o?`LEVEL ${o.i+1} ${gt[o.i].name}  /  ${hi[o.diff].name}`:`${Ni[e.mode]?.name||e.mode.toUpperCase()}${e.diff?`  /  ${hi[e.diff].name}`:""}`,x=o?`<div class="stars">${["FINISH","70% ENERGY","NO HITS"].map((g,_)=>`<div class="${o.got[_]?"on":""}" style="--i:${_}"><s>&#9733;</s><span>${g}</span></div>`).join("")}</div>`:"",p=c?`<button class="nav first play" data-act="remix"><b>${c.ok?"NEXT REMIX":"NEW REMIX"}</b><span>RANK ${this.d.remix.rank+1}</span></button><div class="row"><button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="menu">MAIN MENU</button></div>`:o?`${o.next!==null?`<button class="nav first play" data-act="nextLevel"><b>NEXT LEVEL</b><span>${gt[o.next].name}</span></button><div class="row"><button class="nav" data-act="restart">RETRY</button>`:'<button class="nav first play" data-act="restart"><b>RETRY</b><span>R</span></button><div class="row">'}<button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="menu">MAIN MENU</button></div>`:'<button class="nav first play" data-act="restart"><b>RACE AGAIN</b><span>SPACE</span></button><div class="row"><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="upgrades">UPGRADES</button><button class="nav" data-act="menu">MAIN MENU</button></div>';return`<div class="center over ${t.isBest?"isbest":""}"><div class="lab">${r} / ${m}</div><div class="final" data-n="${e.score}">0</div>${f}
      <dl>${h("Distance",`${Pe(e.dist)} m`)}${h("Max speed",`${Pe(e.maxSpeed)} km/h`)}${h("Highest combo",Pe(e.maxCombo))}${h("Near misses",e.near)}${h("Perfects",e.perfect)}${h("Time",Zh(e.time))}</dl>
      ${x}${e.medals?`<div class="medals">${Sr.map((g,_)=>`<span class="${_<e.medals?"on":""}" style="--i:${_}">${g}</span>`).join("")}</div>`:e.mode==="weekly"?`<div class="miss">Bronze at ${Pe(fs[0])} m</div>`:""}
      ${l?`<div class="vs ${l.won?"won":""}">${l.text}</div>`:""}<div class="fluxwin">+${Pe(a)} FLUX</div>
      ${o||c?"":`<div class="route">${e.route.slice(-6).map(g=>`<span style="--c:${mt[g].tint}">${mt[g].name}</span>`).join("")}</div>`}
      ${i.length?`<div class="earned"><div class="lab">REWARDS EARNED</div>${i.map((g,_)=>`<div style="--i:${_}"><b>${g.name}</b><span>${g.desc}${this.reward(g)}</span></div>`).join("")}</div>`:""}
      ${n&&!o?`<div class="nexts"><span>Next: <b>${n.a.name}</b> ${n.a.desc}</span><i><u style="width:${Math.round(n.pct*100)}%"></u></i></div>`:""}
      ${p}${this.api.hasGhost()?`<div class="row ghostrow"><button class="nav" data-act="rematch">RACE THIS RUN<kbd>G</kbd></button><button class="nav" data-act="shareGhost">SHARE GHOST CODE</button>${this.api.clipsOn()?'<button class="nav" data-act="saveClip">SAVE CLIP<kbd>C</kbd></button>':""}</div><div class="codeout"></div>`:this.api.clipsOn()?'<div class="row ghostrow"><button class="nav" data-act="saveClip">SAVE CLIP<kbd>C</kbd></button></div>':""}</div>`}showCode(e,t){let i=this.root.querySelector(".codeout");if(!i)return;i.innerHTML=e?`<p>${t?"Copied. Paste it to a friend: in GHOSTS on the main menu they race your exact run.":"Select the code and copy it. A friend pastes it in GHOSTS on the main menu."} ${Pe(e.length)} characters.</p><textarea class="gcode" readonly spellcheck="false">${e}</textarea>`:"<p>This browser could not make a code.</p>";let n=i.querySelector("textarea");n&&!t&&(n.focus(),n.select())}ghosts(){let e=Object.entries(this.d.ghosts||{}),t=i=>i.kind==="level"?`LEVEL ${i.i+1}  ${gt[i.i]?.name||""}  /  ${hi[i.diff]?.name||""}`:i.kind==="daily"?`DAILY  ${i.key}`:i.kind==="weekly"?`WEEKLY GAUNTLET  ${i.key}`:`${Ni[i.id]?.name||i.id}${i.diff?`  /  ${hi[i.diff].name}`:""}`;return`<div class="col xwide"><h1>GHOSTS</h1><p class="note">Your best run on each course is kept as a ghost, and races beside you next time. Paste a friend's code to race their exact run.</p>
      <div class="lab">RACE A FRIEND'S CODE</div><textarea class="gcode" spellcheck="false" placeholder="Paste a code here: OD1-..."></textarea><div class="row"><button class="nav first" data-act="raceCode">RACE THIS CODE</button><em class="cerr"></em></div>
      <div class="lab">YOUR GHOSTS</div><div class="scroll gscroll">${e.length?e.sort((i,n)=>i[0].localeCompare(n[0])).map(([i,n])=>`<button class="nav gh" data-act="raceSaved" data-v="${i}"><b>${t(n)}</b><span>${Pe(n.score)} points  /  ${Pe(n.dist)} m${n.finished&&n.kind==="level"?`  /  ${n.time.toFixed(2)} s`:""}  /  ${(n.craft||"vector").toUpperCase()}</span><i>RACE</i></button>`).join(""):'<p class="note">No ghosts yet. Finish a level, or race a Daily, Weekly or endless mode, and your best run is saved here.</p>'}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}codeError(e){let t=this.root.querySelector(".cerr");t?(t.textContent=e,t.classList.remove("flashin"),t.offsetWidth,t.classList.add("flashin")):(this.api.ghosts(),requestAnimationFrame(()=>this.codeError(e)))}animateOver(){this.shownAt=performance.now();let e=this.root.querySelector(".final"),t=+e.dataset.n,i=performance.now(),n=()=>{if(!e.isConnected)return;let r=Math.min(1,(performance.now()-i)/380),a=1-(1-r)**4;e.textContent=Pe(t*a),r<1&&requestAnimationFrame(n)};n(),setTimeout(()=>{e.isConnected&&(e.textContent=Pe(t))},450)}jukebox(){let e=this.api.juke(),t=pn.filter(n=>this.api.songOpen(n)).length,i=e.id&&mt[e.id];return`<div class="col xwide"><h1>JUKEBOX</h1><p class="note">Every world has its own song. Reach a world to unlock its track: ${t} of ${pn.length} unlocked.</p>
      <div class="scroll lvscroll jscroll"><div class="levels">${pn.map((n,r)=>{let a=mt[n],o=this.api.songOpen(n);return`<button class="nav lvl trk ${o?"":"locked"} ${n===e.id?"on first":""}" data-act="${o?"jukePlay":"deny"}" data-v="${n}" style="--c:${a.tint}"><em>${String(r+1).padStart(2,"0")}</em><b>${o?Oa[n]:"? ? ?"}</b><span>${o?`${a.name}  /  ${a.genre}`:`Reach ${a.name} to unlock`}</span><i>${n===e.id?"&#9654;":""}</i><u>${o?`${Vs[n].bpm} BPM`:""}</u></button>`}).join("")}</div></div>
      ${i?`<div class="nowp" style="--c:${i.tint}"><div class="viz">${"<s></s>".repeat(18)}</div><div><div class="lab">NOW PLAYING</div><b>${Oa[e.id]}</b><span>${i.name}  /  ${i.genre}</span><div class="jbar"><i></i></div><div class="jtime">0:00 / 0:00</div></div>
        <div class="jbtns"><button class="nav" data-act="jukeNext">NEXT TRACK</button><button class="nav ${e.boss?"on":""}" data-act="jukeBoss">BOSS MIX ${e.boss?"ON":"OFF"}</button><button class="nav" data-act="jukeAll">${e.all?"PLAY ALL":"REPEAT ONE"}</button></div></div>`:""}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}jukeTick(e,t,i,n){let r=this.root;if(!this.jk||!this.jk.bar.isConnected){let l=r.querySelector(".jbar i");if(!l)return;this.jk={bar:l,time:r.querySelector(".jtime"),viz:[...r.querySelectorAll(".viz s")],lv:new Float32Array(18)}}let a=this.jk;a.bar.style.transform=`scaleX(${e.toFixed(4)})`;let o=`${Zh(t)} / ${Zh(i)}`;a.tx!==o&&(a.tx=o,a.time.textContent=o),a.viz.forEach((l,c)=>{let h=.12+n*(.55+.45*Math.sin(c*1.7+t*3))*(1-Math.abs(c-8.5)/14)+.08*Math.sin(t*(2+c*.37));a.lv[c]+=(Math.max(.06,h)-a.lv[c])*.35,l.style.transform=`scaleY(${a.lv[c].toFixed(3)})`})}photo(){let e=this.api.photoInfo();return`<div class="pbar"><div class="lab">PHOTO MODE</div><p>Drag or <kbd>A</kbd><kbd>D</kbd><kbd>W</kbd><kbd>S</kbd> orbit  /  wheel or <kbd>Q</kbd><kbd>E</kbd> zoom  /  <kbd>Z</kbd><kbd>X</kbd> tilt  /  <kbd>C</kbd><kbd>V</kbd> lens  /  <kbd>H</kbd> hide this</p>
      <div class="row"><button class="nav first" data-act="photoSave">SAVE PHOTO<kbd>ENTER</kbd></button><button class="nav" data-act="photoFilter">FILTER: ${["NONE","NOIR","SEPIA","ARCTIC","VAPOR","PUNCH","8-BIT"][e?.filter||0]}<kbd>F</kbd></button><button class="nav" data-act="photoExit">BACK<kbd>ESC</kbd></button></div><em class="saved"></em></div>`}photoSaved(){let e=this.root.querySelector(".saved");e&&(e.textContent="SAVED TO YOUR DOWNLOADS FOLDER",e.classList.remove("flashin"),e.offsetWidth,e.classList.add("flashin"))}bye(){return'<div class="center"><h1>SEE YOU OUT THERE</h1><p>Your progress is saved. You can close this window.</p><button class="nav first big" data-act="menu">BACK TO MENU</button></div>'}};var jl=()=>{let s=new Date,e=t=>String(t).padStart(2,"0");return`${s.getFullYear()}${e(s.getMonth()+1)}${e(s.getDate())}-${e(s.getHours())}${e(s.getMinutes())}${e(s.getSeconds())}`};function Ql(s,e){let t=document.createElement("a"),i=URL.createObjectURL(s);t.href=i,t.download=e,t.style.display="none",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(i),3e4)}var ec=1280,tc=720,jf=30,Xx=15,Qf=30,Jh={sound:["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"],quiet:["video/mp4;codecs=avc1.42E01F","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"]},ep=(s,e)=>s.find(t=>!(e&&t.startsWith("video/mp4"))&&MediaRecorder.isTypeSupported(t))||"",ic=class{constructor(e,t){this.src=e,this.audio=t,this.on=!1,this.recs=[],this.held=!1,this.type=typeof MediaRecorder<"u"&&HTMLCanvasElement.prototype.captureStream?ep(Jh.quiet):null}get supported(){return this.type!==null}begin(){if(this.end(),!this.supported)return;this.cv||(this.cv=Object.assign(document.createElement("canvas"),{width:ec,height:tc}),this.g=this.cv.getContext("2d"),this.stream=this.cv.captureStream(jf));let e=this.audio;if(e.ready&&e.ctx.state==="running"&&!this.sound)try{this.sound=e.ctx.createMediaStreamDestination(),e.lim.connect(this.sound),this.stream.addTrack(this.sound.stream.getAudioTracks()[0])}catch{this.sound=null}this.type=ep(this.sound?Jh.sound:Jh.quiet,this.noMp4),this.on=!0,this.held=!1,this.t=0,this.next=0,this.recs=[this.recorder(),null]}end(){this.on=!1;for(let e of this.recs)if(e){e.dead=!0;try{e.m.stop()}catch{}}this.recs=[]}recorder(){let e=new MediaRecorder(this.stream,{mimeType:this.type||void 0,videoBitsPerSecond:6e6}),t={m:e,parts:[],age:0};return e.ondataavailable=i=>{i.data.size&&t.parts.push(i.data)},e.start(1e3),t}hold(e){if(!(!this.on||this.held===e)){this.held=e;for(let t of this.recs)if(t)try{e?t.m.pause():t.m.resume()}catch{}}}frame(e){if(!this.on||this.held)return;for(let l of this.recs)l&&(l.age+=e);let t=this.recs[0];if(!this.checked&&t.age>3&&(this.checked=!0,!t.parts.length&&this.type.startsWith("video/mp4"))){this.noMp4=!0,this.begin();return}!this.recs[1]&&this.recs[0].age>=Xx&&(this.recs[1]=this.recorder());for(let l=0;l<2;l++){let c=this.recs[l];c&&c.age>=Qf&&(c.dead=!0,c.m.stop(),this.recs[l]=this.recorder())}if(this.t+=e,this.t<this.next)return;this.next=this.t+1/jf-.004;let i=this.g,n=this.src,r=Math.max(ec/n.width,tc/n.height),a=n.width*r,o=n.height*r;i.drawImage(n,(ec-a)/2,(tc-o)/2,a,o),i.font='700 22px "Courier New", monospace',i.textAlign="right",i.fillStyle="rgba(255,255,255,.55)",i.fillText("OVERDRIVE",ec-22,tc-20)}get length(){let e=this.best();return e?Math.round(e.age):0}best(){return this.recs.filter(Boolean).sort((e,t)=>t.age-e.age).find(e=>e.age<=Qf+1)||null}save(){let e=this.best();if(!this.on||!e||e.age<1)return Promise.resolve(0);let t=this.recs.indexOf(e),i=Math.round(e.age);if(this.recs[t]=this.recorder(),this.held)try{this.recs[t].m.pause()}catch{}return new Promise(n=>{e.m.onstop=()=>{let r=(this.type||"video/webm").split(";")[0];Ql(new Blob(e.parts,{type:r}),`overdrive-clip-${jl()}.${r==="video/mp4"?"mp4":"webm"}`),n(i)};try{e.m.state==="paused"&&e.m.resume(),e.m.requestData(),e.m.stop()}catch{n(0)}})}};var nc=class{constructor(){this.d=[],this.x=[],this.y=[],this.sl=[],this.next=0}tick(e){let t=e.p;for(;e.time>=this.next;)this.d.push(e.dist),this.x.push(t.x),this.y.push(t.y),this.sl.push(t.slide>0?1:0),this.next+=1/10}get n(){return this.d.length}},tp=s=>s<<1^s>>31,ip=s=>s>>>1^-(s&1);function va(s,e){for(e>>>=0;e>127;)s.push(e&127|128),e>>>=7;s.push(e)}function xa(s,e){let t=0,i=0,n;do n=s[e.i++],t|=(n&127)<<i,i+=7;while(n&128);return t>>>0}function $x(s){let e=[],t=0,i=0,n=0;va(e,s.n);for(let r=0;r<s.n;r++){let a=Math.round(s.d[r]*20),o=Math.round(s.x[r]*20),l=Math.round(s.y[r]*20);va(e,a-t),va(e,tp(o-i)),va(e,tp(l-n)<<1|s.sl[r]),t=a,i=o,n=l}return Uint8Array.from(e)}function Yx(s,e={i:0}){let t=xa(s,e),i=new Float32Array(t),n=new Float32Array(t),r=new Float32Array(t),a=new Uint8Array(t),o=0,l=0,c=0;for(let h=0;h<t;h++){o+=xa(s,e),l+=ip(xa(s,e));let u=xa(s,e);c+=ip(u>>>1),a[h]=u&1,i[h]=o/20,n[h]=l/20,r[h]=c/20}return{n:t,d:i,x:n,y:r,sl:a}}var Qh=s=>{let e="";for(let t=0;t<s.length;t+=32768)e+=String.fromCharCode(...s.subarray(t,t+32768));return btoa(e)},eu=s=>Uint8Array.from(atob(s),e=>e.charCodeAt(0)),np=(s,e)=>({...s,path:Qh($x(e))}),sp=s=>s&&s.path?new jh(s,Yx(eu(s.path))):null;async function rp(s,e){return new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(e)).arrayBuffer())}async function ap(s){let{path:e,...t}=s,i=new TextEncoder().encode(JSON.stringify(t)),n=eu(e),r=[];va(r,i.length);let a=new Uint8Array(r.length+i.length+n.length);a.set(r),a.set(i,r.length),a.set(n,r.length+i.length);let o=await rp(a,new CompressionStream("deflate-raw"));return"OD1-"+Qh(o).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function op(s){let e=String(s||"").replace(/\s+/g,""),t=/^OD1-([A-Za-z0-9_-]+)$/.exec(e);if(!t)throw new Error("That is not an OVERDRIVE ghost code. Codes start with OD1-");let i;try{i=await rp(eu(t[1].replace(/-/g,"+").replace(/_/g,"/")),new DecompressionStream("deflate-raw"))}catch{throw new Error("The code is incomplete. Copy the whole code and try again")}let n={i:0},r=xa(i,n);return{...JSON.parse(new TextDecoder().decode(i.subarray(n.i,n.i+r))),path:Qh(i.subarray(n.i+r))}}var jh=class{constructor(e,t){this.meta=e,this.p=t,this.end=(t.n-1)/10}at(e,t={}){let i=this.p,n=Math.max(0,Math.min(i.n-1,e*10)),r=Math.min(i.n-2,Math.floor(n)),a=i.n>1?n-r:0,o=Math.max(0,r);return t.dist=i.d[o]+(i.d[o+1]-i.d[o])*a||i.d[o]||0,t.x=i.x[o]+(i.x[o+1]-i.x[o])*a||i.x[o]||0,t.y=i.y[o]+(i.y[o+1]-i.y[o])*a||0,t.slide=i.sl[Math.round(n)]===1,t.done=e>=this.end,t}get finalDist(){return this.p.n?this.p.d[this.p.n-1]:0}};var lp=["NONE","NOIR","SEPIA","ARCTIC","VAPOR","PUNCH","8-BIT"],En=s=>document.getElementById(s),Kx={...Ni.zen,id:"attract",v0:70,vMax:70,gapScale:1.2},cp=["menu","garage","stats","settings","bye","levels","upgrades","jukebox","ghosts"],sc={rush:["ORB RUSH","Grab every orb"],surge:["SURGE","Double score. Stay clean"],boost:["BOOST LANE","Hit every pad"],corkscrew:["CORKSCREW","The road twists. Ride the spiral"],hyper:["HYPERSPEED","30% faster. Double score"],stampede:["STAMPEDE","Heavy hazards. Double score"]},tu=class{constructor(){this.save=new Ea,this.prog=new Fa(this.save),this.audio=new ga,this.input=new Aa,this.view=new Kl(En("view")),this.hud=new Zl(En("hud")),this.clips=new ic(this.view.r.domElement,this.audio),this.ui=new Jl(En("ui"),{save:this.save,prog:this.prog,audio:this.audio,dailyInfo:()=>this.daily(),remix:()=>this.remix(),remixOpen:()=>this.prog.levelOpen(gu+1),play:()=>this.play(),restart:()=>this.restart(),weeklyInfo:()=>this.weekly(),rematch:()=>this.rematch(),shareGhost:()=>this.shareGhost(),ghosts:()=>this.go("ghosts"),raceCode:()=>this.raceCode(this.ui.root.querySelector(".gcode")?.value),hasGhost:()=>!!this.lastGhost,raceSaved:e=>this.raceGhost(this.save.data.ghosts[e]),playLevel:e=>this.playLevel(+e),nextLevel:()=>this.playLevel(this.result.level.next,this.level.diff),levelsOpen:()=>{this.state==="over"&&this.attract(),this.go("levels")},upgrades:()=>this.go("upgrades"),buy:e=>this.buy(e),resume:()=>this.resume(),menu:()=>this.menu(),finish:()=>{this.ui.show(null),this.sim.alive=!1,this.finish("RUN COMPLETE")},garage:()=>{this.attract(),this.showroom(),this.go("garage")},stats:()=>this.go("stats"),settingsOpen:()=>{this.back=this.state,this.state="settings",this.ui.show("settings")},jukebox:()=>this.jukebox(),jukePlay:e=>this.jukePlay(e),jukeNext:()=>this.jukeNext(),jukeBoss:()=>{this.juke.boss=!this.juke.boss,this.audio.music.boss=this.juke.boss,this.ui.refresh()},jukeAll:()=>{this.juke.all=!this.juke.all,this.ui.refresh()},juke:()=>this.juke,songOpen:e=>this.songOpen(e),saveClip:()=>this.saveClip(),clipsOn:()=>this.clips.on,photo:()=>this.photo(),photoSave:()=>this.photoSave(),photoFilter:()=>this.photoFilter(1),photoExit:()=>this.photoExit(),photoInfo:()=>this.view.photo,goBack:()=>this.goBack(),back:()=>this.goBack(),quit:()=>this.quit(),settings:e=>this.applySettings(e),equip:e=>{this.equip(),this.preview(e)},preview:e=>this.preview(e)}),this.state="menu",this.slowmo=1,this.slowT=0,this.frames=[],this.scaleUps=0,this.good=0,this.input.onKey=(e,t)=>this.key(e,t),this.input.onOverdrive=()=>this.trigger(),this.input.onMouseToggle=()=>{let e=this.save.data.settings;e.mouse=!e.mouse,this.applySettings("mouse"),this.hud.banner(e.mouse?"MOUSE STEERING":"KEYBOARD STEERING",e.mouse?"Click jumps, right-click slides":"")},addEventListener("resize",()=>this.view.resize()),addEventListener("pointerdown",()=>this.gesture(),!0),addEventListener("keydown",()=>this.gesture(),!0),addEventListener("blur",()=>this.pause()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.pause(),this.audio.suspend(document.hidden)}),document.addEventListener("fullscreenchange",()=>{!!document.fullscreenElement?navigator.keyboard?.lock?.(["Escape"]).catch(()=>{}):this.wantFS&&(this.wantFS=!1,this.save.data.settings.fullscreen=!1,this.save.write(),this.state==="settings"&&this.ui.refresh())}),addEventListener("pointermove",e=>{let t=this.view.photo;this.state==="photo"&&t&&e.buttons&1&&!e.target.closest?.(".pbar")&&(t.yaw-=e.movementX*.006,t.pitch=Math.max(-.12,Math.min(1.45,t.pitch+e.movementY*.006)))}),addEventListener("wheel",e=>{let t=this.view.photo;this.state==="photo"&&t&&(t.dist=Math.max(1.6,Math.min(40,t.dist*Math.exp(e.deltaY*.0012))))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.save.data.settings.mouse&&this.pause()}),this.applySettings(),this.equip(),this.attract(),this.ui.show("menu"),this.view.warm(),this.audio.init(),this.last=performance.now(),requestAnimationFrame(e=>this.loop(e)),requestAnimationFrame(()=>En("boot").classList.add("off"))}gesture(){let e=!this.audio.ready||this.audio.ctx.state!=="running";this.audio.init(),e&&this.audio.ready&&!this.audio.music.on&&this.startMenuMusic(),this.gestured||(this.gestured=!0,this.setFullscreen(this.save.data.settings.fullscreen))}setFullscreen(e){e&&!document.fullscreenElement?document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{this.wantFS=!0}).catch(()=>{}):!e&&document.fullscreenElement&&(this.wantFS=!1,document.exitFullscreen())}applySettings(e){let t=this.save.data.settings;(!e||["quality","blur","bloom","shake","flash","fov","cb","calm"].includes(e))&&(e==="quality"&&(this.view.scale=1,this.scaleUps=0),this.view.configure(t)),(!e||["master","music","sfx"].includes(e))&&this.audio.setVolumes({master:t.master,music:t.music,sfx:t.sfx}),e==="fullscreen"&&this.setFullscreen(t.fullscreen),e==="dynamic"&&!t.dynamic&&this.view.setScale(1),this.view.post.u.uCRT.value=t.crt===!1?0:1,this.audio.retro=t.retro!==!1,this.input.mouseOn=t.mouse,this.input.sens=t.sens,this.input.rumbleOn=t.rumble!==!1,En("fps").style.display=t.fps?"block":"none",document.body.classList.toggle("calm",!!t.calm),e&&(clearTimeout(this.saveT),this.saveT=setTimeout(()=>this.save.write(),200))}equip(){let e=this.save.data.equipped;for(let t in e)(!Ci[t].items[e[t]]||!this.prog.has(t,e[t]))&&(e[t]=Object.keys(Ci[t].items)[0]);this.view.equip(e),this.audio.ready&&this.audio.music.song&&cp.includes(this.state)&&this.startMenuMusic(!1)}startMenuMusic(e=!0){if(!this.audio.ready)return;let t=this.audio.music;t.setSong(this.save.data.equipped.env),t.muffle(!1),t.start("menu",{restart:e})}weekly(){let e=$n(),t=uc(`OVERDRIVE-WEEK-${e}`),i=wr[(t>>>5)%wr.length];return{key:e,seed:t,mod:i,world:pn[t%pn.length],name:`${i.name} WEEK`,desc:i.desc}}daily(){let e=Rn(),t=uc(`OVERDRIVE-${e}`),i=wr[t%wr.length];return{key:e,seed:t,...i,mod:i}}attract(){this.clips?.end(),this.view.ghostState=null,this.hud.ghost(null),this.sim=new Rr({...Kx},Math.random()*1e9|0),this.sim.dist=30,this.sim.boost=0,this.bot=new Gs,this.view.reset(),this.view.env.set(this.save.data.equipped.env),this.input.attach(null),this.hudOn(!1),this.slowT=0}go(e){this.state=e,this.ui.show(e),document.body.classList.remove("racing")}menu(){let e=this.state;this.attract(),this.go("menu"),(!["garage","stats","settings","bye"].includes(e)||!this.audio.music?.on)&&this.startMenuMusic()}goBack(){if(this.state==="jukebox"){this.audio.music&&(this.audio.music.boss=!1),this.attract(),this.go("menu"),this.startMenuMusic();return}if(this.state==="garage"&&this.attract(),this.state==="settings"&&this.back==="pause"){this.state="pause",this.ui.show("pause",{zen:this.sim.mode.zen});return}this.go("menu"),this.audio.ready&&!this.audio.music.on&&this.startMenuMusic()}hudOn(e){En("hud").classList.toggle("show",e)}play(){let e=this.save.data,t=e.mode;if(t==="levels"){this.playLevel(this.prog.nextLevel(e.levelDiff||"medium"));return}if(t==="daily"){let i=this.daily();this.endless("daily",null,i.seed,e.equipped.env,e.ghosts[`D${i.key}`]);return}if(t==="weekly"){let i=this.weekly();this.endless("weekly",null,i.seed,i.world,e.ghosts[`W${i.key}`]);return}this.endless(t,An.includes(t)?e.levelDiff:null,Math.random()*2**31|0,e.equipped.env,null)}endless(e,t,i,n,r){let a=this.save.data,o={...Ni[e]};this.level=null,e==="daily"?this.daily().mod.apply(o):e==="weekly"?this.weekly().mod.apply(o):wa(Sa(ba(o,t||"medium"),a.up),a.equipped.craft),this.run(o,i,n,{kind:e==="daily"||e==="weekly"?e:"endless",id:e,diff:o.diff||null,seed:i,world:n,key:e==="daily"?Rn():e==="weekly"?$n():null},r)}playLevel(e,t=this.save.data.levelDiff,i){this.level={i:e,diff:t},this.ui.lastLevel=e,this.run(wa(Sa(pu(e,t),this.save.data.up),this.save.data.equipped.craft),_u(e),gt[e].world,{kind:"level",id:"level",i:e,diff:t},i??this.save.data.ghosts[`L${e}.${t}`])}remix(e=this.save.data.remix.rank||0,t=Math.random()*2**31>>>0){let i=this.save.data,n=i.envs.filter(a=>mt[a]),r=wa(Sa(vu(e,t,i.levelDiff,n.length>=3?n:pn),i.up),i.equipped.craft);this.level=null,this.run(r,t,r.course.world,{kind:"remix",id:"remix",rank:e,seed:t,diff:i.levelDiff})}restart(){let e=this.info;if(e?.kind==="remix"){this.remix();return}this.level?this.playLevel(this.level.i,this.level.diff,e?.raced):e?.raced&&e.kind==="endless"?this.endless(e.id,e.diff,e.seed,e.world,e.raced):this.play()}rematch(){let e=this.info,t=this.lastGhost;!e||!t||(e.kind==="level"?this.playLevel(e.i,e.diff,t):e.kind==="endless"?this.endless(e.id,e.diff,e.seed,e.world,t):this.play())}run(e,t,i,n={},r=null){this.info={...n,raced:r||null},this.rec=new nc,this.ghost=r&&this.save.data.settings.ghosts!==!1?sp(r):null,this.gs={},this.ghost&&this.view.ghost.setCraft(r.craft||"vector"),this.view.ghostState=null,this.hud.ghost(null),this.medalN=0,this.save.data.settings.clips!==!1?this.clips.begin():this.clips.end();let a=this.save.data,o=e.id,l=this.level;this.sim=new Rr(e,t,i),this.audio.music&&(this.audio.music.boss=!1),this.bot=null,this.state="play",this.ui.show(null),document.body.classList.add("racing");let c=l?this.prog.levelBest(l.i,l.diff):this.prog.bestFor(ps(o,e.diff));if(this.best=c.score,this.beaten=!1,this.earned=[],this.checkT=0,this.tickN=11,this.slowT=0,this.lastHint=null,this.env=i,a.envs.includes(i)||a.envs.push(i),this.gateNear=0,this.view.reset(),this.view.env.set(this.env),this.view.env.floor.u.uPB.value=c.dist>60?c.dist:-1,this.hud.reset(this.sim,c.score),this.hud.update(this.sim,1),this.hudOn(!0),this.input.attach(this.sim),a.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}if(this.view.fx.punch=1.6,this.view.flash(this.view.env.target.a,.25),this.view.shake(.35),this.audio.ready){let u=this.audio.music;u.setSong(this.env),u.muffle(!1),u.start(e.zen?"zen":"game"),this.audio.launch()}let h=this.ghost?`Race your ghost: ${Pe(r.score)}`:"";if(o==="remix"){let u=e.course;this.hud.banner(`REMIX  RANK ${e.rank+1}`,`${u.route.map(d=>mt[d].name).join("  >  ")}${u.boss!=null?"  /  BOSS":""}`);return}l?this.hud.banner(gt[l.i].name,`LEVEL ${l.i+1}  ${hi[l.diff].name}  ${h||gt[l.i].intro}`):o==="daily"?this.hud.banner(this.daily().name,h||this.daily().desc):o==="weekly"?this.hud.banner("WEEKLY GAUNTLET",h||`${this.weekly().mod.name}: ${this.weekly().desc}`):this.hud.banner(e.name,`${e.diff?`${hi[e.diff].name}  `:""}${h||(c.score?`Beat ${Pe(c.score)}`:"")}`)}pause(){this.state==="play"&&(this.state="pause",this.clips.hold(!0),this.input.clear(),this.input.sim=null,this.ui.show("pause",{zen:this.sim.mode.zen}),document.body.classList.remove("racing"),document.exitPointerLock?.(),this.audio.ready&&this.audio.music.muffle(!0))}resume(){if(this.state==="pause"){if(this.state="play",this.clips.hold(!1),this.ui.show(null),this.input.attach(this.sim),document.body.classList.add("racing"),this.slow(.6,.35),this.save.data.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}this.audio.ready&&this.audio.music.muffle(!1)}}async saveClip(){if(!this.clips.on){this.hud.toast("CLIPS ARE OFF",this.clips.supported?"Turn them on in Settings, under Replays":"This browser cannot record video");return}let e=await this.clips.save();e&&(this.hud.toast("CLIP SAVED",`The last ${e} seconds, in your downloads folder`),this.audio.ready&&this.audio.unlock())}photo(){this.state==="play"&&this.pause(),this.state==="pause"&&(this.state="photo",this.hudOn(!1),this.view.photo={yaw:.35,pitch:.22,dist:6.5,fov:50,roll:0,filter:this.view.post.u.uFilter.value},this.ui.show("photo"))}photoExit(){this.ui.root.classList.remove("hidden"),this.view.photo=null,this.view.post.u.uFilter.value=0,this.hudOn(!0),this.state="pause",this.ui.show("pause",{zen:this.sim.mode.zen})}photoFilter(e){let t=this.view.photo;t.filter=(t.filter+e+lp.length)%lp.length,this.view.post.u.uFilter.value=t.filter,this.ui.refresh()}async photoSave(){let e=await this.view.snap();e&&(Ql(e,`overdrive-photo-${jl()}.png`),this.ui.photoSaved(),this.audio.ready&&this.audio.unlock())}photoKey(e,t){let i=this.view.photo,n=!t?.type;if(e==="Enter"||e==="Space"||e==="NumpadEnter")return this.photoSave(),!0;if(e==="KeyF")return this.photoFilter(1),!0;if(e==="KeyH")return this.ui.root.classList.toggle("hidden"),!0;if(n){let r={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e];r&&(i.yaw+=r[0],i.pitch=Math.max(-.12,Math.min(1.45,i.pitch+r[1])))}return!0}photoTick(e){let t=this.view.photo,i=this.input.held,n=r=>r.some(a=>i.has(a))?e:0;t.yaw+=(n(["KeyA","ArrowLeft"])-n(["KeyD","ArrowRight"]))*1.6,t.pitch=Math.max(-.12,Math.min(1.45,t.pitch+(n(["KeyW","ArrowUp"])-n(["KeyS","ArrowDown"]))*1.1)),t.dist=Math.max(1.6,Math.min(40,t.dist*Math.exp((n(["KeyE"])-n(["KeyQ"]))*1.4))),t.roll+=(n(["KeyX"])-n(["KeyZ"]))*.8,t.fov=Math.max(20,Math.min(100,t.fov+(n(["KeyV"])-n(["KeyC"]))*30))}ghostResult(){let e=this.ghost,t=this.sim;if(!e)return null;let i=e.meta;if(t.mode.length){let r=t.finished&&(!i.finished||t.time<i.time);return{won:r,text:t.finished&&i.finished?`${r?"You beat":"Lost to"} your ghost by ${Math.abs(t.time-i.time).toFixed(2)} s`:r?"Your ghost never made the finish":"Your ghost made it further"}}if(t.mode.limit){let r=t.score>i.score;return{won:r,text:`${r?"You beat":"Lost to"} your ghost by ${Pe(Math.abs(t.score-i.score))} points`}}let n=t.dist>e.finalDist;return{won:n,text:`${n?"You outlasted":"Your ghost outlasted"} ${n?"your ghost":"you"} by ${Pe(Math.abs(t.dist-e.finalDist))} m`}}keepGhost(e,t){let i=this.info,n=this.sim,r=this.save.data;if(!i?.kind||i.kind==="remix"||n.mode.zen){this.lastGhost=null;return}let a={v:1,kind:i.kind,id:i.id,diff:i.diff,seed:i.seed,world:i.world,i:i.i,key:i.key,craft:r.equipped.craft,score:e.score,dist:Math.floor(n.dist),time:+n.time.toFixed(2),finished:n.finished||t==="TIME UP"},o=this.lastGhost=np(a,this.rec),l=i.kind==="level"?n.finished?`L${i.i}.${i.diff}`:null:i.kind==="daily"?`D${i.key}`:i.kind==="weekly"?`W${i.key}`:`E${i.id}.${i.diff||"medium"}`;l&&(!r.ghosts[l]||e.score>r.ghosts[l].score)&&(r.ghosts[l]=o);for(let c of Object.keys(r.ghosts))(c[0]==="D"&&c!==`D${Rn()}`||c[0]==="W"&&c!==`W${$n()}`)&&delete r.ghosts[c]}async shareGhost(){let e=this.lastGhost;if(!e)return;let t="",i=!1;try{t=await ap(e),await navigator.clipboard.writeText(t),i=!0}catch{}this.ui.showCode(t,i)}async raceCode(e){try{this.raceGhost(await op(e))}catch(t){this.ui.codeError(t.message)}}raceGhost(e){if(!e)return;let t=this.save.data;if(e.kind==="level"){if(!gt[e.i]||!hi[e.diff]){this.ui.codeError("That level is not in this version of the game");return}this.playLevel(e.i,e.diff,e);return}if(e.kind==="daily"){if(e.key!==Rn()){this.ui.codeError(`That ghost raced the Daily of ${e.key}. Daily courses change every day`);return}t.mode="daily",this.endless("daily",null,this.daily().seed,t.equipped.env,e);return}if(e.kind==="weekly"){if(e.key!==$n()){this.ui.codeError(`That ghost raced the Weekly Gauntlet of ${e.key}. It changes every week`);return}this.endless("weekly",null,this.weekly().seed,this.weekly().world,e);return}if(!Ni[e.id]||!mt[e.world]){this.ui.codeError("That code is from a mode this version does not have");return}this.endless(e.id,e.diff,e.seed>>>0,e.world,e)}slow(e,t){this.slowmo=e,this.slowT=this.slowDur=t}trigger(){this.state==="play"&&!this.sim.overdrive()&&this.sim.od<=0&&this.hud.bump("odl")}finish(e){let t=this.sim,i=this.prog.snapshot(t,this.env,!0),n=this.ghostResult();i.ghostBeat=!!n?.won;let r=null;if(t.mode.id==="remix"){let h=this.save.data,u=t.mode.rank,d=t.finished;r={rank:u,ok:d,len:t.mode.length,bonus:d?100*(u+1):0},h.remix={rank:d?u+1:0,best:Math.max(h.remix.best||0,d?u+1:0)},i.remixStreak=d?u+1:0,i.diff=t.mode.diff}let a=this.prog.check(i);this.earned.push(...a);let o=this.level?this.prog.commitLevel(i,this.level,t):null,l=o?{isBest:o.isBest,previous:o.previous}:this.prog.commit(i);o&&this.earned.push(...this.prog.check({...i,orbs:0}));let c=bu(i)+(o?o.bonus:0)+(l.medalFlux||0)+(r?.bonus||0);this.save.data.flux+=c,this.keepGhost(i,e),this.save.write(),this.result={run:i,res:l,unlocked:this.earned,next:this.prog.next(i),cause:e,flux:c,level:o,vs:n,remix:r,info:this.info},this.input.attach(null),this.state="dying",this.dyingT=this.sim.over||e==="RUN COMPLETE"?.3:.5,document.exitPointerLock?.()}showOver(){if(this.state="over",this.hudOn(!1),document.body.classList.remove("racing"),this.ui.show("over",this.result),this.ui.animateOver(),this.audio.ready){let e=this.audio.music;e.start("menu"),e.muffle(!1),this.result.res.isBest?this.audio.best():this.result.unlocked.length&&this.audio.unlock()}}buy(e){let t=this.save.data,i=t.up[e]|0,n=Ma[i];return i>=5||t.flux<n?(this.audio.back(),!1):(t.flux-=n,t.up[e]=i+1,this.save.write(),this.audio.unlock(),this.ui.refresh(),!0)}songOpen(e){return e==="meridian"||this.save.data.envs.includes(e)}jukebox(){let e=this.save.data.equipped.env;this.juke={id:null,boss:!1,all:!0},this.attract(),this.go("jukebox"),this.jukePlay(this.songOpen(e)?e:"meridian")}jukePlay(e){if(this.songOpen(e)){if(this.juke.id=e,this.view.env.set(e),this.audio.ready){let t=this.audio.music;t.setSong(e),t.boss=this.juke.boss,t.muffle(!1),t.start("game")}this.ui.refresh()}}jukeNext(){let e=pn.filter(i=>this.songOpen(i)),t=e.indexOf(this.juke.id);this.jukePlay(e[(t+1)%e.length])}jukeTick(){let e=this.audio.ready&&this.audio.music;if(!(!e||!this.juke?.id)){if(e.song!==null&&e.step>=Ua){if(this.juke.all){this.jukeNext();return}e.step=0}this.ui.jukeTick(e.step/Ua,e.step*15/e.tempo,Ua*15/e.tempo,e.pulse())}}quit(){this.save.write(),this.go("bye"),this.audio.music?.stop(.4),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),setTimeout(()=>window.close(),250)}showroom(){let e=this.sim;e.mode={...e.mode,zen:!0},e.grace=1e9,e.odTier=this.save.data.up.core|0,this.bot={update(){}},this.demoT=0}showcase(e){let t=this.sim,i=(this.demoT||0)+e,n=(a,o=0)=>Math.floor((i+o)/a)!==Math.floor((i+o-e)/a);this.demoT=i;for(let a of t.gen.obstacles)a.dead=!0;for(let a of t.gen.orbs)a.got=!0;for(let a of t.gen.pows)a.got=!0;t.setMouse(Math.sin(i*.5)*.32),t.grace=1e9,n(7.5,3)&&t.jump();let r=this.ui.cat;r==="od"&&n(8,6)&&t.od<=0&&this.preview("od",!0),r==="fx"&&n(2.2)&&this.preview("fx",!0)}preview(e,t){if(this.state!=="garage")return;let i=this.sim.p,n=this.view;if(e==="od"&&(this.sim.energy=100,this.sim.od=0,this.sim.overdrive(),this.sim.od=3.4),e==="fx")for(let r=0;r<3;r++)setTimeout(()=>n.on({type:"orb",prism:!0,o:{px:i.x+(r-1)*1.1,py:1.2}},this.sim),r*130)}key(e,t){let i=this.state;return e==="F11"?!0:i==="photo"?e==="Escape"?(this.ui.root.classList.remove("hidden"),this.photoExit(),!0):this.photoKey(e,t):e==="KeyP"&&i==="play"?(this.photo(),!0):e==="Escape"?(i==="play"?this.pause():i==="pause"?this.resume():i==="over"?this.level?this.ui.act("levelsOpen"):this.menu():["garage","stats","settings","bye","levels","upgrades","jukebox","ghosts"].includes(i)&&(this.audio.back(),this.goBack()),!0):e==="KeyR"&&["over","dying","pause"].includes(i)?(this.restart(),!0):e==="KeyG"&&i==="over"&&this.lastGhost?(this.rematch(),!0):e==="KeyC"&&["play","pause","dying","over"].includes(i)?(this.saveClip(),i!=="play"):i==="play"?!1:i==="dying"?!0:this.ui.key(e)}events(){let e=this.sim,t=this.state==="play",i=this.audio,n=this.hud,r=this.view;for(let a of e.events){if(!t&&a.type==="portal")continue;if(!t&&this.bot){["orb","smash","overdrive","odend","jump","land","blast"].includes(a.type)&&(i.ready&&a.type==="overdrive"&&i.overdrive(a.tier),i.ready&&a.type==="blast"&&i.blast(a.nova),r.on(a,e));continue}r.on(a,e);let o=innerWidth*Math.max(.12,Math.min(.88,r.scr(0))),l=innerHeight*(1-r.scr(1))-innerHeight*.13,c=Math.max(-.8,Math.min(.8,e.p.x/6));if(i.ready)switch(a.type){case"orb":i.orb(a.streak,a.prism,c);break;case"near":i.near(a.streak,a.side);break;case"mult":i.mult(a.up,a.mult);break;case"overdrive":i.overdrive(a.tier);break;case"blast":i.blast(a.nova);break;case"odend":i.odend();break;case"ready":i.ready_();break;case"smash":i.smash(a.n,c);break;case"warn":i.warn(a.o.type==="mover"||a.o.type==="crusher"?"mover":a.o.type==="popup"||a.o.type==="drop"?"popup":"shift",Math.max(-.9,Math.min(.9,a.x/5)));break;case"jump":i.jump();break;case"land":i.land();break;case"slide":i.slide();break;case"lane":i.lane(a.dir);break;case"scrape":i.scrape(a.side*-.7);break;case"hit":i.collide();break;case"ghost":i.ghost();break;case"death":i.death();break;case"shield":i.shield();break;case"perfect":i.perfect();break;case"event":i.sector();break;case"stretch":i.sector(),i.perfect();break;case"eventEnd":a.ok&&i.unlock();break;case"pad":i.pad();break;case"power":i.power(a.kind);break;case"bubble":i.bubble();break;case"powerEnd":i.powerEnd();break;case"bossIn":i.bossIn(),i.music.boss=!0;break;case"finish":i.music.boss=!1;break;case"strike":i.strike();break;case"bossDown":i.bossDown(),i.music.boss=!1;break;case"bossEscape":i.odend(),i.music.boss=!1;break;case"portal":i.portal(),i.music.travel(a.world);break}switch(a.type){case"orb":a.prism&&n.pop("PRISM",`+${Pe(a.pts)}`,o,l,"prism");break;case"near":n.pop(a.streak>1?`NEAR MISS x${a.streak}`:"NEAR MISS",`+${Pe(a.pts)}`,o+a.side*innerWidth*.06,l,"near");break;case"mult":a.up&&n.bump("mult");break;case"ready":e.mode.zen||n.pop("OVERDRIVE READY",this.input.pad?"PRESS X":"PRESS E",innerWidth/2,innerHeight*.62,"odready"),this.input.rumble(.4,140);break;case"perfect":n.pop("PERFECT",`+${Pe(a.pts)}`,innerWidth/2,innerHeight*(n.bannerOn()?.44:.3),"perfect");break;case"bossIn":n.banner("WARNING",`${a.boss.name} APPROACHING`,"boss","#ff3b5c");break;case"strike":n.struck();break;case"bossDown":{let h=this.save.data;h.bossKinds=[...new Set([...h.bossKinds||[],a.boss.kind])]}n.banner(`${a.boss.name} DOWN`,`+${Pe(a.pts)}`,"event","#ffd45c");break;case"bossEscape":n.banner("IT GOT AWAY",`${a.boss.max-a.boss.hp} of ${a.boss.max} hits`,"");break;case"event":n.banner(sc[a.name][0],sc[a.name][1],"event","#ffd45c");break;case"stretch":n.banner("FINAL STRETCH","Double score to the line","event","#ffd45c");break;case"eventEnd":n.banner(a.ok?`${sc[a.name][0]} CLEAR`:`${sc[a.name][0]} OVER`,a.ok?`+${Pe(a.pts)}  ${a.got} of ${a.of}`:`${a.got} of ${a.of}`,a.ok?"event":"",a.ok?"#ffd45c":"");break;case"pad":n.bump("mult");break;case"power":n.pop(ui[a.kind].name,ui[a.kind].desc,innerWidth/2,innerHeight*(n.bannerOn()?.5:.36),"power",ui[a.kind].tint);break;case"bubble":n.pop("BARRIER BROKEN","Combo saved",innerWidth/2,innerHeight*.36,"power",ui.barrier.tint);break;case"overdrive":n.banner("OVERDRIVE",`LV${a.tier+1} ${qn[a.tier].name}`,"od"),this.slow(.2,.4);break;case"blast":a.nova?n.banner("HYPERNOVA",a.n?`${a.n} SMASHED`:"","od"):a.n&&n.pop("SHOCKWAVE",`${a.n} cleared`,innerWidth/2,innerHeight*.3,"power","#ff5fd2");break;case"odend":a.smashed>3&&n.banner(`${a.smashed} SMASHED`,"OVERDRIVE complete","good");break;case"smash":a.pts&&!a.blast&&n.pop(`SMASH ${a.n}`,`+${Pe(a.pts)}`,o+(Math.random()-.5)*160,l-20,"smash small");break;case"hit":n.pop(a.penalty?`-${a.penalty} SECONDS`:"SHIELD DOWN",a.lost>5?`${a.lost} combo lost`:"",innerWidth/2,innerHeight*.36,"bad");break;case"portal":this.enterWorld(a);break;case"shield":n.pop("SHIELD RESTORED","",innerWidth/2,innerHeight*.4,"small");break;case"death":this.slow(.4,.3),this.finish("CRASHED");break;case"timeup":i.ready&&(i.music.stop(.6),i.sector()),this.finish("TIME UP"),this.coast();break;case"finish":i.ready&&(i.perfect(),i.portal()),n.banner("FINISH","","world",mt[e.world].tint),this.finish("LEVEL COMPLETE"),this.coast();break}switch(a.type){case"hit":this.input.rumble(.7,220);break;case"death":this.input.rumble(1,450);break;case"overdrive":this.input.rumble(.45,350);break;case"near":this.input.rumble(.18,70);break;case"pad":this.input.rumble(.3,90);break;case"power":this.input.rumble(.35,120);break;case"bubble":this.input.rumble(.6,200);break;case"strike":this.input.rumble(.5,120);break;case"bossDown":this.input.rumble(1,600);break;case"portal":case"finish":this.input.rumble(.4,220);break;case"scrape":this.input.rumble(.14,60);break}}e.events.length=0}enterWorld(e){let t=mt[e.world],i=this.save.data,n=!i.envs.includes(t.id);this.env=t.id,this.hud.banner(t.name,`${t.genre}  +${Pe(e.pts)}`,"world",t.tint),this.hud.gate(null),n&&(i.envs.push(t.id),this.save.write(),this.prog.viaPortal("env",t.id)&&this.hud.toast("NEW WORLD",`${t.name} unlocked as a start`))}gate(){let e=this.sim,t=e.portal.s-e.dist,i=t<e.speed*3;if(e.portal.finish||e.portal.leg){this.hud.gate(null);return}this.hud.gate(i?e.portal.worlds.map(n=>mt[n]):null,e.portalSide),t<e.speed*1.1&&this.gateNear!==e.sector&&(this.gateNear=e.sector,this.audio.ready&&this.audio.approach())}coast(){let e=this.sim;e.over=!1,e.mode={...e.mode,zen:!0,limit:0},e.grace=1e9,e.od=0,this.bot=new Gs}hints(){if(this.save.data.totals.runs>=3)return;let e=this.sim,t=e.gen.path.find(r=>r.end>e.dist),i=t?(t.s+t.end)/2-e.dist:1e9,n=null;e.energy>=100&&e.od<=0?n={key:"E",text:"OVERDRIVE"}:t&&e.od<=0&&i<e.speed*.95&&(t.action===Oi&&e.p.ground&&i>e.speed*.12?n={key:"SPACE",text:"JUMP"}:t.action===Yn&&e.p.slide<=0?n={key:"SHIFT",text:"SLIDE"}:!t.action&&t.lane!==e.p.lane&&e.gen.obstacles.some(r=>Math.abs(r.s-t.s)<1&&Math.abs(r.x-e.p.x)<r.hw)&&(n=t.lane<e.p.lane?{key:"A",text:"LEFT"}:{key:"D",text:"RIGHT"})),this.hud.hint(n)}loop(e){requestAnimationFrame(i=>this.loop(i));let t=Math.min(.05,Math.max(5e-4,(e-this.last)/1e3));this.perf(e-this.last),this.last=e,this.frame(t)}frame(e){this.input.poll(e);let t=this.sim,i=this.state,n=1;if(this.slowT>0){this.slowT-=e;let f=Math.max(0,this.slowT/this.slowDur);n=this.slowmo+(1-this.slowmo)*(1-Math.min(1,f*1.6))**2}let r=i==="pause"||i==="photo"||i==="settings"&&this.back==="pause"?0:e*n;i==="photo"&&this.photoTick(e),r>0&&(this.bot?this.bot.update(t):i==="play"&&this.input.update(e),t.alive?t.update(r):(t.speed*=Math.exp(-r*1.6),t.dist+=t.speed*r,t.gen.ensure(t.dist+340),t.gen.prune(t.dist-16)),cp.includes(i)&&t.od<=0&&t.dist>6e4&&(this.attract(),i==="garage"&&this.showroom())),this.events(),this.state==="play"&&this.live(e),i==="garage"?this.showcase(e):this.demoT=0,i==="jukebox"&&this.jukeTick(),this.state==="dying"&&(this.dyingT-=e)<=0&&this.showOver();let a=this.state==="play",o=Math.min(1,Math.max(0,(t.speed-40)/75)),l=t.mode.heat||0,c=a?t.stretch?1:Math.min(1,t.dist/5200+(t.mult-1)*.055+.04+l*.35+(t.hyper||t.surge?.25:0)):.1,h=this.state==="jukebox";this.audio.update({running:a||this.state==="dying",speed:a?o:h?.55:.1,od:h?0:t.odBlend,intensity:h?.88:c});let u=this.audio.ready&&this.audio.music.on?this.audio.music.pulse():0,d=["play","pause","photo","dying","over"].includes(this.state)||this.state==="settings"&&this.back==="pause"?"game":this.state==="garage"?"garage":"menu";this.view.update(r,e,t,{mode:d,beat:u,intensity:c}),this.view.render(),this.clips?.frame(e)}live(e){let t=this.sim;if(this.hud.update(t,e),this.hints(),this.gate(),this.rec?.tick(t),this.ghost){let i=this.ghost.at(t.time,this.gs);i.final=this.ghost.finalDist,i.finished=this.ghost.meta.finished,this.view.ghostState=i,this.hud.ghost(i,t)}if(t.mode.id==="weekly"&&this.medalN<3&&t.dist>=fs[this.medalN]){let i=this.medalN++;this.hud.banner(Sr[i],`${Pe(fs[i])} m  +${Pe(Fs[i])} FLUX once this week`,"event",["#e09a5a","#d8e2f0","#ffd45c"][i]),this.audio.ready&&this.audio.unlock()}if(!this.beaten&&this.best>0&&t.score>this.best&&(this.beaten=!0,this.hud.cls(En("hud"),"record",!0),this.hud.txt("best","NEW RECORD"),this.hud.banner("NEW RECORD",`Old best ${Pe(this.best)}`,"rec"),this.view.on({type:"best"},t),this.audio.ready&&this.audio.best()),t.mode.limit){let i=Math.ceil(t.timeLeft);i<=10&&i<this.tickN&&(this.tickN=i,this.audio.ready&&i&&this.audio.tick(i>3))}if((this.checkT+=e)>.4){this.checkT=0;for(let i of this.prog.check(this.prog.snapshot(t,this.env)))this.earned.push(i),this.hud.toast(i.name,i.reward?`Unlocked ${Ci[i.reward[0]].items[i.reward[1]][0]}`:i.desc),this.audio.ready&&this.audio.unlock()}}perf(e){if(document.hidden||e>250){this.frames.length=0;return}if(this.frames.push(e),this.frames.length<90)return;let t=this.frames.reduce((r,a)=>r+a)/this.frames.length;this.frames.length=0;let i=this.save.data.settings,n=this.view;i.fps&&(En("fps").textContent=`${Math.round(1e3/t)} FPS  ${Math.round(n.scale*100)}%`),i.dynamic&&(t>19.5&&n.scale>.5?(n.setScale(Math.max(.5,n.scale*.85)),this.good=0):t<17.2&&n.scale<1&&++this.good>8&&this.scaleUps<2&&(this.scaleUps++,this.good=0,n.setScale(Math.min(1,n.scale/.85))))}};try{let s=new tu;location.search.includes("debug")&&(window.game=s,window.Bot=Gs,window.AudioRig=ga)}catch(s){console.error(s),En("fail").style.display="grid",En("boot").remove()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
