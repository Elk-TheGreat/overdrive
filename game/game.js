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
(()=>{var Ae=s=>(s-2)*2.2;var ae={halfW:.5,halfLen:.7,height:1,slideHeight:.5,jumpHeight:2.4,jumpTime:.62,slideTime:.58,laneSharpness:27,mouseSharpness:32,jumpBuffer:.2,edgeGrace:.34};ae.gravity=8*ae.jumpHeight/ae.jumpTime**2;ae.jumpVel=4*ae.jumpHeight/ae.jumpTime;var Il=340,yi={metre:2,orb:50,prism:600,near:250,smash:200,perfect:1500,portal:1e3,discover:2500,pad:300,event:3e3,strike:800,boss:25e3},kn={orb:1.5,prism:15,near:6,perfect:12,dodge:.6},ns=[0,12,30,60,105,170,260,380],hr=4,Hi={time:6,maxTime:11,speed:1.42,orbExtend:.05,smashExtend:.14,grace:1.3,orbValue:3},Ji={classic:{id:"classic",name:"CLASSIC",tag:"Endless. Faster every second.",v0:44,vMax:108,vLen:4600,diffOffset:0,diffLen:4600,startEnergy:50,shield:1,regen:16,lethal:!0},time:{id:"time",name:"TIME ATTACK",tag:"75 seconds. Every hit costs five.",v0:56,vMax:108,vLen:4200,diffOffset:500,diffLen:4600,startEnergy:60,shield:0,regen:0,lethal:!1,limit:75,hitPenalty:5},zen:{id:"zen",name:"ZEN",tag:"Nothing can stop you. Just flow.",v0:46,vMax:60,vLen:6e3,diffOffset:0,diffLen:3e4,gapScale:1.45,zen:!0,startEnergy:40,shield:0,regen:0,lethal:!1},daily:{id:"daily",name:"DAILY CHALLENGE",tag:"One course a day, the same for everyone.",v0:50,vMax:108,vLen:4300,diffOffset:350,diffLen:4400,startEnergy:50,shield:1,regen:0,lethal:!0}},Ll=["classic","time","zen","daily"],Dl=[{id:"surge",name:"SURGE",desc:"Everything runs 10% faster",apply:s=>{s.v0*=1.1,s.vMax*=1.08}},{id:"reactor",name:"REACTOR",desc:"Energy charges twice as fast",apply:s=>{s.energyMul=2}},{id:"swarm",name:"SWARM",desc:"Starts deep in the difficulty curve",apply:s=>{s.diffOffset=1600}},{id:"glass",name:"GLASS",desc:"No shield. Near misses pay double",apply:s=>{s.shield=0,s.nearMul=2}},{id:"static",name:"STATIC",desc:"Moving hazards from the first second",apply:s=>{s.early=!0,s.diffOffset=900}}],Gi={easy:{id:"easy",name:"EASY",tag:"Slower, roomier, three shields that recharge.",speed:.86,gap:1.22,diff:-500,shield:3,regen:9},medium:{id:"medium",name:"MEDIUM",tag:"The course as designed. One shield.",speed:1,gap:1,diff:0,shield:1,regen:16},hard:{id:"hard",name:"HARD",tag:"Faster and denser. No shield.",speed:1.12,gap:.92,diff:1300,shield:0,regen:0}},bn=["easy","medium","hard"],he=(s,t,e,i,n,r,a=null)=>({name:s,world:t,len:e,at:i,phrases:n,intro:r,boss:a}),Re=[he("FIRST LIGHT","meridian",1300,0,["scatter","hurdles","ducks"],"Go around magenta, jump cyan, slide under violet"),he("LOW TIDE","coast",1500,150,["scatter","hurdles","ducks","pits","weave"],"New: pits. Jump the cyan-rimmed gaps"),he("UNDERTOW","reef",1700,300,["scatter","weave","movers","corridor","pits"],"Movers drift, then lock into their lane"),he("SANDSTORM","dune",1900,500,["scatter","popups","needle","pits","hurdles"],"Pop-ups rise from the road. Read the floor"),he("WHITEOUT","frost",2100,700,["weave","shifters","slalom","drops","ducks"],"New: drops. Blocks fall from the sky"),he("SUGAR CRASH","candy",2600,900,["mixed","crushers","scatter","hurdles","popups"],"Boss: the Warden. Grab the gold cores to strike",0),he("NIGHT SHIFT","haunt",2500,1100,["drops","squeeze","popups","corridor","shifters"],"The road closes in. Keep calm"),he("MELTDOWN","caldera",2700,1400,["pits","crushers","needle","movers","mixed"],"Everything moves. Trust the telegraphs"),he("OVERGROWN","canopy",2900,1700,["slalom","drops","weave","corridor","crushers","pits"],"Long weaves through the jungle"),he("CORE BREACH","hexcore",3100,2e3,["movers","shifters","needle","squeeze","crushers","popups"],"Tight gaps at speed"),he("REFRACTION","prism",3400,2400,["mixed","slalom","drops","pits","shifters","gauntlet"],"Every hazard, mixed"),he("THE LINE","blackline",3800,2900,["gauntlet","needle","crushers","drops","pits","squeeze","movers"],"Boss: the Juggernaut. The end of circuit one",1),he("SKY HIGH","cloud",3e3,1800,["weave","pits","drops","slalom","hurdles","lasers"],"New: laser sweeps. Jump the cyan beams"),he("LOW GRAVITY","lunar",3200,2e3,["hurdles","pits","shifters","needle","lasers","rollers"],"New: rollers rush in at double speed"),he("PETAL STORM","sakura",3300,2200,["slalom","ducks","popups","corridor","pendulums","drops"],"New: wrecking balls swing, then hang still. Boss: the Manta",3),he("SCRAP HEAP","rust",3400,2400,["crushers","squeeze","rollers","drops","pendulums","pits"],"The yard closes in from both sides"),he("NEON RERUN","meridian",3500,2600,["needle","scatter","movers","shifters","gauntlet"],"Back where it started. Faster"),he("RIPTIDE","coast",3500,2700,["weave","pits","crushers","slalom","popups","hurdles","rollers"],"Boss: the Hydra rises from the surf",2),he("ABYSS","reef",3600,2800,["movers","squeeze","corridor","drops","needle"],"Deep water, tight walls"),he("MIRAGE","dune",3600,2900,["popups","shifters","pits","lasers","crushers","rollers"],"Nothing stays where it was"),he("AVALANCHE","frost",3700,3e3,["drops","slalom","ducks","needle","pendulums","gauntlet"],"The sky keeps falling. Boss: the Serpent",5),he("DEAD OF NIGHT","haunt",3800,3100,["squeeze","shifters","popups","corridor","movers","drops"],"Read every telegraph"),he("ERUPTION","caldera",4e3,3300,["gauntlet","crushers","pits","rollers","lasers","drops"],"Everything at once, at full heat"),he("LIGHTSPEED","blackline",4400,3600,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums"],"Boss: the Colossus. The end of circuit two",4),he("STORMCHASER","storm",3600,3e3,["lasers","drops","weave","needle","rollers","pits"],"Lightning drops blocks from the sky"),he("GOLDEN PLAINS","savanna",3700,3100,["rollers","hurdles","slalom","pendulums","popups","corridor"],"The herd is running. Rollers everywhere"),he("MALL RAT","vapor",3800,3200,["shifters","popups","mixed","squeeze","lasers","ducks"],"Nothing in the mall stays put"),he("BOG BLAST","swamp",3900,3300,["pits","movers","crushers","drops","weave","pendulums"],"Boss: the Hydra rises from the bayou",2),he("SUPERCELL","storm",4200,3500,["gauntlet","lasers","drops","rollers","squeeze","needle","shifters"],"The storm at full strength"),he("LAST RESORT","vapor",4600,3800,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums","rollers"],"Boss: the Juggernaut. The final run",1)],uf=s=>s/(Re.length-1),df=[["rush",0],["boost",1],["surge",2],["corkscrew",3],["hyper",6],["stampede",9]];function Ih(s,t){let e=Re[s],i=Gi[t],n=uf(s),r=s<24?s:23+(s-23)*.4;return{id:"level",name:`LEVEL ${s+1}`,level:s,diff:t,length:e.len,phrases:e.phrases,boss:e.boss,heat:n,events:df.filter(([,a])=>s>=a).map(([a])=>a),eventGap:760-330*n,v0:(44+r*1.6)*i.speed,vMax:(68+r*3.4)*i.speed,vLen:2600,diffOffset:Math.max(0,e.at+i.diff),diffLen:4600,gapScale:i.gap,startEnergy:40,shield:i.shield,regen:i.regen,lethal:!0}}var cr={easy:{speed:.86,top:.88,gap:1.2,len:1.35,shield:3,regen:9,penalty:3,flux:.75},medium:{speed:1,top:1,gap:1,len:1,shield:1,regen:16,penalty:5,flux:1},hard:{speed:1.1,top:1.08,gap:.92,len:.8,shield:0,regen:0,penalty:8,flux:1.4,offset:900}},ss=["classic","time"];function ea(s,t="medium"){if(!ss.includes(s.id)||!cr[t])return s;let e=cr[t];return s.diff=t,s.v0*=e.speed,s.vMax*=e.top,s.gapScale=(s.gapScale||1)*e.gap,s.diffLen*=e.len,s.diffOffset+=e.offset||0,s.lethal?(s.shield=e.shield,s.regen=e.regen):s.hitPenalty&&(s.hitPenalty=e.penalty,s.tag=`${s.limit} seconds. Every hit costs ${e.penalty}.`),s}var rs=(s,t)=>ss.includes(s)&&t&&t!=="medium"?`${s}.${t}`:s,Lh=.7,Dh=s=>7700+s*131,Bn=[{name:"IGNITION",adds:"Warp tunnel, hex gates and an energy aura"},{name:"ARC",adds:"Lightning crackles around your craft; every smash adds extra combo"},{name:"SHOCKWAVE",adds:"Launching OVERDRIVE blasts away every hazard in the next 45 m"},{name:"HELIX",adds:"Twin light spirals coil through the tunnel; energy is worth double"},{name:"SUPERNOVA",adds:"The tunnel burns in every colour, gates spin; smashes score double"},{name:"HYPERNOVA",adds:"Space twists around you; OVERDRIVE ends in a nova that clears 80 m"}],ia=[250,600,1200,2400,4500],Nh=[{id:"shield",name:"SHIELD CAPACITOR",desc:"Your shield recharges faster",show:s=>`${(16*(1-.08*s)).toFixed(1)} s recharge (Classic)`},{id:"magnet",name:"ORB MAGNET",desc:"Collect energy from further away",show:s=>`+${s*12}% pickup range`},{id:"core",name:"OVERDRIVE CORE",desc:"Every level makes OVERDRIVE longer and wilder",show:s=>`LV${s+1} ${Bn[s].name}, ${(6+s*.5).toFixed(1)} s`,next:s=>Bn[s+1]?.adds},{id:"charge",name:"PRE-CHARGE",desc:"Start every run with more energy",show:s=>`${Math.min(100,50+s*8)}% start (Classic)`},{id:"keeper",name:"COMBO KEEPER",desc:"Your combo waits longer before fading",show:s=>`${(4+s*.35).toFixed(2)} s window`}];function Nl(s,t={}){let e=i=>Math.max(0,Math.min(5,t[i]|0));return s.regen&&(s.regen*=1-.08*e("shield")),s.magnet=1+.12*e("magnet"),s.odTime=Hi.time+.5*e("core"),s.odTier=e("core"),s.odMax=Hi.maxTime+.8*e("core"),s.startEnergy=Math.min(100,s.startEnergy+8*e("charge")),s.comboTime=hr+.35*e("keeper"),s}var Oh=s=>Math.floor((s.score/2500+s.dist/45)*(s.mode==="zen"?.5:1)*(ss.includes(s.mode)?cr[s.diff||"medium"].flux:1)),Ts=(s=new Date)=>s.toISOString().slice(0,10),As=(s,t)=>s.v0+(s.vMax-s.v0)*(1-Math.exp(-t/s.vLen)),Uh=(s,t)=>1-Math.exp(-(t+s.diffOffset)/s.diffLen),as=s=>s*9;function Fh(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var oe=class{constructor(t){this.a=t>>>0}next(){let t=this.a+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}weighted(t){let e=this.next()*t.reduce((i,n)=>i+n[1],0);for(let[i,n]of t)if((e-=n)<=0)return i;return t[t.length-1][0]}};var Bh="overdrive.save.v1",Ol=()=>({settings:{quality:"high",dynamic:!0,bloom:.45,blur:0,shake:.5,flash:.6,fov:66,look:3,crt:!0,retro:!0,fps:!1,fullscreen:location.hash==="#app",master:.8,music:.75,sfx:.85,mouse:!1,sens:1,rumble:!0},equipped:{paint:"stock",env:"meridian",trail:"ion",fx:"sparks",orb:"orb",od:"hyperlight"},mode:"classic",best:{},daily:{},ach:{},seen:[],envs:[],flux:0,up:{},levels:{},levelDiff:"medium",totals:{runs:0,time:0,dist:0,orbs:0,prisms:0,near:0,perfect:0,smashes:0,overdrives:0,hits:0,score:0,maxCombo:0,maxMult:1,maxSpeed:0,bestSmash:0,bestNearStreak:0}}),na=class{constructor(){this.ok=!0;let t=Ol(),e=null;try{e=JSON.parse(localStorage.getItem(Bh))}catch{}if(this.data=t,e&&typeof e=="object")for(let i in t)e[i]===void 0||e[i]===null||(t[i]=Array.isArray(t[i])?Array.isArray(e[i])?e[i]:t[i]:typeof t[i]=="object"?{...t[i],...e[i]}:e[i]);this.migrate(e)}migrate(t){if(t?.settings&&t.settings.look!==3){let e=Ol().settings;for(let i of t.settings.look===2?["blur","look","crt","retro"]:["bloom","blur","shake","flash","fov","look","crt","retro"])this.data.settings[i]=e[i];this.write()}}write(){try{localStorage.setItem(Bh,JSON.stringify(this.data)),this.ok=!0}catch{this.ok=!1}}reset(){let t=this.data.settings;this.data=Ol(),this.data.settings=t,this.write()}};var Ul=["KeyA","ArrowLeft"],Fl=["KeyD","ArrowRight"],ff=["Space","KeyW","ArrowUp"],sa=["ShiftLeft","ShiftRight","KeyS","ArrowDown","ControlLeft"];var ra=class{constructor(){this.held=new Set,this.dir=0,this.rep=0,this.sim=null,this.mouseOn=!1,this.sens=1,this.mx=0,this.onKey=()=>{},this.onOverdrive=()=>{},this.onMouseToggle=()=>{},addEventListener("keydown",t=>this.down(t)),addEventListener("keyup",t=>this.up(t.code)),addEventListener("blur",()=>this.clear()),addEventListener("contextmenu",t=>t.preventDefault()),addEventListener("mousemove",t=>{document.pointerLockElement?this.mx=Math.max(-1,Math.min(1,this.mx+t.movementX/innerWidth*3.2*this.sens)):this.mx=Math.max(-1,Math.min(1,(t.clientX/innerWidth*2-1)*1.7*this.sens)),this.sim&&this.mouseOn&&this.sim.setMouse(this.mx)}),addEventListener("mousedown",t=>{!this.sim||!this.mouseOn||(t.button===0?this.sim.jump():t.button===2?this.sim.slide():this.onOverdrive())}),addEventListener("mouseup",t=>{t.button===2&&this.sim&&this.sim.slideEnd()})}attach(t){this.sim=t,this.clear(),t&&this.mouseOn&&(this.mx=t.p.x/4.4)}clear(){this.held.clear(),this.dir=0,this.sim&&this.sim.slideEnd()}down(t){let e=t.code,i=this.sim;(/^(Arrow|Space|Tab|F1$|F3|Slash|Quote)/.test(e)||i&&e!=="F11"&&e!=="F12"&&!t.altKey)&&t.preventDefault(),!t.repeat&&(this.held.add(e),!this.onKey(e,t)&&i&&(Ul.includes(e)?this.steer(-1):Fl.includes(e)?this.steer(1):ff.includes(e)?i.jump():sa.includes(e)?i.slide():e==="KeyE"||e==="Enter"?this.onOverdrive():e==="KeyM"&&this.onMouseToggle()))}steer(t){this.dir=t,this.rep=.15,this.sim.move(t)}up(t){if(this.held.delete(t),!this.sim)return;sa.includes(t)&&!sa.some(n=>this.held.has(n))&&this.sim.slideEnd();let e=Ul.some(n=>this.held.has(n)),i=Fl.some(n=>this.held.has(n));this.dir<0&&!e?(this.dir=i?1:0,this.rep=.15):this.dir>0&&!i&&(this.dir=e?-1:0,this.rep=.15)}poll(t){let e=[...navigator.getGamepads?.()||[]].find(h=>h&&h.connected)||null;if(this.pad=e,!e){this.padWas=null;return}let i=h=>!!e.buttons[h]?.pressed,n=e.axes[0]||0,r=e.axes[1]||0,a={L:i(14)||n<-.5,R:i(15)||n>.5,U:i(12)||r<-.6,D:i(13)||r>.6,A:i(0),B:i(1),O:i(2)||i(3)||i(5)||i(7),S:i(6),ST:i(9)||i(8)},o=this.padWas||a;this.padWas=a;let l=h=>a[h]&&!o[h];l("ST")&&this.onKey("Escape",{});let c=this.sim;if(c){let h=a.L?-1:a.R?1:0;h!==this.padDir&&(this.padDir=h,h?this.steer(h):Ul.concat(Fl).some(f=>this.held.has(f))||(this.dir=0)),(l("A")||l("U"))&&c.jump();let d=a.B||a.S||a.D,u=o.B||o.S||o.D;d&&!u?c.slide():!d&&u&&!sa.some(f=>this.held.has(f))&&c.slideEnd(),l("O")&&this.onOverdrive()}else{this.padDir=0;let h=a.U?"ArrowUp":a.D?"ArrowDown":a.L?"ArrowLeft":a.R?"ArrowRight":null;h!==this.padNav?(this.padNav=h,this.navT=.38,h&&this.onKey(h,{})):h&&(this.navT-=t)<=0&&(this.navT=.11,this.onKey(h,{})),l("A")&&this.onKey("Enter",{}),l("B")&&this.onKey("Escape",{})}}rumble(t,e){this.rumbleOn&&this.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:e,strongMagnitude:Math.min(1,t),weakMagnitude:Math.min(1,t*1.4)})?.catch?.(()=>{})}update(t){this.sim&&this.dir&&(this.rep-=t)<=0&&(this.rep=.085,this.sim.move(this.dir))}};var Oe=(s,t,e,i,n)=>({id:s,name:t,desc:e,genre:i,tint:n}),Ce=Object.fromEntries([Oe("meridian","MERIDIAN","A midnight city under a dead star","PHONK","#19e3ff"),Oe("coast","SOL COAST","Palms, surf and a sun that never sets","SYNTHWAVE","#ffa24a"),Oe("reef","CORAL DEEP","The road runs along the sea bed","DRUM & BASS","#2fd6c8"),Oe("dune","RED SANDS","Pyramids and ruins under two suns","DESERT TRAP","#e8b25c"),Oe("frost","FROSTLINE","Snowbound pines beneath the peaks","TRANCE","#a9dcff"),Oe("candy","SUGAR RUSH","Lollipops, gumdrops, no brakes","CHIPTUNE","#8dffb0"),Oe("haunt","GRAVE SHIFT","Something is awake in the manor","ELECTRO SWING","#9be36a"),Oe("caldera","CALDERA","Straight through the volcano","METAL","#ff7a2a"),Oe("canopy","LOST CANOPY","Temples, giants and green light","TRIBAL HOUSE","#b6e04a"),Oe("cloud","CLOUDREACH","Islands adrift above the clouds","EUROBEAT","#7fd8ff"),Oe("lunar","TRANQUILITY","A moon base under a full Earth","SPACE DISCO","#c9d4ff"),Oe("sakura","PETAL PASS","Shrines and blossom at dusk","CITY POP","#ff9ec8"),Oe("rust","RUSTWORKS","Furnaces, cranes and scrap","BREAKBEAT","#ff9a3c"),Oe("hexcore","HEXCORE","Inside the reactor shaft","TECHNO","#7d6bff"),Oe("prism","PRISM VOID","Crystal shards, endless aurora","MELODIC PHONK","#b98cff"),Oe("blackline","BLACKLINE","White light. Nothing else","DARK PHONK","#e6edff"),Oe("storm","THUNDERHEAD","Wind farms under a living storm","DUBSTEP","#ffe14a"),Oe("savanna","SUNSET PLAINS","Acacias, giants and a red sun","AFROBEAT","#ff8a3a"),Oe("vapor","VAPOR MALL","Marble heads in a pastel dream","FUTURE FUNK","#ff9ee8"),Oe("swamp","TOXIC BAYOU","Glowing water and leaking barrels","SWAMP ROCK","#9dff3a")].map(s=>[s.id,s])),pf=Object.keys(Ce),Bl={secs:45,before:60,after:.75},aa=[];{let s=0,t=0;for(let e=1;e<=300;e++){for(;t<e*Bl.secs;)s+=As(Ji.classic,s)*.05,t+=.05;aa.push(Math.round(s))}}var Rs=s=>aa[Math.min(s,aa.length)-1],kh=s=>{let t=s>>1,e=t?Rs(t):0,i=Rs(t+1);return e+(i-e)*(s%2?.68:.34)};function zh(s,t,e){let i=Math.max(45,e*Bl.after),n=1;for(;n<aa.length&&Rs(n)+i<=s;)n++;let r=Rs(n);return s+t>r-Bl.before&&s<r+i?r+i:s}var oa=class{constructor(t){this.rng=new oe((t^1592611294)>>>0),this.last=[]}draw(t,e=[t]){let i=pf.map(n=>[n,this.rng.next()+(e.includes(n)?10:0)+(this.last.includes(n)?5:0)]);return this.last=i.filter(([n])=>n!==t).sort((n,r)=>n[1]-r[1]).slice(0,2).map(([n])=>n),this.last}};var cn=0,Ei=1,zn=2,zl=1.3,Hh={L:Ei,J:Ei,G:Ei,Z:Ei,H:zn,K:zn},Cs=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s));function dr(s,t){return s.slideIn?t<=s.settle0?s.x:s.x+s.slideIn*Cs((t-s.settle0)/(s.settle1-s.settle0)):!s.amp||t<=s.settle0?s.x:s.x+s.amp*Math.sin((t-s.settle0)*s.freq)*Cs((t-s.settle0)/(s.settle1-s.settle0))}function ha(s,t,e){if(s.type==="popup"){let i=1-Cs((t-s.settle0)/(s.settle1-s.settle0));e.y0=s.y0,e.y1=s.y1*i-.05,e.k=i}else if(s.shift){let i=Cs((t-s.settle0)/(s.settle1-s.settle0));e.y0=s.y0+s.shift*i,e.y1=s.y1+s.shift*i,e.k=1-i}else e.y0=s.y0,e.y1=s.y1,e.k=1;return e}var kl={B:{type:"block",y0:0,y1:3.4,len:1.6},L:{type:"low",y0:0,y1:.95,len:.6},H:{type:"high",y0:.75,y1:3.6,len:.7},M:{type:"mover",y0:0,y1:2.6,len:1.8},P:{type:"popup",y0:0,y1:3.4,len:1.6},J:{type:"low",y0:0,y1:.95,len:.6,shift:2.6},K:{type:"high",y0:.75,y1:3.6,len:.7,shift:-.75},G:{type:"pit",y0:-3,y1:.2,len:6},C:{type:"crusher",y0:0,y1:3,len:1.5},D:{type:"drop",y0:0,y1:3.4,len:1.6,shift:12},R:{type:"roller",y0:0,y1:2.6,len:2.4,roll:1},W:{type:"pendulum",y0:.15,y1:3,len:2.2},Z:{type:"laser",y0:0,y1:.9,len:.4}},mf="LHJKGZ",gf=[["scatter",0,3,1],["hurdles",0,2,1],["ducks",250,2,1],["weave",700,2,2.2],["needle",800,1.5,2],["corridor",1e3,1.4,1.6],["movers",1200,1.5,2.4],["mixed",1300,1.5,3],["slalom",1700,1,2.4],["popups",1900,1,2.2],["squeeze",2200,.8,1.5],["shifters",2400,.8,2],["gauntlet",3e3,.5,4],["pits",900,1.2,1.8],["crushers",1500,1,2],["drops",1700,1,2],["lasers",1e3,1.2,1.8],["rollers",1300,1,2],["pendulums",1600,1,2]],vf=["movers","popups","shifters","crushers","drops","rollers","pendulums"],ur=[{name:"THE WARDEN",attacks:["drops","lasers","drops","needle"]},{name:"THE JUGGERNAUT",attacks:["rollers","crushers","rollers","scatter"]},{name:"THE HYDRA",attacks:["pendulums","popups","movers","pendulums"]},{name:"THE MANTA",attacks:["lasers","shifters","drops","lasers"]},{name:"THE COLOSSUS",attacks:["crushers","pendulums","popups","crushers"]},{name:"THE SERPENT",attacks:["rollers","movers","lasers","weave"]}],xf=["gauntlet","squeeze","slalom","needle","popups"],oi={magnet:{name:"MAGNET",desc:"Every orb flies to you",time:9,tint:"#38d8ff"},double:{name:"DOUBLE SCORE",desc:"Everything pays twice",time:9,tint:"#ffc93a"},warp:{name:"TIME WARP",desc:"The world slows down",time:6,tint:"#b26bff"},barrier:{name:"BARRIER",desc:"Shrugs off the next hit",time:0,tint:"#46ff9c"},charge:{name:"OVERCHARGE",desc:"OVERDRIVE ready now",time:0,tint:"#ff5fd2"}},fr=Object.keys(oi),la=class{constructor(t,e){this.mode=t,this.rng=new oe(e),this.prng=new oe((e^5370206)+977),this.pows=[],this.powGap=2,this.bossN=this.prng.int(0,ur.length-1),this.obstacles=[],this.orbs=[],this.rows=[],this.path=[],this.phrases=[],this.pads=[],this.ev=0,this.lastEvent="",this.bossDone=!1,this.vMul=1,this.nextId=1,this.prev={s:0,end:20,lane:2,action:cn},this.lastPhrase="",this.phrase=null,this.opening()}get d(){return Uh(this.mode,this.prev.end)}get v(){return As(this.mode,this.prev.end)*this.vMul}eventAt(t){let e=this.mode;return e.eventGap?320+t*e.eventGap:kh(t)}ensure(t){for(;this.prev.end<t;)this.nextPhrase()}opening(){this.begin("opening"),this.reward(.9,2),this.row("LLLLL",2,{orbs:!0}),this.row("B.BBB",1,{orbs:!0}),this.row("BBB.B",3,{orbs:!0}),this.end()}begin(t,e=null){this.phrase={id:this.nextId++,name:t,event:e,s:this.prev.end,orbs:0,got:0,pads:0,padGot:0,hit:!1,end:1/0},this.phrases.push(this.phrase)}end(){this.phrase.end=this.prev.end+6,this.phrase=null,this.reward(this.mode.zen?2.2:1.35-.55*this.d,this.clampLane(this.rng.int(0,4),2))}nextPhrase(){let t=this.mode;if(t.boss!=null&&!this.bossDone&&this.prev.end>=t.length*.28){this.bossDone=!0,this.fight(t.boss);return}for(;this.eventAt(this.ev)<this.prev.end-this.v*3;)this.ev++;if(this.prev.end+this.v>=this.eventAt(this.ev)&&!(t.length&&this.prev.end>t.length-this.v*7)){let o=this.ev++;!t.zen&&!t.length&&o%6===2?this.fight(this.bossN++%ur.length):this.event();return}let e=this.rng,i=this.d,n=this.prev.end+this.mode.diffOffset,r=gf.filter(([o,l])=>o!==this.lastPhrase&&(this.mode.phrases?this.mode.phrases.includes(o):n>=l||this.mode.early&&vf.includes(o))&&!(this.mode.zen&&xf.includes(o))).map(([o,,l,c])=>[o,l+(c-l)*i]),a=e.weighted(r);this.lastPhrase=a,this.begin(a),this[a](Math.round(4+4*i*e.range(.7,1.1))),this.end()}clampLane(t,e){let i=this.prev.lane;return Math.max(0,Math.min(4,Math.max(i-e,Math.min(i+e,t))))}step(t=2,e=0){let i=this.prev.lane,n=[];for(let r=0;r<5;r++){let a=Math.abs(r-i);a<=t&&a>=e&&n.push([r,a===0?.6:a===1?2:1.5])}return this.rng.weighted(n)}need(t,e){let i=Math.abs(t-this.prev.lane),n=this.prev.action,r=.2+.125*i;return e!==cn&&(r=Math.max(r,.42+.05*i)),n===Ei&&e!==cn&&(r=Math.max(r,.74)),n===zn&&e===Ei&&(r=Math.max(r,.56)),r}gap(t,e,i=1,n=2){let r=(1.02-.56*this.d)*i*(this.mode.gapScale||1),a=this.prev.end+Math.max(r,this.need(t,e))*this.v;return zh(a,n,this.v)-this.prev.end}newRow(t){return{id:this.nextId++,s:t,end:t,phrase:this.phrase,n:0,passed:!1,near:!1,hit:!1}}row(t,e,i={}){let n=this.rng,r=this.v,a=Hh[t[e]]||cn,o=this.prev.end+this.gap(e,a,i.scale),l=this.newRow(o);for(let c=0;c<5;c++){let h=t[c];if(h===".")continue;let d=c;if(mf.includes(h))for(;d+1<5&&t[d+1]===h;)d++;let u=this.add(kl[h],o,(Ae(c)+Ae(d))/2,(d-c+1)*2.2/2-.12,l);h==="M"?(u.amp=n.range(2.6,4.6)*(n.chance(.5)?1:-1),u.freq=Math.PI*2/(r*n.range(1.1,1.5)),u.settle0=r*.42,u.settle1=r*1):h==="P"?(u.settle0=r*.78,u.settle1=r*1.3):h==="C"?(u.slideIn=(Math.sign(u.x-Ae(e))||1)*9,u.settle0=r*.55,u.settle1=r*1.25):h==="D"?(u.settle0=r*.62,u.settle1=r*1.3):h==="R"?(u.settle0=0,u.settle1=r*1.5):h==="W"?(u.amp=n.range(3,5)*(n.chance(.5)?1:-1),u.freq=Math.PI*2/(r*n.range(1.4,1.8)),u.settle0=r*.48,u.settle1=r*1.1):h==="Z"?(u.slideIn=(Math.sign(u.x)||(n.chance(.5)?1:-1))*11,u.settle0=r*.6,u.settle1=r*1.2):(h==="J"||h==="K")&&(u.settle0=r*.72,u.settle1=r*1.15),c=d}return this.commit(l,e,a,i)}add(t,e,i,n,r){let a={id:this.nextId++,...t,s:e,x:i,hw:n,row:r,danger:-9,dead:!1,passed:!1,warned:!1};return this.obstacles.push(a),r.n++,r.end=Math.max(r.end,e+a.len),a}commit(t,e,i,n={}){this.rows.push(t);let r={s:t.s,end:t.end,lane:e,action:i},a=n.orbs?1:this.mode.zen?.95:.62;return this.rng.chance(a)&&this.trail(this.prev,r),this.prev=r,this.path.push(r),r}trail(t,e,i=1){let n=this.v,r=e.s-t.end,a=Math.max(3.2,n*.072)/i,o=Ae(t.lane),l=Ae(e.lane),c=Math.min(r*.6,n*.42),h=n*ae.jumpTime*.5,d=(f,p)=>{let v=(p-(f.s+f.end)/2)/h;return f.action===Ei?Math.max(0,1-v*v)*ae.jumpHeight:0},u=e.s+(e.action===Ei?h*.4:-1);for(let f=t.end+2;f<u;f+=a){let p=o+(l-o)*Cs((f-t.end-1)/c),v=e.action===zn&&e.s-f<n*.14?.45:.7;this.orb(f,p,v+Math.max(d(t,f),d(e,f)))}}orb(t,e,i,n=!1,r=!1){(!this.mode.length||t<this.mode.length)&&(this.orbTotal=(this.orbTotal||0)+1),this.orbs.push({id:this.nextId++,s:t,x:e,y:i,prism:n,strike:r,phrase:n?null:this.phrase,got:!1,px:e,py:i,pull:0}),this.phrase&&!n&&this.phrase.orbs++}reward(t,e){let i=this.rng,n=this.v,r=this.prev,a=Math.max(t,.5)*n,o=r.end+4,l=Math.floor(a/Math.max(3.2,n*.072)),c=Ae(r.lane),h=Ae(e),d=i.chance(.35)&&!r.action?1.1:0;for(let f=0;f<l;f++){let p=f/l,v=(o+p*a-(r.s+r.end)/2)/(n*ae.jumpTime*.5),m=r.action===Ei?Math.max(0,1-v*v)*ae.jumpHeight:0;this.orb(o+p*a,c+(h-c)*Cs(p*1.3)+Math.sin(p*9)*d*p*(1-p)*4,.7+m)}if(r.s>0&&i.chance(.5)){let f=e<=2?e+i.int(1,2):e-i.int(1,2);this.orb(o+a*.6,Ae(f),i.chance(.5)?2.3:.9,!0)}if(r.s>0&&!this.mode.noPowers&&--this.powGap<=0&&this.prng.chance(.45)){let f=fr.filter(v=>!(this.mode.zen&&v==="barrier")&&v!==this.lastPow),p=this.lastPow=this.prng.pick(f);this.powGap=2+this.prng.int(0,2),this.pows.push({id:this.nextId++,s:o+a*.82,x:Ae(e),y:1.05,kind:p,got:!1})}let u={s:o+a,end:o+a,lane:e,action:cn};this.prev=u,this.path.push(u)}event(){let t=(this.mode.events||(this.mode.zen?["rush","boost"]:["rush","surge","boost"])).filter(i=>i!==this.lastEvent),e=this.lastEvent=this.rng.pick(t);this.begin(e,e),this[e](),this.end()}hop(t,e,i=1,n=!1){let r=this.prev.end+Math.max(this.need(t,cn)*this.v,.5*e*this.v),a={s:r,end:r,lane:t,action:cn};this.trail(this.prev,a,i),n&&(this.pads.push({id:this.nextId++,s:r,x:Ae(t),got:!1,phrase:this.phrase}),this.phrase.pads++),this.prev=a,this.path.push(a)}fight(t){this.begin("boss","boss");let e=ur[t],i=this.phrase;i.boss={kind:t,strikes:0},this.reward(2.4,this.prev.lane);for(let n=0;n<3;n++){for(let r=0;r<1+n+(n&&!this.mode.length?1:0);r++)this[e.attacks[(r+n)%e.attacks.length]](2);for(let r=0;r<4;r++)this.hop(this.step(1,r?1:0),.7),this.orb(this.prev.end,Ae(this.prev.lane),.95,!1,!0),i.boss.strikes++}i.boss.hp=Math.ceil(i.boss.strikes*.7),this.end()}rollers(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.8),i,"R");if(this.d>.4)for(let r=0;r<5;r++)r!==i&&n[r]==="."&&this.rng.chance(.3)&&(n[r]="B");this.row(n,i,{scale:1.05})}}pendulums(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.4),i,"W");this.row(n,i,{scale:1.15})}}lasers(t){for(let e=0;e<t;e++){let i=this.step(1);e%2&&this.d>.2?this.row(this.cells(this.density(),i),i):this.row(this.fillWith(this.cells(Math.floor(this.d*2.5),i),"Z"),i,{scale:1.05})}}rush(){let t=9+Math.round(this.d*4),e=this.prev.lane<2?1:-1;for(let i=0;i<t;i++)(this.prev.lane+e<0||this.prev.lane+e>=5)&&(e=-e,this.orb(this.prev.end+this.v*.2,Ae(this.prev.lane),1.6,!0)),this.hop(this.prev.lane+e,.62,2)}boost(){let t=7+Math.round(this.d*3);for(let e=0;e<t;e++)this.hop(this.step(1,1),.72,1,!0)}corkscrew(){let t=this.phrase,e=8+Math.round(this.d*3);this.hop(this.prev.lane,.5),t.twist={a:this.prev.end,b:0,turns:this.rng.chance(.5)?1:-1};let i=this.prev.lane<2?1:-1;for(let n=0;n<e;n++)(this.prev.lane+i<0||this.prev.lane+i>=5)&&(i=-i,this.orb(this.prev.end+this.v*.2,Ae(this.prev.lane),1.6,!0)),this.hop(this.prev.lane+i,.55,2);t.twist.b=this.prev.end,this.hop(this.prev.lane,1.4)}hyper(){let t=this.phrase,e=(this.mode.phrases||["scatter","hurdles","needle"]).filter(i=>!["corridor","squeeze","gauntlet","slalom"].includes(i));this.vMul=zl,this.hop(this.prev.lane,.6);for(let i=0;i<2;i++)this[this.rng.pick(e)](3+Math.round(this.d*2));t.fastEnd=this.prev.end,this.hop(this.prev.lane,1.1),this.vMul=1}stampede(){let t=["rollers","pendulums","drops","crushers","movers","popups"],e=this.mode.phrases,i=t.filter(n=>!e||e.includes(n));for(let n=0;n<3;n++)this[this.rng.pick(i.length?i:["scatter","needle"])](2)}surge(){let t=2+Math.round(this.d*2),e=(this.mode.phrases||["needle","mixed","scatter"]).filter(i=>!["corridor","squeeze","gauntlet","slalom"].includes(i));for(let i=0;i<3;i++)this[this.rng.pick(e)](t)}cells(t,e,i="B"){let n=Array(5).fill("."),r=[0,1,2,3,4].filter(a=>a!==e);for(let a=0;a<t&&r.length;a++)n[r.splice(this.rng.int(0,r.length-1),1)[0]]=i;return n}fillWith(t,e){return t.map(i=>i==="."?e:i)}density(){return Math.min(4,1+Math.floor(this.d*3.2+this.rng.next()*1.4))}scatter(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(this.density(),i);i!==this.prev.lane&&this.rng.chance(.7)&&(n[this.prev.lane]="B"),this.row(n,i)}}bars(t,e){for(let i=0;i<t;i++){let n=this.step(1);i%2&&this.d>.12?this.row(this.cells(this.density(),n),n):this.row(this.fillWith(this.cells(Math.floor(this.d*3),n),e),n)}}hurdles(t){this.bars(t,"L")}ducks(t){this.bars(t,"H")}weave(t){let e=this.rng.chance(.5);for(let i=0;i<t;i++,e=!e){let n=this.step(this.d>.5?1:0);this.row(this.fillWith(this.cells(this.d>.4?2:0,n),e?"L":"H"),n)}}needle(t){for(let e=0;e<t;e++){let i=this.step(2,1);this.row(this.cells(4,i),i)}}slalom(t){let e=this.prev.lane<2?1:this.prev.lane>2?-1:this.rng.pick([1,-1]);for(let i=0;i<t+2;i++){(this.prev.lane+e<0||this.prev.lane+e>=5)&&(e=-e);let n=this.prev.lane+e;this.row(this.cells(4,n),n,{scale:i?.66:1,orbs:!0})}}mixed(t){for(let e=0;e<t;e++){let i=this.step(2),n=[];for(let r=0;r<5;r++)n.push(this.rng.weighted(r===i?[[".",1.2],["L",1.5],["H",1.5]]:[["B",2.4+this.d*2],["L",1],["H",1],[".",1.2-this.d]]));n.every(r=>r===".")&&(n[(i+1)%5]="B"),this.row(n,i)}}movers(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.8),i,"M");if(this.d>.45)for(let r=0;r<5;r++)r!==i&&n[r]==="."&&this.rng.chance(.4)&&(n[r]="B");this.d>.5&&this.rng.chance(.35)&&(n[i]=this.rng.pick(["L","H"])),this.row(n,i,{scale:1.1})}}popups(t){for(let e=0;e<t;e++){let i=this.step(2,1),n=this.cells(2+Math.floor(this.d*2),i,"P");n[this.prev.lane]="P",this.row(n,i)}}shifters(t){for(let e=0;e<t;e++){let i=this.step(1);this.row(this.fillWith(this.cells(Math.floor(this.d*2.4),i),this.rng.pick(["J","K"])),i,{scale:1.1})}}corridor(t){for(let e=0;e<Math.ceil(t/3);e++){let i=this.step(2,1),n=this.v,r=n*this.rng.range(.9,1.3),a=this.prev.end+this.gap(i,cn,1.1,r),o=this.newRow(a),l={type:"wall",y0:0,y1:2.6,len:r};for(let d=0;d<5;d++)d!==i&&this.add(Math.abs(d-i)===1?l:kl.B,a,Ae(d),.98,o);o.end=a+2,this.commit(o,i,cn,{orbs:!0});let c=this.rng.pick(["L","H"]),h=this.newRow(a+r*.55);this.add(kl[c],h.s,Ae(i),.98,h),this.commit(h,i,Hh[c],{orbs:!0}),this.prev={...this.prev,end:a+r},this.path.push({s:a+r,end:a+r,lane:i,action:cn})}}squeeze(t){for(let e=0;e<Math.ceil(t/3);e++){let i=this.clampLane(this.rng.int(1,3),2),n=Array(5).fill("."),r=[0,4,1,3,2].filter(a=>a!==i);for(let a=0;a<3;a++)n[r[a]]="B",a===2&&(n[r[3]]="B"),this.row([...n],i,{scale:.62,orbs:!0});this.row(this.rng.pick(["LLLLL","HHHHH"]),i)}}gauntlet(t){for(let e=0;e<t+1;e++)this[this.rng.pick(["needle","mixed","movers","popups","shifters","weave","pits","crushers","drops","lasers","rollers","pendulums"])](1)}pits(t){for(let e=0;e<t;e++){let i=this.step(1),n=this.cells(Math.max(0,this.density()-1),i);if(this.d>.25&&this.rng.chance(.3))this.row("GGGGG",i);else{n[i]="G";for(let r of[i-1,i+1])n[r]==="."&&this.rng.chance(.25+this.d*.4)&&(n[r]="G");this.row(n,i)}}}crushers(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(2+Math.floor(this.d*1.6),i,"C");this.row(n,i,{scale:1.12})}}drops(t){for(let e=0;e<t;e++){let i=this.step(2,1),n=this.cells(1+Math.floor(this.d*2.4),i,"D");n[this.prev.lane]="D",this.row(n,i,{scale:1.08})}}prune(t){let e=(i,n)=>{let r=0;for(;r<i.length&&n(i[r]);)r++;r&&i.splice(0,r)};this.obstacles.length&&this.obstacles[0].s<t&&(this.obstacles=this.obstacles.filter(i=>i.s+i.len>t)),this.orbs.length&&(this.orbs[0].s<t||this.orbs[0].got)&&(this.orbs=this.orbs.filter(i=>i.s>t&&!i.got)),e(this.pads,i=>i.s<t),e(this.pows,i=>i.s<t),e(this.rows,i=>i.passed),e(this.path,i=>i.end<t),e(this.phrases,i=>i.done)}};var _f=1/120,Hl={y0:0,y1:0,k:1},ua=(s,t,e)=>Math.max(t,Math.min(e,s)),Gl=s=>ua(Math.round(s/2.2+4/2),0,4),pr=class{constructor(t,e,i="meridian"){this.mode=t,this.world=i,this.visited=[i],this.deck=new oa(e),this.lastDir=1,this.gen=new la(t,e),this.events=[],this.boss=null,this.time=0,this.dist=0,this.boost=.35,this.speed=t.v0*1.35,this.timeLeft=t.limit||0,this.p={x:0,y:0,vx:0,vy:0,lane:2,ground:!0,slide:0,slideHeld:!1,jumpBuf:0,mouse:null,h:ae.height},this.score=0,this.combo=0,this.mult=1,this.comboT=0,this.energy=t.startEnergy,this.ready=!1,this.od=0,this.odUsed=0,this.odSmash=0,this.odBlend=0,this.grace=0,this.shield=t.shield,this.shieldT=0,this.invuln=0,this.slow=0,this.pw={magnet:0,double:0,warp:0},this.hyper=!1,this.hyperK=0,this.stretch=!1,this.bubble=!1,this.warpBlend=0,this.orbStreak=0,this.orbT=0,this.alive=!0,this.over=!1,this.finished=!1,this.sector=1,this.lastHit=0,this.odTime=t.odTime||Hi.time,this.odMax=t.odMax||Hi.maxTime,this.comboTime=t.comboTime||hr,this.magnet=t.magnet||1,this.odTier=t.odTier||0,t.length?this.portal={s:t.length,worlds:[i,i],finish:!0}:this.nextPortal(),this.stats={orbs:0,prisms:0,bosses:0,events:0,powers:0,near:0,dodges:0,perfect:0,smashes:0,bestSmash:0,overdrives:0,hits:0,maxCombo:0,maxMult:1,worlds:1,maxSpeed:0,jumps:0,slides:0,nearStreak:0,bestNearStreak:0,cleanDist:0},this.gen.ensure(Il)}emit(t,e={}){e.type=t,this.events.push(e)}get invincible(){return this.od>0||this.grace>0}get multTotal(){return this.mult*(this.od>0?2:1)*(this.surge||this.stretch?2:1)*(this.pw.double>0?2:1)}move(t){let e=this.p,i=ua(e.lane+t,0,4);e.mouse=null,this.lastDir=t,i!==e.lane&&(e.lane=i,this.emit("lane",{dir:t}))}setMouse(t){this.p.mouse=ua(t,-1,1)*Ae(4)}jump(){this.p.jumpBuf=ae.jumpBuffer}slide(){let t=this.p;t.slideHeld=!0,t.ground||(t.vy=Math.min(t.vy,-26)),t.slide<=0&&(this.stats.slides++,this.emit("slide")),t.slide=ae.slideTime,t.jumpBuf=0}slideEnd(){this.p.slideHeld=!1}overdrive(){return!this.alive||this.over||this.energy<100||this.od>0?!1:(this.od=this.odTime,this.odUsed=this.odTime,this.odSmash=0,this.energy=0,this.ready=!1,this.grace=0,this.stats.overdrives++,this.comboT=this.comboTime,this.emit("overdrive",{tier:this.odTier}),this.odTier>=2&&this.blast(45),!0)}update(t){if(!this.alive||this.over)return;let e=Math.max(1,Math.ceil(t/_f));for(let i=0;i<e&&this.alive&&!this.over;i++)this.step(t/e);this.gen.ensure(this.dist+Il),this.gen.prune(this.dist-16)}step(t){let e=this.mode,i=this.p,n=this.stats;this.time+=t,this.odBlend+=((this.od>0?1:0)-this.odBlend)*(1-Math.exp(-t*(this.od>0?9:2.6))),this.boost*=Math.exp(-t*1.4),this.slow*=Math.exp(-t*2.4),this.warpBlend+=((this.pw.warp>0?1:0)-this.warpBlend)*(1-Math.exp(-t*3));for(let c in this.pw)this.pw[c]>0&&(this.pw[c]-=t)<=0&&(this.pw[c]=0,this.emit("powerEnd",{kind:c}));this.hyperK+=((this.hyper?1:0)-this.hyperK)*(1-Math.exp(-t*6)),this.speed=As(e,this.dist)*(1+(zl-1)*this.hyperK)*(1+(Hi.speed-1)*this.odBlend+this.boost)*(1-this.slow)*(1-.3*this.warpBlend);let r=this.speed*t;if(this.dist+=r,n.maxSpeed=Math.max(n.maxSpeed,as(this.speed)),n.cleanDist=Math.max(n.cleanDist,this.dist-this.lastHit),this.score+=r*yi.metre*this.multTotal,e.limit&&(this.timeLeft-=t)<=0){this.timeLeft=0,this.over=!0,n.bestSmash=Math.max(n.bestSmash,this.odSmash),this.emit("timeup");return}this.od>0&&(this.od-=t)<=0&&(this.od=0,this.grace=Hi.grace,n.bestSmash=Math.max(n.bestSmash,this.odSmash),this.emit("odend",{smashed:this.odSmash,tier:this.odTier}),this.odTier>=5&&(this.grace=Math.max(this.grace,.6),this.blast(80,!0))),this.grace=Math.max(0,this.grace-t),this.invuln=Math.max(0,this.invuln-t),e.regen&&this.shield<e.shield&&(this.shieldT+=t)>=e.regen&&(this.shield=e.shield,this.shieldT=0,this.emit("shield")),(this.orbT-=t)<=0&&(this.orbStreak=0),this.combo>0&&this.od<=0&&(this.comboT-=t)<=0&&this.fadeCombo();let a=i.mouse!==null,o=a?i.mouse:Ae(i.lane),l=i.x;if(i.x+=(o-i.x)*(1-Math.exp(-t*(a?ae.mouseSharpness:ae.laneSharpness))),a&&(i.lane=Gl(i.x)),this.dist>=this.portal.s)if(!this.portal.finish)this.enterPortal();else{this.over=this.finished=!0,this.portal.s=1e12,this.emit("finish");return}i.slide>0&&(i.slide-=t,i.slideHeld&&(i.slide=Math.max(i.slide,.05))),i.jumpBuf>0&&(i.jumpBuf-=t,i.ground&&(i.vy=ae.jumpVel,i.ground=!1,i.slide=0,i.slideHeld=!1,i.jumpBuf=0,n.jumps++,this.emit("jump"))),i.ground||(i.vy-=ae.gravity*t,i.y+=i.vy*t,i.y<=0&&(i.y=0,i.ground=!0,this.emit("land",{v:-i.vy}),i.vy=0)),i.h=i.slide>0?ae.slideHeight:ae.height,this.collide(l),this.alive&&(i.vx=(i.x-l)/t,this.collect(t),this.passRows())}nextPortal(){this.portal={s:Rs(this.sector),worlds:this.deck.draw(this.world,this.visited),near:!1}}get portalSide(){return this.p.x<-.3?0:this.p.x>.3?1:this.lastDir<0?0:1}enterPortal(){let t=this.portalSide,e=!this.visited.includes(this.portal.worlds[t]);this.world=this.portal.worlds[t],this.sector++,e&&(this.visited.push(this.world),this.stats.worlds=this.visited.length),this.emit("portal",{world:this.world,side:t,fresh:e,n:this.sector,pts:this.addScore(e?yi.discover:yi.portal)}),this.addCombo(3,!0),this.nextPortal()}collide(t){let e=this.p,i=this.speed;for(let n of this.gen.obstacles){let r=n.s-this.dist;if(r>i*2)break;if(!n.warned&&n.settle1&&r<n.settle1&&(n.warned=!0,this.emit("warn",{o:n,x:n.x})),n.dead||n.passed)continue;if(r+n.len<=-ae.halfLen){n.passed=!0,this.passObstacle(n);continue}if(r>i*.45)continue;let a=dr(n,Math.max(0,r)),o=n.hw+ae.halfW;if(ha(n,Math.max(0,r),Hl),Math.abs(e.x-a)<o&&e.y<Hl.y1-.08&&e.y+e.h>Hl.y0+.04){if(r>=ae.halfLen){n.danger=this.time;continue}if(!(n.type==="pit"&&this.invincible)){if(this.invincible){this.smash(n,a);continue}if(n.type!=="wall"&&o-Math.abs(e.x-a)<ae.edgeGrace){let c=Math.sign(t-a)||Math.sign(e.x-a)||1;e.x=a+c*(o+.01),e.mouse===null&&Math.abs(Ae(e.lane)-a)<o&&(e.lane=Gl(e.x+c*2.2*.45)),this.time-n.scraped<.25||(n.scraped=this.time,this.emit("scrape",{x:e.x-c*.5,side:c,edge:!0}));continue}if(n.type==="wall"&&Math.abs(t-a)>=o-.02&&r<-ae.halfLen){let c=Math.sign(t-a)||1;e.x=a+c*o,e.mouse===null&&(e.lane=Gl(e.x)),this.time-n.scraped<.25||(n.scraped=this.time,this.emit("scrape",{x:e.x-c*.5,side:c}));continue}if(this.invuln>0){n.dead=!0,n.row.hit=!0,this.emit("ghost",{o:n,x:a});continue}if(this.hit(n,a),!this.alive)return}}}}passObstacle(t){if(t.row.near||t.row.hit||this.invincible)return;let e=this.p,i=this.time-t.danger,n=Math.abs(e.x-t.x)-t.hw-ae.halfW,r=n<0;if(i<(r?.17:.24)||!r&&n<.28&&t.type!=="wall"){let a=this.stats;t.row.near=!0,a.near++,a.nearStreak++,a.bestNearStreak=Math.max(a.bestNearStreak,a.nearStreak);let o=this.addScore(yi.near*(this.mode.nearMul||1)*(1+Math.min(a.nearStreak-1,4)*.25));this.addEnergy(kn.near),this.addCombo(3,!0),this.emit("near",{pts:o,streak:a.nearStreak,side:r?0:Math.sign(t.x-e.x)||1,o:t})}}passRows(){for(let e of this.gen.rows){if(e.end>this.dist-ae.halfLen-.5)break;e.passed||(e.passed=!0,!e.hit&&(this.stats.dodges++,e.near||(this.stats.nearStreak=0),this.addCombo(1,!1),this.addEnergy(kn.dodge),this.emit("dodge")))}this.surge=!1,this.hyper=!1;let t=this.mode.length;t&&!this.stretch&&this.dist>=t*.86&&(this.stretch=!0,this.emit("stretch"));for(let e of this.gen.phrases){if(e.s-this.speed*(e.boss?2.6:1.9)>this.dist)break;e.event&&(e.told||(e.told=!0,e.boss?(this.boss={...e.boss,max:e.boss.hp,name:ur[e.boss.kind].name,down:!1,ph:e},this.emit("bossIn",{boss:this.boss})):this.emit("event",{name:e.event})),this.dist>=e.s&&this.dist<e.end&&((e.event==="surge"||e.event==="hyper"||e.event==="stampede")&&(this.surge=!0),e.event==="hyper"&&this.dist<e.fastEnd&&(this.hyper=!0)))}for(let e of this.gen.phrases){if(e.end>this.dist)break;if(!e.done){if(e.done=!0,e.boss){this.boss&&!this.boss.down&&this.emit("bossEscape",{boss:this.boss}),this.boss=null;continue}if(e.event){let i=e.event==="rush"||e.event==="corkscrew"?e.got>=e.orbs*.85:e.event==="boost"?e.padGot>=e.pads-1:!e.hit;i&&(this.stats.events=(this.stats.events||0)+1),this.emit("eventEnd",{name:e.event,ok:i,pts:i?this.addScore(yi.event):0,got:e.event==="boost"?e.padGot:e.got,of:e.event==="boost"?e.pads:e.orbs}),i&&(this.addEnergy(kn.perfect),this.addCombo(5,!0));continue}if(!e.hit&&e.orbs>=6&&e.got>=e.orbs*.85){this.stats.perfect++;let i=this.addScore(yi.perfect);this.addEnergy(kn.perfect),this.addCombo(5,!0),this.emit("perfect",{pts:i})}}}}collect(t){let e=this.p,i=this.od>0,n=e.y+e.h*.6;for(let r of this.gen.orbs){let a=r.s-this.dist;if(a>46)break;if(r.got||a<-2.5)continue;if(i||r.pull>0||this.pw.magnet>0&&a<34){r.pull=Math.min(1,r.pull+t*4);let l=1-Math.exp(-t*26*r.pull*(1-ua(a/46,0,1)));r.px+=(e.x-r.px)*l,r.py+=(n-r.py)*l}let o=this.magnet;Math.abs(a)<1.3*o&&Math.abs(r.px-e.x)<(r.prism?1.3:1.15)*o&&Math.abs(r.py-n)<1.25*o&&this.take(r,i)}for(let r of this.gen.pows){let a=r.s-this.dist;if(a>3)break;r.got||a<-2||Math.abs(a)<1.5&&Math.abs(r.x-e.x)<1.5&&Math.abs(r.y-n)<1.8&&this.power(r)}for(let r of this.gen.pads){let a=r.s-this.dist;if(a>3)break;r.got||a<-2||Math.abs(a)<1.6&&Math.abs(r.x-e.x)<1.35&&e.y<1.6&&(r.got=!0,r.phrase&&r.phrase.padGot++,this.boost=Math.min(.42,this.boost+.2),this.addEnergy(kn.prism*.4),this.addCombo(2,!0),this.emit("pad",{pts:this.addScore(yi.pad),x:r.x}))}}power(t){t.got=!0,this.stats.powers++;let e=t.kind,i=oi[e];i.time&&(this.pw[e]=i.time),e==="barrier"&&(this.bubble=!0),e==="charge"&&(this.od>0?this.extend(2.5):(this.energy=99.9,this.addEnergy(1))),this.addCombo(3,!0),this.emit("power",{kind:e,x:t.x,pts:this.addScore(yi.pad*2)})}take(t,e){t.got=!0,t.phrase&&t.phrase.got++,this.orbStreak++,this.orbT=.9,this.stats.orbs++,t.prism&&this.stats.prisms++,t.strike&&this.strike(e);let i=this.addScore((t.prism?yi.prism:yi.orb)*(e?Hi.orbValue*(this.odTier>=3?2:1):1));e?this.extend(t.prism?.8:Hi.orbExtend):this.addEnergy(t.prism?kn.prism:kn.orb),this.addCombo(t.prism?5:1,!0),this.emit("orb",{o:t,pts:i,streak:this.orbStreak,prism:t.prism,hot:e})}strike(t){let e=this.boss;!e||e.down||(e.hp=Math.max(0,e.hp-(t?2:1)),this.addScore(yi.strike),this.emit("strike",{boss:e}),e.hp<=0&&(e.down=!0,this.stats.bosses=(this.stats.bosses||0)+1,(this.stats.bossKinds||=[]).push(e.kind),this.addEnergy(40),this.addCombo(10,!0),this.emit("bossDown",{boss:e,pts:this.addScore(yi.boss)})))}extend(t){let e=Math.min(t,this.odMax-this.odUsed,this.odTime-this.od);e>0&&(this.od+=e,this.odUsed+=e)}blast(t,e=!1){let i=0;for(let n of this.gen.obstacles){let r=n.s-this.dist;if(r>t)break;n.dead||n.passed||n.type==="pit"||r+n.len<-1||(this.smash(n,dr(n,Math.max(0,r)),!0),i++)}this.emit("blast",{range:t,n:i,nova:e})}smash(t,e,i=!1){let n=this.od>0||i;t.dead=!0,t.row.near=!0;let r=0;n&&(this.stats.smashes++,this.odSmash++,r=this.addScore(yi.smash*(this.odTier>=4?2:1)),this.od>0&&this.extend(Hi.smashExtend),this.addCombo(this.odTier>=1?2:1,!0)),this.emit("smash",{o:t,x:e,pts:r,n:this.odSmash,blast:i})}hit(t,e){let i=this.mode;if(t.dead=!0,t.row.hit=!0,t.row.phrase&&(t.row.phrase.hit=!0),this.stats.nearStreak=0,i.zen){this.invuln=.5,this.slow=.18,this.emit("ghost",{o:t,x:e,zen:!0});return}if(this.bubble){this.bubble=!1,this.invuln=1.2,this.emit("bubble",{o:t,x:e});return}this.stats.hits++,this.lastHit=this.dist;let n=this.combo;if(this.setCombo(0),i.lethal&&this.shield<=0){this.alive=!1,this.stats.bestSmash=Math.max(this.stats.bestSmash,this.odSmash),this.emit("death",{o:t,x:e,lost:n});return}i.lethal&&(this.shield--,this.shieldT=0),i.hitPenalty&&(this.timeLeft=Math.max(.01,this.timeLeft-i.hitPenalty)),this.invuln=1.6,this.slow=.5,this.emit("hit",{o:t,x:e,lost:n,penalty:i.hitPenalty})}addScore(t){let e=Math.round(t*this.multTotal);return this.score+=e,e}addEnergy(t){this.od>0||(this.energy=Math.min(100,this.energy+t*(this.mode.energyMul||1)),this.energy>=100&&!this.ready&&(this.ready=!0,this.emit("ready")))}addCombo(t,e){e&&(this.comboT=this.comboTime),this.setCombo(this.combo+t)}setCombo(t){let e=this.mult,i=0;for(;i+1<ns.length&&t>=ns[i+1];)i++;this.combo=t,this.mult=i+1,this.stats.maxCombo=Math.max(this.stats.maxCombo,t),this.stats.maxMult=Math.max(this.stats.maxMult,this.mult),this.mult!==e&&this.emit("mult",{up:this.mult>e,mult:this.mult})}fadeCombo(){this.comboT=1.3,this.setCombo(this.mult>1?ns[this.mult-1]-1:0),this.emit("fade")}};var Ps=class{constructor({useOD:t=!1,err:e=0,rand:i=Math.random}={}){Object.assign(this,{useOD:t,err:e,rand:i,done:null,seen:null,miss:!1})}update(t){let e=t.dist,i=t.speed;this.useOD&&t.energy>=100&&t.overdrive();let n=t.gen.path.find(o=>o.end+ae.halfLen+.1>e);if(!n||(this.seen!==n&&(this.seen=n,this.miss=this.rand()<this.err),this.miss)||(n.lane!==t.p.lane&&t.move(Math.sign(n.lane-t.p.lane)),this.done===n))return;let r=(n.s+n.end)/2-e,a=Math.abs(t.p.x-Ae(n.lane))<1.6;n.action===Ei&&r<i*ae.jumpTime*.5&&a&&(t.jump(),this.done=n),n.action===zn&&r<i*.2+.5&&(t.slide(),t.slideEnd(),this.done=n)}};var le=(s,t,e,i,n,r=null)=>({id:s,name:t,desc:e,goal:i,value:n,reward:r}),os=[le("ignition","IGNITION","Activate OVERDRIVE",1,s=>s.overdrives,["trail","helix"]),le("warm","WARMED UP","Reach a x3 multiplier",3,s=>s.maxMult,["orb","shard"]),le("close","TOO CLOSE","5 near misses in one run",5,s=>s.near,["fx","shards"]),le("escape","ESCAPE VELOCITY","Travel 1,500 m in one run",1500,s=>s.dist,["env","hexcore"]),le("clean","CLEAN LINE","4 perfect sequences in one run",4,s=>s.perfect,["orb","halo"]),le("wreck","WRECKING LIGHT","Smash 12 hazards in one OVERDRIVE",12,s=>s.bestSmash,["od","fracture"]),le("overclock","OVERCLOCKED","Reach a x6 multiplier",6,s=>s.maxMult,["trail","ribbon"]),le("horizon","EVENT HORIZON","Travel 4,000 m in one run",4e3,s=>s.dist,["env","prism"]),le("razor","RAZOR","15 near misses in one run",15,s=>s.near,["trail","pulse"]),le("wish","DEATH WISH","4 near misses back to back",4,s=>s.bestNearStreak,["fx","rings"]),le("chain","CHAIN REACTION","4 OVERDRIVES in one run",4,s=>s.overdrives,["od","singularity"]),le("untouched","UNTOUCHED","3,000 m without taking a hit",3e3,s=>s.mode==="zen"?0:s.cleanDist,["trail","spectrum"]),le("seven","SEVEN FIGURES","Score 1,000,000 in Classic",1e6,s=>s.mode==="classic"?s.score:0,["env","blackline"]),le("clock","AGAINST THE CLOCK","Score 750,000 in Time Attack",75e4,s=>s.mode==="time"?s.score:0,["fx","pixels"]),le("flow","FLOW STATE","Collect 300 orbs in one Zen run",300,s=>s.mode==="zen"?s.orbs:0,["orb","cube"]),le("driver","DAILY DRIVER","Finish a Daily Challenge run",1,s=>s.mode==="daily"&&s.finished?1:0,["orb","delta"]),le("again","ONE MORE TIME","Beat your own Daily best on the same day",1,s=>s.mode==="daily"&&s.finished&&s.prevDaily>0&&s.score>s.prevDaily?1:0,["trail","comet"]),le("terminal","TERMINAL VELOCITY","Travel 8,000 m in one run",8e3,s=>s.dist,["od","whiteout"]),le("barrier","SOUND BARRIER","Hit 1,235 km/h",1235,s=>s.maxSpeed,["paint","chrome"]),le("cold","COLD RUN","Travel 2,500 m without OVERDRIVE",2500,s=>s.overdrives||s.mode==="zen"?0:s.dist,["paint","frost"]),le("redline","REDLINE","Reach the maximum x8 multiplier",8,s=>s.maxMult,["paint","inferno"]),le("jumper","WORLD HOPPER","Visit 4 worlds in one run",4,s=>s.worlds,["trail","prismatic"]),le("voyager","VOYAGER","Visit 8 worlds in one run",8,s=>s.worlds,["orb","star"]),le("campaign","CAMPAIGN",`Finish all ${Re.length} levels`,Re.length,(s,t)=>Re.filter((e,i)=>bn.some(n=>t.levels[i]?.[n]?.stars?.[0])).length,["paint","gold"]),le("ace","ACE","Earn all three stars on a Hard level",1,(s,t)=>Object.values(t.levels).some(e=>e.hard?.stars?.every(Boolean))?1:0,["paint","carbon"]),le("tourist","GRAND TOUR",`Race in all ${Object.keys(Ce).length} worlds`,Object.keys(Ce).length,(s,t)=>t.envs.length,["od","solar"]),le("slayer","GIANT SLAYER","Bring down a boss",1,s=>s.bosses||0,["paint","tiger"]),le("titan","TITAN FALL","Bring down two bosses in one run",2,s=>s.bosses||0,["paint","royal"]),le("showtime","SHOWTIME","Clear 6 events in one run",6,s=>s.events||0,["paint","sunset"]),le("powertrip","POWER TRIP","Collect 6 power-ups in one run",6,s=>s.powers||0,["paint","circuit"]),le("hunter","MONSTER HUNTER","Bring down all six bosses",6,(s,t)=>new Set([...t.bossKinds||[],...s.bossKinds||[]]).size,["paint","holo"])],Mn={stock:["STOCK","Dark hull, lit in your world's colours","#10131c","#19e3ff","#ff2f9a",-1],crimson:["CRIMSON","Race red with white stripes","#d1122f","#ffffff","#2a0309",1],cobalt:["COBALT","Deep blue, ice-blue stripes","#1c4fe6","#4ff3ff","#070d26",1],volt:["VOLT","Hazard yellow, hot pink lines","#ffd21a","#ff2a7a","#1a1404",1],toxic:["TOXIC","Acid green and violet","#4dff3a","#b000ff","#06160a",1],pearl:["PEARL","Gloss white, magenta trim","#eef1f8","#ff3fa8","#9aa3b8",0],ember:["EMBER","Burnt orange over gunmetal","#ff6a14","#ffe08a","#22252c",1],chrome:["CHROME","Polished mirror finish","#cfd8e6","#19e3ff","#2b3240",4],frost:["FROST","Glacier fade, nose to tail","#e9fbff","#7fe6ff","#2a7dff",2],inferno:["INFERNO","Yellow-hot nose, red-hot tail","#ffd23a","#ffffff","#ff1a1a",2],gold:["GOLD","Solid gold, no compromise","#ffb81f","#ffffff","#5a3a00",4],carbon:["CARBON","Woven carbon, red pinstripe","#16181d","#ff2a2a","#0a0b0e",7],tiger:["TIGER","Orange and black stripes","#ff7a12","#ffe36a","#0d0806",5],royal:["ROYAL","Purple with gold trim","#6a1cff","#ffc93a","#1a0640",1],sunset:["SUNSET","Pink to orange fade","#ff3fa8","#fff1a8","#ff9a1a",2],circuit:["CIRCUIT","Black, with live circuitry","#0b0d13","#2bff9a","#0b0d13",6],holo:["HOLO","Shifts through every colour","#ffffff","#ffffff","#ffffff",3]},Ti={paint:{name:"PAINT",items:Object.fromEntries(Object.entries(Mn).map(([s,t])=>[s,[t[0],t[1]]]))},env:{name:"WORLD",items:Object.fromEntries(Object.values(Ce).map(s=>[s.id,[s.name,s.desc]]))},trail:{name:"TRAIL",items:{ion:["ION","Twin engine wash"],helix:["HELIX","Two strands, one path"],ribbon:["RIBBON","A wide sheet of light"],pulse:["PULSE","Chevrons off each wingtip"],spectrum:["SPECTRUM","Four-line light staff"],comet:["COMET","Burning triple plume"],prismatic:["PRISMATIC","Every colour at once"]}},fx:{name:"IMPACT FX",items:{sparks:["SPARKS","Hot streaks"],shards:["SHARDS","Broken glass"],rings:["RINGS","Sonic ripples"],pixels:["PIXELS","Voxel scatter"]}},orb:{name:"ENERGY",items:{orb:["ORB","Standard issue"],shard:["SHARD","Cut crystal"],halo:["HALO","Hex rings"],cube:["CUBE","Perfect solids"],delta:["DELTA","Tetrahedra"],star:["STAR","Spiked sparks"]}},od:{name:"OVERDRIVE",items:{hyperlight:["HYPERLIGHT","Everything turns to light"],fracture:["FRACTURE","Reality splinters at the edges"],singularity:["SINGULARITY","Space bends around you"],whiteout:["WHITEOUT","Colour itself burns away"],solar:["SOLAR","Ride the flare"]}}},Gh={};for(let s of os)s.reward&&(Gh[s.reward.join(":")]=s);var mr=(s,t)=>Gh[`${s}:${t}`]||null,da=class{constructor(t){this.save=t}get d(){return this.save.data}viaPortal(t,e){return t==="env"&&e!=="meridian"&&!mr(t,e)}has(t,e){if(this.viaPortal(t,e))return this.d.envs.includes(e);let i=mr(t,e);return!i||!!this.d.ach[i.id]}isNew(t,e){return(!!mr(t,e)||this.viaPortal(t,e))&&this.has(t,e)&&!this.d.seen.includes(`${t}:${e}`)}get newCount(){let t=0;for(let e in Ti)for(let i in Ti[e].items)this.isNew(e,i)&&t++;return t}markSeen(t){for(let e in Ti[t].items)this.isNew(t,e)&&this.d.seen.push(`${t}:${e}`)}snapshot(t,e,i=!1){let n=t.stats,r=this.d.daily[Ts()];return{...n,bestSmash:Math.max(n.bestSmash,t.odSmash),score:Math.floor(t.score),dist:t.dist,time:t.time,mode:t.mode.id,diff:t.mode.diff,env:e,route:t.visited,finished:i,prevDaily:r?r.score:0}}check(t){let e=[];for(let i of os)!this.d.ach[i.id]&&i.value(t,this.d)>=i.goal&&(this.d.ach[i.id]=new Date().toISOString(),e.push(i));return e.length&&this.save.write(),e}next(t){let e=null;for(let i of os){if(this.d.ach[i.id])continue;let n=Math.min(1,i.value(t,this.d)/i.goal);(!e||n>e.pct)&&(e={a:i,pct:n,value:Math.min(i.goal,i.value(t,this.d))})}return e}commit(t){let e=this.d,i=e.totals,n=rs(t.mode,t.diff),r=e.best[n]||{score:0,dist:0,time:0,combo:0,speed:0};i.runs++,i.time+=t.time;for(let l of["dist","orbs","prisms","near","perfect","smashes","overdrives","hits","score"])i[l]+=t[l];for(let l of["maxCombo","maxMult","maxSpeed","bestSmash","bestNearStreak"])i[l]=Math.max(i[l],t[l]);let a=t.score>r.score,o=r.score;if(t.mode==="daily"){let l=Ts(),c=e.daily[l]||{score:0,dist:0,runs:0};o=c.score,a=t.score>c.score,e.daily[l]={score:Math.max(c.score,t.score),dist:Math.max(c.dist,t.dist),runs:c.runs+1};let h=Object.keys(e.daily).sort();for(;h.length>60;)delete e.daily[h.shift()]}return t.mode==="level"?(this.save.write(),{isBest:!1,previous:0}):(e.best[n]={score:Math.max(r.score,t.score),dist:Math.max(r.dist,t.dist),time:Math.max(r.time,t.time),combo:Math.max(r.combo,t.maxCombo),speed:Math.max(r.speed,t.maxSpeed)},this.save.write(),{isBest:a,previous:o})}commitLevel(t,{i:e,diff:i},n){this.commit(t);let r=this.d.levels[e]||={},a=r[i]||{stars:[!1,!1,!1],score:0},o=n.finished,l=[o,o&&n.stats.orbs>=n.gen.orbTotal*Lh,o&&n.stats.hits===0],c=a.stars.map((d,u)=>d||l[u]),h=c.filter(Boolean).length-a.stars.filter(Boolean).length;return r[i]={stars:c,score:o?Math.max(a.score,t.score):a.score},this.save.write(),{i:e,diff:i,got:l,stars:c,isBest:o&&t.score>a.score,previous:a.score,bonus:h*150*(1+bn.indexOf(i)),next:o&&e+1<Re.length?e+1:null}}levelBest(t,e){return{score:this.d.levels[t]?.[e]?.score||0,dist:0}}levelOpen(t){return t===0||bn.some(e=>this.d.levels[t-1]?.[e]?.stars?.[0])}levelsDone(){return Re.filter((t,e)=>bn.some(i=>this.d.levels[e]?.[i]?.stars?.[0])).length}starCount(){let t=0;for(let e in this.d.levels)for(let i in this.d.levels[e])t+=this.d.levels[e][i].stars.filter(Boolean).length;return t}bestFor(t){return t==="daily"?this.d.daily[Ts()]||{score:0,dist:0,runs:0}:this.d.best[t]||{score:0,dist:0}}};var hu=0,gc=1,uu=2;var Fr=1,du=2,js=3,Yi=0,Ge=1,pe=2,xs=0,Qs=1,In=2,vc=3,xc=4,fu=5;var _s=100,pu=101,mu=102,gu=103,vu=104,xu=200,_u=201,yu=202,bu=203,_c=204,yc=205,Mu=206,Su=207,wu=208,Eu=209,Tu=210,Au=211,Ru=212,Cu=213,Pu=214,Oa=0,Ua=1,Fa=2,qs=3,Ba=4,ka=5,za=6,Ha=7,bc=0,Iu=1,Lu=2,pn=0,Mc=1,Sc=2,wc=3,Ec=4,Tc=5,Ac=6,Rc=7;var Cc=300,ys=301,tr=302,mo=303,go=304,Ga=1e3,un=1001,Va=1002,Je=1003,Du=1004;var Br=1005;var je=1006,vo=1007;var Ln=1008;var Li=1009,Pc=1010,Ic=1011,er=1012,xo=1013,nn=1014,sn=1015,Di=1016,_o=1017,yo=1018,bs=1020,Lc=35902,Dc=35899,Nc=1021,Oc=1022,rn=1023,Cn=1026,Dn=1027,Uc=1028,bo=1029,Jn=1030,Mo=1031;var So=1033,kr=33776,zr=33777,Hr=33778,Gr=33779,wo=35840,Eo=35841,To=35842,Ao=35843,Ro=36196,Co=37492,Po=37496,Io=37488,Lo=37489,Vr=37490,Do=37491,No=37808,Oo=37809,Uo=37810,Fo=37811,Bo=37812,ko=37813,zo=37814,Ho=37815,Go=37816,Vo=37817,Wo=37818,qo=37819,Xo=37820,$o=37821,Yo=36492,Ko=36494,Zo=36495,Jo=36283,jo=36284,Wr=36285,Qo=36286;var br=2300,Wa=2301,Da=2302,hc=2303,uc=2400,dc=2401,fc=2402;var Nu=3200;var Fc=0,Ou=1,Nn="",Ci="srgb",ds="srgb-linear",Mr="linear",ue="srgb";var Na=7680;var Uu=519,Fu=512,Bu=513,ku=514,Bc=515,zu=516,Hu=517,kc=518,zc=519,Gu=35044,Ms=35048;var Hc="300 es",Wi=2e3,Sr=2001;function yf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function bf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vu(){let s=wr("canvas");return s.style.display="block",s}var Vh={},Xs=null;function Gc(...s){let t="THREE."+s.shift();Xs?Xs("log",t,...s):console.log(t,...s)}function Wu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=Wu(s);let t="THREE."+s.shift();if(Xs)Xs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Nt(...s){s=Wu(s);let t="THREE."+s.shift();if(Xs)Xs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function yr(...s){let t=s.join(" ");t in Vh||(Vh[t]=!0,Dt(...s))}function qu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Xu={[Oa]:Oa,[Fa]:za,[Ba]:Ba,[qs]:ka,[Ua]:Ua,[za]:Fa,[Ha]:Ha,[ka]:qs},dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vl=Math.PI/180,qa=180/Math.PI;function qr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[s&255]+li[s>>8&255]+li[s>>16&255]+li[s>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Mf(s,t){return(s%t+t)%t}function Wl(s,t,e){return(1-e)*s+e*t}function $u(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Vc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(s,t){if(t.constructor===Float32Array)return s;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function wf(s,t){if(t.constructor===Float32Array)return s;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ql.copy(this).projectOnVector(t),this.sub(ql)}reflect(t){return this.sub(ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new F,Wh=new Xi,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=n[0],m=n[3],g=n[6],_=n[1],w=n[4],M=n[7],T=n[2],E=n[5],x=n[8];return r[0]=a*v+o*_+l*T,r[3]=a*m+o*w+l*E,r[6]=a*g+o*M+l*x,r[1]=c*v+h*_+d*T,r[4]=c*m+h*w+d*E,r[7]=c*g+h*M+d*x,r[2]=u*v+f*_+p*T,r[5]=u*m+f*w+p*E,r[8]=u*g+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=u*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new Ot,qh=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){let s={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(n.r=Rn(n.r),n.g=Rn(n.g),n.b=Rn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(n.r=Ws(n.r),n.g=Ws(n.g),n.b=Ws(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Nn?Mr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ds]:{primaries:t,whitePoint:i,transfer:Mr,toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),s}var Qt=Ef();function Rn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Is,Xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Is===void 0&&(Is=wr("canvas")),Is.width=t.width,Is.height=t.height;let n=Is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Is}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Rn(e[i]/255)*255):e[i]=Rn(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tf=0,$s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push($l(n[a].image)):r.push($l(n[a]))}else r=$l(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function $l(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Af=0,Yl=new F,bi=class s extends dn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=un,n=un,r=je,a=Ln,o=rn,l=Li,c=s.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=qr(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ga:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ga:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=Cc;bi.DEFAULT_ANISOTROPY=1;var se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(f+1)/2,T=(g+1)/2,E=(h+u)/4,x=(d+v)/4,S=(p+m)/4;return w>M&&w>T?w<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(w),n=E/i,r=x/i):M>T?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=E/n,r=S/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=x/r,n=S/r),this.set(i,n,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends dn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new bi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends $a{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Er=class extends bi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Je,this.minFilter=Je,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends bi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Je,this.minFilter=Je,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var we=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,f,p,v,m)}set(t,e,i,n,r,a,o,l,c,h,d,u,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),a=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rf,t,Cf)}lookAt(t,e,i){let n=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),Hn.crossVectors(i,Ai),Hn.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),Hn.crossVectors(i,Ai)),Hn.normalize(),fa.crossVectors(Ai,Hn),n[0]=Hn.x,n[4]=fa.x,n[8]=Ai.x,n[1]=Hn.y,n[5]=fa.y,n[9]=Ai.y,n[2]=Hn.z,n[6]=fa.z,n[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],w=i[7],M=i[11],T=i[15],E=n[0],x=n[4],S=n[8],L=n[12],C=n[1],I=n[5],O=n[9],k=n[13],R=n[2],H=n[6],W=n[10],q=n[14],nt=n[3],Y=n[7],tt=n[11],et=n[15];return r[0]=a*E+o*C+l*R+c*nt,r[4]=a*x+o*I+l*H+c*Y,r[8]=a*S+o*O+l*W+c*tt,r[12]=a*L+o*k+l*q+c*et,r[1]=h*E+d*C+u*R+f*nt,r[5]=h*x+d*I+u*H+f*Y,r[9]=h*S+d*O+u*W+f*tt,r[13]=h*L+d*k+u*q+f*et,r[2]=p*E+v*C+m*R+g*nt,r[6]=p*x+v*I+m*H+g*Y,r[10]=p*S+v*O+m*W+g*tt,r[14]=p*L+v*k+m*q+g*et,r[3]=_*E+w*C+M*R+T*nt,r[7]=_*x+w*I+M*H+T*Y,r[11]=_*S+w*O+M*W+T*tt,r[15]=_*L+w*k+M*q+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*f-c*u,w=o*f-c*d,M=o*u-l*d,T=a*f-c*h,E=a*u-l*h,x=a*d-o*h;return e*(v*_-m*w+g*M)-i*(p*_-m*T+g*E)+n*(p*w-v*T+g*x)-r*(p*M-v*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-i*a,w=e*l-n*a,M=e*c-r*a,T=i*l-n*o,E=i*c-r*o,x=n*c-r*l,S=h*v-d*p,L=h*m-u*p,C=h*g-f*p,I=d*m-u*v,O=d*g-f*v,k=u*g-f*m,R=_*k-w*O+M*I+T*C-E*L+x*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/R;return t[0]=(o*k-l*O+c*I)*H,t[1]=(n*O-i*k-r*I)*H,t[2]=(v*x-m*E+g*T)*H,t[3]=(u*E-d*x-f*T)*H,t[4]=(l*C-a*k-c*L)*H,t[5]=(e*k-n*C+r*L)*H,t[6]=(m*M-p*x-g*w)*H,t[7]=(h*x-u*M+f*w)*H,t[8]=(a*O-o*C+c*S)*H,t[9]=(i*C-e*O-r*S)*H,t[10]=(p*E-v*M+g*_)*H,t[11]=(d*M-h*E-f*_)*H,t[12]=(o*L-a*I-l*S)*H,t[13]=(e*I-i*L+n*S)*H,t[14]=(v*w-p*T-m*_)*H,t[15]=(h*T-d*w+u*_)*H,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,v=a*h,m=a*d,g=o*d,_=l*c,w=l*h,M=l*d,T=i.x,E=i.y,x=i.z;return n[0]=(1-(v+g))*T,n[1]=(f+M)*T,n[2]=(p-w)*T,n[3]=0,n[4]=(f-M)*E,n[5]=(1-(u+g))*E,n[6]=(m+_)*E,n[7]=0,n[8]=(p+w)*x,n[9]=(m-_)*x,n[10]=(1-(u+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ls.set(n[0],n[1],n[2]).length(),o=Ls.set(n[4],n[5],n[6]).length(),l=Ls.set(n[8],n[9],n[10]).length();r<0&&(a=-a),ji.copy(this);let c=1/a,h=1/o,d=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=d,ji.elements[9]*=d,ji.elements[10]*=d,e.setFromRotationMatrix(ji),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Wi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Wi)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Sr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Wi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Wi)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Sr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ls=new F,ji=new we,Rf=new F(0,0,0),Cf=new F(1,1,1),Hn=new F,fa=new F,Ai=new F,$h=new we,Yh=new Xi,fn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $h.makeRotationFromQuaternion(t),this.setFromRotationMatrix($h,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pf=0,Kh=new F,Ds=new Xi,Sn=new we,pa=new F,gr=new F,If=new F,Lf=new Xi,Zh=new F(1,0,0),Jh=new F(0,1,0),jh=new F(0,0,1),Qh={type:"added"},Df={type:"removed"},Ns={type:"childadded",child:null},Kl={type:"childremoved",child:null},$i=class s extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new fn,i=new Xi,n=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new we},normalMatrix:{value:new Ot}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis(Jh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis(Jh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?pa.copy(t):pa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(gr,pa,this.up):Sn.lookAt(pa,gr,this.up),this.quaternion.setFromRotationMatrix(Sn),n&&(Sn.extractRotation(n.matrixWorld),Ds.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qh),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Df),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qh),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,If),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$i.DEFAULT_UP=new F(0,1,0);$i.DEFAULT_MATRIX_AUTO_UPDATE=!0;$i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qi=class extends $i{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nf={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Zl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Qt.workingColorSpace){if(t=Mf(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Zl(a,r,t+1/3),this.g=Zl(a,r,t),this.b=Zl(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ci){function i(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ci){let i=Yu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ci){return Qt.workingToColorSpace(ci.copy(this),t),Math.round(te(ci.r*255,0,255))*65536+Math.round(te(ci.g*255,0,255))*256+Math.round(te(ci.b*255,0,255))}getHexString(t=Ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(ci.copy(this),e);let i=ci.r,n=ci.g,r=ci.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(ci.copy(this),e),t.r=ci.r,t.g=ci.g,t.b=ci.b,t}getStyle(t=Ci){Qt.workingToColorSpace(ci.copy(this),t);let e=ci.r,i=ci.g,n=ci.b;return t!==Ci?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(ma);let i=Wl(Gn.h,ma.h,e),n=Wl(Gn.s,ma.s,e),r=Wl(Gn.l,ma.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new yt;yt.NAMES=Yu;var fs=class extends $i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qi=new F,wn=new F,Jl=new F,En=new F,Os=new F,Us=new F,tu=new F,jl=new F,Ql=new F,tc=new F,ec=new se,ic=new se,nc=new se,Xn=class s{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Qi.subVectors(t,e),n.cross(Qi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Qi.subVectors(n,e),wn.subVectors(i,e),Jl.subVectors(t,e);let a=Qi.dot(Qi),o=Qi.dot(wn),l=Qi.dot(Jl),c=wn.dot(wn),h=wn.dot(Jl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return ec.setScalar(0),ic.setScalar(0),nc.setScalar(0),ec.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,i),nc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ec,r.x),a.addScaledVector(ic,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,i,n){return Qi.subVectors(i,e),wn.subVectors(t,e),Qi.cross(wn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qi.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),Qi.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Os.subVectors(n,i),Us.subVectors(r,i),jl.subVectors(t,i);let l=Os.dot(jl),c=Us.dot(jl);if(l<=0&&c<=0)return e.copy(i);Ql.subVectors(t,n);let h=Os.dot(Ql),d=Us.dot(Ql);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Os,a);tc.subVectors(t,r);let f=Os.dot(tc),p=Us.dot(tc);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Us,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return tu.subVectors(r,n),o=(d-h)/(d-h+(f-p)),e.copy(n).addScaledVector(tu,o);let g=1/(m+v+u);return a=v*g,o=u*g,e.copy(i).addScaledVector(Os,a).addScaledVector(Us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$n=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),va.subVectors(this.max,vr),Fs.subVectors(t.a,vr),Bs.subVectors(t.b,vr),ks.subVectors(t.c,vr),Vn.subVectors(Bs,Fs),Wn.subVectors(ks,Bs),ls.subVectors(Fs,ks);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ls.z,ls.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ls.z,0,-ls.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ls.y,ls.x,0];return!sc(e,Fs,Bs,ks,va)||(e=[1,0,0,0,1,0,0,0,1],!sc(e,Fs,Bs,ks,va))?!1:(xa.crossVectors(Vn,Wn),e=[xa.x,xa.y,xa.z],sc(e,Fs,Bs,ks,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tn=[new F,new F,new F,new F,new F,new F,new F,new F],tn=new F,ga=new $n,Fs=new F,Bs=new F,ks=new F,Vn=new F,Wn=new F,ls=new F,vr=new F,va=new F,xa=new F,cs=new F;function sc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){cs.fromArray(s,r);let o=n.x*Math.abs(cs.x)+n.y*Math.abs(cs.y)+n.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fe=new F,_a=new Bt,Of=0,Ie=class extends dn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gu,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=t!==void 0?Vc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wf(t,this.array)}};var Ar=class extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Rr=class extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yt=class extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},Uf=new $n,xr=new F,rc=new F,Ks=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Uf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(xr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(rc)),this.expandByPoint(xr.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ff=0,Vi=new we,ac=new $i,zs=new F,Ri=new $n,_r=new $n,Ze=new F,_e=class s extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yf(t)?Rr:Ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,i){return Vi.makeTranslation(t,e,i),this.applyMatrix4(Vi),this}scale(t,e,i){return Vi.makeScale(t,e,i),this.applyMatrix4(Vi),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(Ri.min,_r.min),Ri.expandByPoint(Ze),Ze.addVectors(Ri.max,_r.max),Ri.expandByPoint(Ze)):(Ri.expandByPoint(_r.min),Ri.expandByPoint(_r.max))}Ri.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ze.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(t,c),Ze.add(zs)),n=Math.max(n,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ie(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new F,l[L]=new F;let h=new F,d=new F,u=new F,f=new Bt,p=new Bt,v=new Bt,m=new F,g=new F;function _(L,C,I){c[L]=c[C]=c[I]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,I),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),v.sub(f);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(O),o[L].add(m),o[C].add(m),o[I].add(m),l[L].add(g),l[C].add(g),l[I].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,C=w.length;L<C;++L){let I=w[L],O=I.start,k=I.count;for(let R=O,H=O+k;R<H;R+=3)_(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let M=new F,T=new F,E=new F,x=new F;function S(L){E.fromBufferAttribute(n,L),x.copy(E);let C=o[L];M.copy(C),M.sub(E.multiplyScalar(E.dot(C))).normalize(),T.crossVectors(x,C);let O=T.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,O)}for(let L=0,C=i.count;L<C;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Ie(u,h,d)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oc=new F,Bf=new F,kf=new Ot,en=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=oc.subVectors(i,e).cross(Bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(oc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||kf.getNormalMatrix(t),n=this.coplanarPoint(oc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zf=0,ps=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=Qs,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=yc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new en().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var An=new F,lc=new F,ya=new F,ba=new F,Ka=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){lc.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ya),o=ba.dot(this.direction),l=-ba.dot(ya),c=ba.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(lc).addScaledVector(ya,u),f}intersectSphere(t,e){if(t.radius<0)return null;An.subVectors(t.center,this.origin);let i=An.dot(this.direction),n=An.dot(An)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,w=i.z-a.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(h),x,S,L,C,I,O,k,R,H,W,q,nt;if(M>=T&&M>=E?(L=l,O=d,H=p,nt=g,l>=0?(x=c,S=h,C=u,I=f,k=v,R=m,W=_,q=w):(x=h,S=c,C=f,I=u,k=m,R=v,W=w,q=_)):T>=E?(L=c,O=u,H=v,nt=_,c>=0?(x=h,S=l,C=f,I=d,k=m,R=p,W=w,q=g):(x=l,S=h,C=d,I=f,k=p,R=m,W=g,q=w)):(L=h,O=f,H=m,nt=w,h>=0?(x=l,S=c,C=d,I=u,k=p,R=v,W=g,q=_):(x=c,S=l,C=u,I=d,k=v,R=p,W=_,q=g)),L===0)return null;let Y=x/L,tt=S/L,et=1/L,Tt=C-Y*O,zt=I-tt*O,J=k-Y*H,gt=R-tt*H,St=W-Y*nt,Pt=q-tt*nt,vt=St*gt-Pt*J,Gt=Tt*Pt-zt*St,De=J*zt-gt*Tt;if(n){if(vt<0||Gt<0||De<0)return null}else if((vt<0||Gt<0||De<0)&&(vt>0||Gt>0||De>0))return null;let Lt=vt+Gt+De;if(Lt===0)return null;let de=et*(vt*O+Gt*H+De*nt);return(Lt>0?de<0:de>0)?null:this.at(de/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Za=class extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},eu=new we,hs=new Ka,Ma=new Ks,iu=new F,Sa=new F,wa=new F,Ea=new F,cc=new F,Ta=new F,nu=new F,Aa=new F,ni=class extends $i{constructor(t=new _e,e=new Za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(cc.fromBufferAttribute(d,t),a?Ta.addScaledVector(cc,h):Ta.addScaledVector(cc.sub(e),h))}e.add(Ta)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(Ma.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Ma,iu)===null||hs.origin.distanceToSquared(iu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),hs.copy(t.ray).applyMatrix4(eu),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=w;M<T;M+=3){let E=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);n=Ra(this,g,t,i,c,h,d,E,x,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);n=Ra(this,a,t,i,c,h,d,_,w,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=w;M<T;M+=3){let E=M,x=M+1,S=M+2;n=Ra(this,g,t,i,c,h,d,E,x,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=m,w=m+1,M=m+2;n=Ra(this,a,t,i,c,h,d,_,w,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Hf(s,t,e,i,n,r,a,o){let l;if(t.side===Ge?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Yi,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Aa);return c<e.near||c>e.far?null:{distance:c,point:Aa.clone(),object:s}}function Ra(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,Sa),s.getVertexPosition(l,wa),s.getVertexPosition(c,Ea);let h=Hf(s,t,e,i,Sa,wa,Ea,nu);if(h){let d=new F;Xn.getBarycoord(nu,Sa,wa,Ea,d),n&&(h.uv=Xn.getInterpolatedAttribute(n,o,l,c,d,new Bt)),r&&(h.uv1=Xn.getInterpolatedAttribute(r,o,l,c,d,new Bt)),a&&(h.normal=Xn.getInterpolatedAttribute(a,o,l,c,d,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Xn.getNormal(Sa,wa,Ea,u.normal),h.face=u,h.barycoord=d}return h}var Ja=class extends bi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Je,h=Je,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class extends Ie{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var us=new Ks,Gf=new Bt(.5,.5),Ca=new F,ms=class{constructor(t=new en,e=new en,i=new en,n=new en,r=new en,a=new en){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],w=r[13],M=r[14],T=r[15];if(n[0].setComponents(c-a,f-h,g-p,T-_).normalize(),n[1].setComponents(c+a,f+h,g+p,T+_).normalize(),n[2].setComponents(c+o,f+d,g+v,T+w).normalize(),n[3].setComponents(c-o,f-d,g-v,T-w).normalize(),i)n[4].setComponents(l,u,m,M).normalize(),n[5].setComponents(c-l,f-u,g-m,T-M).normalize();else if(n[4].setComponents(c-l,f-u,g-m,T-M).normalize(),e===Wi)n[5].setComponents(c+l,f+u,g+m,T+M).normalize();else if(e===Sr)n[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=Gf.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ca.x=n.normal.x>0?t.max.x:t.min.x,Ca.y=n.normal.y>0?t.max.y:t.min.y,Ca.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},su=new we,ja=class s{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new ms),i[n].setFromProjectionMatrix(su,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ms),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Cr=class extends bi{constructor(t=[],e=ys,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Pn=class extends bi{constructor(t,e,i=nn,n,r,a,o=Je,l=Je,c,h=Cn,d=1){if(h!==Cn&&h!==Dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pr=class extends Pn{constructor(t,e=nn,i=ys,n,r,a=Je,o=Je,l,c=Cn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ir=class extends bi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},si=class s extends _e{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(d,2));function p(v,m,g,_,w,M,T,E,x,S,L){let C=M/x,I=T/S,O=M/2,k=T/2,R=E/2,H=x+1,W=S+1,q=0,nt=0,Y=new F;for(let tt=0;tt<W;tt++){let et=tt*I-k;for(let Tt=0;Tt<H;Tt++){let zt=Tt*C-O;Y[v]=zt*_,Y[m]=et*w,Y[g]=R,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[g]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(Tt/x),d.push(1-tt/S),q+=1}}for(let tt=0;tt<S;tt++)for(let et=0;et<x;et++){let Tt=u+et+H*tt,zt=u+et+H*(tt+1),J=u+(et+1)+H*(tt+1),gt=u+(et+1)+H*tt;l.push(Tt,zt,gt),l.push(zt,J,gt),nt+=6}o.addGroup(f,nt,L),f+=nt,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Lr=class s extends _e{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new Bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gi=class s extends _e{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],m=i/2,g=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(f,2));function _(){let M=new F,T=new F,E=0,x=(e-t)/i;for(let S=0;S<=r;S++){let L=[],C=S/r,I=C*(e-t)+t;for(let O=0;O<=n;O++){let k=O/n,R=k*l+o,H=Math.sin(R),W=Math.cos(R);T.x=I*H,T.y=-C*i+m,T.z=I*W,d.push(T.x,T.y,T.z),M.set(H,x,W).normalize(),u.push(M.x,M.y,M.z),f.push(k,1-C),L.push(p++)}v.push(L)}for(let S=0;S<n;S++)for(let L=0;L<r;L++){let C=v[L][S],I=v[L+1][S],O=v[L+1][S+1],k=v[L][S+1];(t>0||L!==0)&&(h.push(C,I,k),E+=3),(e>0||L!==r-1)&&(h.push(I,O,k),E+=3)}c.addGroup(g,E,0),g+=E}function w(M){let T=p,E=new Bt,x=new F,S=0,L=M===!0?t:e,C=M===!0?1:-1;for(let O=1;O<=n;O++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;let I=p;for(let O=0;O<=n;O++){let R=O/n*l+o,H=Math.cos(R),W=Math.sin(R);x.x=L*W,x.y=m*C,x.z=L*H,d.push(x.x,x.y,x.z),u.push(0,C,0),E.x=H*.5+.5,E.y=W*.5*C+.5,f.push(E.x,E.y),p++}for(let O=0;O<n;O++){let k=T+O,R=I+O;M===!0?h.push(R,R+1,k):h.push(R+1,R,k),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ui=class s extends gi{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gs=class s extends _e{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new F,M=new F,T=new F;for(let E=0;E<e.length;E+=3)f(e[E+0],w),f(e[E+1],M),f(e[E+2],T),l(w,M,T,_)}function l(_,w,M,T){let E=T+1,x=[];for(let S=0;S<=E;S++){x[S]=[];let L=_.clone().lerp(M,S/E),C=w.clone().lerp(M,S/E),I=E-S;for(let O=0;O<=I;O++)O===0&&S===E?x[S][O]=L:x[S][O]=L.clone().lerp(C,O/I)}for(let S=0;S<E;S++)for(let L=0;L<2*(E-S)-1;L++){let C=Math.floor(L/2);L%2===0?(u(x[S][C+1]),u(x[S+1][C]),u(x[S][C])):(u(x[S][C+1]),u(x[S+1][C+1]),u(x[S+1][C]))}}function c(_){let w=new F;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(_),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let _=new F;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let M=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(M,1-T)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let w=a[_+0],M=a[_+2],T=a[_+4],E=Math.max(w,M,T),x=Math.min(w,M,T);E>.9&&x<.1&&(w<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,w){let M=_*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function p(){let _=new F,w=new F,M=new F,T=new F,E=new Bt,x=new Bt,S=new Bt;for(let L=0,C=0;L<r.length;L+=9,C+=6){_.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),E.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),T.copy(_).add(w).add(M).divideScalar(3);let I=m(T);v(E,C+0,_,I),v(x,C+2,w,I),v(S,C+4,M,I)}}function v(_,w,M,T){T<0&&_.x===1&&(a[w]=_.x-1),M.x===0&&M.z===0&&(a[w]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Dr=class s extends gs{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Mi=class s extends gs{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Qe=class s extends gs{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},He=class s extends _e{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*u-a;for(let w=0;w<c;w++){let M=w*d-r;p.push(M,-_,0),v.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let w=_+c*g,M=_+c*(g+1),T=_+1+c*(g+1),E=_+1+c*g;f.push(w,M,E),f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Pi=class s extends _e{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let _=[],w=g/i,M=a+w*o,T=t*Math.cos(M),E=Math.sqrt(t*t-T*T),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let L=S/e,C=n+L*r;d.x=-E*Math.cos(C),d.y=T,d.z=E*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(L+x,1-w),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let w=h[g][_+1],M=h[g][_],T=h[g+1][_],E=h[g+1][_+1];(g!==0||a>0)&&f.push(w,M,E),(g!==i-1||l<Math.PI)&&f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Nr=class s extends gs{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Be=class s extends _e{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new F,f=new F,p=new F;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let g=0;g<=n;g++){let _=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/n),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){let g=(n+1)*v+m-1,_=(n+1)*(v-1)+m-1,w=(n+1)*(v-1)+m,M=(n+1)*v+m;l.push(g,_,M),l.push(_,w,M)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ss(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(ru(n))n.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(ru(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function fi(s){let t={};for(let e=0;e<s.length;e++){let i=Ss(s[e]);for(let n in i)t[n]=i[n]}return t}function ru(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Vf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Wc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Ku={clone:Ss,merge:fi},Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new yt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Bt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new F().fromArray(n.value);break;case"v4":this.uniforms[i].value=new se().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new we().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qa=class extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var to=class extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eo=class extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Pa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Yn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},io=class extends Yn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case dc:r=t,o=2*e-i;break;case fc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case dc:a=t,l=2*i-e;break;case fc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,w=(-1-f)*m+(1.5+f)*v+.5*p,M=f*m-f*v;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+_*a[c+T]+w*a[l+T]+M*a[d+T];return r}},no=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},so=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ro=class extends Yn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(n-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*u+p*2,_=d[g],w=d[g+1],M=t*u+p*2,T=h[M],E=h[M+1],x=$f(i,e,_,T,n);r[p]=Zu(x,v,w,E,m)}return r}};function Zu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Xf(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function $f(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Zu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Xf(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ii=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Pa(t.settings)&&(i.settings={inTangents:Hs(t.settings.inTangents,Array),outTangents:Hs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new so(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ro(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case Da:e=this.InterpolantFactoryMethodSmooth;break;case hc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Dt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Pa(this.settings)&&(au(this.settings.inTangents,t),au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Pa(this.settings)&&(ou(this.settings.inTangents,t),ou(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&bf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Da,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Pa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function au(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function ou(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Wa;var Kn=class extends Ii{constructor(t,e,i){super(t,e,i)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=br;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};ao.prototype.ValueTypeName="color";var oo=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};oo.prototype.ValueTypeName="number";var lo=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Or=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends Ii{constructor(t,e,i){super(t,e,i)}};Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=br;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};co.prototype.ValueTypeName="vector";var ho=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ju=new ho,uo=class{constructor(t){this.manager=t!==void 0?t:Ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ia=new F,La=new Xi,hn=new F,vs=class extends $i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ia,La,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ia,La,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qn=new F,lu=new Bt,cu=new Bt,mi=class extends vs{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,lu,cu),e.subVectors(cu,lu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fo=class extends vs{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ur=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Gs=-90,Vs=1,Js=class extends $i{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new mi(Gs,Vs,t,e);n.layers=this.layers,this.add(n);let r=new mi(Gs,Vs,t,e);r.layers=this.layers,this.add(r);let a=new mi(Gs,Vs,t,e);a.layers=this.layers,this.add(a);let o=new mi(Gs,Vs,t,e);o.layers=this.layers,this.add(o);let l=new mi(Gs,Vs,t,e);l.layers=this.layers,this.add(l);let c=new mi(Gs,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},po=class extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qc="\\[\\]\\.:\\/",Yf=new RegExp("["+qc+"]","g"),Xc="[^"+qc+"]",Kf="[^"+qc.replace("\\.","")+"]",Zf=/((?:WC+[\/:])*)/.source.replace("WC",Xc),Jf=/(WCOD+)?/.source.replace("WCOD",Kf),jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),Qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),tp=new RegExp("^"+Zf+Jf+jf+Qf+"$"),ep=["material","materials","bones","map"],pc=class{constructor(t,e,i){let n=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yf,"")}static parseTrackName(t){let e=tp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);ep.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=pc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cx=new Float32Array(1);var mc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function $c(s,t,e,i){let n=ip(i);switch(e){case Nc:return s*t;case Uc:return s*t/n.components*n.byteLength;case bo:return s*t/n.components*n.byteLength;case Jn:return s*t*2/n.components*n.byteLength;case Mo:return s*t*2/n.components*n.byteLength;case Oc:return s*t*3/n.components*n.byteLength;case rn:return s*t*4/n.components*n.byteLength;case So:return s*t*4/n.components*n.byteLength;case kr:case zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Eo:case Ao:return Math.max(s,16)*Math.max(t,8)/4;case wo:case To:return Math.max(s,8)*Math.max(t,8)/2;case Ro:case Co:case Io:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Po:case Vr:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Yo:case Ko:case Zo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Jo:case jo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Wr:case Qo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ip(s){switch(s){case Li:case Pc:return{byteLength:1,components:1};case er:case Ic:case Di:return{byteLength:2,components:1};case _o:case yo:return{byteLength:2,components:4};case nn:case xo:case sn:return{byteLength:4,components:1};case Lc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _d(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function hp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let v=d[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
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
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ep=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Np=`#define PI 3.141592653589793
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
} // validated`,Op=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i0=`#ifdef USE_ENVMAP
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,l0=`uniform sampler2D dfgLUT;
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
}`,c0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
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
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform float backgroundBlurriness;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Um=`#define TOON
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
}`,Fm=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:up,alphahash_pars_fragment:dp,alphamap_fragment:fp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:vp,aomap_pars_fragment:xp,batching_pars_vertex:_p,batching_vertex:yp,begin_vertex:bp,beginnormal_vertex:Mp,bsdfs:Sp,iridescence_fragment:wp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Rp,clipping_planes_vertex:Cp,color_fragment:Pp,color_pars_fragment:Ip,color_pars_vertex:Lp,color_vertex:Dp,common:Np,defaultnormal_vertex:Op,displacementmap_pars_vertex:Up,displacementmap_vertex:Fp,emissivemap_fragment:Bp,emissivemap_pars_fragment:kp,colorspace_fragment:zp,colorspace_pars_fragment:Hp,envmap_fragment:Gp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Wp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:i0,envmap_vertex:Xp,fog_vertex:$p,fog_pars_vertex:Yp,fog_fragment:Kp,fog_pars_fragment:Zp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:jp,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:n0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:a0,lights_physical_fragment:o0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:h0,lights_fragment_end:u0,lightprobes_pars_fragment:d0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:v0,map_pars_fragment:x0,map_particle_fragment:_0,map_particle_pars_fragment:y0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:M0,morphinstance_vertex:S0,morphcolor_vertex:w0,morphnormal_vertex:E0,morphtarget_pars_vertex:T0,morphtarget_vertex:A0,normal_fragment_begin:R0,normal_fragment_maps:C0,normal_pars_fragment:P0,normal_pars_vertex:I0,normal_vertex:L0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:F0,opaque_fragment:B0,packing:k0,premultiplied_alpha_fragment:z0,project_vertex:H0,dithering_fragment:G0,dithering_pars_fragment:V0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:$0,shadowmap_vertex:Y0,shadowmask_pars_fragment:K0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:j0,skinnormal_vertex:Q0,specularmap_fragment:tm,specularmap_pars_fragment:em,tonemapping_fragment:im,tonemapping_pars_fragment:nm,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:am,uv_pars_vertex:om,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:um,backgroundCube_vert:dm,backgroundCube_frag:fm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:vm,distance_vert:xm,distance_frag:_m,equirect_vert:ym,equirect_frag:bm,linedashed_vert:Mm,linedashed_frag:Sm,meshbasic_vert:wm,meshbasic_frag:Em,meshlambert_vert:Tm,meshlambert_frag:Am,meshmatcap_vert:Rm,meshmatcap_frag:Cm,meshnormal_vert:Pm,meshnormal_frag:Im,meshphong_vert:Lm,meshphong_frag:Dm,meshphysical_vert:Nm,meshphysical_frag:Om,meshtoon_vert:Um,meshtoon_frag:Fm,points_vert:Bm,points_frag:km,shadow_vert:zm,shadow_frag:Hm,sprite_vert:Gm,sprite_frag:Vm},mt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},gn={basic:{uniforms:fi([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:fi([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:fi([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:fi([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:fi([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new yt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:fi([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:fi([mt.points,mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:fi([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:fi([mt.common,mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:fi([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:fi([mt.sprite,mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:fi([mt.common,mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:fi([mt.lights,mt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};gn.physical={uniforms:fi([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var tl={r:0,b:0,g:0},Wm=new we,yd=new Ot;yd.set(-1,0,0,0,1,0,0,0,1);function qm(s,t,e,i,n,r){let a=new yt(0),o=n===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let M=_.backgroundBlurriness>0;w=t.get(w,M)}return w}function p(_){let w=!1,M=f(_);M===null?m(a,o):M&&M.isColor&&(m(M,1),w=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(_,w){let M=f(w);M&&M.isCubeTexture?(c===void 0&&(c=new ni(new si(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Ss(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yd),c.material.toneMapped=Qt.getTransfer(M.colorSpace)!==ue,(h!==M||d!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ni(new He(2,2),new di({name:"BackgroundMaterial",uniforms:Ss(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(M.colorSpace)!==ue,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,w){_.getRGB(tl,Wc(s)),e.buffers.color.setClear(tl.r,tl.g,tl.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:v,dispose:g}}function Xm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(I,O,k,R,H){let W=!1,q=d(I,R,k,O);r!==q&&(r=q,c(r.object)),W=f(I,R,k,H),W&&p(I,R,k,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(I,O,k,R),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,O,k,R){let H=R.wireframe===!0,W=i[O.id];W===void 0&&(W={},i[O.id]=W);let q=I.isInstancedMesh===!0?I.id:0,nt=W[q];nt===void 0&&(nt={},W[q]=nt);let Y=nt[k.id];Y===void 0&&(Y={},nt[k.id]=Y);let tt=Y[H];return tt===void 0&&(tt=u(l()),Y[H]=tt),tt}function u(I){let O=[],k=[],R=[];for(let H=0;H<e;H++)O[H]=0,k[H]=0,R[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:R,object:I,attributes:{},index:null}}function f(I,O,k,R){let H=r.attributes,W=O.attributes,q=0,nt=k.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let et=H[Y],Tt=W[Y];if(Tt===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(Tt=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(Tt=I.instanceColor)),et===void 0||et.attribute!==Tt||Tt&&et.data!==Tt.data)return!0;q++}return r.attributesNum!==q||r.index!==R}function p(I,O,k,R){let H={},W=O.attributes,q=0,nt=k.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let et=W[Y];et===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));let Tt={};Tt.attribute=et,et&&et.data&&(Tt.data=et.data),H[Y]=Tt,q++}r.attributes=H,r.attributesNum=q,r.index=R}function v(){let I=r.newAttributes;for(let O=0,k=I.length;O<k;O++)I[O]=0}function m(I){g(I,0)}function g(I,O){let k=r.newAttributes,R=r.enabledAttributes,H=r.attributeDivisors;k[I]=1,R[I]===0&&(s.enableVertexAttribArray(I),R[I]=1),H[I]!==O&&(s.vertexAttribDivisor(I,O),H[I]=O)}function _(){let I=r.newAttributes,O=r.enabledAttributes;for(let k=0,R=O.length;k<R;k++)O[k]!==I[k]&&(s.disableVertexAttribArray(k),O[k]=0)}function w(I,O,k,R,H,W,q){q===!0?s.vertexAttribIPointer(I,O,k,H,W):s.vertexAttribPointer(I,O,k,R,H,W)}function M(I,O,k,R){v();let H=R.attributes,W=k.getAttributes(),q=O.defaultAttributeValues;for(let nt in W){let Y=W[nt];if(Y.location>=0){let tt=H[nt];if(tt===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){let et=tt.normalized,Tt=tt.itemSize,zt=t.get(tt);if(zt===void 0)continue;let J=zt.buffer,gt=zt.type,St=zt.bytesPerElement,Pt=gt===s.INT||gt===s.UNSIGNED_INT||tt.gpuType===xo;if(tt.isInterleavedBufferAttribute){let vt=tt.data,Gt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,De=tt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Lt=0;Lt<Y.locationSize;Lt++)g(Y.location+Lt,vt.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Lt=0;Lt<Y.locationSize;Lt++)m(Y.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Lt=0;Lt<Y.locationSize;Lt++)w(Y.location+Lt,Tt/Y.locationSize,gt,et,Gt*St,(De+Tt/Y.locationSize*Lt)*St,Pt)}else{if(tt.isInstancedBufferAttribute){for(let vt=0;vt<Y.locationSize;vt++)g(Y.location+vt,tt.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<Y.locationSize;vt++)m(Y.location+vt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let vt=0;vt<Y.locationSize;vt++)w(Y.location+vt,Tt/Y.locationSize,gt,et,Tt*St,Tt/Y.locationSize*vt*St,Pt)}}else if(q!==void 0){let et=q[nt];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(Y.location,et);break;case 3:s.vertexAttrib3fv(Y.location,et);break;case 4:s.vertexAttrib4fv(Y.location,et);break;default:s.vertexAttrib1fv(Y.location,et)}}}}_()}function T(){L();for(let I in i){let O=i[I];for(let k in O){let R=O[k];for(let H in R){let W=R[H];for(let q in W)h(W[q].object),delete W[q];delete R[H]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let O=i[I.id];for(let k in O){let R=O[k];for(let H in R){let W=R[H];for(let q in W)h(W[q].object),delete W[q];delete R[H]}}delete i[I.id]}function x(I){for(let O in i){let k=i[O];for(let R in k){let H=k[R];if(H[I.id]===void 0)continue;let W=H[I.id];for(let q in W)h(W[q].object),delete W[q];delete H[I.id]}}}function S(I){for(let O in i){let k=i[O],R=I.isInstancedMesh===!0?I.id:0,H=k[R];if(H!==void 0){for(let W in H){let q=H[W];for(let nt in q)h(q[nt].object),delete q[nt];delete H[W]}delete k[R],Object.keys(k).length===0&&delete i[O]}}}function L(){C(),a=!0,r!==n&&(r=n,c(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function $m(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ym(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==rn&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Li&&x!==sn&&!S&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:E}}function Km(s){let t=this,e=null,i=0,n=!1,r=!1,a=new en,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,w=_*4,M=g.clippingState||null;l.value=M,M=h(p,u,w,f);for(let T=0;T!==w;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=f;w!==v;++w,M+=4)a.copy(d[w]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Yr=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Cr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new si(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ge,blending:xs});r.uniforms.tEquirect.value=e;let a=new ni(n,r),o=e.minFilter;return e.minFilter===Ln&&(e.minFilter=je),new Js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},ju=256,Zm=3,Jm=20,bd=256,Md=16,jm=3,Qm=new F,tg=new yt,il=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Js(1,10,null),this._boxMesh=new ni(new si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Qm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(tg));let m=new Js(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ju,$u(t))}_fromTexture(t,e){t.mapping===ys||t.mapping===tr?this._setSize(t.image.length===0?ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Qu(t,!1,!1),i=Math.log2(t)-Zm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ys||t.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=eg(),this._integrationMaterial=ig());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Md);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-jm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(bd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ng());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Qu(s,t,e){return new Yr(s,{minFilter:Ln,generateMipmaps:t,type:Di,colorSpace:ds,depthBuffer:e})}function Kr(s,t,e){return new di({name:s,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:Ge,blending:xs,depthTest:!1,depthWrite:!1})}function eg(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bd}u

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
	`)}function ig(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Md}},`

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
	`)}function ng(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jm}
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
	`)}function td(){return Kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ed(){return Kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sg(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===mo||f===go)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Yr(p.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===mo||f===go,v=f===ys||f===tr;if(p||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new il(s)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new il(s)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===mo?u.mapping=ys:f===go&&(u.mapping=tr),u}function l(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function rg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&yr("WebGLRenderer: "+i+" extension not supported."),n}}}function ag(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,w=m.count>=65535?Rr:Ar,M=new w(Math.ceil(_/3)*6,1),T=M.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,L=0;S<_;S+=3){let C=x[S+0],I=x[S+1],O=x[S+2];T[L++]=C,T[L++]=I,T[L++]=I,T[L++]=O,T[L++]=O,T[L++]=C}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){let L=x+0,C=x+1,I=x+2;T[S++]=L,T[S++]=C,T[S++]=C,T[S++]=I,T[S++]=I,T[S++]=L}}M.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,M)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in n){let v=n[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function og(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function cg(s,t,e){let i=new WeakMap,n=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let L=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*T*4*d),x=new Er(E,M,T,d);x.type=sn,x.needsUpdate=!0;let S=w*4;for(let C=0;C<d;C++){let I=m[C],O=g[C],k=_[C],R=M*T*4*C;for(let H=0;H<I.count;H++){let W=H*S;f===!0&&(n.fromBufferAttribute(I,H),E[R+W+0]=n.x,E[R+W+1]=n.y,E[R+W+2]=n.z,E[R+W+3]=0),p===!0&&(n.fromBufferAttribute(O,H),E[R+W+4]=n.x,E[R+W+5]=n.y,E[R+W+6]=n.z,E[R+W+7]=0),v===!0&&(n.fromBufferAttribute(k,H),E[R+W+8]=n.x,E[R+W+9]=n.y,E[R+W+10]=n.z,E[R+W+11]=k.itemSize===4?n.w:1)}}u={count:d,texture:x,size:new Bt(M,T)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function hg(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ug={[Mc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[wc]:"CINEON_TONE_MAPPING",[Ec]:"ACES_FILMIC_TONE_MAPPING",[Ac]:"AGX_TONE_MAPPING",[Rc]:"NEUTRAL_TONE_MAPPING",[Tc]:"CUSTOM_TONE_MAPPING"};function dg(s,t,e,i,n,r){let a=new hi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _e;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let d=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ni(h,d),f=new fo(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,w=[],M=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let x=0;x<w.length;x++){let S=w[x];S.setSize&&S.setSize(T,E)}},this.setEffects=function(T){w=T,M=w.length>0&&w[0].isRenderPass===!0;let E=a.width,x=a.height;w.length>0&&o===null&&(o=new hi(E,x,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new hi(E,x,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&w.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Pn(E,x),r===!0&&(c.format=Dn,c.type=bs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<w.length;L++){let C=w[L];C.setSize&&C.setSize(E,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,E){if(m||T.toneMapping===pn&&w.length===0)return!1;if(_=E,E!==null){let x=E.width,S=E.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=pn,!0},this.hasRenderPass=function(){return M},this.end=function(T,E){T.toneMapping=g,m=!0;let x=a,S=o;for(let L=0;L<w.length;L++){let C=w[L];C.enabled!==!1&&(C.render(T,S,x,E),C.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,d.defines={},Qt.getTransfer(p)===ue&&(d.defines.SRGB_TRANSFER="");let L=ug[v];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(u,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Sd=new bi,wd=new Pn(1,1),Ed=new Pr(1),Td=new Er,Ad=new Ya,Rd=new Cr,id=[],nd=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function nr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=id[n];if(r===void 0&&(r=new Float32Array(n),id[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ve(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function We(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function sl(s,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function fg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2fv(this.addr,t),We(e,t)}}function mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;s.uniform3fv(this.addr,t),We(e,t)}}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4fv(this.addr,t),We(e,t)}}function vg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;ad.set(i),s.uniformMatrix2fv(this.addr,!1,ad),We(e,i)}}function xg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;rd.set(i),s.uniformMatrix3fv(this.addr,!1,rd),We(e,i)}}function _g(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;sd.set(i),s.uniformMatrix4fv(this.addr,!1,sd),We(e,i)}}function yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2iv(this.addr,t),We(e,t)}}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3iv(this.addr,t),We(e,t)}}function Sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4iv(this.addr,t),We(e,t)}}function wg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2uiv(this.addr,t),We(e,t)}}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3uiv(this.addr,t),We(e,t)}}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4uiv(this.addr,t),We(e,t)}}function rl(s){return s.version===0&&(s.compareFunction=zc,s.needsUpdate=!0),s}function Rg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=rl(wd):r=Sd,e.setTexture2D(t||r,n)}function Cg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ad,n)}function Pg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=rl(Ed):r=Rd,e.setTextureCube(t||r,n)}function Ig(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Td,n)}function Lg(s){switch(s){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return vg;case 35675:return xg;case 35676:return _g;case 5124:case 35670:return yg;case 35667:case 35671:return bg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return wg;case 36294:return Eg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Dg(s,t){s.uniform1fv(this.addr,t)}function Ng(s,t){let e=nr(t,this.size,2);s.uniform2fv(this.addr,e)}function Og(s,t){let e=nr(t,this.size,3);s.uniform3fv(this.addr,e)}function Ug(s,t){let e=nr(t,this.size,4);s.uniform4fv(this.addr,e)}function Fg(s,t){let e=nr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Bg(s,t){let e=nr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function kg(s,t){let e=nr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function zg(s,t){s.uniform1iv(this.addr,t)}function Hg(s,t){s.uniform2iv(this.addr,t)}function Gg(s,t){s.uniform3iv(this.addr,t)}function Vg(s,t){s.uniform4iv(this.addr,t)}function Wg(s,t){s.uniform1uiv(this.addr,t)}function qg(s,t){s.uniform2uiv(this.addr,t)}function Xg(s,t){s.uniform3uiv(this.addr,t)}function $g(s,t){s.uniform4uiv(this.addr,t)}function Yg(s,t,e){let i=this.cache,n=t.length,r=sl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=rl(wd):a=Sd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Kg(s,t,e){let i=this.cache,n=t.length,r=sl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Ad,r[a])}function Zg(s,t,e){let i=this.cache,n=t.length,r=sl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=rl(Ed):a=Rd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Jg(s,t,e){let i=this.cache,n=t.length,r=sl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Td,r[a])}function jg(s){switch(s){case 5126:return Dg;case 35664:return Ng;case 35665:return Og;case 35666:return Ug;case 35674:return Fg;case 35675:return Bg;case 35676:return kg;case 5124:case 35670:return zg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return qg;case 36295:return Xg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}var Zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}},Jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function od(s,t){s.seq.push(t),s.map[t.id]=t}function Qg(s,t,e){let i=s.name,n=i.length;for(Yc.lastIndex=0;;){let r=Yc.exec(i),a=Yc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){od(e,c===void 0?new Zc(o,s,t):new Jc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new jc(o),od(e,d)),e=d}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Qg(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ld(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var tv=37297,ev=0;function iv(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var cd=new Ot;function nv(s){Qt._getMatrix(cd,Qt.workingColorSpace,s);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case Mr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function hd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+iv(s.getShaderSource(t),o)}else return r}function sv(s,t){let e=nv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rv={[Mc]:"Linear",[Sc]:"Reinhard",[wc]:"Cineon",[Ec]:"ACESFilmic",[Ac]:"AgX",[Rc]:"Neutral",[Tc]:"Custom"};function av(s,t){let e=rv[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var el=new F;function ov(){Qt.getLuminanceCoefficients(el);let s=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function cv(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function hv(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function $r(s){return s!==""}function ud(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(s){return s.replace(uv,dv)}function dv(s,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qc(e)}var fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(s){return s.replace(fv,pv)}function pv(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function pd(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var mv={[Fr]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function gv(s){return mv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vv={[tr]:"ENVMAP_MODE_REFRACTION"};function xv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":vv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _v={[bc]:"ENVMAP_BLENDING_MULTIPLY",[Iu]:"ENVMAP_BLENDING_MIX",[Lu]:"ENVMAP_BLENDING_ADD"};function yv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":_v[s.combine]||"ENVMAP_BLENDING_NONE"}function bv(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xv(e),d=yv(e),u=lv(e),f=cv(r),p=n.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter($r).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter($r).join(`
`),m.length>0&&(m+=`
`)):(v=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),m=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pn?"#define TONE_MAPPING":"",e.toneMapping!==pn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==pn?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,sv("linearToOutputTexel",e.outputColorSpace),ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),a=Qc(a),a=ud(a,e),a=dd(a,e),o=Qc(o),o=ud(o,e),o=dd(o,e),a=fd(a),o=fd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,w=g+m+o,M=ld(n,n.VERTEX_SHADER,_),T=ld(n,n.FRAGMENT_SHADER,w);n.attachShader(p,M),n.attachShader(p,T),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function E(C){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(p)||"",O=n.getShaderInfoLog(M)||"",k=n.getShaderInfoLog(T)||"",R=I.trim(),H=O.trim(),W=k.trim(),q=!0,nt=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,M,T);else{let Y=hd(n,M,"vertex"),tt=hd(n,T,"fragment");Nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+Y+`
`+tt)}else R!==""?Dt("WebGLProgram: Program Info Log:",R):(H===""||W==="")&&(nt=!1);nt&&(C.diagnostics={runnable:q,programLog:R,vertexShader:{log:H,prefix:v},fragmentShader:{log:W,prefix:m}})}n.deleteShader(M),n.deleteShader(T),x=new ir(n,p),S=hv(n,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(p,tv)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ev++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var Mv=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new eh(t),e.set(t,i)),i}},eh=class{constructor(t){this.id=Mv++,this.code=t,this.usedTimes=0}};function Sv(s){return s===Jn||s===Vr||s===Wr}function wv(s,t,e,i,n,r){let a=new Tr,o=new th,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,L,C,I,O){let k=C.fog,R=I.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||H,W),nt=u[x.type],Y=i.precision;x.precision!==null&&(Y=i.getMaxPrecision(x.precision),Y!==x.precision&&Dt("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let tt=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,et=tt!==void 0?tt.length:0,Tt=0;R.morphAttributes.position!==void 0&&(Tt=1),R.morphAttributes.normal!==void 0&&(Tt=2),R.morphAttributes.color!==void 0&&(Tt=3);let zt,J,gt,St;if(nt){let pt=gn[nt];zt=pt.vertexShader,J=pt.fragmentShader}else{zt=x.vertexShader,J=x.fragmentShader;let pt=o.getVertexShaderStage(x),fe=o.getFragmentShaderStage(x);o.update(x,pt,fe),gt=pt.id,St=fe.id}let Pt=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Gt=I.isInstancedMesh===!0,De=I.isBatchedMesh===!0,Lt=!!x.map,de=!!x.matcap,me=!!q,Zt=me&&q.isPMREMTexture===!0,ei=!!x.aoMap,ke=!!x.lightMap,_i=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,ln=!!x.displacementMap,$e=!!x.emissiveMap,Fi=!!x.metalnessMap,Bi=!!x.roughnessMap,ki=x.anisotropy>0,U=x.clearcoat>0,zi=x.diffuseRoughness>0,Me=x.dispersion>0,Se=x.retroreflectivity>0,ft=x.iridescence>0,ze=x.sheen>0,It=x.transmission>0,Ft=ki&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,G=U&&!!x.clearcoatRoughnessMap,it=zi&&!!x.diffuseRoughnessMap,Q=ft&&!!x.iridescenceMap,at=ft&&!!x.iridescenceThicknessMap,ut=ze&&!!x.sheenColorMap,K=ze&&!!x.sheenRoughnessMap,Z=!!x.specularMap,lt=!!x.specularColorMap,P=!!x.specularIntensityMap,j=It&&!!x.transmissionMap,$=It&&!!x.thicknessMap,ct=!!x.gradientMap,rt=!!x.alphaMap,ot=x.alphaTest>0,Rt=!!x.alphaHash,qt=!!x.extensions,st=pn;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(st=s.toneMapping);let Ct=Zt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Wt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:zt,fragmentShader:J,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:De,batchingColor:De&&I._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&I.instanceColor!==null,instancingMorph:Gt&&I.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Lt,matcap:de,envMap:me,envMapMode:me&&q.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Ct.length-1:null,envMapSize:Zt?Ct[0].width:null,aoMap:ei,lightMap:ke,bumpMap:_i,normalMap:Ee,displacementMap:ln,emissiveMap:$e,normalMapObjectSpace:Ee&&x.normalMapType===Ou,normalMapTangentSpace:Ee&&x.normalMapType===Fc,packedNormalMap:Ee&&x.normalMapType===Fc&&Sv(x.normalMap.format),metalnessMap:Fi,roughnessMap:Bi,anisotropy:ki,anisotropyMap:Ft,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:zi,diffuseRoughnessMap:it,dispersion:Me,retroreflection:Se,iridescence:ft,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:ze,sheenColorMap:ut,sheenRoughnessMap:K,specularMap:Z,specularColorMap:lt,specularIntensityMap:P,transmission:It,transmissionMap:j,thicknessMap:$,gradientMap:ct,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:ot,alphaHash:Rt,combine:x.combine,mapUv:Lt&&f(x.map.channel),aoMapUv:ei&&f(x.aoMap.channel),lightMapUv:ke&&f(x.lightMap.channel),bumpMapUv:_i&&f(x.bumpMap.channel),normalMapUv:Ee&&f(x.normalMap.channel),displacementMapUv:ln&&f(x.displacementMap.channel),emissiveMapUv:$e&&f(x.emissiveMap.channel),metalnessMapUv:Fi&&f(x.metalnessMap.channel),roughnessMapUv:Bi&&f(x.roughnessMap.channel),anisotropyMapUv:Ft&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:lt&&f(x.specularColorMap.channel),specularIntensityMapUv:P&&f(x.specularIntensityMap.channel),transmissionMapUv:j&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:rt&&f(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ee||ki),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(Lt||rt),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Tt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:Lt&&x.map.isVideoTexture===!0&&Qt.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:$e&&x.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pe,flipSided:x.side===Ge,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&x.extensions.multiDraw===!0||De)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)S.push(L),S.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x),S.push(s.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=u[x.type],L;if(S){let C=gn[S];L=Ku.clone(C.uniforms)}else L=x.uniforms;return L}function w(x,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new bv(s,S,x,n),c.push(L),h.set(S,L)),L}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function Ev(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Tv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function md(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function gd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,m,g){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},s[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function l(u,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let w=o(u,f,p,v,m,g);p.transmission>0?i.push(w):p.transparent===!0?n.push(w):e.push(w)}function c(u,f,p,v,m,g){let _=o(u,f,p,v,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||Tv),i.length>1&&i.sort(f||md),n.length>1&&n.sort(f||md)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function Av(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new gd,s.set(i,[a])):n>=r.length?(a=new gd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Rv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new yt};break;case"SpotLight":e={position:new F,direction:new F,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function Cv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Pv=0;function Iv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Lv(s){let t=new Rv,e=Cv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let n=new F,r=new we,a=new we;function o(c){let h=0,d=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,_=0,w=0,M=0,T=0,E=0,x=0,S=0,L=0,C=0;c.sort(Iv);for(let O=0,k=c.length;O<k;O++){let R=c[O],H=R.color,W=R.intensity,q=R.distance,nt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Jn?nt=R.shadow.map.texture:nt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=H.r*W,d+=H.g*W,u+=H.b*W;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(R.sh.coefficients[Y],W);C++}else if(R.isSunLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,et=e.get(R);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[p]=et,i.sunShadowMap[p]=nt;let Tt=tt.getViewportCount();for(let zt=0;zt<Tt;zt++)i.sunShadowMatrix[v+zt]=tt.getMatrix(zt),i.sunShadowCascade[v+zt]=tt._cascadeData[zt];v+=Tt,p++}i.sun[f]=Y,f++}else if(R.isDirectionalLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,et=e.get(R);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=nt,i.directionalShadowMatrix[m]=R.shadow.matrix,T++}i.directional[m]=Y,m++}else if(R.isSpotLight){let Y=t.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(H).multiplyScalar(W),Y.distance=q,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,i.spot[_]=Y;let tt=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,tt.updateMatrices(R),R.castShadow&&L++),i.spotLightMatrix[_]=tt.matrix,R.castShadow){let et=e.get(R);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,i.spotShadow[_]=et,i.spotShadowMap[_]=nt,x++}_++}else if(R.isRectAreaLight){let Y=t.get(R);Y.color.copy(H).multiplyScalar(W),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),i.rectArea[w]=Y,w++}else if(R.isPointLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let tt=R.shadow,et=e.get(R);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,et.shadowCameraNear=tt.camera.near,et.shadowCameraFar=tt.camera.far,i.pointShadow[g]=et,i.pointShadowMap[g]=nt,i.pointShadowMatrix[g]=R.shadow.matrix,E++}i.point[g]=Y,g++}else if(R.isHemisphereLight){let Y=t.get(R);Y.skyColor.copy(R.color).multiplyScalar(W),Y.groundColor.copy(R.groundColor).multiplyScalar(W),i.hemi[M]=Y,M++}}w>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==w||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==E||I.numSpotShadows!==x||I.numSpotMaps!==S||I.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=w,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=E,I.numSpotShadows=x,I.numSpotMaps=S,I.numLightProbes=C,i.version=Pv++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let M=c[_];if(M.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),u++}else if(M.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function vd(s){let t=new Lv(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Dv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new vd(s),t.set(n,[o])):r>=a.length?(o=new vd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`,Uv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Fv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],xd=new we,Xr=new F,Kc=new F;function Bv(s,t,e){let i=new ms,n=new Bt,r=new Bt,a=new se,o=new to,l=new eo,c={},h=e.maxTextureSize,d={[Yi]:Ge,[Ge]:Yi,[pe]:pe},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Nv,fragmentShader:Ov}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ni(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let g=this.type;this.render=function(E,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===du&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);let L=s.getRenderTarget(),C=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),O=s.state;O.setBlending(xs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(H=>H.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,H=E.length;R<H;R++){let W=E[R],q=W.shadow;if(q===void 0){Dt("WebGLShadowMap:",W,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;n.copy(q.mapSize);let nt=q.getFrameExtents();n.multiply(nt),r.copy(q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,q.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,q.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||k===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===js){if(W.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new hi(n.x,n.y,{format:Jn,type:Di,minFilter:je,magFilter:je,generateMipmaps:!1}),q.map.texture.name=W.name+".shadowMap",q.map.depthTexture=new Pn(n.x,n.y,sn),q.map.depthTexture.name=W.name+".shadowMapDepth",q.map.depthTexture.format=Cn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Je,q.map.depthTexture.magFilter=Je}else W.isPointLight?(q.map=new Yr(n.x),q.map.depthTexture=new Pr(n.x,nn)):(q.map=new hi(n.x,n.y),q.map.depthTexture=new Pn(n.x,n.y,nn)),q.map.depthTexture.name=W.name+".shadowMap",q.map.depthTexture.format=Cn,this.type===Fr?(q.map.depthTexture.compareFunction=Y?kc:Bc,q.map.depthTexture.minFilter=je,q.map.depthTexture.magFilter=je):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Je,q.map.depthTexture.magFilter=Je);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==n.x||q.map.height!==n.y)&&q.map.setSize(n.x,n.y);let tt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();W.isPointLight!==!0&&q.updateMatrices(W,S);let et=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let Tt=0;Tt<tt;Tt++){let zt=q.getCamera(Tt);if(W.isPointLight){let J=q.camera,gt=q.matrix,St=W.distance||J.far;St!==J.far&&(J.far=St,J.updateProjectionMatrix()),Xr.setFromMatrixPosition(W.matrixWorld),J.position.copy(Xr),Kc.copy(J.position),Kc.add(Uv[Tt]),J.up.copy(Fv[Tt]),J.lookAt(Kc),J.updateMatrixWorld(),gt.makeTranslation(-Xr.x,-Xr.y,-Xr.z),xd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),q._frustum.setFromProjectionMatrix(xd,J.coordinateSystem,J.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,Tt),s.clear();else{Tt===0&&(s.setRenderTarget(q.map),s.clear());let J=q.getViewport(Tt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}i=q.getFrustum(Tt),M(x,S,zt,W,et,this.type)}q.isPointLightShadow!==!0&&this.type===js&&_(q,S),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(L,C,I)};function _(E,x){let S=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new hi(n.x,n.y,{format:Jn,type:Di}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(x,null,S,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(x,null,S,f,v,null)}function w(E,x,S,L){let C=null,I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)C=I;else if(C=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=C.uuid,k=x.uuid,R=c[O];R===void 0&&(R={},c[O]=R);let H=R[k];H===void 0&&(H=C.clone(),R[k]=H,x.addEventListener("dispose",T)),C=H}if(C.visible=x.visible,C.wireframe=x.wireframe,L===js?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=s.properties.get(C);O.light=S}return C}function M(E,x,S,L,C,I){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===js)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let R=t.update(E),H=E.material;if(Array.isArray(H)){let W=R.groups;for(let q=0,nt=W.length;q<nt;q++){let Y=W[q],tt=H[Y.materialIndex];if(tt&&tt.visible){let et=w(E,tt,L,I);E.onBeforeShadow(s,E,x,S,R,et,Y),s.renderBufferDirect(S,null,R,et,E,Y),E.onAfterShadow(s,E,x,S,R,et,Y)}}}else if(H.visible){let W=w(E,H,L,I);E.onBeforeShadow(s,E,x,S,R,W,null),s.renderBufferDirect(S,null,R,W,E,null),E.onAfterShadow(s,E,x,S,R,W,null)}}let k=E.children;for(let R=0,H=k.length;R<H;R++)M(k[R],x,S,L,C,I)}function T(E){E.target.removeEventListener("dispose",T);for(let S in c){let L=c[S],C=E.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function kv(s,t){function e(){let P=!1,j=new se,$=null,ct=new se(0,0,0,0);return{setMask:function(rt){$!==rt&&!P&&(s.colorMask(rt,rt,rt,rt),$=rt)},setLocked:function(rt){P=rt},setClear:function(rt,ot,Rt,qt,st){st===!0&&(rt*=qt,ot*=qt,Rt*=qt),j.set(rt,ot,Rt,qt),ct.equals(j)===!1&&(s.clearColor(rt,ot,Rt,qt),ct.copy(j))},reset:function(){P=!1,$=null,ct.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,$=null,ct=null,rt=null;return{setReversed:function(ot){if(j!==ot){let Rt=t.get("EXT_clip_control");ot?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),j=ot;let qt=rt;rt=null,this.setClear(qt)}},getReversed:function(){return j},setTest:function(ot){ot?vt(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(ot){$!==ot&&!P&&(s.depthMask(ot),$=ot)},setFunc:function(ot){if(j&&(ot=Xu[ot]),ct!==ot){switch(ot){case Oa:s.depthFunc(s.NEVER);break;case Ua:s.depthFunc(s.ALWAYS);break;case Fa:s.depthFunc(s.LESS);break;case qs:s.depthFunc(s.LEQUAL);break;case Ba:s.depthFunc(s.EQUAL);break;case ka:s.depthFunc(s.GEQUAL);break;case za:s.depthFunc(s.GREATER);break;case Ha:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=ot}},setLocked:function(ot){P=ot},setClear:function(ot){rt!==ot&&(rt=ot,j&&(ot=1-ot),s.clearDepth(ot))},reset:function(){P=!1,$=null,ct=null,rt=null,j=!1}}}function n(){let P=!1,j=null,$=null,ct=null,rt=null,ot=null,Rt=null,qt=null,st=null;return{setTest:function(Ct){P||(Ct?vt(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Ct){j!==Ct&&!P&&(s.stencilMask(Ct),j=Ct)},setFunc:function(Ct,Wt,pt){($!==Ct||ct!==Wt||rt!==pt)&&(s.stencilFunc(Ct,Wt,pt),$=Ct,ct=Wt,rt=pt)},setOp:function(Ct,Wt,pt){(ot!==Ct||Rt!==Wt||qt!==pt)&&(s.stencilOp(Ct,Wt,pt),ot=Ct,Rt=Wt,qt=pt)},setLocked:function(Ct){P=Ct},setClear:function(Ct){st!==Ct&&(s.clearStencil(Ct),st=Ct)},reset:function(){P=!1,j=null,$=null,ct=null,rt=null,ot=null,Rt=null,qt=null,st=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,M=null,T=null,E=null,x=null,S=new yt(0,0,0),L=0,C=!1,I=null,O=null,k=null,R=null,H=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=nt>=1):Y.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=nt>=2);let tt=null,et={},Tt=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),J=new se().fromArray(Tt),gt=new se().fromArray(zt);function St(P,j,$,ct){let rt=new Uint8Array(4),ot=s.createTexture();s.bindTexture(P,ot),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Rt=0;Rt<$;Rt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(j+Rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return ot}let Pt={};Pt[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(s.DEPTH_TEST),a.setFunc(qs),_i(!1),Ee(gc),vt(s.CULL_FACE),ei(xs);function vt(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Gt(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function De(P,j){return u[P]!==j?(s.bindFramebuffer(P,j),u[P]=j,P===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=j),P===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=j),!0):!1}function Lt(P,j){let $=p,ct=!1;if(P){$=f.get(j),$===void 0&&($=[],f.set(j,$));let rt=P.textures;if($.length!==rt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Rt=rt.length;ot<Rt;ot++)$[ot]=s.COLOR_ATTACHMENT0+ot;$.length=rt.length,ct=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,ct=!0);ct&&s.drawBuffers($)}function de(P){return v!==P?(s.useProgram(P),v=P,!0):!1}let me={[_s]:s.FUNC_ADD,[pu]:s.FUNC_SUBTRACT,[mu]:s.FUNC_REVERSE_SUBTRACT};me[gu]=s.MIN,me[vu]=s.MAX;let Zt={[xu]:s.ZERO,[_u]:s.ONE,[yu]:s.SRC_COLOR,[_c]:s.SRC_ALPHA,[Tu]:s.SRC_ALPHA_SATURATE,[wu]:s.DST_COLOR,[Mu]:s.DST_ALPHA,[bu]:s.ONE_MINUS_SRC_COLOR,[yc]:s.ONE_MINUS_SRC_ALPHA,[Eu]:s.ONE_MINUS_DST_COLOR,[Su]:s.ONE_MINUS_DST_ALPHA,[Au]:s.CONSTANT_COLOR,[Ru]:s.ONE_MINUS_CONSTANT_COLOR,[Cu]:s.CONSTANT_ALPHA,[Pu]:s.ONE_MINUS_CONSTANT_ALPHA};function ei(P,j,$,ct,rt,ot,Rt,qt,st,Ct){if(P===xs){m===!0&&(Gt(s.BLEND),m=!1);return}if(m===!1&&(vt(s.BLEND),m=!0),P!==fu){if(P!==g||Ct!==C){if((_!==_s||T!==_s)&&(s.blendEquation(s.FUNC_ADD),_=_s,T=_s),Ct)switch(P){case Qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case In:s.blendFunc(s.ONE,s.ONE);break;case vc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Nt("WebGLState: Invalid blending: ",P);break}else switch(P){case Qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case In:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case vc:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",P);break}w=null,M=null,E=null,x=null,S.set(0,0,0),L=0,g=P,C=Ct}return}rt=rt||j,ot=ot||$,Rt=Rt||ct,(j!==_||rt!==T)&&(s.blendEquationSeparate(me[j],me[rt]),_=j,T=rt),($!==w||ct!==M||ot!==E||Rt!==x)&&(s.blendFuncSeparate(Zt[$],Zt[ct],Zt[ot],Zt[Rt]),w=$,M=ct,E=ot,x=Rt),(qt.equals(S)===!1||st!==L)&&(s.blendColor(qt.r,qt.g,qt.b,st),S.copy(qt),L=st),g=P,C=!1}function ke(P,j){P.side===pe?Gt(s.CULL_FACE):vt(s.CULL_FACE);let $=P.side===Ge;j&&($=!$),_i($),P.blending===Qs&&P.transparent===!1?ei(xs):ei(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ct=P.stencilWrite;o.setTest(ct),ct&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),$e(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function _i(P){I!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),I=P)}function Ee(P){P!==hu?(vt(s.CULL_FACE),P!==O&&(P===gc?s.cullFace(s.BACK):P===uu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),O=P}function ln(P){P!==k&&(q&&s.lineWidth(P),k=P)}function $e(P,j,$){P?(vt(s.POLYGON_OFFSET_FILL),(R!==j||H!==$)&&(R=j,H=$,a.getReversed()&&(j=-j,$=-$),s.polygonOffset(j,$))):Gt(s.POLYGON_OFFSET_FILL)}function Fi(P){P?vt(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function Bi(P){P===void 0&&(P=s.TEXTURE0+W-1),tt!==P&&(s.activeTexture(P),tt=P)}function ki(P,j,$){$===void 0&&(tt===null?$=s.TEXTURE0+W-1:$=tt);let ct=et[$];ct===void 0&&(ct={type:void 0,texture:void 0},et[$]=ct),(ct.type!==P||ct.texture!==j)&&(tt!==$&&(s.activeTexture($),tt=$),s.bindTexture(P,j||Pt[P]),ct.type=P,ct.texture=j)}function U(){let P=et[tt];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function zi(){try{s.compressedTexImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Me(){try{s.compressedTexImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Se(){try{s.texSubImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function ft(){try{s.texSubImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function ze(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function It(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Ft(){try{s.texStorage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function A(){try{s.texStorage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function y(){try{s.texImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function G(){try{s.texImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function it(P){return d[P]!==void 0?d[P]:s.getParameter(P)}function Q(P,j){d[P]!==j&&(s.pixelStorei(P,j),d[P]=j)}function at(P){J.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function ut(P){gt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),gt.copy(P))}function K(P,j){let $=c.get(j);$===void 0&&($=new WeakMap,c.set(j,$));let ct=$.get(P);ct===void 0&&(ct=s.getUniformBlockIndex(j,P.name),s.uniformBlockBinding(j,ct,ct),$.set(P,ct))}function Z(P,j,$){let rt=c.get(j).get(P);l[rt]!==$&&(s.bindBufferBase(s.UNIFORM_BUFFER,rt,$),l[rt]=$)}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,et={},u={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,M=null,T=null,E=null,x=null,S=new yt(0,0,0),L=0,C=!1,I=null,O=null,k=null,R=null,H=null,J.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Gt,bindFramebuffer:De,drawBuffers:Lt,useProgram:de,setBlending:ei,setMaterial:ke,setFlipSided:_i,setCullFace:Ee,setLineWidth:ln,setPolygonOffset:$e,setScissorTest:Fi,activeTexture:Bi,bindTexture:ki,unbindTexture:U,compressedTexImage2D:zi,compressedTexImage3D:Me,texImage2D:y,texImage3D:G,pixelStorei:Q,getParameter:it,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:Ft,texStorage3D:A,texSubImage2D:Se,texSubImage3D:ft,compressedTexSubImage2D:ze,compressedTexSubImage3D:It,scissor:at,viewport:ut,reset:lt}}function zv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return m?new OffscreenCanvas(A,y):wr("canvas")}function _(A,y,G){let it=1,Q=Ft(A);if((Q.width>G||Q.height>G)&&(it=G/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(it*Q.width),ut=Math.floor(it*Q.height);u===void 0&&(u=g(at,ut));let K=y?g(at,ut):u;return K.width=at,K.height=ut,K.getContext("2d").drawImage(A,0,0,at,ut),Dt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ut+")."),K}else return"data"in A&&Dt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function w(A){return A.generateMipmaps}function M(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(A,y,G,it,Q,at=!1){if(A!==null){if(s[A]!==void 0)return s[A];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;it&&(ut=t.get("EXT_texture_norm16"),ut||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===s.RED&&(G===s.FLOAT&&(K=s.R32F),G===s.HALF_FLOAT&&(K=s.R16F),G===s.UNSIGNED_BYTE&&(K=s.R8),G===s.UNSIGNED_SHORT&&ut&&(K=ut.R16_EXT),G===s.SHORT&&ut&&(K=ut.R16_SNORM_EXT)),y===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.R8UI),G===s.UNSIGNED_SHORT&&(K=s.R16UI),G===s.UNSIGNED_INT&&(K=s.R32UI),G===s.BYTE&&(K=s.R8I),G===s.SHORT&&(K=s.R16I),G===s.INT&&(K=s.R32I)),y===s.RG&&(G===s.FLOAT&&(K=s.RG32F),G===s.HALF_FLOAT&&(K=s.RG16F),G===s.UNSIGNED_BYTE&&(K=s.RG8),G===s.UNSIGNED_SHORT&&ut&&(K=ut.RG16_EXT),G===s.SHORT&&ut&&(K=ut.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RG8UI),G===s.UNSIGNED_SHORT&&(K=s.RG16UI),G===s.UNSIGNED_INT&&(K=s.RG32UI),G===s.BYTE&&(K=s.RG8I),G===s.SHORT&&(K=s.RG16I),G===s.INT&&(K=s.RG32I)),y===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGB8UI),G===s.UNSIGNED_SHORT&&(K=s.RGB16UI),G===s.UNSIGNED_INT&&(K=s.RGB32UI),G===s.BYTE&&(K=s.RGB8I),G===s.SHORT&&(K=s.RGB16I),G===s.INT&&(K=s.RGB32I)),y===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),G===s.UNSIGNED_INT&&(K=s.RGBA32UI),G===s.BYTE&&(K=s.RGBA8I),G===s.SHORT&&(K=s.RGBA16I),G===s.INT&&(K=s.RGBA32I)),y===s.RGB&&(G===s.UNSIGNED_SHORT&&ut&&(K=ut.RGB16_EXT),G===s.SHORT&&ut&&(K=ut.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),y===s.RGBA){let Z=at?Mr:Qt.getTransfer(Q);G===s.FLOAT&&(K=s.RGBA32F),G===s.HALF_FLOAT&&(K=s.RGBA16F),G===s.UNSIGNED_BYTE&&(K=Z===ue?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&ut&&(K=ut.RGBA16_EXT),G===s.SHORT&&ut&&(K=ut.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(A,y){let G;return A?y===null||y===nn||y===bs?G=s.DEPTH24_STENCIL8:y===sn?G=s.DEPTH32F_STENCIL8:y===er&&(G=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===nn||y===bs?G=s.DEPTH_COMPONENT24:y===sn?G=s.DEPTH_COMPONENT32F:y===er&&(G=s.DEPTH_COMPONENT16),G}function S(A,y){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==Je&&A.minFilter!==je?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function L(A){let y=new WeakRef(A);i.get(A).__ref=y,p.add(y),v.register(A,y,y)}function C(A){let y=i.get(A).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function I(A){k(A.target)}function O(A){R(A.target)}function k(A){A.removeEventListener("dispose",I),C(A),W(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function R(A){A.removeEventListener("dispose",O),C(A),nt(A)}function H(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?R(y):k(y))}p.clear(),d.clear()}function W(A){let y=i.get(A);if(y.__webglInit===void 0)return;let G=A.source,it=f.get(G);if(it){let Q=it[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&q(A),Object.keys(it).length===0&&f.delete(G)}i.remove(A)}function q(A){let y=i.get(A);s.deleteTexture(y.__webglTexture);let G=A.source,it=f.get(G);delete it[y.__cacheKey],a.memory.textures--}function nt(A){let y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&k(G),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let at=0;at<y.__webglFramebuffer[Q].length;at++)s.deleteFramebuffer(y.__webglFramebuffer[Q][at]);else s.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)s.deleteFramebuffer(y.__webglFramebuffer[Q]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let it=A.textures;for(let Q=0,at=it.length;Q<at;Q++){let ut=i.get(it[Q]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(it[Q])}i.remove(A)}let Y=0;function tt(){Y=0}function et(){return Y}function Tt(A){Y=A}function zt(){let A=Y;return A>=n.maxTextures&&Dt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),Y+=1,A}function J(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function gt(A,y){let G=i.get(A);if(A.isVideoTexture&&ze(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let it=A.image;if(it===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(G,A,y);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+y)}function St(A,y){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){ke(G,A,y);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+y)}function Pt(A,y){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){ke(G,A,y);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+y)}function vt(A,y){let G=i.get(A);if(A.version>0&&G.__version!==A.version){_i(G,A,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+y)}let Gt={[Ga]:s.REPEAT,[un]:s.CLAMP_TO_EDGE,[Va]:s.MIRRORED_REPEAT},De={[Je]:s.NEAREST,[Du]:s.NEAREST_MIPMAP_NEAREST,[Br]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[vo]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},Lt={[Fu]:s.NEVER,[zc]:s.ALWAYS,[Bu]:s.LESS,[Bc]:s.LEQUAL,[ku]:s.EQUAL,[kc]:s.GEQUAL,[zu]:s.GREATER,[Hu]:s.NOTEQUAL};function de(A,y){if(y.type===sn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===je||y.magFilter===vo||y.magFilter===Br||y.magFilter===Ln||y.minFilter===je||y.minFilter===vo||y.minFilter===Br||y.minFilter===Ln)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Gt[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Gt[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Gt[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,De[y.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,De[y.minFilter]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Lt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Je||y.minFilter!==Br&&y.minFilter!==Ln||y.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function me(A,y){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",I),L(y));let it=y.source,Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));let at=J(y);if(at!==A.__cacheKey){Q[at]===void 0&&(Q[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[at].usedTimes++;let ut=Q[A.__cacheKey];ut!==void 0&&(Q[A.__cacheKey].usedTimes--,ut.usedTimes===0&&q(y)),A.__cacheKey=at,A.__webglTexture=Q[at].texture}return G}function Zt(A,y,G){return Math.floor(Math.floor(A/G)/y)}function ei(A,y,G,it){let at=A.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,G,it,y.data);else{at.sort((P,j)=>P.start-j.start);let ut=0;for(let P=1;P<at.length;P++){let j=at[ut],$=at[P],ct=j.start+j.count,rt=Zt($.start,y.width,4),ot=Zt(j.start,y.width,4);$.start<=ct+1&&rt===ot&&Zt($.start+$.count-1,y.width,4)===rt?j.count=Math.max(j.count,$.start+$.count-j.start):(++ut,at[ut]=$)}at.length=ut+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let P=0,j=at.length;P<j;P++){let $=at[P],ct=Math.floor($.start/4),rt=Math.ceil($.count/4),ot=ct%y.width,Rt=Math.floor(ct/y.width),qt=rt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(s.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(s.TEXTURE_2D,0,ot,Rt,qt,st,G,it,y.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function ke(A,y,G){let it=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(it=s.TEXTURE_3D);let Q=me(A,y),at=y.source;e.bindTexture(it,A.__webglTexture,s.TEXTURE0+G);let ut=i.get(at);if(at.version!==ut.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let st=Qt.getPrimaries(Qt.workingColorSpace),Ct=y.colorSpace===Nn?null:Qt.getPrimaries(y.colorSpace),Wt=y.colorSpace===Nn||st===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let Z=_(y.image,!1,n.maxTextureSize);Z=It(y,Z);let lt=r.convert(y.format,y.colorSpace),P=r.convert(y.type),j=E(y.internalFormat,lt,P,y.normalized,y.colorSpace,y.isVideoTexture);de(it,y);let $,ct=y.mipmaps,rt=y.isVideoTexture!==!0,ot=ut.__version===void 0||Q===!0,Rt=at.dataReady,qt=S(y,Z);if(y.isDepthTexture)j=x(y.format===Dn,y.type),ot&&(rt?e.texStorage2D(s.TEXTURE_2D,1,j,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,j,Z.width,Z.height,0,lt,P,null));else if(y.isDataTexture)if(ct.length>0){rt&&ot&&e.texStorage2D(s.TEXTURE_2D,qt,j,ct[0].width,ct[0].height);for(let st=0,Ct=ct.length;st<Ct;st++)$=ct[st],rt?Rt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,$.width,$.height,lt,P,$.data):e.texImage2D(s.TEXTURE_2D,st,j,$.width,$.height,0,lt,P,$.data);y.generateMipmaps=!1}else rt?(ot&&e.texStorage2D(s.TEXTURE_2D,qt,j,Z.width,Z.height),Rt&&ei(y,Z,lt,P)):e.texImage2D(s.TEXTURE_2D,0,j,Z.width,Z.height,0,lt,P,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){rt&&ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,j,ct[0].width,ct[0].height,Z.depth);for(let st=0,Ct=ct.length;st<Ct;st++)if($=ct[st],y.format!==rn)if(lt!==null)if(rt){if(Rt)if(y.layerUpdates.size>0){let Wt=$c($.width,$.height,y.format,y.type);for(let pt of y.layerUpdates){let fe=$.data.subarray(pt*Wt/$.data.BYTES_PER_ELEMENT,(pt+1)*Wt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,pt,$.width,$.height,1,lt,fe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,Z.depth,lt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,j,$.width,$.height,Z.depth,0,$.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Rt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,Z.depth,lt,P,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,j,$.width,$.height,Z.depth,0,lt,P,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{rt&&ot&&e.texStorage2D(s.TEXTURE_2D,qt,j,ct[0].width,ct[0].height);for(let st=0,Ct=ct.length;st<Ct;st++)$=ct[st],y.format!==rn?lt!==null?rt?Rt&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,$.width,$.height,lt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,st,j,$.width,$.height,0,$.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Rt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,$.width,$.height,lt,P,$.data):e.texImage2D(s.TEXTURE_2D,st,j,$.width,$.height,0,lt,P,$.data)}else if(y.isDataArrayTexture)if(rt){if(ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,j,Z.width,Z.height,Z.depth),Rt)if(y.layerUpdates.size>0){let st=$c(Z.width,Z.height,y.format,y.type);for(let Ct of y.layerUpdates){let Wt=Z.data.subarray(Ct*st/Z.data.BYTES_PER_ELEMENT,(Ct+1)*st/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ct,Z.width,Z.height,1,lt,P,Wt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,lt,P,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,Z.width,Z.height,Z.depth,0,lt,P,Z.data);else if(y.isData3DTexture)rt?(ot&&e.texStorage3D(s.TEXTURE_3D,qt,j,Z.width,Z.height,Z.depth),Rt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,lt,P,Z.data)):e.texImage3D(s.TEXTURE_3D,0,j,Z.width,Z.height,Z.depth,0,lt,P,Z.data);else if(y.isFramebufferTexture){if(ot)if(rt)e.texStorage2D(s.TEXTURE_2D,qt,j,Z.width,Z.height);else{let st=Z.width,Ct=Z.height;for(let Wt=0;Wt<qt;Wt++)e.texImage2D(s.TEXTURE_2D,Wt,j,st,Ct,0,lt,P,null),st>>=1,Ct>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in s){let st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),Z.parentNode!==st){st.appendChild(Z),d.add(y),st.onpaint=Ct=>{let Wt=Ct.changedElements;for(let pt of d)Wt.includes(pt.image)&&(pt.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{let Wt=s.RGBA,pt=s.RGBA,fe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Wt,pt,fe,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ct.length>0){if(rt&&ot){let st=Ft(ct[0]);e.texStorage2D(s.TEXTURE_2D,qt,j,st.width,st.height)}for(let st=0,Ct=ct.length;st<Ct;st++)$=ct[st],rt?Rt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,lt,P,$):e.texImage2D(s.TEXTURE_2D,st,j,lt,P,$);y.generateMipmaps=!1}else if(rt){if(ot){let st=Ft(Z);e.texStorage2D(s.TEXTURE_2D,qt,j,st.width,st.height)}Rt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,P,Z)}else e.texImage2D(s.TEXTURE_2D,0,j,lt,P,Z);w(y)&&y.mipmapsAutoUpdate===!0&&M(it),ut.__version=at.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function _i(A,y,G){if(y.image.length!==6)return;let it=me(A,y),Q=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+G);let at=i.get(Q);if(Q.version!==at.__version||it===!0){e.activeTexture(s.TEXTURE0+G);let ut=Qt.getPrimaries(Qt.workingColorSpace),K=y.colorSpace===Nn?null:Qt.getPrimaries(y.colorSpace),Z=y.colorSpace===Nn||ut===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let lt=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,j=[];for(let pt=0;pt<6;pt++)!lt&&!P?j[pt]=_(y.image[pt],!0,n.maxCubemapSize):j[pt]=P?y.image[pt].image:y.image[pt],j[pt]=It(y,j[pt]);let $=j[0],ct=r.convert(y.format,y.colorSpace),rt=r.convert(y.type),ot=E(y.internalFormat,ct,rt,y.normalized,y.colorSpace),Rt=y.isVideoTexture!==!0,qt=at.__version===void 0||it===!0,st=Q.dataReady,Ct=S(y,$);de(s.TEXTURE_CUBE_MAP,y);let Wt;if(y.isDepthTexture){if(ot=x(y.format===Dn,y.type),qt)if(Rt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ot,$.width,$.height);else for(let pt=0;pt<6;pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,$.width,$.height,0,ct,rt,null)}else if(lt){Rt&&qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,ot,$.width,$.height);for(let pt=0;pt<6;pt++){Wt=j[pt].mipmaps;for(let fe=0;fe<Wt.length;fe++){let Ye=Wt[fe];y.format!==rn?ct!==null?Rt?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,fe,0,0,Ye.width,Ye.height,ct,Ye.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,fe,ot,Ye.width,Ye.height,0,Ye.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,fe,0,0,Ye.width,Ye.height,ct,rt,Ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,fe,ot,Ye.width,Ye.height,0,ct,rt,Ye.data)}}}else{if(Wt=y.mipmaps,Rt&&qt){Wt.length>0&&Ct++;let pt=Ft(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,ot,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(P){Rt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,j[pt].width,j[pt].height,ct,rt,j[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,j[pt].width,j[pt].height,0,ct,rt,j[pt].data);for(let fe=0;fe<Wt.length;fe++){let Un=Wt[fe].image[pt].image;Rt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,fe+1,0,0,Un.width,Un.height,ct,rt,Un.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,fe+1,ot,Un.width,Un.height,0,ct,rt,Un.data)}}else{Rt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,ct,rt,j[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,ct,rt,j[pt]);for(let fe=0;fe<Wt.length;fe++){let Ye=Wt[fe];Rt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,fe+1,0,0,ct,rt,Ye.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,fe+1,ot,ct,rt,Ye.image[pt])}}}w(y)&&y.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),at.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Ee(A,y,G,it,Q,at){let ut=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Z=E(G.internalFormat,ut,K,G.normalized,G.colorSpace),lt=i.get(y),P=i.get(G);if(P.__renderTarget=y,!lt.__hasExternalTextures){let j=Math.max(1,y.width>>at),$=Math.max(1,y.height>>at);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,Z,j,$,y.depth,0,ut,K,null):e.texImage2D(Q,at,Z,j,$,0,ut,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ft(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,Q,P.__webglTexture,0,Se(y)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,Q,P.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ln(A,y,G){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){let it=y.depthTexture,Q=it&&it.isDepthTexture?it.type:null,at=x(y.stencilBuffer,Q),ut=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(y),at,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(y),at,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,at,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,A)}else{let it=y.textures;for(let Q=0;Q<it.length;Q++){let at=it[Q],ut=r.convert(at.format,at.colorSpace),K=r.convert(at.type),Z=E(at.internalFormat,ut,K,at.normalized,at.colorSpace);ft(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(y),Z,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(y),Z,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Z,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function $e(A,y,G){let it=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(y.depthTexture);Q.__renderTarget=y;let at=it?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||at.width!==y.width||at.height!==y.height)&&(at.width=y.width,at.height=y.height,y.depthTexture.needsUpdate=!0),it?vt(y.depthTexture,0):gt(y.depthTexture,0);let ut=Q.__webglTexture,K=Se(y),Z=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,lt=y.depthTexture.format===Dn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Cn)ft(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Z,ut,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,lt,Z,ut,0);else if(y.depthTexture.format===Dn)ft(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Z,ut,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,lt,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fi(A){let y=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let it=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),it){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=it}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let it=0;it<6;it++)$e(y.__webglFramebuffer[it],A,it);else A.texture.mipmaps.length>0?$e(y.__webglFramebuffer[0],A,0):$e(y.__webglFramebuffer,A,0);else if(G){y.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[it]),y.__webglDepthbuffer[it]===void 0)y.__webglDepthbuffer[it]=s.createRenderbuffer(),ln(y.__webglDepthbuffer[it],A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),ln(y.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bi(A,y,G){let it=i.get(A);y!==void 0&&Ee(it.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Fi(A)}function ki(A){let y=A.texture,G=i.get(A),it=i.get(y);A.addEventListener("dispose",O),L(A);let Q=A.textures,at=A.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=y.version,a.memory.textures++),at){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Z=0;Z<y.mipmaps.length;Z++)G.__webglFramebuffer[K][Z]=s.createFramebuffer()}else G.__webglFramebuffer[K]=s.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)G.__webglFramebuffer[K]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(ut)for(let K=0,Z=Q.length;K<Z;K++){let lt=i.get(Q[K]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ft(A)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let Z=Q[K];G.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let lt=r.convert(Z.format,Z.colorSpace),P=r.convert(Z.type),j=E(Z.internalFormat,lt,P,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),$=Se(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,j,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,G.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ln(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),de(s.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)Ee(G.__webglFramebuffer[K][Z],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else Ee(G.__webglFramebuffer[K],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(y)?M(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let K=0,Z=Q.length;K<Z;K++){let lt=Q[K],P=i.get(lt),j=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,P.__webglTexture),de(j,lt),Ee(G.__webglFramebuffer,A,lt,s.COLOR_ATTACHMENT0+K,j,0),w(lt)&&M(j)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),de(K,y),y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)Ee(G.__webglFramebuffer[Z],A,y,s.COLOR_ATTACHMENT0,K,Z);else Ee(G.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,K,0);w(y)?M(K):y.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Fi(A)}function U(A){let y=A.textures;for(let G=0,it=y.length;G<it;G++){let Q=y[G];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let at=T(A),ut=i.get(Q).__webglTexture;e.bindTexture(at,ut),M(at),e.unbindTexture()}}}let zi=[];function Me(A){if(A.samples>0){if(ft(A)===!1){let y=A.textures,G=A.width,it=A.height,Q=s.COLOR_BUFFER_BIT,at=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(A),K=y.length>1;if(K)for(let lt=0;lt<y.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<y.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let P=i.get(y[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,G,it,0,0,G,it,Q,s.NEAREST),l===!0&&(zi.length=0,zi.push(s.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&zi.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let lt=0;lt<y.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let P=i.get(y[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,P,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Se(A){return Math.min(n.maxSamples,A.samples)}function ft(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ze(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function It(A,y){let G=A.colorSpace,it=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==ds&&G!==Nn&&(Qt.getTransfer(G)===ue?(it!==rn||Q!==Li)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",G)),y}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=tt,this.getTextureUnits=et,this.setTextureUnits=Tt,this.setTexture2D=gt,this.setTexture2DArray=St,this.setTexture3D=Pt,this.setTextureCube=vt,this.rebindTextures=Bi,this.setupRenderTarget=ki,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Fi,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ft,this.dispose=H}function Hv(s,t){function e(i,n=Nn){let r,a=Qt.getTransfer(n);if(i===Li)return s.UNSIGNED_BYTE;if(i===_o)return s.UNSIGNED_SHORT_4_4_4_4;if(i===yo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Lc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Dc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pc)return s.BYTE;if(i===Ic)return s.SHORT;if(i===er)return s.UNSIGNED_SHORT;if(i===xo)return s.INT;if(i===nn)return s.UNSIGNED_INT;if(i===sn)return s.FLOAT;if(i===Di)return s.HALF_FLOAT;if(i===Nc)return s.ALPHA;if(i===Oc)return s.RGB;if(i===rn)return s.RGBA;if(i===Cn)return s.DEPTH_COMPONENT;if(i===Dn)return s.DEPTH_STENCIL;if(i===Uc)return s.RED;if(i===bo)return s.RED_INTEGER;if(i===Jn)return s.RG;if(i===Mo)return s.RG_INTEGER;if(i===So)return s.RGBA_INTEGER;if(i===kr||i===zr||i===Hr||i===Gr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wo||i===Eo||i===To||i===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ro||i===Co||i===Po||i===Io||i===Lo||i===Vr||i===Do)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ro||i===Co)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Po)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Io)return r.COMPRESSED_R11_EAC;if(i===Lo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vr)return r.COMPRESSED_RG11_EAC;if(i===Do)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===No||i===Oo||i===Uo||i===Fo||i===Bo||i===ko||i===zo||i===Ho||i===Go||i===Vo||i===Wo||i===qo||i===Xo||i===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===No)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===Ko||i===Zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yo)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jo||i===jo||i===Wr||i===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new di({vertexShader:Gv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ni(new He(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends dn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new ih,g={},_=e.getContextAttributes(),w=null,M=null,T=[],E=[],x=new Bt,S=null,L=null,C=new mi;C.viewport=new se;let I=new mi;I.viewport=new se;let O=[C,I],k=new po,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let gt=T[J];return gt===void 0&&(gt=new Ys,T[J]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(J){let gt=T[J];return gt===void 0&&(gt=new Ys,T[J]=gt),gt.getGripSpace()},this.getHand=function(J){let gt=T[J];return gt===void 0&&(gt=new Ys,T[J]=gt),gt.getHandSpace()};function W(J){let gt=E.indexOf(J.inputSource);if(gt===-1)return;let St=T[gt];St!==void 0&&(St.update(J.inputSource,J.frame,c||a),St.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",nt);for(let J=0;J<T.length;J++){let gt=E[J];gt!==null&&(E[J]=null,T[J].disconnect(gt))}R=null,H=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(w),f=null,u=null,d=null,n=null,M=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",q),n.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Pt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?Dn:Cn,Pt=_.stencil?bs:nn);let Gt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Gt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new hi(u.textureWidth,u.textureHeight,{format:rn,type:Li,depthTexture:new Pn(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new hi(f.framebufferWidth,f.framebufferHeight,{format:rn,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),zt.setContext(n),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(J){for(let gt=0;gt<J.removed.length;gt++){let St=J.removed[gt],Pt=E.indexOf(St);Pt>=0&&(E[Pt]=null,T[Pt].disconnect(St))}for(let gt=0;gt<J.added.length;gt++){let St=J.added[gt],Pt=E.indexOf(St);if(Pt===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=E.length){E.push(St),Pt=Gt;break}else if(E[Gt]===null){E[Gt]=St,Pt=Gt;break}if(Pt===-1)break}let vt=T[Pt];vt&&vt.connect(St)}}function Y(J,gt){gt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(gt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let gt=J.near,St=J.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),k.near=I.near=C.near=gt,k.far=I.far=C.far=St,(R!==k.near||H!==k.far)&&(n.updateRenderState({depthNear:k.near,depthFar:k.far}),R=k.near,H=k.far),k.layers.mask=J.layers.mask|6,C.layers.mask=k.layers.mask&-5,I.layers.mask=k.layers.mask&-3;let Pt=J.parent,vt=k.cameras;Y(k,Pt);for(let Gt=0;Gt<vt.length;Gt++)Y(vt[Gt],Pt);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,k,Pt)};function tt(J,gt,St){St===null?J.matrix.copy(gt.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(gt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(gt.projectionMatrix),J.projectionMatrixInverse.copy(gt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(J){return g[J]};let et=null;function Tt(J,gt){if(h=gt.getViewerPose(c||a),p=gt,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Pt=!1;St.length!==k.cameras.length&&(k.cameras.length=0,Pt=!0);for(let Lt=0;Lt<St.length;Lt++){let de=St[Lt],me=null;if(f!==null)me=f.getViewport(de);else{let ei=d.getViewSubImage(u,de);me=ei.viewport,Lt===0&&(t.setRenderTargetTextures(M,ei.colorTexture,ei.depthStencilTexture),t.setRenderTarget(M))}let Zt=O[Lt];Zt===void 0&&(Zt=new mi,Zt.layers.enable(Lt),Zt.viewport=new se,O[Lt]=Zt),Zt.matrix.fromArray(de.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(de.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(me.x,me.y,me.width,me.height),Lt===0&&(k.matrix.copy(Zt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Pt===!0&&k.cameras.push(Zt)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Lt=d.getDepthInformation(St[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,n.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let Lt=0;Lt<St.length;Lt++){let de=St[Lt].camera;if(de){let me=g[de];me||(me=new Ir,g[de]=me);let Zt=d.getCameraImage(de);me.sourceTexture=Zt}}}}for(let St=0;St<T.length;St++){let Pt=E[St],vt=T[St];Pt!==null&&vt!==void 0&&vt.update(Pt,gt,c||a)}et&&et(J,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),p=null}let zt=new _d;zt.setAnimationLoop(Tt),this.setAnimationLoop=function(J){et=J},this.dispose=function(){}}},Wv=new we,Cd=new Ot;Cd.set(-1,0,0,0,1,0,0,0,1);function qv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Wc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,_,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ge&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ge&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,M=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ge&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Xv(s,t,e,i){let n={},r={};function a(_,w){let M=w.program;i.uniformBlockBinding(_,M,n[_.id])}function o(_,w){let M=n[_.id];M===void 0&&(p(_),M=l(_),n[_.id]=M,_.addEventListener("dispose",m));let T=w.program;i.updateUBOMapping(_,T);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let w=s.createBuffer(),M=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(_){let w=n[_.id],M=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let E=0,x=M.length;E<x;E++){let S=M[E];if(Array.isArray(S))for(let L=0,C=S.length;L<C;L++)h(S[L],E,L,T);else h(S,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,w,M,T){if(u(_,w,M,T)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let L=0;L<x.length;L++){let C=x[L],I=v(C,!0);d(C,_.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,_.__data)}}function d(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function u(_,w,M,T){let E=_.value,x=w+"_"+M;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);let S=T[x],L=!1;for(let C=0;C<E.length;C++)f(E[C],S,C)===!0&&(L=!0);return L}return f(E,T,x)}function f(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{let T=w[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let w=_.uniforms,M=0,T=16;for(let x=0,S=w.length;x<S;x++){let L=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,I=L.length;C<I;C++){let O=L[C],k=Array.isArray(O.value)?O.value:[O.value],R=Array.isArray(w[x])||Array.isArray(O.value),H=M;for(let q=0,nt=k.length;q<nt;q++){let Y=k[q],tt=v(Y,R),et=M%T,Tt=et%tt.boundary,zt=et+Tt;M+=Tt,zt!==0&&T-zt<tt.storage&&(M+=T-zt),q===0&&(H=M),M+=tt.storage}let W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((M-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let E=M%T;return E>0&&(M+=T-E),_.__size=M,_.__cache={},this}function v(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let w=_.target;w.removeEventListener("dispose",m),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function g(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:g}}var $v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mn=null;function Yv(){return mn===null&&(mn=new Ja($v,16,16,Jn,Di),mn.name="DFG_LUT",mn.minFilter=je,mn.magFilter=je,mn.wrapS=un,mn.wrapT=un,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}var nl=class{constructor(t={}){let{canvas:e=Vu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Li}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,m=new Set([So,Mo,bo]),g=new Set([Li,nn,er,bs,_o,yo]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,E=null,x=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,O=null,k=null,R=null,H=null;this._outputColorSpace=Ci;let W=0,q=0,nt=null,Y=-1,tt=null,et=new se,Tt=new se,zt=null,J=new yt(0),gt=0,St=e.width,Pt=e.height,vt=1,Gt=null,De=null,Lt=new se(0,0,St,Pt),de=new se(0,0,St,Pt),me=!1,Zt=new ms,ei=new ja,ke=!1,_i=!1,Ee=new we,ln=new F,$e=new se,Fi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bi=!1;function ki(){return nt===null?vt:1}let U=i;function zi(b,D){return e.getContext(b,D)}let Me,Se,ft,ze,It,Ft,A,y,G,it,Q,at,ut,K,Z,lt,P,j,$,ct,rt,ot,Rt;try{let b={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){let D="webgl2";if(U=zi(D,b),U===null)throw zi(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(b){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Nt("WebGLRenderer: "+b.message),b}function qt(){Me=new rg(U),Me.init(),rt=new Hv(U,Me),Se=new Ym(U,Me,t,rt),ft=new kv(U,Me),Se.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),k=U.createFramebuffer(),R=U.createFramebuffer(),H=U.createFramebuffer(),ze=new lg(U),It=new Ev,Ft=new zv(U,Me,ft,It,Se,rt,ze),A=new sg(C),y=new hp(U),ot=new Xm(U,y),G=new ag(U,y,ze,ot),it=new hg(U,G,y,ot,ze),j=new cg(U,Se,Ft),Z=new Km(It),Q=new wv(C,A,Me,Se,ot,Z),at=new qv(C,It),ut=new Av,K=new Dv(Me),P=new qm(C,A,ft,it,p,l),lt=new Bv(C,it,Se),Rt=new Xv(U,ze,Se,ft),$=new $m(U,Me,ze),ct=new og(U,Me,ze),ze.programs=Q.programs,C.capabilities=Se,C.extensions=Me,C.properties=It,C.renderLists=ut,C.shadowMap=lt,C.state=ft,C.info=ze}v!==Li&&(L=new dg(v,e.width,e.height,o,n,r));let st=new nh(C,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=Me.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Me.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(b){b!==void 0&&(vt=b,this.setSize(St,Pt,!1))},this.getSize=function(b){return b.set(St,Pt)},this.setSize=function(b,D,X=!0){if(st.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=b,Pt=D,e.width=Math.floor(b*vt),e.height=Math.floor(D*vt),X===!0&&(e.style.width=b+"px",e.style.height=D+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(St*vt,Pt*vt).floor()},this.setDrawingBufferSize=function(b,D,X){St=b,Pt=D,vt=X,e.width=Math.floor(b*X),e.height=Math.floor(D*X),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(v===Li){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(et)},this.getViewport=function(b){return b.copy(Lt)},this.setViewport=function(b,D,X,z){b.isVector4?Lt.set(b.x,b.y,b.z,b.w):Lt.set(b,D,X,z),ft.viewport(et.copy(Lt).multiplyScalar(ki()).round())},this.getScissor=function(b){return b.copy(de)},this.setScissor=function(b,D,X,z){b.isVector4?de.set(b.x,b.y,b.z,b.w):de.set(b,D,X,z),ft.scissor(Tt.copy(de).multiplyScalar(ki()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(b){ft.setScissorTest(me=b)},this.setOpaqueSort=function(b){Gt=b},this.setTransparentSort=function(b){De=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,X=!0){let z=0;if(b){let V=!1;if(nt!==null){let dt=nt.texture.format;V=m.has(dt)}if(V){let dt=nt.texture.type,Mt=g.has(dt),ht=P.getClearColor(),xt=P.getClearAlpha(),At=ht.r,Ht=ht.g,Jt=ht.b;Mt?(_[0]=At,_[1]=Ht,_[2]=Jt,_[3]=xt,U.clearBufferuiv(U.COLOR,0,_)):(w[0]=At,w[1]=Ht,w[2]=Jt,w[3]=xt,U.clearBufferiv(U.COLOR,0,w))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),P.dispose(),ut.dispose(),K.dispose(),Ft.dispose(),It.dispose(),A.dispose(),it.dispose(),G.dispose(),ot.dispose(),Rt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",bh),st.removeEventListener("sessionend",Mh),ts.stop()};function Ct(b){b.preventDefault(),Gc("WebGLRenderer: Context Lost."),I=!0}function Wt(){Gc("WebGLRenderer: Context Restored."),I=!1;let b=ze.autoReset,D=lt.enabled,X=lt.autoUpdate,z=lt.needsUpdate,V=lt.type;qt(),ze.autoReset=b,lt.enabled=D,lt.autoUpdate=X,lt.needsUpdate=z,lt.type=V}function pt(b){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function fe(b){let D=b.target;D.removeEventListener("dispose",fe),Ye(D)}function Ye(b){Un(b),It.remove(b)}function Un(b){let D=It.get(b).programs;D!==void 0&&(D.forEach(function(X){Q.releaseProgram(X)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,X,z,V,dt){D===null&&(D=Fi);let Mt=V.isMesh&&V.matrixWorld.determinantAffine()<0,ht=lf(b,D,X,z,V);ft.setMaterial(z,Mt);let xt=X.index,At=1;if(z.wireframe===!0){if(xt=G.getWireframeAttribute(X),xt===void 0)return;At=2}let Ht=X.drawRange,Jt=X.attributes.position,wt=Ht.start*At,jt=(Ht.start+Ht.count)*At;dt!==null&&(wt=Math.max(wt,dt.start*At),jt=Math.min(jt,(dt.start+dt.count)*At)),xt!==null?(wt=Math.max(wt,0),jt=Math.min(jt,xt.count)):Jt!=null&&(wt=Math.max(wt,0),jt=Math.min(jt,Jt.count));let Ne=jt-wt;if(Ne<0||Ne===1/0)return;ot.setup(V,z,ht,X,xt);let xe,ge=$;if(xt!==null&&(xe=y.get(xt),ge=ct,ge.setIndex(xe)),V.isMesh)z.wireframe===!0?(ft.setLineWidth(z.wireframeLinewidth*ki()),ge.setMode(U.LINES)):ge.setMode(U.TRIANGLES);else if(V.isLine){let ri=z.linewidth;ri===void 0&&(ri=1),ft.setLineWidth(ri*ki()),V.isLineSegments?ge.setMode(U.LINES):V.isLineLoop?ge.setMode(U.LINE_LOOP):ge.setMode(U.LINE_STRIP)}else V.isPoints?ge.setMode(U.POINTS):V.isSprite&&ge.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))ge.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ri=V._multiDrawStarts,Et=V._multiDrawCounts,pi=V._multiDrawCount,re=xt?y.get(xt).bytesPerElement:1,es=It.get(z).currentProgram.getUniforms();for(let ai=0;ai<pi;ai++)es.setValue(U,"_gl_DrawID",ai),ge.render(ri[ai]/re,Et[ai])}else if(V.isInstancedMesh)ge.renderInstances(wt,Ne,V.count);else if(X.isInstancedBufferGeometry){let ri=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Et=Math.min(X.instanceCount,ri);ge.renderInstances(wt,Ne,Et)}else ge.render(wt,Ne)};function yh(b,D,X,z){O!==null&&b.isNodeMaterial&&O.setObject(z,b),ke===!0&&Z.setState(b,X,!1),b.transparent===!0&&b.side===pe&&b.forceSinglePass===!1?(b.side=Ge,b.needsUpdate=!0,lr(b,D,z),b.side=Yi,b.needsUpdate=!0,lr(b,D,z),b.side=pe):lr(b,D,z)}this.compile=function(b,D,X=null){X===null&&(X=b),O!==null&&O.renderStart(b,D,X),E=K.get(X),E.init(D),S.push(E),X.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),b!==X&&b.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),_i=this.localClippingEnabled,ke=Z.init(this.clippingPlanes,_i),ke===!0&&Z.setGlobalState(this.clippingPlanes,D),O!==null&&lt.render(E.state.shadowsArray,X,D);let z=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let dt=V.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){let ht=dt[Mt];yh(ht,X,D,V),z.add(ht)}else yh(dt,X,D,V),z.add(dt)}),E=S.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(b,D,X=null){let z=this.compile(b,D,X);return new Promise(V=>{function dt(){if(z.forEach(function(Mt){let xt=It.get(Mt).currentProgram;(xt===void 0||xt.isReady())&&z.delete(Mt)}),z.size===0){V(b);return}setTimeout(dt,10)}Me.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Cl=null;function af(b){Cl&&Cl(b)}function bh(){ts.stop()}function Mh(){ts.start()}let ts=new _d;ts.setAnimationLoop(af),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(b){Cl=b,st.setAnimationLoop(b),b===null?ts.stop():ts.start()},st.addEventListener("sessionstart",bh),st.addEventListener("sessionend",Mh),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(b,D);let X=st.enabled===!0&&st.isPresenting===!0,z=L!==null&&(nt===null||X)&&L.begin(C,nt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(D),D=st.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,D,nt),E=K.get(b,S.length),E.init(D),E.state.textureUnits=Ft.getTextureUnits(),S.push(E),Ee.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ei.setFromArrayCamera(D):Zt.setFromProjectionMatrix(Ee,Wi,D.reversedDepth),_i=this.localClippingEnabled,ke=Z.init(this.clippingPlanes,_i),T=ut.get(b,x.length),T.init(),x.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Mt=C.xr.getDepthSensingMesh();Mt!==null&&Pl(Mt,D,-1/0,C.sortObjects)}Pl(b,D,0,C.sortObjects),T.finish(),O!==null&&O.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(Gt,De),Bi=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Bi&&P.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),ke===!0&&Z.beginShadows();let V=E.state.shadowsArray;if(lt.render(V,b,D),ke===!0&&Z.endShadows(),(z&&L.hasRenderPass())===!1){let Mt=T.opaque,ht=T.transmissive;if(E.setupLights(),D.isArrayCamera){let xt=D.cameras;if(ht.length>0)for(let At=0,Ht=xt.length;At<Ht;At++){let Jt=xt[At];wh(Mt,ht,b,Jt)}Bi&&P.render(b);for(let At=0,Ht=xt.length;At<Ht;At++){let Jt=xt[At];Sh(T,b,Jt,Jt.viewport)}}else ht.length>0&&wh(Mt,ht,b,D),Bi&&P.render(b),Sh(T,b,D)}nt!==null&&q===0&&(Ft.updateMultisampleRenderTarget(nt),Ft.updateRenderTargetMipmap(nt)),z&&L.end(C),b.isScene===!0&&b.onAfterRender(C,b,D),ot.resetDefaultState(),Y=-1,tt=null,S.pop(),S.length>0?(E=S[S.length-1],Ft.setTextureUnits(E.state.textureUnits),ke===!0&&Z.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function Pl(b,D,X,z){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let Mt=D.isArrayCamera?ei:Zt;if(!b.frustumCulled||b.intersectsFrustum(Mt)){z&&$e.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ee);let ht=it.update(b),xt=b.material;xt.visible&&T.push(b,ht,xt,X,$e.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let Mt=D.isArrayCamera?ei:Zt;if(!b.frustumCulled||b.intersectsFrustum(Mt)){let ht=it.update(b),xt=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),$e.copy(b.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),$e.copy(ht.boundingSphere.center)),$e.applyMatrix4(b.matrixWorld).applyMatrix4(Ee)),Array.isArray(xt)){let At=ht.groups;for(let Ht=0,Jt=At.length;Ht<Jt;Ht++){let wt=At[Ht],jt=xt[wt.materialIndex];jt&&jt.visible&&T.push(b,ht,jt,X,$e.z,wt,D)}}else xt.visible&&T.push(b,ht,xt,X,$e.z,null,D)}}}let dt=b.children;for(let Mt=0,ht=dt.length;Mt<ht;Mt++)Pl(dt[Mt],D,X,z)}function Sh(b,D,X,z){let{opaque:V,transmissive:dt,transparent:Mt}=b;E.setupLightsView(X),ke===!0&&Z.setGlobalState(C.clippingPlanes,X),z&&ft.viewport(et.copy(z)),V.length>0&&Qr(V,D,X),dt.length>0&&Qr(dt,D,X),Mt.length>0&&Qr(Mt,D,X),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function wh(b,D,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let wt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new hi(1,1,{generateMipmaps:!0,type:wt?Di:Li,minFilter:Ln,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let dt=E.state.transmissionRenderTarget[z.id],Mt=z.viewport||et;dt.setSize(Mt.z*C.transmissionResolutionScale,Mt.w*C.transmissionResolutionScale);let ht=C.getRenderTarget(),xt=C.getActiveCubeFace(),At=C.getActiveMipmapLevel();C.setRenderTarget(dt),C.getClearColor(J),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),Bi&&P.render(X);let Ht=C.toneMapping;C.toneMapping=pn;let Jt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),ke===!0&&Z.setGlobalState(C.clippingPlanes,z),Qr(b,X,z),Ft.updateMultisampleRenderTarget(dt),Ft.updateRenderTargetMipmap(dt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let jt=0,Ne=D.length;jt<Ne;jt++){let xe=D[jt],{object:ge,geometry:ri,material:Et,group:pi}=xe;if(Et.side===pe&&ge.layers.test(z.layers)){let re=Et.side;Et.side=Ge,Et.needsUpdate=!0,Eh(ge,X,z,ri,Et,pi),Et.side=re,Et.needsUpdate=!0,wt=!0}}wt===!0&&(Ft.updateMultisampleRenderTarget(dt),Ft.updateRenderTargetMipmap(dt))}C.setRenderTarget(ht,xt,At),C.setClearColor(J,gt),Jt!==void 0&&(z.viewport=Jt),C.toneMapping=Ht}function Qr(b,D,X){let z=D.isScene===!0?D.overrideMaterial:null;for(let V=0,dt=b.length;V<dt;V++){let Mt=b[V],{object:ht,geometry:xt,group:At}=Mt,Ht=Mt.material;Ht.allowOverride===!0&&z!==null&&(Ht=z),ht.layers.test(X.layers)&&Eh(ht,D,X,xt,Ht,At)}}function Eh(b,D,X,z,V,dt){O!==null&&V.isNodeMaterial&&O.setObject(b,V),b.onBeforeRender(C,D,X,z,V,dt),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(C,D,X,z,b,dt),V.transparent===!0&&V.side===pe&&V.forceSinglePass===!1?(V.side=Ge,V.needsUpdate=!0,C.renderBufferDirect(X,D,z,V,b,dt),V.side=Yi,V.needsUpdate=!0,C.renderBufferDirect(X,D,z,V,b,dt),V.side=pe):C.renderBufferDirect(X,D,z,V,b,dt),b.onAfterRender(C,D,X,z,V,dt)}function Th(b){let D=0;for(let X of b)X.texture!==null&&D++;return D}function lr(b,D,X){D.isScene!==!0&&(D=Fi);let z=It.get(b),V=E.state.lights,dt=E.state.shadowsArray,Mt=V.state.version,ht=Q.getParameters(b,V.state,dt,D,X,E.state.lightProbeGridArray),xt=Q.getProgramCacheKey(ht),At=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Ht=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=A.get(b.envMap||z.environment,Ht),z.envMapRotation=z.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,At===void 0&&(b.addEventListener("dispose",fe),At=new Map,z.programs=At,z.programVariants=new Map);let Jt=At.get(xt);if(Jt!==void 0){if(z.currentProgram===Jt&&z.lightsStateVersion===Mt)return Rh(b,ht),Jt}else ht.uniforms=Q.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,X,ht),b.onBeforeCompile(ht,C),Jt=Q.acquireProgram(ht,xt),At.set(xt,Jt),z.uniforms=ht.uniforms;let wt=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(wt.clippingPlanes=Z.uniform),Rh(b,ht),z.needsLights=hf(b),z.lightsStateVersion=Mt,z.needsLights&&(wt.ambientLightColor.value=V.state.ambient,wt.lightProbe.value=V.state.probe,wt.sunLights.value=V.state.sun,wt.sunLightShadows.value=V.state.sunShadow,wt.directionalLights.value=V.state.directional,wt.directionalLightShadows.value=V.state.directionalShadow,wt.spotLights.value=V.state.spot,wt.spotLightShadows.value=V.state.spotShadow,wt.rectAreaLights.value=V.state.rectArea,wt.ltc_1.value=V.state.rectAreaLTC1,wt.ltc_2.value=V.state.rectAreaLTC2,wt.pointLights.value=V.state.point,wt.pointLightShadows.value=V.state.pointShadow,wt.hemisphereLights.value=V.state.hemi,wt.sunShadowMatrix.value=V.state.sunShadowMatrix,wt.sunShadowCascade.value=V.state.sunShadowCascade,wt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,wt.spotLightMatrix.value=V.state.spotLightMatrix,wt.spotLightMap.value=V.state.spotLightMap,wt.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=Th(E.state.lightProbeGridArray),z.currentProgram=Jt,z.uniformsList=null,Jt}function of(b,D,X,z,V){let dt=It.get(b),Mt=dt.currentProgram.id+","+z+","+V,ht=dt.programVariants.get(Mt);return ht===void 0?(ht=lr(b,D,X),dt.programVariants.set(Mt,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=z,dt.toneMapping=V),ht}function Ah(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=ir.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Rh(b,D){let X=It.get(b);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function lf(b,D,X,z,V){D.isScene!==!0&&(D=Fi),Ft.resetTextureUnits();let dt=D.fog,Mt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,ht=nt===null?C.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Qt.workingColorSpace,xt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,At=A.get(z.envMap||Mt,xt),Ht=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Jt=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),wt=!!X.morphAttributes.position,jt=!!X.morphAttributes.normal,Ne=!!X.morphAttributes.color,xe=pn;z.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(xe=C.toneMapping);let ge=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ri=ge!==void 0?ge.length:0,Et=It.get(z),pi=E.state.lights;if(ke===!0&&(_i===!0||b!==tt)){let Te=b===tt&&z.id===Y;Z.setState(z,b,Te)}let re=!1,es=!1;z.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==pi.state.version||V.isBatchedMesh&&Et.batching===!1||!V.isBatchedMesh&&Et.batching===!0||V.isBatchedMesh&&Et.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Et.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Et.instancing===!1||!V.isInstancedMesh&&Et.instancing===!0||V.isSkinnedMesh&&Et.skinning===!1||!V.isSkinnedMesh&&Et.skinning===!0||V.isInstancedMesh&&Et.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Et.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Et.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Et.instancingMorph===!1&&V.morphTexture!==null||Et.envMap!==At||z.fog===!0&&Et.fog!==dt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Z.numPlanes||Et.numIntersection!==Z.numIntersection)||Et.vertexAlphas!==Ht||Et.vertexTangents!==Jt||Et.morphTargets!==wt||Et.morphNormals!==jt||Et.morphColors!==Ne||Et.morphTargetsCount!==ri||Et.numLightProbeGrids!==Th(E.state.lightProbeGridArray)?re=!0:(Et.outputColorSpace!==ht||Et.toneMapping!==xe)&&(es=!0):(re=!0,Et.__version=z.version);let ai=Et.currentProgram;(re===!0||es===!0)&&(ai=es===!0?of(z,D,V,ht,xe):lr(z,D,V),O&&z.isNodeMaterial&&O.onUpdateProgram(z,ai,Et));let ta=!1,Fn=!1,is=!1,ne=ai.getUniforms(),ii=Et.uniforms;if(ft.useProgram(ai.program)&&(ta=!0,Fn=!0,is=!0),z.id!==Y&&(Y=z.id,Fn=!0),ta||tt!==b){ft.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ne.setValue(U,"projectionMatrix",b.projectionMatrix),ne.setValue(U,"viewMatrix",b.matrixWorldInverse);let Ke=ne.map.cameraPosition;Ke!==void 0&&Ke.setValue(U,ln.setFromMatrixPosition(b.matrixWorld)),Se.logarithmicDepthBuffer&&ne.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ne.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),tt!==b&&(tt=b,Fn=!0,is=!0)}if(Et.needsLights&&(pi.state.sunShadowMap.length>0&&ne.setValue(U,"sunShadowMap",pi.state.sunShadowMap,Ft),pi.state.directionalShadowMap.length>0&&ne.setValue(U,"directionalShadowMap",pi.state.directionalShadowMap,Ft),pi.state.spotShadowMap.length>0&&ne.setValue(U,"spotShadowMap",pi.state.spotShadowMap,Ft),pi.state.pointShadowMap.length>0&&ne.setValue(U,"pointShadowMap",pi.state.pointShadowMap,Ft)),V.isSkinnedMesh){ne.setOptional(U,V,"bindMatrix"),ne.setOptional(U,V,"bindMatrixInverse");let Te=V.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),ne.setValue(U,"boneTexture",Te.boneTexture,Ft))}V.isBatchedMesh&&(ne.setOptional(U,V,"batchingTexture"),ne.setValue(U,"batchingTexture",V._matricesTexture,Ft),ne.setOptional(U,V,"batchingIdTexture"),ne.setValue(U,"batchingIdTexture",V._indirectTexture,Ft),ne.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&ne.setValue(U,"batchingColorTexture",V._colorsTexture,Ft));let Zi=X.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&j.update(V,X,ai),(Fn||Et.receiveShadow!==V.receiveShadow)&&(Et.receiveShadow=V.receiveShadow,ne.setValue(U,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(ii.envMapIntensity.value=D.environmentIntensity),ii.dfgLUT!==void 0&&(ii.dfgLUT.value=Yv()),Fn){if(ne.setValue(U,"toneMappingExposure",C.toneMappingExposure),Et.needsLights&&cf(ii,is),dt&&z.fog===!0&&at.refreshFogUniforms(ii,dt),at.refreshMaterialUniforms(ii,z,vt,Pt,E.state.transmissionRenderTarget[b.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Te=M,Ke=0;for(let yn of E.state.lightProbeGridArray)yn.texture!==null&&(Te.textures[Ke]=yn.texture,Te.min[Ke]=yn.boundingBox.min,Te.max[Ke]=yn.boundingBox.max,Te.resolution[Ke]=yn.resolution,Ke++);for(let yn in Te)Te[yn].length=Ke;ii.probesSH.value=Te.textures,ii.probesMin.value=Te.min,ii.probesMax.value=Te.max,ii.probesResolution.value=Te.resolution}ir.upload(U,Ah(Et),ii,Ft)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ir.upload(U,Ah(Et),ii,Ft),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ne.setValue(U,"center",V.center),ne.setValue(U,"modelViewMatrix",V.modelViewMatrix),ne.setValue(U,"normalMatrix",V.normalMatrix),ne.setValue(U,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let Te=z.uniformsGroups;for(let Ke=0,yn=Te.length;Ke<yn;Ke++){let Ph=Te[Ke];Rt.update(Ph,ai),Rt.bind(Ph,ai)}}return ai}function cf(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function hf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(b,D,X){let z=It.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),It.get(b.texture).__webglTexture=D,It.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let X=It.get(b);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,X=0){nt=b,W=D,q=X;let z=null,V=!1,dt=!1;if(b){let ht=It.get(b);if(ht.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(U.FRAMEBUFFER,ht.__webglFramebuffer),et.copy(b.viewport),Tt.copy(b.scissor),zt=b.scissorTest,ft.viewport(et),ft.scissor(Tt),ft.setScissorTest(zt),Y=-1;return}else if(ht.__webglFramebuffer===void 0)Ft.setupRenderTarget(b);else if(ht.__hasExternalTextures)Ft.rebindTextures(b,It.get(b.texture).__webglTexture,It.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ht=b.depthTexture;if(ht.__boundDepthTexture!==Ht){if(Ht!==null&&It.has(Ht)&&(b.width!==Ht.image.width||b.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(b)}}let xt=b.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(dt=!0);let At=It.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(At[D])?z=At[D][X]:z=At[D],V=!0):b.samples>0&&Ft.useMultisampledRTT(b)===!1?z=It.get(b).__webglMultisampledFramebuffer:Array.isArray(At)?z=At[X]:z=At,et.copy(b.viewport),Tt.copy(b.scissor),zt=b.scissorTest}else et.copy(Lt).multiplyScalar(vt).floor(),Tt.copy(de).multiplyScalar(vt).floor(),zt=me;if(X!==0&&(z=k),ft.bindFramebuffer(U.FRAMEBUFFER,z)&&ft.drawBuffers(b,z),ft.viewport(et),ft.scissor(Tt),ft.setScissorTest(zt),V){let ht=It.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,ht.__webglTexture,X)}else if(dt){let ht=D;for(let xt=0;xt<b.textures.length;xt++){let At=It.get(b.textures[xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xt,At.__webglTexture,X,ht)}}else if(b!==null&&X!==0){let ht=It.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,X)}Y=-1};function Ch(b){let D=It.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=Se.textureFormatReadable(b.format),D.__typeReadable=Se.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,X,z,V,dt,Mt,ht=0){if(!(b&&b.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=It.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt],Array.isArray(xt)&&(xt=xt[0])),xt){ft.bindFramebuffer(U.FRAMEBUFFER,xt);try{let At=b.textures[ht],Ht=At.format,Jt=At.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let wt=Ch(At);if(wt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-z&&X>=0&&X<=b.height-V&&U.readPixels(D,X,z,V,rt.convert(Ht),rt.convert(Jt),dt)}finally{let At=nt!==null?It.get(nt).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(b,D,X,z,V,dt,Mt,ht=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=It.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt],Array.isArray(xt)&&(xt=xt[0])),xt)if(D>=0&&D<=b.width-z&&X>=0&&X<=b.height-V){ft.bindFramebuffer(U.FRAMEBUFFER,xt);let At=b.textures[ht],Ht=At.format,Jt=At.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let wt=Ch(At);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),U.readPixels(D,X,z,V,rt.convert(Ht),rt.convert(Jt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ne=nt!==null?It.get(nt).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,Ne);let xe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qu(U,xe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(jt),U.deleteSync(xe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,X=0){let z=Math.pow(2,-X),V=Math.floor(b.image.width*z),dt=Math.floor(b.image.height*z),Mt=D!==null?D.x:0,ht=D!==null?D.y:0;Ft.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Mt,ht,V,dt),ft.unbindTexture()},this.copyTextureToTexture=function(b,D,X=null,z=null,V=0,dt=0){let Mt,ht,xt,At,Ht,Jt,wt,jt,Ne,xe=b.isCompressedTexture?b.mipmaps[dt]:b.image;if(X!==null)Mt=X.max.x-X.min.x,ht=X.max.y-X.min.y,xt=X.isBox3?X.max.z-X.min.z:1,At=X.min.x,Ht=X.min.y,Jt=X.isBox3?X.min.z:0;else{let ne=Math.pow(2,-V);Mt=Math.floor(xe.width*ne),ht=Math.floor(xe.height*ne),b.isDataArrayTexture?xt=xe.depth:b.isData3DTexture?xt=Math.floor(xe.depth*ne):xt=1,At=0,Ht=0,Jt=0}z!==null?(wt=z.x,jt=z.y,Ne=z.z):(wt=0,jt=0,Ne=0);let ge=rt.convert(D.format),ri=rt.convert(D.type),Et;D.isData3DTexture?(Ft.setTexture3D(D,0),Et=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ft.setTexture2DArray(D,0),Et=U.TEXTURE_2D_ARRAY):(Ft.setTexture2D(D,0),Et=U.TEXTURE_2D),ft.activeTexture(U.TEXTURE0),ft.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ft.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ft.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let pi=ft.getParameter(U.UNPACK_ROW_LENGTH),re=ft.getParameter(U.UNPACK_IMAGE_HEIGHT),es=ft.getParameter(U.UNPACK_SKIP_PIXELS),ai=ft.getParameter(U.UNPACK_SKIP_ROWS),ta=ft.getParameter(U.UNPACK_SKIP_IMAGES);ft.pixelStorei(U.UNPACK_ROW_LENGTH,xe.width),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe.height),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,At),ft.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,Jt);let Fn=b.isDataArrayTexture||b.isData3DTexture,is=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let ne=It.get(b),ii=It.get(D),Zi=It.get(ne.__renderTarget),Te=It.get(ii.__renderTarget);ft.bindFramebuffer(U.READ_FRAMEBUFFER,Zi.__webglFramebuffer),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ke=0;Ke<xt;Ke++)Fn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(b).__webglTexture,V,Jt+Ke),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(D).__webglTexture,dt,Ne+Ke)),U.blitFramebuffer(At,Ht,At+Mt,Ht+ht,wt,jt,wt+Mt,jt+ht,U.DEPTH_BUFFER_BIT,U.NEAREST);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||It.has(b)){let ne=It.get(b),ii=It.get(D);ft.bindFramebuffer(U.READ_FRAMEBUFFER,R),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Zi=0;Zi<xt;Zi++)Fn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ne.__webglTexture,V,Jt+Zi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ne.__webglTexture,V),is?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ii.__webglTexture,dt,Ne+Zi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ii.__webglTexture,dt),V!==0?U.blitFramebuffer(At,Ht,At+Mt,Ht+ht,wt,jt,wt+Mt,jt+ht,U.COLOR_BUFFER_BIT,U.NEAREST):is?U.copyTexSubImage3D(Et,dt,wt,jt,Ne+Zi,At,Ht,Mt,ht):U.copyTexSubImage2D(Et,dt,wt,jt,At,Ht,Mt,ht);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else is?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Et,dt,wt,jt,Ne,Mt,ht,xt,ge,ri,xe.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Et,dt,wt,jt,Ne,Mt,ht,xt,ge,xe.data):U.texSubImage3D(Et,dt,wt,jt,Ne,Mt,ht,xt,ge,ri,xe):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,dt,wt,jt,Mt,ht,ge,ri,xe.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,dt,wt,jt,xe.width,xe.height,ge,xe.data):U.texSubImage2D(U.TEXTURE_2D,dt,wt,jt,Mt,ht,ge,ri,xe);ft.pixelStorei(U.UNPACK_ROW_LENGTH,pi),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,es),ft.pixelStorei(U.UNPACK_SKIP_ROWS,ai),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,ta),dt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Et),ft.unbindTexture()},this.initRenderTarget=function(b){It.get(b).__webglFramebuffer===void 0&&Ft.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ft.setTextureCube(b,0):b.isData3DTexture?Ft.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ft.setTexture2DArray(b,0):Ft.setTexture2D(b,0),ft.unbindTexture()},this.resetState=function(){W=0,q=0,nt=null,ft.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Kt={uTime:{value:0},uDist:{value:0},uCurve:{value:new Bt},uA:{value:new yt},uB:{value:new yt},uC:{value:new yt},uFog:{value:new yt},uOD:{value:0},uSpeed:{value:0},uTwist:{value:new se(0,1,0,0)},uLevel:{value:0},uBeat:{value:0},uWarn:{value:0},uSun:{value:new F(0,1,0)},uSunC:{value:new yt},uAmb:{value:new yt}},al=`
  uniform float uTime, uDist, uOD, uSpeed, uBeat, uWarn, uLevel;
  uniform vec3 uA, uB, uC, uFog;
  float hash(float n){ return fract(sin(n*127.1)*43758.5453); }
  float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x), mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x), f.y); }
`,Kv=`
  uniform vec2 uCurve; uniform float uMirror; uniform vec4 uTwist;
  varying float vDepth;
  // The world bends away from the player; at z = 0 the bend is zero, so collisions stay exact.
  // uTwist: a corkscrew between depths x and y turning z radians, plus a gentle sway of w radians a metre.
  // Both are zero at the player, so the road under you is always level.
  vec4 place(vec3 w){
    w.y *= uMirror;
    float d = max(0., -w.z); vDepth = d;
    float L = max(1., uTwist.y - uTwist.x), an = uTwist.z*(smoothstep(0., 1., (d - uTwist.x)/L) - smoothstep(0., 1., -uTwist.x/L)) + uTwist.w*d;
    if(an != 0.){ float c = cos(an), s = sin(an); w.xy = mat2(c, s, -s, c)*w.xy; }
    w.xy += uCurve * d * d;
    return projectionMatrix * viewMatrix * vec4(w, 1.);
  }
`,Zv=`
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
`;function Pd({vs:s,fs:t,uniforms:e={},mirror:i=!1,...n}){return new di({uniforms:{...Kt,uMirror:{value:i?-1:1},...e},vertexShader:al+Kv+s,fragmentShader:al+Zv+t,side:i?pe:Yi,...n})}var qe={transparent:!0,depthWrite:!1,blending:In},sh=new Set;function $t(s,t,e,{reflect:i=!0,order:n=2}={}){let r=new ni(t,Pd(e));if(r.frustumCulled=!1,r.renderOrder=n,s.add(r),i){let a=new ni(t,Pd({...e,mirror:!0}));a.frustumCulled=!1,a.renderOrder=n-10,s.add(a),r.userData.mirror=a,sh.add(a)}return r}var Pe=class{constructor(t,e,i,n=!0){let r=this.geo=new Ur;r.index=t.index;for(let a in t.attributes)r.setAttribute(a,t.attributes[a]);this.max=i,this.n=0,this.a={};for(let[a,o]of Object.entries(e)){let l=new Zs(new Float32Array(i*o),o);n&&l.setUsage(Ms),r.setAttribute(a,l),this.a[a]=l}r.instanceCount=0}reset(){this.n=0}set(t,e,i,n,r,a){let o=this.a[t],l=e*o.itemSize,c=o.array;c[l]=i,o.itemSize>1&&(c[l+1]=n),o.itemSize>2&&(c[l+2]=r),o.itemSize>3&&(c[l+3]=a)}next(){return this.n<this.max?this.n++:-1}commit(){this.geo.instanceCount=this.n;for(let t in this.a){let e=this.a[t];e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}}};function Ki(s){let t=s.index?s.toNonIndexed():s;t.computeVertexNormals();let e=t.attributes.position.count,i=new Float32Array(e*3);for(let n=0;n<e;n++)i[n*3+n%3]=1;return t.setAttribute("bary",new Ie(i,3)),t}var ce=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i));var Jv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",rh=(s,t,e={})=>new di({vertexShader:Jv,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,...e}),ol=class{constructor(t){this.r=t,this.scene=new fs,this.cam=new vs,this.quad=new ni(new He(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e=()=>({value:null});this.down=rh(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c = min(max(texture2D(tex, vUv + o*px).rgb, vec3(0.)), vec3(24.)); return first > .5 ? c/(1. + .6*max(c.r, max(c.g, c.b))) : c; } // tame lone bright pixels, or the glow twinkles
      void main(){
        vec3 c = s(vec2(0))*.25 + (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125
               + (s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;
        if(first > .5){ float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.35, 1.1, l); }
        gl_FragColor = vec4(c, 1.);
      }`,{tex:e(),px:{value:new Bt},first:{value:0}}),this.up=rh(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float gain;
      vec3 s(vec2 o){ return texture2D(tex, vUv + o*px).rgb; }
      void main(){
        vec3 c = s(vec2(0))*4. + (s(vec2(-1,0))+s(vec2(1,0))+s(vec2(0,-1))+s(vec2(0,1)))*2.
               + s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1));
        gl_FragColor = vec4(c/16.*gain, 1.);
      }`,{tex:e(),px:{value:new Bt},gain:{value:1}},{blending:In,transparent:!0}),this.u={uCRT:{value:1},tex:e(),bloom:e(),uBloom:{value:.9},uBlur:{value:0},uChroma:{value:0},uCenter:{value:new Bt(.5,.55)},uFlash:{value:new se(1,1,1,0)},uVig:{value:1},uHurt:{value:0},uTime:{value:0},uAspect:{value:1.7},uShock:{value:new se(.5,.4,0,0)},uOD:{value:0},uStyle:{value:0},uTint:{value:new yt},uSat:{value:1},uFade:{value:1},uWarp:{value:0},uRain:{value:0},uNova:{value:0}},this.comp=rh(`
      varying vec2 vUv;
      uniform sampler2D tex, bloom; uniform vec2 uCenter; uniform vec4 uFlash, uShock; uniform vec3 uTint;
      uniform float uCRT, uBloom, uBlur, uChroma, uVig, uHurt, uTime, uAspect, uOD, uStyle, uSat, uFade, uWarp, uRain, uNova;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec2 cu = vUv - .5; cu *= 1. + dot(cu*vec2(uAspect*.6, 1.), cu*vec2(uAspect*.6, 1.))*.07*uCRT; // a gently curved tube
        vec2 uv = cu + .5, q = (uv - uCenter)*vec2(uAspect, 1.); float r = length(q);
        // expanding shockwave: uShock = centre.xy, radius, strength
        vec2 sd = (uv - uShock.xy)*vec2(uAspect,1.); float sr = length(sd), band = (sr - uShock.z)/.11;
        uv -= normalize(sd + 1e-5)*exp(-band*band)*uShock.w*.06;
        float edge = smoothstep(.34, 1.0, r);          // the racing line stays sharp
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
          c += lc*step(.86 - uRain*.1, hh)*smoothstep(.0, .1, s)*smoothstep(.5, .12, s)*smoothstep(.32, .9, r)*uOD*1.4;
        }
        c = mix(c, c.gbr*1.05, uNova*edge*(.5 + .5*sin(uTime*2.2))*.6); // and the colours turn over
        c = mix(c, c*vec3(.85,.8,1.25) + vec3(.03,.0,.06)*smoothstep(.3,1.,r), uWarp*.8); // TIME WARP: a cold violet stillness
        c *= 1. - smoothstep(.5, 1.25, length((vUv-.5)*vec2(uAspect*.8,1.15))*1.15)*.75*uVig;
        c += vec3(1.,.04,.35)*uHurt*smoothstep(.35,1.,length((vUv-.5)*vec2(1.3,1.5)));
        c = mix(c, uFlash.rgb*2.2, uFlash.a);
        c = 1. - exp(-c*1.25);
        c = mix(c*12.92, 1.055*pow(max(c,0.), vec3(1./2.4)) - .055, step(.0031308, c));
        c += (h(gl_FragCoord.xy + fract(uTime*7.)*50.) - .5)*.022;
        if(uCRT > .5){ // scanlines, an aperture grille and a dark bezel edge
          float sl = .5 + .5*cos(gl_FragCoord.y*2.0944); c *= .8 + .2*sl;
          float m = mod(gl_FragCoord.x, 3.); c *= mix(vec3(1.), vec3(m < 1. ? 1.08 : .94, m >= 1. && m < 2. ? 1.08 : .94, m >= 2. ? 1.08 : .94), .6);
          vec2 e = smoothstep(vec2(0.), vec2(.006, .01), .5 - abs(cu)); c *= e.x*e.y;
        }
        gl_FragColor = vec4(c*uFade, 1.);
      }`,this.u,{defines:{SAMPLES:8}}),this.mips=[],this.bloomOn=!0}configure({samples:t,msaa:e,bloom:i}){this.comp.defines.SAMPLES=t,this.comp.needsUpdate=!0,this.msaa=e,this.bloomOn=i,this.w&&this.resize(this.w,this.h,!0)}resize(t,e,i){if(t=Math.max(2,Math.round(t)),e=Math.max(2,Math.round(e)),!i&&t===this.w&&e===this.h)return;this.w=t,this.h=e,this.rt?.dispose(),this.mips.forEach(o=>o.dispose()),this.mips=[];let n={type:Di,minFilter:je,magFilter:je};this.rt=new hi(t,e,{...n,samples:this.msaa,depthBuffer:!0});let r=t,a=e;for(let o=0;o<6;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.mips.push(new hi(r,a,{...n,depthBuffer:!1}));this.u.uAspect.value=t/e}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e){let i=this.r;if(i.autoClear=!0,i.setRenderTarget(this.rt),i.render(t,e),this.bloomOn){let r=this.rt,a=this.down.uniforms,o=this.up.uniforms;this.mips.forEach((l,c)=>{a.tex.value=r.texture,a.px.value.set(1/r.width,1/r.height),a.first.value=c?0:1,this.draw(this.down,l),r=l}),i.autoClear=!1;for(let l=this.mips.length-1;l>0;l--){let c=this.mips[l];o.tex.value=c.texture,o.px.value.set(1/c.width,1/c.height),o.gain.value=.82,this.draw(this.up,this.mips[l-1])}i.autoClear=!0}this.u.tex.value=this.rt.texture,this.u.bloom.value=this.mips[0].texture;let n=this.u.uBloom.value;this.bloomOn||(this.u.uBloom.value=0),this.draw(this.comp,null),this.u.uBloom.value=n}};var ll=`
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
      float t = floor(uTime*1.3), fl = step(.82, hash(t))*smoothstep(.25,0.,fract(uTime*1.3)), bx = hash(t+7.)*1.6-.8;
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
`;var rr=s=>{let t=s.index?s.toNonIndexed():s;return t.computeVertexNormals(),t},sr=s=>rr(s.translate(0,.5,0)),Id=(s,t=12)=>new Be(.42,.08,6,t,s);function jv(){let s=[],e=n=>[n,.34*Math.sin(n*2.3)-.62*n*n*n,.17*Math.sin(Math.PI*Math.min(1,n*.92+.08))];for(let n=0;n<5;n++){let[r,a,o]=e(n/5),[l,c,h]=e((n+1)/5);for(let d of[-1,1])s.push(r,a,0,l,c,0,l,c-h*.5,d*h,r,a,0,l,c-h*.5,d*h,r,a-o*.5,d*o)}let i=new _e;return i.setAttribute("position",new Yt(s,3)),i.computeVertexNormals(),i}var Qv={box:()=>sr(new si(1,1,1)),cyl:()=>sr(new gi(.42,.5,1,7)),rod:()=>sr(new gi(.5,.5,1,10)),hex:()=>sr(new gi(.5,.5,1,6)),cone:()=>sr(new ui(.5,1,8)),pyr:()=>sr(new ui(.7071,1,4).rotateY(Math.PI/4)),dome:()=>rr(new Pi(.5,12,5,0,Math.PI*2,0,Math.PI/2).scale(1,2,1)),ball:()=>rr(new Mi(.5,2)),gem:()=>rr(new Qe(.5)),ring:()=>rr(Id(Math.PI*2,18)),arch:()=>rr(Id(Math.PI)),frond:jv},Xe=class{constructor(){this.lists={}}add(t,e,i,n,r,a,{yaw:o=0,tilt:l=0,sway:c=0,spin:h=0,bob:d=0,glow:u=0,stripe:f=0,ph:p=e*1.7+n*.37}={}){(this.lists[t]||=[]).push([e,i,n,o,r,a,u,c,h,d,l,f,p])}build(t,e){for(let i in this.lists){let n=this.lists[i],r=new Pe(Qv[i](),{iPos:4,iSize:4,iCol:4,iMove:4,iPh:1},n.length,!1);n.forEach(([a,o,l,c,h,d,u,f,p,v,m,g,_],w)=>{r.set("iPh",w,_),r.set("iPos",w,a,o,l,c),r.set("iSize",w,h[0],h[1],h[2],g),r.set("iCol",w,d[0],d[1],d[2],u),r.set("iMove",w,f,p,v,m)}),r.n=n.length,r.commit(),$t(t,r.geo,{uniforms:{uLoop:{value:e},uSun:Kt.uSun,uSunC:Kt.uSunC,uAmb:Kt.uAmb},side:i==="frond"?pe:Yi,vs:t1,fs:e1},{reflect:!1,order:1})}}},t1=`
  attribute vec4 iPos, iSize, iCol, iMove; attribute float iPh; uniform float uLoop; varying vec3 vN, vL; varying vec4 vC; varying float vSt;
  void main(){
    float z = mod(iPos.z + uDist, uLoop) - uLoop + 40., ph = iPh;
    vec3 q = position*iSize.xyz, n = normal/iSize.xyz; float c = cos(iMove.w), s = sin(iMove.w); mat2 t = mat2(c,s,-s,c); q.xy = t*q.xy; n.xy = t*n.xy;
    float a = iPos.w + uTime*iMove.y; c = cos(a); s = sin(a); mat2 y = mat2(c,s,-s,c); q.xz = y*q.xz; n.xz = y*n.xz;
    float lift = q.y*q.y/max(iSize.y*iSize.y, 1.); q.x += sin(uTime*1.3 + ph)*iMove.x*min(lift, 1.5); q.y += sin(uTime*.9 + ph)*iMove.z;
    vN = n; vL = position; vC = iCol; vSt = iSize.w; gl_Position = place(vec3(iPos.xy, z) + q);
  }`,e1=`
  varying vec3 vN, vL; varying vec4 vC; varying float vSt; uniform vec3 uSun, uSunC, uAmb;
  void main(){
    vec3 n = normalize(vN), col = vC.rgb; if(!gl_FrontFacing) n = -n;
    if(vSt > .5){ float k = fract(vL.y*vSt + atan(vL.z, vL.x)*.159); col = mix(col, vec3(.80,.80,.76), mix(.5, smoothstep(.46,.52,k)*smoothstep(1.,.94,k), near(50., 140.))); }
    float l = max(0., dot(n, uSun)*.6 + .4);
    vec3 c = col*(uAmb*(.75 + .25*n.y) + uSunC*l*l) + vC.rgb*vC.w;
    gl_FragColor = vec4(fog(c, 235.), 1.);
  }`;var N=(s,t,e)=>[s,t,e],Ut=(s,t,e=.2)=>{let i=s.range(1-e,1+e);return[t[0]*i,t[1]*i,t[2]*i]},Nd={coast:{sky:4,a:"#4fe3ff",b:"#ff8a3c",c:"#ffc46b",fog:[.42,.13,.085],sun:[[.15,.45,-.9],[.95,.5,.28],[.24,.17,.26]],air:{color:[1,.7,.4],size:.07,fall:-.2,drift:.8,alpha:.35}},reef:{sky:5,a:"#4ff0ff",b:"#3ad6b8",c:"#ffd27a",fog:[.012,.135,.185],sun:[[.2,1,.1],[.42,.75,.72],[.1,.23,.28]],air:{color:[.6,.95,1],size:.16,fall:-2.4,drift:.7,alpha:.35,ring:1}},dune:{sky:6,a:"#6fe9ff",b:"#ffb35c",c:"#ff8f4a",fog:[.4,.205,.09],sun:[[-.45,.6,-.5],[.95,.62,.34],[.24,.17,.15]],air:{color:[.9,.62,.35],size:.07,fall:.2,drift:7,alpha:.4}},frost:{sky:7,a:"#7fe8ff",b:"#8fb8ff",c:"#d8ecff",fog:[.27,.36,.49],sun:[[.4,.6,-.5],[.52,.52,.58],[.22,.28,.4]],air:{color:[.92,.96,1],size:.13,fall:3.2,drift:1.8,alpha:.75}},candy:{sky:8,a:"#5ff5ff",b:"#8dffb0",c:"#ffe27a",fog:[.17,.35,.36],sun:[[-.3,.8,.5],[.62,.6,.55],[.26,.26,.34]],air:{color:[1,.95,.7],size:.12,fall:.8,drift:1.2,alpha:.5}},haunt:{sky:9,a:"#8dffcf",b:"#8ae05a",c:"#ffae4a",fog:[.034,.072,.052],sun:[[.35,.7,-.6],[.26,.36,.26],[.05,.075,.1]],air:{color:[.75,1,.45],size:.1,fall:-.3,drift:1,alpha:.7}},caldera:{sky:10,a:"#ffc48a",b:"#ff7a2a",c:"#ffb04a",fog:[.155,.036,.014],sun:[[0,.25,-1],[.75,.25,.1],[.11,.07,.08]],air:{color:[1,.45,.1],size:.1,fall:-3.2,drift:1.6,alpha:.9}},cloud:{sky:12,a:"#5fe8ff",b:"#7fb8ff",c:"#ffd88a",fog:[.085,.15,.3],sun:[[.35,.75,-.5],[.8,.74,.62],[.22,.27,.4]],air:{color:[1,1,1],size:.22,fall:.3,drift:3.2,alpha:.22}},lunar:{sky:13,a:"#8fe9ff",b:"#a6b4ff",c:"#ffd27a",fog:[.016,.018,.03],sun:[[-.6,.45,-.4],[.95,.95,.9],[.07,.08,.12]],air:{color:[.8,.85,1],size:.06,fall:-.15,drift:.4,alpha:.3}},sakura:{sky:14,a:"#7ff0ff",b:"#ff8fc0",c:"#ffc27a",fog:[.36,.17,.2],sun:[[.1,.3,-.95],[.95,.62,.55],[.22,.16,.24]],air:{color:[1,.62,.78],size:.14,fall:1.1,drift:2.4,alpha:.8}},rust:{sky:15,a:"#6fe6ff",b:"#ff9a3c",c:"#ffcf6a",fog:[.17,.085,.04],sun:[[.3,.5,-.8],[.8,.46,.22],[.12,.09,.08]],air:{color:[1,.55,.2],size:.08,fall:-1.2,drift:1.4,alpha:.75}},storm:{sky:16,a:"#7fe8ff",b:"#ffe14a",c:"#d8e2ff",fog:[.06,.07,.1],sun:[[-.2,.7,-.6],[.42,.46,.58],[.1,.11,.15]],air:{color:[.75,.82,1],size:.06,fall:9,drift:3,alpha:.55}},savanna:{sky:17,a:"#6fe9ff",b:"#ff8a3a",c:"#ffd06a",fog:[.38,.14,.05],sun:[[0,.22,-1],[1,.52,.22],[.22,.13,.11]],air:{color:[1,.7,.35],size:.06,fall:-.1,drift:2.2,alpha:.3}},vapor:{sky:18,a:"#5ff0ff",b:"#ff8ee0",c:"#b89cff",fog:[.34,.2,.42],sun:[[.3,.6,-.7],[.8,.62,.78],[.3,.24,.38]],air:{color:[1,.8,1],size:.1,fall:-.15,drift:.6,alpha:.35}},swamp:{sky:19,a:"#7fffc8",b:"#9dff3a",c:"#ffcf5a",fog:[.035,.075,.035],sun:[[.3,.5,-.7],[.3,.42,.22],[.06,.1,.06]],air:{color:[.7,1,.3],size:.09,fall:-.6,drift:.7,alpha:.8}},canopy:{sky:11,a:"#7dffd8",b:"#b6e04a",c:"#ffe08a",fog:[.13,.19,.065],sun:[[.3,.8,-.45],[.6,.56,.28],[.1,.16,.1]],air:{color:[.9,1,.5],size:.09,fall:-.2,drift:.8,alpha:.65}}};function Ld(s,t,e,i,n){let r=t.range(-.22,.22),a=[e-Math.sin(r)*n,Math.cos(r)*n];s.add("cyl",e,0,i,[.55,n,.55],Ut(t,N(.17,.085,.05)),{tilt:r});for(let o=0,l=t.next()*6;o<8;o++){let c=t.range(3.4,4.6);s.add("frond",a[0],a[1]-.1,i,[c,c*.8,c],Ut(t,N(.045,.16,.085),.35),{yaw:l+o*.785,sway:.25})}}function i1(s,t,e,i,n){let r=Ut(t,N(.035,.115,.095),.3);s.add("cyl",e,0,i,[n*.08,n*.3,n*.08],N(.07,.04,.03));for(let a=0;a<3;a++){let o=n*(.48-a*.12),l=n*(.14+a*.24);s.add("cone",e,l,i,[o,n*.42,o],r,{yaw:a}),s.add("cone",e,l+n*.2,i,[o*.56,n*.235,o*.56],N(.55,.63,.72),{yaw:a})}}function n1(s,t,e,i,n){let r=N(.03,.034,.036),a=t.range(-.12,.12);s.add("cyl",e,0,i,[.8,n*.62,.8],r,{tilt:a});for(let o=0;o<6;o++){let l=n*t.range(.28,.6),c=n*t.range(.25,.5);s.add("cyl",e-Math.sin(a)*l,l,i,[.3,c,.3],r,{tilt:t.range(.5,1.15)*(o%2?1:-1),yaw:t.range(-1,1)})}}function s1(s,t,e,i,n){s.add("cyl",e,0,i,[n*.11,n,n*.11],Ut(t,N(.085,.062,.036)));for(let r=0;r<4;r++)s.add("ball",e+t.range(-.2,.2)*n,n*t.range(.78,1.08),i+t.range(-.2,.2)*n,[n*t.range(.45,.7),n*t.range(.22,.34),n*t.range(.45,.7)],Ut(t,N(.045,.13,.035),.4));for(let r=0;r<2;r++)s.add("rod",e+t.range(-.25,.25)*n,n*.35,i,[.12,n*.5,.12],N(.05,.12,.03),{sway:.5})}function ah(s,t,e,i,n){let r=N(.085,.125,.075),a=N(.13,.16,.09),o={ph:t+e,sway:0},l=Math.PI/2;s.add("ball",t,7*i,e,[5.2*i,5.6*i,11*i],r,o),s.add("ball",t,6.2*i,e+.5*i,[4.6*i,4.4*i,9.4*i],a,o);for(let[c,h]of[[-1.6,-3.2],[1.6,-3.2],[-1.6,3.4],[1.6,3.4]])s.add("cyl",t+c*i,0,e+h*i,[1.9*i,6.4*i,1.9*i],r,o);s.add("cyl",t,8*i,e+3.6*i,[1.7*i,11.5*i,1.7*i],r,{...o,tilt:-.55,yaw:l,sway:.06}),s.add("ball",t,17.4*i,e+10.4*i,[1.9*i,1.7*i,3.6*i],r,{...o,sway:.06}),s.add("ball",t+.55*i,17.9*i,e+11.6*i,[.35*i,.35*i,.35*i],N(.9,.8,.3),{...o,glow:.4,sway:.06}),s.add("ball",t-.55*i,17.9*i,e+11.6*i,[.35*i,.35*i,.35*i],N(.9,.8,.3),{...o,glow:.4,sway:.06}),s.add("cone",t,6.6*i,e-4.6*i,[2.8*i,14*i,2.8*i],r,{...o,tilt:1.42,yaw:l});for(let c=0;c<5;c++)s.add("pyr",t,9.1*i-Math.abs(c-2)*.4*i,e+(c-2)*2.2*i,[.9*i,1.3*i,.9*i],N(.35,.16,.06),o)}function Dd(s,t,e,i,n){let r=N(.035,.085,.13),a={bob:1.2,ph:t+i};s.add("ball",t,e,i,[7*n,6*n,22*n],r,a),s.add("ball",t,e-.9*n,i+2*n,[6*n,5*n,17*n],N(.16,.24,.27),a),s.add("ball",t,e+.4*n,i-11*n,[2.4*n,2.2*n,9*n],r,a);for(let o of[-1,1])s.add("ball",t+o*2.4*n,e+.5*n,i-15*n,[5*n,.6*n,2.4*n],r,a),s.add("ball",t+o*4.4*n,e-1.6*n,i+4*n,[5*n,.6*n,2.2*n],r,a)}var bt=(s,t)=>{for(let e=0;e<s;e++)t(e%2?1:-1,e/s,e)},Od={coast(s){let t=new oe(101),e=640,i=new Xe;bt(46,(n,r)=>Ld(i,t,n*t.range(9.5,13),r*e+t.range(-3,3),t.range(8,13))),bt(30,(n,r)=>{if(n>0)Ld(i,t,t.range(18,60),r*e,t.range(8,15));else{let a=t.range(6,22);i.add("dome",-t.range(55,150),-.5,r*e,[a*1.5,a*t.range(.3,.9),a],Ut(t,N(.13,.07,.1)))}});for(let n=0;n<7;n++){let r=t.range(30,60);i.add("dome",t.range(95,150),-1,n*92,[r,r*t.range(.35,.6),r*1.4],Ut(t,N(.12,.085,.075)))}for(let n=0;n<6;n++){let r=t.range(34,52),a=n*106+40,o=t.range(9,14),l=t.range(12,26);i.add("box",r,0,a,[o,l,o],N(.36,.22,.2));for(let c=2.4;c<l;c+=3)i.add("box",r,c,a,[o*1.06,.8,o*1.06],N(.9,.46,.16),{glow:.25})}for(let n=0;n<6;n++){let r=-t.range(26,70),a=n*107+20,o={bob:.25};i.add("ball",r,.3,a,[2.4,1.6,7],N(.5,.45,.42),o),i.add("rod",r,.5,a,[.15,8,.15],N(.4,.3,.2),o),i.add("pyr",r,1.8,a+1.2,[.2,6,4.4],N(.85,.65,.5),o)}bt(32,(n,r,a)=>{a%4<2&&(i.add("rod",n*8,0,r*e,[.12,2.2,.12],N(.4,.3,.25)),i.add("cone",n*8,1.9,r*e,[2.6,.9,2.6],a%8<4?N(.75,.32,.08):N(.06,.42,.5)))}),i.build(s,e)},reef(s){let t=new oe(103),e=600,i=new Xe,n=[N(.62,.2,.1),N(.55,.38,.08),N(.1,.42,.34),N(.2,.22,.52)];bt(150,(r,a)=>{let o=r*t.range(8.6,34),l=a*e+t.range(-4,4),c=t.pick(n),h=t.range(1,4.6),d=t.int(0,3);if(d===0)for(let u=0;u<5;u++)i.add("cone",o,0,l,[h*.22,h*t.range(.7,1.2),h*.22],Ut(t,c),{tilt:t.range(-.7,.7),yaw:t.next()*6});else if(d===1)i.add("dome",o,0,l,[h,h*.55,h],Ut(t,c));else if(d===2)i.add("cyl",o,0,l,[h*.2,h*.6,h*.2],Ut(t,c)),i.add("ball",o,h*.65,l,[h*1.2,h*.25,h*1.2],Ut(t,c));else for(let u=0;u<3;u++)i.add("cyl",o+u*.5,0,l+u%2*.6,[.5,h*t.range(.5,1),.5],Ut(t,c))}),bt(70,(r,a)=>{let o=r*t.range(9.5,46),l=t.range(6,19);for(let c=0;c<2;c++)i.add("cone",o+c*.8,0,a*e+c,[.6,l*(1-c*.2),.25],Ut(t,N(.05,.22,.1)),{sway:2.2})}),bt(44,(r,a)=>{let o=t.range(6,20);i.add("dome",r*t.range(34,110),-1,a*e,[o,o*t.range(.6,1.8),o],Ut(t,N(.06,.12,.15)))}),bt(26,(r,a)=>{let o=r*t.range(8,34),l=t.range(7,20),c=a*e,h=t.range(1.4,3.6),d=t.chance(.5)?N(.3,.75,.85):N(.75,.55,.85),u=o+c;i.add("dome",o,l,c,[h,h*.7,h],d,{glow:.35,bob:1.4,ph:u});for(let f=0;f<5;f++)i.add("cone",o+Math.cos(f*1.26)*h*.28,l+.05,c+Math.sin(f*1.26)*h*.28,[.16,h*1.4,.16],d,{tilt:Math.PI,glow:.2,bob:1.4,ph:u})});for(let r=0;r<8;r++){let a=(r%2?1:-1)*t.range(10,24),o=t.range(5,13),l=r*75,c=t.pick([N(.9,.55,.1),N(.75,.8,.85)]);for(let h=0;h<12;h++)i.add("gem",a+t.range(-4,4),o+t.range(-1.6,1.6),l+t.range(-5,5),[.22,.5,1.1],c,{bob:.8})}for(let r=0;r<2;r++)i.add("arch",0,-1,r*300+90,[38,36,30],N(.085,.15,.16));Dd(i,-34,24,220,1.5),Dd(i,46,30,500,1.9),i.build(s,e)},dune(s){let t=new oe(107),e=640,i=new Xe,n=N(.42,.24,.11);for(let[r,a,o]of[[-78,60,70],[92,190,92],[-110,330,110],[70,470,60],[-64,560,44]])i.add("pyr",r,-1,a,[o,o*.64,o],N(.4,.22,.1)),i.add("pyr",r,o*.5-1,a,[o*.222,o*.145,o*.222],N(.85,.6,.2),{glow:.2});bt(56,(r,a,o)=>{let l=r*t.range(10.5,15),c=a*e,h=t.chance(.35)?t.range(2,5):9;i.add("box",l,0,c,[2.2,.8,2.2],Ut(t,n)),i.add("rod",l,.8,c,[1.5,h,1.5],Ut(t,n,.1)),h===9&&(i.add("box",l,9.8,c,[2.3,.9,2.3],Ut(t,n)),o%4<2&&i.add("box",l,10.7,c+e/56,[2,1.1,e/28+2],Ut(t,n)))}),bt(14,(r,a)=>{let o=r*t.range(18,26),l=a*e+12;i.add("box",o,0,l,[2,15,2],N(.34,.19,.09)),i.add("pyr",o,15,l,[2,2.2,2],N(.9,.62,.2),{glow:.3})}),bt(40,(r,a)=>{let o=t.range(18,50);i.add("dome",r*t.range(40,120),-2,a*e,[o,t.range(4,12),o*.8],Ut(t,N(.36,.19,.085),.1),{yaw:t.next()*3})}),bt(34,(r,a)=>{let o=r*t.range(8.4,30),l=a*e+5,c=t.range(2,4),h=Ut(t,N(.09,.16,.07));i.add("cyl",o,0,l,[.7,c,.7],h);for(let d of[-1,1])i.add("cyl",o,c*.45,l,[.4,1,.4],h,{tilt:d*1.5}),i.add("cyl",o+d*.95,c*.45,l,[.4,c*.4,.4],h)});for(let r of[0,320]){for(let a of[-1,1])i.add("box",a*14,0,r,[6,19,7],N(.38,.21,.1)),i.add("box",a*14,19,r,[7,1.6,8],n),i.add("box",a*14,4,r+3.6,[2.4,9,.5],N(.95,.55,.15),{glow:.25});i.add("box",0,17,r,[24,4,5],N(.38,.21,.1)),i.add("ball",0,23,r,[4,4,1],N(1,.65,.2),{glow:.5})}i.build(s,e)},frost(s){let t=new oe(109),e=640,i=new Xe,n=N(.46,.55,.66),r=N(1,.62,.22);bt(110,(a,o)=>i1(i,t,a*(t.chance(.5)?t.range(10.5,22):t.range(24,75)),o*e+t.range(-3,3),t.range(7,19))),bt(60,(a,o)=>{let l=t.range(3,20);i.add("dome",a*(6.6+l/2+t.range(0,60)),-.4,o*e,[l,l*t.range(.12,.3),l*1.2],Ut(t,n,.1))}),bt(34,(a,o)=>{let l=a*t.range(8.5,14),c=t.range(2,6);for(let h=0;h<3;h++)i.add("cone",l+h*.6,0,o*e+4,[c*.22,c*(1-h*.28),c*.22],N(.22,.48,.66),{tilt:(h-1)*.3,glow:.15})});for(let a=0;a<10;a++){let o=a%2?1:-1,l=o*t.range(19,30),c=a*64+20;i.add("box",l,0,c,[7,4,8],N(.16,.085,.05)),i.add("pyr",l,4,c,[9.6,4.4,10.6],N(.6,.68,.78)),i.add("box",l+2,6,c,[1,3,1],N(.2,.14,.12));for(let h of[-2,2])i.add("box",l-o*3.55,1.3,c+h,[.2,1.4,1.4],r,{glow:.8}),i.add("box",l+h,1.3,c+4.05,[1.3,1.4,.2],r,{glow:.8})}bt(40,(a,o)=>{i.add("rod",a*7.6,0,o*e,[.16,2.4,.16],N(.12,.08,.06)),i.add("ball",a*7.6,2.5,o*e,[.5,.5,.5],N(1,.7,.3),{glow:.9})});for(let a=0;a<5;a++)i.add("cone",(a%2?1:-1)*t.range(80,130),-3,a*128,[80,t.range(45,75),80],N(.2,.26,.36));i.build(s,e)},candy(s){let t=new oe(113),e=600,i=new Xe,n=[N(.1,.5,.3),N(.68,.46,.08),N(.1,.34,.62),N(.62,.22,.1),N(.5,.5,.52)],r=N(.75,.75,.7);bt(60,(a,o)=>{let l=a*t.range(9,26),c=o*e,h=t.range(4,12),d=t.range(2.4,5.4),u=h+d*.4;i.add("rod",l,0,c,[.3,h,.3],r),i.add("ball",l,u,c,[d,d,d*.34],t.pick(n)),i.add("ring",l,u,c,[d*.72,d*.72,d*.95],r),i.add("ball",l,u,c,[d*.24,d*.24,d*.42],r)}),bt(40,(a,o,l)=>{let c=a*8.6,h=o*e+6,d=4.4,u=l%4<2?n[3]:n[0];i.add("rod",c,0,h,[.5,d,.5],u,{stripe:5}),i.add("arch",c+a*.85,d,h,[2.02,2.3,1.6],u,{stripe:3})}),bt(70,(a,o)=>{let l=t.range(2,7);i.add("dome",a*t.range(13,60),0,o*e+3,[l,l*.85,l],Ut(t,t.pick(n),.15))}),bt(22,(a,o)=>{let l=a*t.range(24,46),c=o*e,h=t.range(7,13);i.add("ring",l,h*.46,c,[h,h,h*1.1],N(.48,.27,.11)),i.add("ring",l,h*.46,c+.3,[h*1.01,h*1.01,h*.95],t.pick(n))}),bt(16,(a,o)=>{let l=a*t.range(42,85),c=o*e,h=t.range(12,22);i.add("cone",l,h*1.5,c,[h,h*1.5,h],N(.46,.27,.11),{tilt:Math.PI}),i.add("ball",l,h*1.6,c,[h*1.1,h,h*1.1],N(.62,.6,.5)),i.add("ball",l,h*2.15,c,[h*.85,h*.8,h*.85],t.pick(n)),i.add("ball",l,h*2.65,c,[h*.2,h*.2,h*.2],N(.7,.12,.08))});for(let a of[80,380])i.add("arch",0,0,a,[30,34,20],n[3],{stripe:4});i.build(s,e)},haunt(s){let t=new oe(127),e=640,i=new Xe,n=N(.03,.034,.045),r=N(.022,.024,.036),a=N(1,.62,.12);bt(64,(o,l)=>n1(i,t,o*t.range(10,34),l*e+t.range(-3,3),t.range(8,17))),bt(90,(o,l)=>{let c=o*t.range(7.6,20),h=l*e+2,d=t.range(1,2.2),u=Ut(t,N(.11,.13,.13)),f=t.range(-.18,.18);t.chance(.6)?i.add("box",c,0,h,[1.2,d,.35],u,{tilt:f}):(i.add("box",c,0,h,[.35,d*1.4,.3],u,{tilt:f}),i.add("box",c-Math.sin(f)*d,d*.85,h,[1.3,.35,.3],u,{tilt:f}))}),bt(40,(o,l)=>{let c=o*t.range(7.8,16),h=l*e+7,d=t.range(.9,1.9);i.add("ball",c,d*.4,h,[d,d*.8,d],N(.7,.24,.03),{glow:.2}),i.add("cyl",c,d*.72,h,[d*.16,d*.3,d*.16],N(.06,.12,.04));for(let u of[-.2,.2])i.add("gem",c+u*d,d*.48,h+d*.45,[d*.2,d*.2,d*.16],a,{glow:1});i.add("box",c,d*.18,h+d*.43,[d*.5,d*.1,d*.12],a,{glow:1})});for(let[o,l,c]of[[-46,110,1],[50,300,1.25],[-58,470,1.4],[42,600,.9]]){i.add("box",o,0,l,[22*c,15*c,14*c],n),i.add("pyr",o,15*c,l,[25*c,9*c,17*c],r);for(let h of[-1,1]){let d=o+h*12*c;i.add("box",d,0,l,[6*c,23*c,6*c],n),i.add("pyr",d,23*c,l,[7.4*c,12*c,7.4*c],r);for(let u=0;u<3;u++)i.add("box",d,(4+u*6.5)*c,l+3.05*c,[1.5*c,2.8*c,.2],a,{glow:.55})}for(let h=0;h<8;h++)t.chance(.7)&&i.add("box",o+(h%4-1.5)*4.4*c,(3+(h>>2)*6)*c,l+7.05*c,[1.8*c,3*c,.2],a,{glow:.5})}bt(20,(o,l)=>{let c=o*t.range(9,24),h=t.range(3.5,8.5),d=l*e+12,u=t.range(1.6,2.8),f=N(.5,.7,.62),p={bob:1.1,glow:.2,ph:c+d};i.add("ball",c,h,d,[u,u,u],f,p),i.add("rod",c,h-u*.85,d,[u*.98,u*.85,u*.98],f,p);for(let v=0;v<4;v++){let m=v/4*Math.PI*2+.4;i.add("cone",c+Math.cos(m)*u*.3,h-u*.85,d+Math.sin(m)*u*.3,[u*.42,u*.38,u*.42],f,{...p,tilt:Math.PI})}for(let v of[-.2,.2])i.add("ball",c+v*u,h+u*.08,d+u*.44,[u*.17,u*.26,u*.12],N(.01,.01,.02),{bob:1.1,ph:c+d});i.add("ball",c,h-u*.22,d+u*.45,[u*.14,u*.18,u*.1],N(.01,.01,.02),{bob:1.1,ph:c+d})});for(let o of[-1,1]){for(let l=0;l<e;l+=5)i.add("rod",o*6.9,0,l,[.1,1.5,.1],n),i.add("cone",o*6.9,1.5,l,[.24,.4,.24],n);for(let l=0;l<e;l+=40)i.add("box",o*6.9,1.1,l,[.08,.08,40],n)}i.build(s,e)},caldera(s){let t=new oe(131),e=600,i=new Xe,n=N(.075,.055,.058),r=N(1,.3,.03),a=N(.05,.034,.036);bt(120,(o,l)=>{let c=o*t.range(9,20),h=l*e+t.range(-2,2),d=t.range(2,11);for(let u=0;u<3;u++)i.add("hex",c+o*u*1.6,0,h+u%2*1.5,[1.9,d*t.range(.6,1.3),1.9],Ut(t,n,.35))}),bt(46,(o,l)=>{let c=t.range(14,44),h=t.range(8,18);i.add("cone",o*t.range(26,62),-1,l*e,[h,c,h],Ut(t,N(.06,.042,.045),.3),{tilt:t.range(-.15,.15),yaw:t.next()*6})});for(let[o,l,c]of[[-105,80,90],[120,250,110],[-120,430,105]])i.add("cone",o,-2,l,[c,c*.6,c],a),i.add("cone",o,c*.4,l,[c*.33,c*.205,c*.33],r,{glow:.4});bt(26,(o,l)=>{let c=o*t.range(12,30),h=l*e,d=t.range(8,20);i.add("box",c,0,h,[5,d,3],Ut(t,n)),i.add("box",c,0,h+1.4,[1.4,d*.98,.5],r,{glow:.75}),i.add("dome",c,-.1,h+2.5,[5,.5,5],r,{glow:.6})}),bt(50,(o,l)=>{let c=t.range(.8,3.2);i.add("gem",o*t.range(8,30),c*.2,l*e+5,[c,c*1.2,c],Ut(t,n,.3),{yaw:t.next()*6,tilt:t.next()})});for(let o of[50,250,450])for(let l of[-1,1])i.add("cone",l*13,-1,o,[7,26,7],n,{tilt:l*.32}),i.add("cone",l*15,-1,o+8,[5,17,5],n,{tilt:l*.3});i.build(s,e)},canopy(s){let t=new oe(137),e=640,i=new Xe,n=N(.2,.19,.13);bt(60,(r,a)=>s1(i,t,r*t.range(15,46),a*e+t.range(-3,3),t.range(14,30))),bt(110,(r,a)=>{let o=r*t.range(8.4,15),l=a*e,c=t.range(1.4,2.6),h=t.next()*6;for(let d=0;d<5;d++)i.add("frond",o,.2,l,[c,c*1.1,c],Ut(t,N(.055,.19,.045),.35),{yaw:h+d*1.26,sway:.2})}),bt(44,(r,a)=>{let o=r*t.range(9.5,26),l=a*e+6,c=t.range(1.4,6.5);i.add("cyl",o,0,l,[c*.2,c,c*.2],N(.42,.4,.28)),i.add("dome",o,c*.9,l,[c*1.05,c*.45,c*1.05],t.pick([N(.6,.32,.06),N(.12,.5,.44),N(.55,.16,.07)]),{glow:.12})});for(let[r,a,o]of[[-50,130,1],[58,330,1.3],[-62,520,1.5]]){for(let l=0;l<6;l++)i.add("box",r,l*4*o,a,[(34-l*5)*o,4*o,(34-l*5)*o],Ut(t,n,.12));i.add("box",r,24*o,a,[7*o,5*o,7*o],n),i.add("box",r,25*o,a+3.55*o,[2*o,3.4*o,.2],N(.9,.75,.2),{glow:.6});for(let l=0;l<12;l++)i.add("box",r,l*2*o,a+(18.4-l*1.28)*o,[5*o,2*o,1.3*o],N(.27,.25,.17))}for(let r of[20,340]){for(let a of[-1,1])i.add("box",a*10.5,0,r,[3.4,11,3.4],n),i.add("box",a*10.5,5.5,r+1.75,[1.4,2.4,.2],N(.15,.8,.6),{glow:.4});i.add("box",0,11,r,[26,2.6,4],n),i.add("box",0,13.6,r,[12,2,3.4],n);for(let a=0;a<9;a++){let o=2+a%3*.6;i.add("rod",(a-4)*2.6,11-o,r+1.6,[.12,o,.12],N(.05,.14,.035))}}ah(i,-27,240,1.15,-1),ah(i,31,440,1.35,1),ah(i,25,70,.75,1),i.build(s,e)},cloud(s){let t=new oe(139),e=640,i=new Xe,n=N(.13,.15,.21),r=N(.16,.42,.14),a=N(.3,.24,.22);bt(70,(o,l)=>{let c=t.range(4,12);i.add("ball",o*t.range(9,40),t.range(-2.5,.5),l*e+t.range(-4,4),[c*1.6,c*.5,c],Ut(t,n,.08))}),bt(18,(o,l,c)=>{let h=o*t.range(26,70),d=t.range(10,30),u=l*e,f=t.range(8,18),p={bob:1.4,ph:h+u};i.add("cone",h,d-f*1.3,u,[f,f*1.3,f],Ut(t,a),{...p,tilt:Math.PI}),i.add("dome",h,d-.2,u,[f*1.04,f*.12,f*1.04],r,p);for(let v=0;v<3;v++){let m=t.next()*6,g=t.range(0,f*.3);i.add("cyl",h+Math.cos(m)*g,d,u+Math.sin(m)*g,[.5,f*.35,.5],N(.2,.12,.07),p),i.add("ball",h+Math.cos(m)*g,d+f*.4,u+Math.sin(m)*g,[f*.3,f*.24,f*.3],Ut(t,N(.12,.36,.1),.2),p)}c%3===0&&(i.add("box",h,d,u,[f*.3,f*.25,f*.3],N(.75,.7,.62),p),i.add("pyr",h,d+f*.25,u,[f*.42,f*.2,f*.42],N(.55,.16,.1),p))}),bt(14,(o,l)=>{let c=o*t.range(16,44),h=t.range(12,26),d=l*e+20,u=t.range(4,6),f=t.pick([N(.8,.2,.12),N(.95,.6,.1),N(.15,.45,.8),N(.6,.2,.6)]),p={bob:1.6,ph:c*3+d};i.add("ball",c,h,d,[u,u*1.15,u],f,{...p,stripe:6}),i.add("cone",c,h-u*.95,d,[u*.5,u*.4,u*.5],f,{...p,tilt:Math.PI}),i.add("box",c,h-u*1.45,d,[1,.9,1],N(.35,.22,.12),p)});for(let o=0;o<9;o++){let l=t.range(40,90);i.add("ball",(o%2?1:-1)*t.range(90,160),t.range(-8,4),o*72,[l*1.4,l*.4,l],N(.17,.2,.27))}for(let o of[60,380])i.add("ring",0,12,o,[34,34,18],N(.85,.75,.45),{glow:.15}),i.add("ring",0,12,o,[30,30,10],N(.3,.7,.95),{glow:.35});bt(30,(o,l)=>{i.add("rod",o*7.8,-1,l*e,[.18,2.8,.18],N(.85,.82,.75)),i.add("ball",o*7.8,1.9,l*e,[.6,.6,.6],N(1,.85,.5),{glow:.8,bob:.2})}),i.build(s,e)},lunar(s){let t=new oe(149),e=640,i=new Xe,n=N(.18,.18,.2),r=N(.07,.07,.085),a=N(.5,.85,1);bt(60,(o,l)=>{let c=o*t.range(10,60),h=l*e,d=t.range(4,16);i.add("dome",c,-.1,h,[d,d*.07,d],Ut(t,n,.1)),i.add("dome",c,-.05,h,[d*.78,d*.072,d*.78],r)}),bt(60,(o,l)=>{let c=t.range(.8,3);i.add("gem",o*t.range(8,30),c*.25,l*e+3,[c,c*.8,c],Ut(t,n,.25),{yaw:t.next()*6,tilt:t.next()})});for(let o=0;o<6;o++){let l=o%2?1:-1,c=l*t.range(20,34),h=o*106+30,d=t.range(8,13);i.add("dome",c,0,h,[d,d*.45,d],N(.55,.58,.62)),i.add("dome",c,0,h,[d*.7,d*.62,d*.7],N(.25,.45,.6),{glow:.35}),i.add("rod",c-l*d*.5,1,h,[1.4,1.4,14],N(.6,.6,.64),{tilt:Math.PI/2});for(let u=0;u<6;u++){let f=u/6*6.28;i.add("box",c+Math.cos(f)*d*.5,1,h+Math.sin(f)*d*.5,[1.2,.6,1.2],a,{glow:.9})}i.add("rod",c+l*6,0,h+8,[.25,9,.25],N(.6,.6,.62)),i.add("dome",c+l*6,9,h+8,[3.5,.8,3.5],N(.8,.8,.82),{tilt:.6,spin:.4})}for(let[o,l]of[[-48,200],[54,520]]){i.add("box",o,0,l,[14,1,14],N(.22,.22,.24)),i.add("rod",o,1,l,[3.4,26,3.4],N(.82,.82,.85)),i.add("cone",o,27,l,[3.4,7,3.4],N(.8,.22,.12));for(let c=0;c<4;c++)i.add("pyr",o+Math.cos(c*1.57)*2.2,1,l+Math.sin(c*1.57)*2.2,[1.4,6,.3],N(.8,.22,.12),{yaw:c*1.57});for(let c=0;c<5;c++)i.add("box",o+4,c*5.5+1,l,[.4,.5,.4],N(1,.2,.15),{glow:1});i.add("box",o+4,0,l,[1.2,28,1.2],N(.35,.35,.38))}bt(40,(o,l,c)=>{i.add("rod",o*7.6,0,l*e,[.14,1.6,.14],N(.5,.5,.55)),i.add("box",o*7.6,1.6,l*e,[.4,.4,.4],c%4?a:N(1,.3,.2),{glow:1})});for(let o=0;o<6;o++){let l=t.range(60,120);i.add("dome",(o%2?1:-1)*t.range(110,170),-2,o*110,[l,l*t.range(.25,.45),l*1.3],N(.17,.17,.19))}bt(6,(o,l)=>{let c=o*t.range(14,30),h=l*e+50;i.add("box",c,.8,h,[2.6,1,3.6],N(.75,.74,.7)),i.add("dome",c,1.8,h+.6,[1.6,.6,1.4],N(.3,.55,.7),{glow:.3});for(let d of[-1,1])for(let u of[-1,1])i.add("ring",c+d*1.5,.55,h+u*1.3,[1.1,1.1,.8],N(.15,.15,.16),{yaw:Math.PI/2})}),i.build(s,e)},sakura(s){let t=new oe(151),e=640,i=new Xe,n=N(.62,.08,.05),r=N(.16,.08,.07),a=[N(.95,.52,.66),N(.85,.4,.58),N(.98,.7,.78)],o=(l,c,h)=>{let d=t.range(-.2,.2);i.add("cyl",l,0,c,[h*.09,h*.75,h*.09],r,{tilt:d});for(let u=0;u<6;u++)i.add("ball",l-Math.sin(d)*h*.7+t.range(-.35,.35)*h,h*t.range(.65,.95),c+t.range(-.3,.3)*h,[h*t.range(.3,.5),h*t.range(.22,.32),h*t.range(.3,.5)],Ut(t,t.pick(a),.1),{sway:.15})};bt(64,(l,c)=>o(l*t.range(10,40),c*e+t.range(-3,3),t.range(6,11))),bt(70,(l,c)=>{let h=l*t.range(8.6,30),d=c*e;for(let u=0;u<4;u++)i.add("rod",h+u*.45,0,d+u%2*.4,[.22,t.range(5,11),.22],Ut(t,N(.16,.36,.1)),{sway:.4})});for(let l of[20,180,340,500]){for(let c of[-1,1])i.add("cyl",c*9.5,0,l,[1.1,11,1.1],n),i.add("box",c*9.5,0,l,[1.6,.8,1.6],N(.1,.08,.08));i.add("box",0,8,l,[21,.8,.8],n),i.add("box",0,10.6,l,[25,1,1.4],N(.08,.06,.06)),i.add("box",0,10,l,[23,.7,1.1],n),i.add("box",0,8.8,l+.5,[2.4,1.6,.2],N(.9,.75,.3),{glow:.3})}for(let[l,c,h]of[[-46,110,1],[52,300,1.2],[-58,470,1.4],[44,610,1]]){for(let d=0;d<5;d++){let u=(12-d*1.6)*h,f=d*5.6*h;i.add("box",l,f,c,[u*.7,4*h,u*.7],N(.55,.42,.32)),i.add("pyr",l,f+3.6*h,c,[u*1.25,2.2*h,u*1.25],N(.12,.1,.12)),i.add("box",l,f+1.2*h,c+u*.36,[u*.4,1.4*h,.2],N(1,.7,.35),{glow:.55})}i.add("rod",l,28*h,c,[.3,6*h,.3],N(.7,.55,.2))}bt(36,(l,c)=>{let h=l*8,d=c*e+9;i.add("box",h,0,d,[.9,.6,.9],N(.4,.4,.42)),i.add("rod",h,.6,d,[.4,1,.4],N(.4,.4,.42)),i.add("box",h,1.6,d,[.8,.7,.8],N(1,.66,.3),{glow:.9}),i.add("pyr",h,2.3,d,[1.3,.6,1.3],N(.35,.35,.38))}),bt(16,(l,c)=>{let h=l*t.range(14,30),d=t.range(5,9),u=c*e+30;i.add("rod",h,d,u,[.02,3,.02],N(.1,.1,.1)),i.add("ball",h,d-.6,u,[1.1,1.5,1.1],N(1,.42,.2),{glow:.8,bob:.3})});for(let l=0;l<5;l++){let c=t.range(70,110);i.add("cone",(l%2?1:-1)*t.range(100,160),-2,l*128,[c,c*.45,c],N(.3,.16,.24))}i.build(s,e)},rust(s){let t=new oe(157),e=640,i=new Xe,n=N(.16,.1,.08),r=N(.22,.2,.21),a=N(1,.42,.08),o=N(.85,.6,.05);for(let l=0;l<10;l++){let c=l%2?1:-1,h=c*t.range(30,70),d=l*64+10,u=t.range(30,55);i.add("cyl",h,0,d,[5,u,5],Ut(t,n)),i.add("cyl",h,u,d,[4.4,.8,4.4],a,{glow:.8});for(let f=1;f<4;f++)i.add("rod",h,u*f/4,d,[5.4,.6,5.4],o);i.add("box",h,u+.5,d,[.5,.5,.5],N(1,.15,.1),{glow:1})}bt(36,(l,c)=>{let h=l*t.range(12,30),d=c*e,u=t.int(1,3);for(let f=0;f<u;f++)i.add("box",h+t.range(-.4,.4),f*2.6,d,[2.4,2.6,6],t.pick([N(.45,.1,.06),N(.08,.2,.35),N(.5,.32,.06),N(.12,.28,.14)]),{stripe:3})}),bt(60,(l,c)=>{let h=t.range(1,3.5);i.add(t.pick(["gem","box","cyl"]),l*t.range(8.5,22),0,c*e+4,[h,h*.8,h*1.3],Ut(t,t.pick([n,r]),.3),{yaw:t.next()*6,tilt:t.range(-.5,.5)})});for(let[l,c]of[[-26,90],[30,300],[-30,500]]){let h=Math.sign(l);i.add("box",l,0,c,[3,34,3],o,{stripe:2}),i.add("box",l-h*12,34,c,[36,2.4,2.4],o),i.add("box",l+h*6,32,c,[6,4,4],r),i.add("rod",l-h*22,18,c,[.15,16,.15],N(.1,.1,.1)),i.add("box",l-h*22,15,c,[3.5,3,3.5],N(.3,.3,.32),{bob:.6})}for(let l of[40,250,460]){for(let c of[-1,1])i.add("box",c*10,0,l,[1.4,9,1.4],r);i.add("rod",0,9.6,l,[1.6,22,1.6],n,{tilt:Math.PI/2}),i.add("rod",0,8.4,l+2,[1,22,1],N(.3,.32,.2),{tilt:Math.PI/2});for(let c of[-6,0,6])i.add("box",c,8.8,l-1,[.5,.5,.5],a,{glow:1})}bt(10,(l,c)=>{let h=l*t.range(24,40),d=c*e+32;i.add("box",h,0,d,[12,7,10],n),i.add("box",h-l*6.05,.5,d,[.2,5,6],a,{glow:.9})}),bt(40,(l,c,h)=>{i.add("rod",l*7.4,0,c*e,[.3,1.4,.3],h%2?o:N(.1,.1,.1))}),i.build(s,e)},storm(s){let t=new oe(163),e=640,i=new Xe,n=N(.035,.06,.04),r=N(.3,.32,.36),a=N(1,.85,.2);bt(26,(o,l)=>{let c=o*t.range(16,46),h=l*e+t.range(-6,6),d=t.range(14,24),u={spin:t.range(2.5,4)*(t.chance(.5)?1:-1)};i.add("rod",c,0,h,[.5,d,.5],r),i.add("ring",c,d*.72,h,[5,d*.45,5],N(.75,.78,.82),u),i.add("ring",c,d*.72,h,[5,d*.45,5],N(.62,.66,.72),{...u,yaw:1.57}),i.add("ball",c,d,h,[.6,.6,.6],N(1,.12,.08),{glow:1})});for(let o=0;o<6;o++){let l=o%2?1:-1,c=l*24,h=o*107+30;for(let d of[-1.6,1.6])i.add("box",c+d,0,h,[.35,22,.35],r,{tilt:-d*.05});for(let d of[13,18])i.add("box",c,d,h,[9,.4,.4],r);for(let d of[-4,4])i.add("gem",c+d,12.4,h,[.5,1.2,.5],a,{glow:.8})}bt(48,(o,l)=>{let c=t.range(8,30);i.add("dome",o*t.range(14,120),-.6,l*e,[c,c*t.range(.08,.22),c*1.3],Ut(t,n,.3))}),bt(60,(o,l)=>{let c=o*t.range(8,16),h=t.range(.5,1.4);for(let d=0;d<3;d++)i.add("cone",c+d*.3,0,l*e,[.18,h,.18],N(.1,.13,.06),{sway:1.6,tilt:(d-1)*.25})});for(let[o,l]of[[-60,150],[70,420]])i.add("cyl",o,0,l,[6,30,6],N(.18,.18,.22)),i.add("ball",o,31,l,[8,5,8],r),i.add("ring",o,31,l,[12,12,2],a,{glow:.9,spin:1.2});bt(24,(o,l,c)=>{i.add("rod",o*7.6,0,l*e,[.2,3.4,.2],r),i.add("box",o*7.6,3.4,l*e,[.3,.3,.3],c%3?a:N(1,.15,.1),{glow:1})}),i.build(s,e)},savanna(s){let t=new oe(167),e=640,i=new Xe,n=N(.1,.06,.035),r=N(.1,.14,.035),a=N(.42,.24,.08),o=N(.2,.17,.16);bt(40,(h,d)=>{let u=h*(t.chance(.6)?t.range(10,24):t.range(30,90)),f=d*e+t.range(-4,4),p=t.range(5,10),v=t.range(-.25,.25);i.add("cyl",u,0,f,[.6,p,.6],n,{tilt:v});let m=u-Math.sin(v)*p;i.add("ball",m,p,f,[p*1.3,p*.22,p*1.1],Ut(t,r,.3)),i.add("ball",m+p*.3,p*1.06,f+1,[p*.8,p*.16,p*.7],Ut(t,r,.3))});let l=(h,d,u)=>{let f={ph:h+d},p=N(.55,.32,.08);for(let[v,m]of[[-.5,-1],[.5,-1],[-.5,1],[.5,1]])i.add("rod",h+v*u,0,d+m*u,[.35*u,3.6*u,.35*u],p,f);i.add("ball",h,4.1*u,d,[1.6*u,1.5*u,3*u],p,{...f,stripe:0}),i.add("rod",h,4.2*u,d+1.2*u,[.45*u,4.6*u,.45*u],p,{...f,tilt:0,yaw:0}),i.add("ball",h,8.9*u,d+1.6*u,[.7*u,.7*u,1.5*u],p,f);for(let v=0;v<5;v++)i.add("ball",h+(v%2-.5)*.7*u,(3.6+v*.25)*u,d+(v-2)*.55*u,[.45*u,.4*u,.45*u],N(.2,.1,.03),f)},c=(h,d,u)=>{let f={ph:h+d,bob:.08};i.add("ball",h,3.4*u,d,[3.4*u,3*u,4.6*u],o,f);for(let[p,v]of[[-.9,-1.3],[.9,-1.3],[-.9,1.3],[.9,1.3]])i.add("cyl",h+p*u,0,d+v*u,[1*u,2.6*u,1*u],o,f);i.add("ball",h,4.2*u,d+2.6*u,[1.8*u,1.8*u,1.6*u],o,f);for(let p of[-1,1])i.add("ball",h+p*1.2*u,4.2*u,d+2.3*u,[1.6*u,2*u,.3*u],o,f);i.add("cone",h,1.2*u,d+3.2*u,[.6*u,2.8*u,.6*u],o,{...f,sway:.15});for(let p of[-.5,.5])i.add("cone",h+p*u,3.4*u,d+3.3*u,[.2*u,1.2*u,.2*u],N(.8,.75,.6),{...f,tilt:Math.PI*.7})};l(-18,60,1.2),l(-21,66,1),l(24,300,1.3),l(-30,470,1.1),c(28,150,1.4),c(-34,380,1.6),c(36,560,1.2),bt(36,(h,d)=>{let u=h*t.range(9,40),f=t.range(2,6);i.add("cone",u,0,d*e+9,[f*.6,f,f*.6],Ut(t,N(.36,.17,.07),.15))}),bt(120,(h,d)=>{let u=h*t.range(7.6,30),f=t.range(.5,1.3);i.add("cone",u,0,d*e,[.6,f,.6],Ut(t,N(.42,.3,.08),.25),{sway:.4})});for(let h=0;h<6;h++){let d=h%2?1:-1,u=d*t.range(20,34),f=h*106+50;i.add("cyl",u,0,f,[5,2.6,5],a),i.add("cone",u,2.6,f,[6.4,3.4,6.4],N(.48,.34,.12)),i.add("box",u-d*2.4,0,f,[.3,1.6,1.1],N(1,.5,.15),{glow:.6})}bt(10,(h,d)=>{let u=t.range(20,40);i.add("dome",h*t.range(70,130),-1,d*e,[u,u*.5,u],N(.3,.13,.06))}),i.build(s,e)},vapor(s){let t=new oe(173),e=600,i=new Xe,n=N(.72,.66,.74),r=N(.85,.42,.68),a=N(.25,.62,.66),o=N(.52,.42,.85);bt(40,(l,c,h)=>{let d=l*10.5,u=c*e;i.add("box",d,0,u,[1.8,.6,1.8],n),i.add("rod",d,.6,u,[1.2,8,1.2],n,{stripe:0}),i.add("box",d,8.6,u,[1.9,.6,1.9],n),h%2&&i.add("box",d,9.2,u+e/40,[1.4,.8,e/20+1.4],h%4<2?r:a)});for(let[l,c,h]of[[-30,80,1],[34,260,1.3],[-38,430,1.5],[30,560,.9]]){i.add("box",l,0,c,[9*h,6*h,9*h],n),i.add("cyl",l,6*h,c,[3.2*h,4*h,3.2*h],n),i.add("ball",l,13*h,c,[7.5*h,9*h,8*h],n),i.add("ball",l,16.5*h,c-.6*h,[8*h,5*h,8.5*h],N(.64,.58,.68)),i.add("cone",l,11.6*h,c+4.1*h,[1.2*h,2.6*h,1.4*h],n,{tilt:.2});for(let d of[-1.4,1.4])i.add("box",l+d*h,13.6*h,c+3.6*h,[2*h,.5*h,.4],N(.02,.02,.04));i.add("box",l,13.6*h,c+3.7*h,[5.2*h,.25*h,.4],N(.02,.02,.04))}bt(30,(l,c)=>{let h=l*t.range(13,30),d=c*e+7,u=t.range(7,11);i.add("cyl",h,0,d,[.5,u,.5],N(.62,.45,.6));for(let f=0;f<7;f++)i.add("frond",h,u-.1,d,[3.6,3,3.6],f%2?a:N(.35,.7,.62),{yaw:f*.9,sway:.2})}),bt(36,(l,c)=>{let h=t.range(1.4,3.6);i.add(t.pick(["gem","ring","box","pyr"]),l*t.range(12,40),t.range(6,22),c*e,[h,h,h],t.pick([r,a,o]),{glow:.35,spin:t.range(-1,1),bob:1.2})}),bt(20,(l,c)=>{let h=l*t.range(40,90),d=t.range(10,40);i.add("box",h,0,c*e,[12,d,12],t.pick([r,o,a,n]),{stripe:0});for(let u=3;u<d;u+=4)i.add("box",h,u,c*e,[12.2,.4,12.2],N(1,.8,1),{glow:.5})}),bt(40,(l,c,h)=>i.add("ball",l*7.6,.3,c*e,[.6,.6,.6],h%2?r:a,{glow:.8})),i.build(s,e)},swamp(s){let t=new oe(179),e=640,i=new Xe,n=N(.06,.045,.03),r=N(.12,.16,.08),a=N(.55,1,.15),o=N(.3,.16,.06);bt(60,(l,c)=>{let h=l*t.range(10,40),d=c*e+t.range(-4,4),u=t.range(8,16);i.add("cone",h,0,d,[u*.28,u*.3,u*.28],n),i.add("cyl",h,0,d,[u*.12,u,u*.12],n),i.add("ball",h,u,d,[u*.8,u*.3,u*.8],Ut(t,N(.05,.1,.04),.3));for(let f=0;f<4;f++)i.add("cone",h+t.range(-.3,.3)*u,u*.92,d+t.range(-.3,.3)*u,[.6,u*.4,.6],r,{tilt:Math.PI,sway:.6})}),bt(50,(l,c,h)=>{let d=l*t.range(8,20),u=c*e+3,f=t.range(-.4,.4);i.add("cyl",d,0,u,[1.1,1.5,1.1],h%3?o:N(.6,.45,.05),{tilt:f}),i.add("dome",d+.8,0,u+.8,[2.4,.2,2.4],a,{glow:.9})});for(let l=0;l<8;l++){let c=l%2?1:-1,h=c*t.range(20,36),d=l*80+20;for(let[u,f]of[[-2,-2],[2,-2],[-2,2],[2,2]])i.add("rod",h+u,0,d+f,[.3,3,.3],n);i.add("box",h,3,d,[6,4,6],Ut(t,N(.11,.08,.05))),i.add("pyr",h,7,d,[7.5,2.4,7.5],N(.16,.1,.06)),i.add("box",h-c*3.05,4.4,d,[.2,1.2,1.2],N(1,.7,.2),{glow:.8})}bt(46,(l,c)=>i.add("ball",l*t.range(8,30),t.range(1,5),c*e+t.range(0,10),[.22,.22,.22],a,{glow:1,bob:.8})),bt(70,(l,c)=>{let h=t.range(1,3);i.add("dome",l*t.range(8,26),-.05,c*e,[h,.15,h],Ut(t,N(.08,.2,.05),.3))});for(let l of[100,420]){for(let c of[-1,1])i.add("box",c*12,0,l,[1.6,10,1.6],o);i.add("rod",0,10.4,l,[2.2,26,2.2],o,{tilt:Math.PI/2}),i.add("cone",3,7.2,l,[.6,3,.6],a,{glow:1,tilt:Math.PI})}bt(40,(l,c)=>{i.add("rod",l*7.4,0,c*e,[.25,1.6,.25],n)}),i.build(s,e)}};var r1=new si(1,1,1),cl=s=>new yt(s),oh={meridian:{sky:0,a:"#19e3ff",b:"#ff2fa8",c:"#7b3cff",fog:"#0a0620"},hexcore:{sky:1,a:"#7d6bff",b:"#18d8ff",c:"#ff2fa8",fog:"#07051c"},prism:{sky:2,a:"#a56bff",b:"#ff46b8",c:"#22dcff",fog:"#0b0824"},blackline:{sky:3,a:"#dfe9ff",b:"#ff2f9a",c:"#8f9cc8",fog:"#06070d"},...Nd},Bd={};for(let s in oh){let t=oh[s];Bd[s]={sky:t.sky,tint:Ce[s].tint,a:cl(t.a),b:cl(t.b),c:cl(t.c),fog:Array.isArray(t.fog)?new yt().setRGB(...t.fog):cl(t.fog)}}var ul=s=>Bd[s],kd=`
  uniform float uLoop;
  float scroll(float z){ return mod(z + uDist, uLoop) - uLoop + 40.; }   // recycled once behind the camera
`;function a1(s){let t={value:0},e=new ni(new Pi(900,32,20),new di({uniforms:{...Kt,uSky:t},side:Ge,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position = p.xyww; }",fragmentShader:`${al} varying vec3 vD; uniform float uSky; ${ll}
      void main(){ vec3 d = normalize(vD), c = sky(d, uSky, uA, uB, uC, uFog);
        c += (uA*.5+vec3(.3))*exp(-abs(d.y)*22.)*uOD*.4*smoothstep(0.,.3,-d.z); gl_FragColor = vec4(c, 1.); }`}));return e.frustumCulled=!1,e.renderOrder=-100,s.add(e),t}function o1(s){let t=new He(1,1,40,110);t.rotateX(-Math.PI/2);let e={uStyle:{value:0},uPlayer:{value:0},uGloss:{value:1},uPB:{value:-1}};return{mesh:$t(s,t,{uniforms:e,transparent:!0,vs:"varying vec3 vW; void main(){ float s = .5 - position.z; s = s*s; vec3 w = vec3(position.x*420., 0., 24. - s*480.); w.x *= mix(.4,1.,s); vW = w; gl_Position = place(w); }",fs:`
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
      }`},{reflect:!1,order:0}),u:e}}function l1(s,t){let e=new He(1,1),i=new Pe(e,{i0:4},t,!1),n=new oe(4);for(let o=0;o<t;o++){let l=n.range(-.25,Math.PI+.25),c=n.range(6.5,26);i.set("i0",o,Math.cos(l)*c,Math.max(.3,Math.sin(l)*c*.7+.6),n.range(0,260),n.next())}i.n=t,i.commit();let r={value:4},a={value:0};return $t(s,i.geo,{uniforms:{uLen:r,uAmt:a},...qe,side:pe,vs:`attribute vec4 i0; uniform float uLen; varying vec2 vU; varying float vS;
      void main(){ vU = uv; vS = i0.w; float z = mod(i0.z + uDist*(1.15 + i0.w*.5), 260.) - 240.;
        vec2 side = normalize(vec2(-i0.y + 1.5, i0.x)); vec3 w = vec3(i0.xy + side*position.x*(.025 + .03*i0.w), z + position.y*uLen*(.5 + i0.w));
        gl_Position = place(w); }`,fs:`varying vec2 vU; varying float vS; uniform float uAmt;
      void main(){ float a = smoothstep(0.,.5,vU.y)*smoothstep(1.,.5,vU.y)*smoothstep(200.,60.,vDepth);
        vec3 c = vS < .55 ? uA : (vS < .85 ? vec3(.9,.95,1.) : uB); gl_FragColor = vec4(c*a*uAmt*(.35+uOD*1.1), 1.); }`},{reflect:!1,order:6}),{len:r,amt:a}}function c1(s,t){let e=new Pe(new He(1,1),{i0:4},t,!1),i=new oe(8);for(let a=0;a<t;a++)e.set("i0",a,i.next(),i.next(),i.next(),i.next());e.n=t,e.commit();let n={uTint:{value:new yt},uAir:{value:new se},uRing:{value:0}};return{mesh:$t(s,e.geo,{uniforms:n,transparent:!0,depthWrite:!1,side:pe,vs:`attribute vec4 i0; uniform vec4 uAir; varying vec2 vU; varying float vA;
      void main(){ vU = uv*2.-1.; float z = mod(i0.z*130. + uDist*.85, 130.) - 122., k = .6 + i0.w*.8;
        vec3 w = vec3(mod(i0.x*90. + uTime*uAir.z*k, 90.) - 45. + sin(uTime*1.1 + i0.w*40.)*.6, mod(i0.y*26. - uTime*uAir.y*k, 26.), z);
        w.x += (w.x < 0. ? -6.2 : 6.2)*smoothstep(8.,0.,abs(w.x));           // keep the racing line clear
        vA = smoothstep(122.,70.,-z)*smoothstep(-2.,10.,-z)*smoothstep(0.,2.,w.y)*smoothstep(26.,20.,w.y);
        vec3 e = normalize(cross(vec3(0.,1.,0.), cameraPosition - w)); float sz = max(uAir.x*k, -z*.0022);
        gl_Position = place(w + e*position.x*sz*2. + vec3(0.,position.y*sz*2.,0.)); }`,fs:`varying vec2 vU; varying float vA; uniform vec3 uTint; uniform vec4 uAir; uniform float uRing;
      void main(){ float r = length(vU), a = mix(smoothstep(1.,.2,r), smoothstep(.3,.1,abs(r-.7)) + .15*step(r,.7), uRing); gl_FragColor = vec4(uTint, a*vA*uAir.w*(1.-uOD*.5)); }`},{reflect:!1,order:6}),u:n}}var h1=`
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
  }`,u1=kd+`
  attribute vec4 iPos, iInfo; attribute vec3 iSize; varying vec3 vP, vS, vN; varying vec4 vI;
  void main(){ float sz = scroll(iPos.z), thin = iInfo.x > .5 && iInfo.x < 1.5 ? max(0., -sz)*.0034 : 0.;
    vec3 size = max(iSize, vec3(thin)); vI = iInfo; vI.z = min(1., (min(iSize.x, iSize.y) + .02)/max(min(size.x, size.y), .01)); // thin lights keep at least a pixel of width, dimmed to match
    vP = position; vS = size; vN = normal; float a = iPos.w, c = cos(a), s = sin(a);
    vec3 q = position*size; q.xy = mat2(c,s,-s,c)*q.xy;
    gl_Position = place(vec3(iPos.xy, 0.) + vec3(q.xy, q.z + sz)); }`;function hl(s,t,e){let i=new Pe(r1,{iPos:4,iSize:3,iInfo:4},e.length,!1);e.forEach((n,r)=>{i.set("iPos",r,n[0],n[1],n[2],n[3]),i.set("iSize",r,n[4],n[5],n[6]),i.set("iInfo",r,n[7],n[8],0,0)}),i.n=e.length,i.commit(),$t(s,i.geo,{uniforms:{uLoop:{value:t}},vs:u1,fs:h1},{order:1})}var d1={vs:kd+`attribute vec4 iPos, iInfo; attribute vec3 iSize, bary; varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vB = bary; vSeed = iInfo.y; vH = position.y; float t = iPos.w + uTime*iInfo.z, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
      vec3 q = position*iSize; q.xz = m*q.xz; float k = iInfo.w, ck = cos(k), sk = sin(k); q.xy = mat2(ck,sk,-sk,ck)*q.xy;
      vN = normal; vN.xz = m*vN.xz; gl_Position = place(vec3(iPos.x, iPos.y + sin(uTime*.7 + iInfo.y*30.)*.6, scroll(iPos.z)) + q); }`,fs:`varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vec3 tint = vSeed < .4 ? uA : (vSeed < .75 ? uB : uC); vec3 w = fwidth(vB); vec3 l = smoothstep(vec3(0.), w*1.6 + .012, vB);
      float e = mix(.3, 1. - min(l.x, min(l.y, l.z)), near(40., 130.)); float li = .5 + .5*dot(normalize(vN), normalize(vec3(.5,.7,.6)));
      vec3 c = tint*(.05 + .42*li*li*li) + uC*.07*(1.-li) + mix(tint,vec3(1.),.35)*e*1.2 + tint*smoothstep(.5,0.,abs(vH))*.12*(1.+uBeat*.3);
      c = mix(vec3(dot(c, vec3(.3,.5,.2))), c, .65)*.45; gl_FragColor = vec4(fog(c, 255.), 1.); }`},Ud={meridian(s){let t=new oe(11),e=640,i=[];for(let n=0;n<210;n++){let r=n%2?1:-1,a=t.weighted([[0,3],[1,3],[2,2]]),o=t.range(6,13),l=t.range(8,20),c=[t.range(8,26),t.range(22,58),t.range(50,125)][a],h=r*([t.range(17,24),t.range(34,52),t.range(66,120)][a]+o/2),d=n/210*e+t.range(-6,6),u=t.next();i.push([h,c/2,d,0,o,c,l,0,u]),a&&t.chance(.35)&&i.push([h,c+3.5,d,0,.35,7,.35,1,u]),a<2&&t.chance(.4)&&i.push([h-r*(o/2+.5),c*t.range(.4,.75),d,0,.7,c*.3,2.6,2,t.next()])}for(let n=0;n<e;n+=160)for(let[r,a,o,l,c]of[[-10.5,5.5,.16,.45,12],[10.5,5.5,-.16,.45,12],[0,11.6,0,18.4,.45],[0,12.6,0,13,.16]])i.push([r,a,n,o,l,c,.5,1,n%320?.1:.6]);for(let n=0;n<e;n+=16)for(let r of[-1,1])i.push([r*8.2,.9,n,0,.12,1.8,.12,1,n%64?.1:.6]);hl(s,e,i)},hexcore(s){let t=new oe(23),e=480,i=[],n=15;for(let r=0;r<e;r+=24){let a=r%96===0;for(let o=0;o<6;o++){let l=o*Math.PI/3+Math.PI/2,c=Math.cos(l)*n,h=5.5+Math.sin(l)*n;if(i.push([c,h,r,l+Math.PI/2,n*1.16,a?.34:.16,a?.6:.2,1,a?.6:.1]),o!==3){for(let d=-1;d<=1;d++)if(t.chance(.8)){let u=l+Math.PI/2;i.push([c*1.1+Math.cos(u)*d*5.6,h+Math.sin(l)*1.5+Math.sin(u)*d*5.6,r+12,u,5.2,t.range(.5,2),21,3,t.next()])}}}}for(let r=0;r<e;r+=12)for(let a of[-1,1])i.push([a*8.4,.35,r,0,.3,.7,5,1,r%48?.9:.6]);hl(s,e,i)},prism(s){let t=new oe(31),e=600,i=190,n=new Pe(Ki(new Qe(1)),{iPos:4,iSize:3,iInfo:4},i,!1);for(let a=0;a<i;a++){let o=a%2?1:-1,l=t.chance(.3),c=l?t.range(4,10):t.range(.7,2.6),h=c*t.range(1.8,4.2),d=!l&&t.chance(.35);n.set("iPos",a,o*(l?t.range(26,95):t.range(11,40)),d?t.range(9,30):h*t.range(.25,.8),a/i*e,t.next()*6),n.set("iSize",a,c,h,c),n.set("iInfo",a,0,t.next(),d?t.range(-.8,.8):0,t.range(-.35,.35))}n.n=i,n.commit(),$t(s,n.geo,{uniforms:{uLoop:{value:e}},...d1},{order:1});let r=[];for(let a=0;a<e;a+=150)for(let o of[-1,1])r.push([o*6.3,8.2,a,o*.65,.3,19,.3,1,.1],[o*4.6,14,a+3,o*.65,.14,12,.14,1,.6]);for(let a=0;a<e;a+=15)for(let o of[-1,1])r.push([o*7.6,.5,a,.78,.42,.42,.42,1,.9]);hl(s,e,r)},blackline(s){let t=new oe(47),e=600,i=[];for(let n=0;n<150;n++){let r=n%2?1:-1,a=t.range(10,80),o=t.range(1.2,3);i.push([r*t.range(13,80),a/2-2,n/150*e,t.chance(.2)?r*.3:0,o,a,t.range(8,26),3,t.chance(.07)?.6:.1])}for(let n=0;n<e;n+=50){let r=n%200===0,a=r?12:10,o=r?.6:.1;i.push([-a,7,n,0,.14,14,.14,1,o],[a,7,n,0,.14,14,.14,1,o],[0,14,n,0,a*2,.14,.14,1,o])}hl(s,e,i)},...Od},dl=class{constructor(t){this.scene=t,this.sky=a1(t),this.floor=o1(t),this.streaks=l1(t,160),this.air=c1(t,420),this.groups={},this.id=null,this.target=ul("meridian"),this.curveT=0;for(let e in Ud){let i=this.groups[e]=new qi;Ud[e](i),i.visible=!1,t.add(i)}}set(t){if(this.id===t)return;this.id&&(this.groups[this.id].visible=!1),this.id=t,this.groups[t].visible=!0,this.target=ul(t);let e=oh[t],i=e.air;this.sky.value=e.sky,this.floor.u.uStyle.value=e.sky,e.sun&&(Kt.uSun.value.set(...e.sun[0]).normalize(),Kt.uSunC.value.setRGB(...e.sun[1]),Kt.uAmb.value.setRGB(...e.sun[2])),this.air.mesh.visible=!!i,i&&(this.air.u.uTint.value.setRGB(...i.color),this.air.u.uAir.value.set(i.size,i.fall,i.drift,i.alpha),this.air.u.uRing.value=i.ring||0),this.snap()}snap(){for(let[t,e]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]])Kt[t].value.copy(this.target[e])}update(t,{od:e,odPal:i,speed:n,playerX:r,curve:a,bend:o=1}){for(let[h,d]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]]){let u=Kt[h].value,f=this.target[d],p=1-Math.exp(-t*(e>.5?9:2.5));i&&e>.02?(Fd.copy(f).lerp(i[d],Math.min(1,e*1.1)),u.lerp(Fd,p)):u.lerp(f,p)}this.curveT+=t*.12*a*(.7+o*.3);let l=Kt.uCurve.value,c=this.curveT;l.x=ce(l.x,(Math.sin(c*2.1)+Math.sin(c*1.27+1))*22e-5*a*o,2,t),l.y=ce(l.y,(-16e-5+Math.sin(c*1.7)*13e-5*o)*a,2,t),this.floor.u.uPlayer.value=r,this.streaks.len.value=2+n*9+e*12,this.streaks.amt.value=Math.max(0,n*.8-.15)+e*.7}},Fd=new yt;var f1=2.72,p1=5.6,m1=5.3,g1=2.85,lh=330,ch=(s="")=>`varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow, uX;
  void main(){ vU = position.xy; vec3 w = vec3(uX, ${m1.toFixed(2)}, uZ) + (position*vec3(${f1}, ${p1}, 1.)${s})*uGrow; vW = w; gl_Position = place(w); }`,fl=class{constructor(t){let e=()=>({value:new yt});this.sides=[-1,1].map(n=>{let r={uZ:{value:0},uGrow:{value:0},uOn:{value:0},uX:{value:n*g1},uK:{value:0},uPA:e(),uPB:e(),uPC:e(),uPF:e(),uTint:e()},a=$t(t,new Lr(1,48),{uniforms:r,depthWrite:!1,vs:ch(),fs:`varying vec2 vU; varying vec3 vW; uniform float uK, uOn; uniform vec3 uPA, uPB, uPC, uPF, uTint; ${ll}
          void main(){ float r = length(vU); vec3 d = normalize(vec3(vU.x*.55, vU.y*.42 + .22, -1.)); d.xy += vU*.04*sin(r*9. - uTime*2.)*smoothstep(.35,1.,r);
            vec3 c = sky(normalize(d), uK, uPA, uPB, uPC, uPF)*1.2 + uTint*(pow(r,5.)*.6 + .04);
            gl_FragColor = vec4(c*(.72 + .28*uOn), 1.); }`},{reflect:!1,order:1.5}),o=$t(t,new Be(1,.07,8,72),{uniforms:r,vs:ch(),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float a = atan(vU.y, vU.x), s = smoothstep(.1,.2,abs(fract(a*1.9099 + uTime*.35) - .5)); gl_FragColor = vec4(mix(uTint, vec3(1.), .35)*(.7 + s*.6 + uOn*.7), 1.); }`}),l=$t(t,new He(2,2),{uniforms:r,...qe,vs:ch(" + vec3(position.xy*vec2(1.7, 2.2), 0.)"),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float r = length(vU*vec2(1.62,1.54)), a = exp(-abs(r-1.)*5.)*step(1.,r)*smoothstep(1.55,1.1,r); gl_FragColor = vec4(uTint*a*(.22+.3*uOn)*arrive(), 1.); }`},{reflect:!1,order:5});return{u:r,meshes:[a,o,l]}});let i=this.frame={uZ:{value:0},uGrow:{value:0},uX:{value:0},uTint:e(),uTint2:e()};this.sides.push({u:null,meshes:[$t(t,new Be(1,.035,6,96),{uniforms:i,vs:"varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow; void main(){ vU = position.xy; vec3 w = vec3(0., 5., uZ) + position*vec3(9.6, 10.4, 12.)*uGrow; vW = w; gl_Position = place(w); }",fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint, uTint2;
        void main(){ gl_FragColor = vec4(mix(uFog, mix(mix(uTint, uTint2, smoothstep(-.35,.35,vU.x)), vec3(1.), .12)*.95, arrive()), 1.); }`},{reflect:!1})]}),this.show(!1)}show(t){for(let e of this.sides)for(let i of e.meshes)i.visible=t,i.userData.mirror&&(i.userData.mirror.visible=t&&this.reflect!==!1)}update(t,e,i,n){let r=t?t.s-e:1e9,a=r>-2&&r<lh;if(this.show(a),!a)return;let o=this.frame;o.uZ.value=-r,o.uGrow.value=Math.min(1,(lh-r)/60),o.uTint.value.set(i(t.worlds[0]).tint),o.uTint2.value.set(i(t.worlds[1]).tint),this.sides.forEach(({u:l},c)=>{if(!l)return;let h=i(t.worlds[c]);l.uZ.value=-r,l.uGrow.value=Math.min(1,(lh-r)/60),l.uK.value=h.sky,l.uTint.value.set(h.tint),l.uOn.value+=((n===c?1:0)-l.uOn.value)*.18,l.uPA.value.copy(h.a),l.uPB.value.copy(h.b),l.uPC.value.copy(h.c),l.uPF.value.copy(h.fog)})}};function pl(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=zd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][u]);let p=zd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function zd(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ie(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);o.setComponent(u+d,p,v)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var v1={magnet:()=>new Be(.46,.17,5,12,Math.PI*1.2).rotateZ(-Math.PI*.1+Math.PI),double:()=>pl([new Qe(.36).translate(-.3,0,0),new Qe(.36).translate(.3,0,0)]),warp:()=>pl([new ui(.42,.5,6).translate(0,.25,0).rotateX(Math.PI),new ui(.42,.5,6).translate(0,.25,0)].map(s=>s.toNonIndexed())).translate(0,0,0),barrier:()=>new Dr(.5),charge:()=>new Qe(.4).scale(.6,1.5,.6)},Hd={meridian:[0,"#3a2a6a","#ffd28a"],coast:[1,"#b0703c","#ffb35a"],reef:[2,"#e0607a","#ffd6a8"],dune:[3,"#b98a50","#4a2e14"],frost:[4,"#86bde6","#e4f6ff"],candy:[5,"#fff0f6","#ff3b7a"],haunt:[6,"#9aa0aa","#78d850"],caldera:[7,"#2a1410","#ff6a1a"],canopy:[8,"#9a9870","#5fb02a"],cloud:[9,"#e6ecf6","#ffc94a"],lunar:[10,"#c0c6d4","#ffcf6a"],sakura:[11,"#8e1c26","#ffcc55"],rust:[12,"#7a3a1a","#ffcc22"],hexcore:[13,"#2a2050","#ffd45c"],prism:[14,"#7a5ad0","#ff8ad8"],blackline:[15,"#c8cfe0","#ffffff"],storm:[16,"#3a4258","#ffe14a"],savanna:[17,"#a8642a","#f0c060"],vapor:[18,"#d8c8e8","#ff8ee0"],swamp:[19,"#3c4a22","#9dff3a"]},_t=(s,t,e=0,i=0,n=0,r=0,a=0)=>{s=s.index?s.toNonIndexed():s,s.rotateX(r),s.rotateZ(a),s.translate(e,i,n),s.setAttribute("tone",new Yt(new Float32Array(s.attributes.position.count).fill(t),1));for(let o of Object.keys(s.attributes))["position","normal","tone"].includes(o)||s.deleteAttribute(o);return s},Ni=(s,t,e)=>new si(s,t,e),vi=(s,t,e,i=10)=>new gi(s,t,e,i),Oi=(s,t,e=10)=>new ui(s,t,e),Si=(s,t=1)=>new Mi(s,t),Gd={meridian:()=>[_t(Ni(.7,.3,.7),0,0,.15),_t(Ni(.07,1.5,.07),0,.15,1.05),_t(Si(.12),2,.15,1.85),_t(Ni(.5,.2,.05),2,-.1,.5,.36)],coast:()=>[_t(vi(.04,.04,1.2),3,0,.6),_t(Oi(.8,.4,12),1,0,1.3),_t(Oi(.81,.36,12),3,0,1.27)],reef:()=>[_t(Oi(.16,1.1,6),1,0,.5,0,0,.35),_t(Oi(.14,.9,6),1,.25,.4,.15,0,-.4),_t(Oi(.12,.7,6),1,-.3,.3,-.1,.3,.6),_t(Si(.1,0),2,.1,1.02)],dune:()=>[_t(new ui(.75,.9,4).rotateY(Math.PI/4),0,0,.45),_t(new ui(.18,.22,4).rotateY(Math.PI/4),2,0,.82)],frost:()=>[_t(Ni(1.06,.22,1.06),3,0,.05),_t(Si(.45,1).scale(1.1,.5,1),3,.1,.15),...[-.35,-.05,.3].map((s,t)=>_t(Oi(.07,.4+t*.12,5),3,s,-.2-t*.06,.52,Math.PI))],candy:()=>[_t(new Pi(.42,12,6,0,Math.PI*2,0,Math.PI/2).scale(1,1.3,1),1),_t(Si(.13),2,0,.62),_t(vi(.015,.015,.3,4),4,.05,.85,0,0,-.3)],haunt:()=>[_t(new gi(.42,.42,.22,14,1,!1,-Math.PI/2,Math.PI),0,0,0,0,Math.PI/2,0),_t(Ni(.84,.3,.22),0,0,0),_t(Ni(.07,.6,.07),1,0,.75),_t(Ni(.34,.07,.07),1,0,.88)],caldera:()=>[_t(Oi(.22,1,5),0,-.25,.5,0,0,.25),_t(Oi(.26,1.3,5),0,.15,.62,.1,0,-.15),_t(Oi(.18,.7,5),0,.35,.35,-.2,.2,-.5),_t(Si(.1,0),2,.02,1.25),_t(Si(.08,0),2,-.38,.96)],canopy:()=>[_t(Si(.45,0),1,-.15,.3),_t(Si(.35,0),1,.25,.42,.1),_t(Si(.3,0),1,0,.7,-.1),_t(Oi(.04,.9,4),1,.4,-.2,.52,Math.PI)],cloud:()=>[_t(new Pi(.45,14,6,0,Math.PI*2,0,Math.PI/2),1),_t(vi(.02,.02,.5,4),1,0,.6),_t(Si(.07),2,0,.88)],lunar:()=>[_t(vi(.05,.05,.6),0,0,.3),_t(Oi(.5,.22,14),0,0,.72,0,Math.PI+.5),_t(vi(.02,.02,.4,4),4,0,.8,.05,.5),_t(Si(.06),2,0,.95,.15)],sakura:()=>[_t(new ui(.8,.32,4).rotateY(Math.PI/4),4,0,.16),_t(Ni(.5,.25,.5),0,0,.42),_t(new ui(.6,.26,4).rotateY(Math.PI/4),4,0,.66),_t(vi(.03,.03,.4,4),1,0,.95),_t(Si(.07),2,0,1.17)],rust:()=>[_t(vi(.22,.26,.18),4,0,.09),_t(vi(.18,.18,.3,10),2,0,.33),_t(new Pi(.18,10,5,0,Math.PI*2,0,Math.PI/2),2,0,.48),_t(Ni(.06,.06,.06),4,0,.66)],hexcore:()=>[_t(vi(.34,.4,.3,6),0,0,.15),_t(new Be(.28,.04,4,6),2,0,.45,0,Math.PI/2),_t(vi(.12,.12,.5,6),2,0,.55)],prism:()=>[_t(new Qe(.3).scale(.8,2.4,.8),2,0,.6),_t(new Qe(.2).scale(.8,2,.8),1,.3,.3,.1,0,-.5),_t(new Qe(.18).scale(.8,2,.8),1,-.3,.25,-.1,0,.5)],blackline:()=>[_t(Ni(1.02,.06,1.02),3,0,.03),_t(Ni(.04,.5,.04),3,0,.3)],storm:()=>[_t(vi(.04,.06,1.3,6),0,0,.65),_t(Si(.16,1),2,0,1.4),_t(new Be(.22,.025,4,12),2,0,1,0,Math.PI/2)],savanna:()=>[_t(vi(.38,.38,.25,12),0,0,.12),_t(Oi(.7,.7,12),1,0,.6),_t(vi(.02,.02,.3,4),4,0,1.05)],vapor:()=>[_t(Ni(.45,.2,.45),0,0,.1),_t(vi(.12,.14,.25,8),0,0,.32),_t(Si(.3,2).scale(.9,1.1,1),0,0,.7),_t(Ni(.5,.08,.06),4,0,.72,.28),_t(new Pi(.31,10,5,0,Math.PI*2,0,Math.PI/2.4),1,0,.75,-.03)],swamp:()=>[_t(vi(.32,.32,.7,12),0,0,.35),_t(new Be(.32,.03,4,14),1,0,.2,0,Math.PI/2),_t(new Be(.32,.03,4,14),1,0,.55,0,Math.PI/2),_t(new Pi(.3,12,4,0,Math.PI*2,0,Math.PI/2).scale(1,.35,1),2,0,.7),_t(Oi(.07,.45,6),2,.2,.35,.3,Math.PI)]},Vd=s=>{let t=pl((Gd[s]||Gd.meridian)());return t.computeVertexNormals(),t},ar=`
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
    else if(s == 16){ float n = noise(q*1.6), bolt = smoothstep(.04,0.,abs(n-.5)); b *= .7 + .3*noise(q*5.); b += uTrim*bolt*(.4 + 2.2*step(.85, hash(floor(uTime*5.) + floor(q.x)))); } // slate split by flickering lightning
    else if(s == 17){ float zz = abs(fract(q.x*1.2 + abs(fract(y*1.6)-.5)) - .5); b *= .75 + .25*noise(q*vec2(8.,1.5)); b = mix(b, uTrim, smoothstep(.06,.02,zz)*step(.5, fract(y*.8))); b = mix(b, vec3(.05,.02,.01), smoothstep(.06,.0,abs(fract(y*.8)-.5)-.2)*.6); } // painted clay, zigzags
    else if(s == 18){ b = mix(b, uTrim, smoothstep(0.,h,y)*.75); if(y < .7) b = mix(vec3(.9), vec3(.1,.08,.12), step(.5, mod(floor(q.x*2.5) + floor(y*2.5), 2.))); } // pastel fade on a checker plinth
    else if(s == 19){ float drip = smoothstep(.35,.0, abs(fract(q.x*1.4)-.5)*2. - (1. - y/h)*.8*hash2(vec2(floor(q.x*1.4), 2.))); vec2 g = fract(q*vec2(.8,1.)); b *= (.6 + .4*noise(q*3.))*(.75 + .25*smoothstep(0.,.05,g.y)); b = mix(b, uTrim*(1.1 + uBeat*.3), drip*step(y, h)*.85); } // rusted drum, slime running down
    else { vec2 g = fract(q*vec2(1.4,1.8)); b += uTrim*step(.25,g.x)*step(g.x,.75)*step(.3,g.y)*step(g.y,.7)*step(.6, hash2(floor(q*vec2(1.4,1.8))))*.6; } // lit windows
    return b;
  }
`,Wd=`
  attribute vec4 iPos; attribute vec4 iSize; varying vec3 vP, vS, vN; varying float vKind;
  void main(){ vP = position; vS = iSize.xyz; vN = normal; vKind = iSize.w;
    gl_Position = place(iPos.xyz + vec3(0., iSize.y*.5, -iSize.z*.5) + position*iSize.xyz); }`,hh={orb:()=>new Mi(.36,1),shard:()=>new Qe(.42).scale(.72,1.25,.72),cube:()=>new si(.5,.5,.5).rotateX(.615).rotateZ(Math.PI/4),halo:()=>new Be(.34,.085,4,6),delta:()=>new Nr(.5),star:()=>{let s=new Mi(.2,0).attributes.position,t=[];for(let i=0;i<s.count;i+=3){let n=[0,1,2].map(a=>new F().fromBufferAttribute(s,i+a)),r=n[0].clone().add(n[1]).add(n[2]).normalize().multiplyScalar(.52);for(let a=0;a<3;a++)t.push(...n[a],...n[(a+1)%3],...r)}let e=new _e;return e.setAttribute("position",new Yt(t,3)),e}},ml=class{constructor(t){this.skinU={uSkin:{value:0},uBody:{value:new yt},uTrim:{value:new yt}},this.setSkin("meridian");let e=new si(1,1,1),i={iPos:4,iSize:4};this.solid=new Pe(e,i,120),$t(t,this.solid.geo,{uniforms:this.skinU,vs:Wd,fs:ar+`varying vec3 vP, vS, vN; varying float vKind;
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
          } else if(vKind > 1.5 && n.x > .5){
            float bar = smoothstep(.42,.5,abs(fract((p.z - p.y)*.22 + uTime*2.2)-.5));
            c += HOT*mix(.18, bar*.5, near(40.,110.)) + HOT*smoothstep(.08,.0,abs(y-.9))*.9;
          } else c += HOT*.05*step(.5,fract(y*1.4 + p.z*.4));
          if(vKind > .5 && vKind < 1.5) c += vec3(1.)*smoothstep(.06,0.,abs(fract(y*.8-uTime*3.)-.5)*.5)*.35*near(40., 110.);
          c += mix(HOT, vec3(1.), .22)*edge*mix(.8, 1.35, near(60., 200.))*(1. + uLevel*.3);
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.);
        }`}),this.field=new Pe(e,i,120),$t(t,this.field.geo,{uniforms:this.skinU,transparent:!0,depthWrite:!1,side:pe,vs:Wd,fs:ar+`varying vec3 vP, vS, vN; varying float vKind;
        void main(){
          bool low = vKind < 3.5; vec3 p = clamp(vP, -.5, .5)*vS, n = abs(vN); vec3 base = low ? JUMPC : SLIDEC;
          float y = p.y + vS.y*.5, top = vS.y - y, aa = .02 + vDepth*.0012, side = vS.x*.5 - abs(p.x);
          float live = low ? top : y;                                         // the edge you must clear
          float rail = smoothstep(.07+aa,.02,live), a = .0; vec3 c = vec3(0.);
          if(n.z > .5){
            float cx = abs(fract(p.x/1.1)-.5)*1.1, dir = low ? -1. : 1.;
            float chev = fract(y*1.05 + dir*cx*1.0 + dir*uTime*1.7*1.);
            float mark = mix(.34, smoothstep(.22,.3,chev)*smoothstep(.58,.5,chev), near(45., 130.));
            float fade = low ? 1. : smoothstep(2.6,.1,y);
            a = mark*.8*fade + .42 + exp(-live*3.)*.35;
            c = base*(mark*1.3*fade + .30 + exp(-live*4.)*.7);
            c += base*smoothstep(.07+aa,.0,side)*1.6; a += smoothstep(.07+aa,0.,side)*.7;
          } else { a = .25; c = base*.35; if(n.y > .5 && (low ? vN.y > 0. : vN.y < 0.)){ c = base*2.2; a = .9; } }
          c += mix(base, vec3(1.), .25)*rail*(1.5+uBeat*.15); a += rail;
          if(!low){ float beam = smoothstep(.12,.02,abs(top-.14)); c += base*beam*1.6; a += beam; }
          float f = exp(-vDepth*vDepth/176400.)*arrive();
          if(uMirror < 0.) { c *= .42; a *= .6; }
          gl_FragColor = vec4(charged(c), clamp(a,0.,1.)*f);
        }`},{order:4}),this.ball=new Pe(Ki(new Mi(1,0)),{iPos:4,iSpin:4},40),$t(t,this.ball.geo,{uniforms:this.skinU,vs:`attribute vec4 iPos, iSpin; attribute vec3 bary; varying vec3 vB, vN; varying float vK;
        void main(){ vB = bary; vK = iSpin.w; float a = iSpin.y, c = cos(a), s = sin(a); mat2 m = mat2(c,s,-s,c);
          vec3 q = position; q.yz = m*q.yz; vN = normal; vN.yz = m*vN.yz; q *= iSpin.x;
          if(iSpin.w > .5){ q.xy += position.xy*.0; } gl_Position = place(iPos.xyz + q); }`,fs:ar+`varying vec3 vB, vN; varying float vK;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.22,.0,length(vB-.3333));
          vec3 sk = mix(uBody*.75, skin(normalize(vN).xy*2.2 + normalize(vN).zz, 1. + normalize(vN).y, 2.), nr);
          vec3 c = mix(sk*(.3 + (.5+.5*n.y)*.5), HOT*.4, .2) + mix(HOT,vec3(1.),.3)*e*2.0 + HOT*core*(1.+uBeat*.3)*1.2*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mover=new Pe(Ki(new Qe(1)),{iPos:4},24),$t(t,this.mover.geo,{uniforms:this.skinU,vs:`attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
        void main(){ vB = bary; float t = uTime*3.4 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*vec3(1.18,1.36,1.18); q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:ar+`varying vec3 vB, vN;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.25,.0,length(vB-.3333));
          vec3 sk = mix(uBody*.75, skin(normalize(vN).xy*2. + normalize(vN).zz, 1. + normalize(vN).y, 2.), nr);
          vec3 c = mix(sk*(.3 + (.5+.5*n.y)*.5), HOT*.45, .22) + mix(HOT,vec3(1.),.25)*e*2.2 + HOT*core*(1.+uBeat*.3)*1.4*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mark=new Pe(new He(1,1).rotateX(-Math.PI/2),i,240),$t(t,this.mark.geo,{uniforms:this.skinU,...qe,vs:`attribute vec4 iPos, iSize; varying vec2 vP, vS; varying vec2 vK;
        void main(){ vP = position.xz*iSize.xz; vS = iSize.xz*.5; vK = vec2(iSize.w, iPos.w); gl_Position = place(vec3(iPos.x,.03,iPos.z) + position*vec3(iSize.x,1.,iSize.z)); }`,fs:ar+`varying vec2 vP, vS; varying vec2 vK;
        void main(){ vec3 c = vK.x < .5 ? HOT : (vK.x < 1.5 ? JUMPC : (vK.x < 2.5 ? SLIDEC : HOT)); float a;
          if(vK.x > 5.5){ vec2 q = vP/vS; float ch = step(.5, fract(-vP.y*.5 - abs(vP.x)*.55 + uTime*3.)), e = max(abs(q.x), abs(q.y));
            c = mix(vec3(1.,.78,.15), vec3(.4,1.,.5), .5+.5*sin(uTime*6.)); a = (ch*.9 + smoothstep(.8,.98,e)*1.6)*step(e,1.)*vK.y;
            gl_FragColor = vec4(c*a*exp(-vDepth*vDepth/62500.), 1.); return; }
          if(vK.x < 3.){ vec2 q = vP/vS; a = pow(max(0.,1.-dot(q,q)),2.)*.65; }
          else { vec2 e = vS - abs(vP); float ed = min(e.x,e.y); float st = mix(.5, step(.5,fract((vP.x+vP.y*.35)*.8 - uTime*1.2)), near(30., 90.));
            a = (smoothstep(.12,.04,ed)*1.6 + st*.45*smoothstep(0.,.1,ed))*(.85+.15*sin(uTime*7.))*vK.y; }
          gl_FragColor = vec4(charged(c)*a*exp(-vDepth*vDepth/62500.), 1.); }`},{reflect:!1,order:3}),this.core=new Pe(Ki(hh.orb()),{iPos:4,iLook:4},260),this.coreMesh=$t(t,this.core.geo,this.coreSpec={vs:`attribute vec4 iPos, iLook; attribute vec3 bary; varying vec3 vB, vN; varying vec4 vL;
        void main(){ vB = bary; vL = iLook; float t = uTime*2.6 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*iLook.x; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:`varying vec3 vB, vN; varying vec4 vL;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float nr = near(35., 110.), e = mix(.35, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 tint = vL.y > 1.5 ? vec3(1.,.70,.12) : mix(vec3(.06,.72,1.), vec3(1.,.14,.62), vL.y); tint = mix(tint, vec3(1.,.97,1.), uOD*.6);
          float f = mix(.75, .5+.5*normalize(vN).z, nr); vec3 c = tint*(.12 + f*f*.6) + mix(tint,vec3(1.),.25)*e*.6 + vec3(.12)*pow(max(f,0.),6.)*nr;
          gl_FragColor = vec4(fog(c*mix(.55, 1., near(60., 200.)), 290.), 1.); }`}),this.halo=new Pe(new He(1,1),{iPos:4,iLook:4},260),$t(t,this.halo.geo,{...qe,side:pe,vs:`attribute vec4 iPos, iLook; varying vec2 vU; varying vec4 vL;
        void main(){ vU = uv*2.-1.; vL = iLook; gl_Position = place(iPos.xyz + vec3(position.xy*iLook.x*(2.1+uBeat*.2), .0)); }`,fs:`varying vec2 vU; varying vec4 vL;
        void main(){ float r = length(vU); float a = exp(-r*r*5.)*.20*near(60., 200.);
          if(vL.y > .5){ float an = atan(vU.y,vU.x)+uTime*1.5; a += smoothstep(.07,.0,abs(r-.72))*step(.3,fract(an*.955))*1.1; }
          vec3 tint = vL.y > 1.5 ? vec3(1.,.72,.15) : mix(vec3(.1,.75,1.), vec3(1.,.2,.8), vL.y); gl_FragColor = vec4(tint*a*smoothstep(1.,.8,r)*exp(-vDepth*vDepth/62500.)*(1.+uOD*.5), 1.); }`},{order:5}),this.pow=fr.map(n=>{let r=v1[n](),a=new Pe(Ki(r.index?r.toNonIndexed():r),{iPos:4},8);return $t(t,a.geo,{uniforms:{uPc:{value:new yt(oi[n].tint)}},vs:`attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
          void main(){ vB = bary; float t = uTime*2.2 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
            vec3 q = position*1.25; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:`uniform vec3 uPc; varying vec3 vB, vN;
          void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), f = .5+.5*normalize(vN).z;
            vec3 c = uPc*(.25 + f*.7) + mix(uPc, vec3(1.), .5)*e*(1.4 + .6*sin(uTime*8.)) + vec3(.2)*pow(f, 8.);
            gl_FragColor = vec4(fog(c, 300.), 1.); }`},{reflect:!1,order:3}),a}),this.cage=new Pe(new He(1,1),{iPos:4,iCol:4},24),$t(t,this.cage.geo,{...qe,side:pe,vs:`attribute vec4 iPos, iCol; varying vec2 vU; varying vec4 vC;
        void main(){ vU = uv*2.-1.; vC = iCol; gl_Position = place(iPos.xyz + vec3(position.xy*iPos.w, 0.)); }`,fs:`varying vec2 vU; varying vec4 vC;
        void main(){ float r = length(vU), an = atan(vU.y, vU.x);
          float ring = smoothstep(.05, .0, abs(r - .78))*step(.45, fract(an*1.273 + uTime*.9)) + smoothstep(.035, .0, abs(r - .62))*step(.5, fract(-an*.955 + uTime*1.4))*.8;
          float a = (exp(-r*r*4.)*.35 + ring*1.3)*smoothstep(1., .85, r)*(.85 + .15*sin(uTime*10.));
          gl_FragColor = vec4(vC.rgb*a*exp(-vDepth*vDepth/62500.), 1.); }`},{order:5}),this.powC=fr.map(n=>new yt(oi[n].tint)),this.top=new Pe(Vd("meridian"),{iPos:4,iSize:4},120),$t(t,this.top.geo,{uniforms:this.skinU,vs:`attribute vec4 iPos, iSize; attribute float tone; varying vec3 vN; varying float vT, vY;
        void main(){ vN = normal; vT = tone; vY = position.y; gl_Position = place(iPos.xyz + position*iSize.xyz); }`,fs:ar+`varying vec3 vN; varying float vT, vY;
        void main(){ vec3 n = normalize(vN); float l = .45 + .55*max(0., dot(n, normalize(vec3(.3,.9,.5)))), nr = near(30., 200.);
          vec3 base = vT < .5 ? uBody : vT < 1.5 ? uTrim : vT < 2.5 ? uTrim : vT < 3.5 ? vec3(.95) : vec3(.03,.03,.04);
          vec3 c = base*l*.95 + (vT > 1.5 && vT < 2.5 ? uTrim*(1.3 + uBeat*.6) : vec3(0.)) + HOT*.12*smoothstep(.15,.0,vY)*nr;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.y={y0:0,y1:0,k:1}}setSkin(t){let e=Hd[t]||Hd.meridian,i=this.skinU;if(this.skinId=t,i.uSkin.value=e[0],i.uBody.value.set(e[1]),i.uTrim.value.set(e[2]),!this.top)return;let n=Vd(t),r=this.top.geo;for(let a of["position","normal","tone"])r.setAttribute(a,n.attributes[a]);r.index=null,r.setDrawRange(0,n.attributes.position.count)}setOrb(t){let e=Ki((hh[t]||hh.orb)());for(let i in this.core.geo.attributes)this.core.a[i]||this.core.geo.deleteAttribute(i);for(let i in e.attributes)this.core.geo.setAttribute(i,e.attributes[i]);this.core.geo.setDrawRange(0,e.attributes.position.count)}update(t,e,i=null){let n=(v,m,g,_,w)=>i&&Math.abs(v-i.x)<_+2.2&&Math.abs(g-w/2-i.z)<w/2+2.6&&m<i.y+1.4,{solid:r,field:a,mover:o,mark:l,core:c,halo:h,ball:d}=this,u=this.y,f=this.top;for(let v of[r,a,o,l,c,h,d,f,this.cage,...this.pow])v.reset();let p=(v,m,g,_,w,M,T,E,x)=>{let S=v.next();S>=0&&(v.set("iPos",S,m,g,_,w),v.set("iSize",S,M,T,E,x))};for(let v of t.gen.obstacles){if(v.dead)continue;let m=v.s-t.dist;if(m>335)break;let g=v.roll?-m*(1+v.roll):-m,_=dr(v,m);ha(v,m,u);let w=v.hw*2,M=u.y1-u.y0;if(!n(_,u.y0,g,v.hw,v.len)){if(v.type==="low"||v.type==="high")p(a,_,u.y0,g,0,w,M,v.len,v.type==="low"?3:4),p(l,_,0,g-v.len/2,1,w*1.1,1,5,v.type==="low"?1:2);else if(v.type==="mover"){let T=o.next();T>=0&&o.set("iPos",T,_,1.42,g-v.len/2,v.id),p(l,_,0,g-v.len/2,1,4.4,1,5,0)}else if(v.type==="roller"){let T=d.next();T>=0&&(d.set("iPos",T,_,1.45,g-v.len/2,0),d.set("iSpin",T,1.65,(t.dist+m*2)*-.6%6.2832,0,0)),p(l,_,0,-m-v.len/2,1,4.2,1,5,0)}else if(v.type==="pendulum"){let T=d.next();T>=0&&(d.set("iPos",T,_,1.6,g-v.len/2,0),d.set("iSpin",T,1.45,e*.6%6.2832,0,1)),p(r,_,3,g-v.len/2+.06,0,.12,9,.12,2),p(l,_,0,g-v.len/2,1,4.2,1,5,0)}else if(v.type==="laser")p(a,_,u.y0,g,0,w,M,v.len,3),p(a,_,.45,g,0,w,.08,.08,3),p(l,_,0,g-v.len/2,1,w*1.1,1,5,1);else if(v.type==="pit")p(r,_,0,g,0,w,.05,v.len,6),p(a,_,0,g,0,w,.42,.12,3),p(a,_,0,g-v.len+.12,0,w,.7,.12,3),p(l,_,0,g-v.len/2,1,w*1.1,1,5,1);else{if(M>.02&&p(r,_,u.y0,g,0,w,M,v.len,v.type==="popup"||v.type==="drop"?1:v.type==="wall"||v.type==="crusher"?2:0),M>.3&&v.type!=="wall"){let T=f.next(),E=Math.min(w,2.4)*.5;T>=0&&(f.set("iPos",T,_,u.y1-.02,g-v.len/2,0),f.set("iSize",T,E*1.9,E*1.5,Math.min(E*1.9,v.len*1.1),0))}M>.4&&p(l,_,0,g-v.len/2,1,4.2,1,v.len+4.5,0)}if(v.type==="mover"||v.type==="popup"||v.type==="crusher"||v.type==="drop"||v.type==="roller"||v.type==="pendulum"||v.type==="laser"){let T=Math.min(9,t.speed*.14);p(l,v.x,0,g-v.len/2,Math.min(1,Math.max(0,(v.settle1*1.5-m)/(v.settle1*.4))),2,1,T,5)}}}for(let v of t.gen.pads){let m=v.s-t.dist;if(m>300)break;m>-4&&p(l,v.x,0,-m+1.6,v.got?.25:1,2.4,1,3.2,6)}for(let v of t.gen.orbs){if(v.got)continue;let m=v.s-t.dist;if(m>300)break;if(n(v.px,v.py-.4,-m,.4,.4))continue;let g=c.next();if(g<0)break;h.next();let _=(v.prism?1.9:1)*Math.min(1,(300-m)/40),w=v.prism?Math.sin(e*3+v.id)*.12:0;c.set("iPos",g,v.px,v.py+w,-m,v.id*.35),c.set("iLook",g,_*(v.strike?1.7:1),v.strike?2:v.prism?1:0,0,0),h.set("iPos",g,v.px,v.py+w,-m,0),h.set("iLook",g,_*(v.strike?1.7:1),v.strike?2:v.prism?1:0,0,0)}for(let v of t.gen.pows){if(v.got)continue;let m=v.s-t.dist;if(m>300)break;if(m<-3)continue;let g=fr.indexOf(v.kind),_=this.pow[g],w=_.next(),M=this.cage.next(),T=Math.sin(e*3+v.id)*.15,E=this.powC[g];w>=0&&_.set("iPos",w,v.x,v.y+T,-m,v.id),M>=0&&(this.cage.set("iPos",M,v.x,v.y+T,-m,3.4),this.cage.set("iCol",M,E.r,E.g,E.b,0))}for(let v of[r,a,o,l,c,h,d,f,this.cage,...this.pow])v.commit()}};var ee={ico:(s,t=1)=>new Mi(s,t),oct:s=>new Qe(s),ring:(s,t)=>new Be(s,t,5,18),box:(s,t,e)=>new si(s,t,e),cyl:(s,t,e,i=8)=>new gi(s,t,e,i),cone:(s,t,e=6)=>new ui(s,t,e)},ie=(s,t,e=[0,0,0],i=0,n=0,r=0,a=0)=>({g:s,o:t,r:e,ax:i,sp:n,look:r,sway:Array.isArray(a)?a:[a*3,a%1]}),x1=[{tint:"#ff2f9a",glow:"#ffd2ee",parts:[ie(ee.ico(2.6,1),[0,0,0],[0,0,0],2,.4,2),ie(ee.ring(5.4,.45),[0,0,0],[0,0,0],1,.7,1),ie(ee.ring(7.2,.35),[0,0,0],[0,0,.5],1,-.45,1),...[[-1,1],[1,1],[-1,-1],[1,-1]].map(([s,t])=>ie(ee.oct(1.5),[s*9.5,t*3.5,1],[0,0,0],2,1.6,0)),ie(ee.box(22,.6,2.4),[0,-.2,1.5],[0,0,0],0,0,0),ie(ee.box(.6,12,1.6),[0,0,1.5],[0,0,0],0,0,0)]},{tint:"#ff8a2a",glow:"#ffe3b0",parts:[ie(ee.box(13,4.5,9),[0,0,0]),ie(ee.box(9,2.6,7),[0,3.4,-.5]),ie(ee.cone(5.5,3.5,4),[0,-1.2,5.8],[Math.PI/2,Math.PI/4,0],0,0,0),...[-1,1].map(s=>ie(ee.cyl(.9,.9,9),[s*3,3.6,5],[Math.PI/2,0,0],0,0,1)),...[-1,1].map(s=>ie(ee.cyl(2.6,2.6,2,10),[s*7.4,-1.6,0],[0,0,Math.PI/2],3,4,0)),ie(ee.ico(1.4,1),[0,3.6,3.2],[0,0,0],2,.6,2)]},{tint:"#3dffb0",glow:"#d0fff0",parts:[ie(ee.ico(4.2,1),[0,-1,0],[0,0,0],2,.2,0),...[-1,0,1].flatMap((s,t)=>[0,1,2,3].map(e=>ie(ee.ico(1.6-e*.15,1),[s*(2.2+e*1.5),2+e*2.1,1+e*.6],[0,0,0],0,0,0,t*10+(e+1)*.22))),...[-1,0,1].map((s,t)=>ie(ee.cone(1.4,3.2,5),[s*8.2,10.6,4],[Math.PI/2,0,0],0,0,2,t*10+.88)),...[-1,1].map(s=>ie(ee.cone(1.6,5,4),[s*5,-2,-2],[0,0,s*2.2],0,0,1))]},{tint:"#6d8bff",glow:"#e2e8ff",parts:[ie(ee.oct(1).scale(13,1.3,6),[0,0,0]),ie(ee.oct(1).scale(5,1.9,4),[0,.7,1]),...[-1,1].map(s=>ie(ee.oct(.9),[s*2.2,.9,3.6],[0,0,0],2,1.2,2)),...[-1,1].flatMap(s=>[0,1,2].map(t=>ie(ee.box(2.6,.25,.35),[s*(4.5+t*1.6),.3,2.2-t*.6],[0,s*.35,0],0,0,1))),...[0,1,2,3,4].map(s=>ie(ee.cone(.55-s*.08,2.6,4),[0,0,-6-s*2.3],[-Math.PI/2,0,0],0,0,s===4?1:0,[-s*.7,.15+s*.12])),...[-1,1].map(s=>ie(ee.cone(1.2,4,4),[s*12.6,0,-1],[0,0,-s*Math.PI/2],0,0,0,30+s+.3))]},{tint:"#ffb43a",glow:"#fff0c8",parts:[ie(ee.box(8,9,7),[0,0,0]),ie(ee.box(9,1.4,7.6),[0,2.2,.4]),ie(ee.box(3.2,2.4,1.2),[0,-2.4,3.6]),...[-1,1].map(s=>ie(ee.box(2.2,.9,.6),[s*2,.9,3.7],[0,0,s*.2],0,0,2)),...[-2,-1,0,1,2].map(s=>ie(ee.cone(.9,3-Math.abs(s)*.6,4),[s*1.8,5.6-Math.abs(s)*.3,0],[0,0,0],2,.8,1)),...[-1,1].flatMap(s=>[ie(ee.box(4.2,4.6,4.2),[s*10,-2.5,2],[0,0,s*.2],0,0,0,40+(s+1)*5+.7),ie(ee.box(4.4,1,1),[s*10,-.6,4.2],[0,0,s*.2],0,0,1,40+(s+1)*5+.7)])]},{tint:"#ff4b3a",glow:"#ffd9c8",parts:[ie(ee.ico(2.2,1).scale(1.1,.9,1.5),[-9,0,3],[0,0,0],0,0,0,[.9,.9]),ie(ee.cone(1.6,3.6,5),[-9,-.2,6],[Math.PI/2,0,0],0,0,0,[.9,.9]),...[-1,1].map(s=>ie(ee.oct(.6),[-9+s*1.1,.8,5],[0,0,0],2,2,2,[.9,.9])),...[-1,1].map(s=>ie(ee.cone(.5,3.4,4),[-9+s*1.5,2.3,1.6],[-.7,0,-s*.5],0,0,1,[.9,.9])),...[0,1,2,3,4,5,6,7].flatMap(s=>[ie(ee.ico(1.9-s*.13,1),[-6.4+s*2.5,0,1-s*.3],[0,0,0],0,0,0,[-(s+1)*.8,.95]),ie(ee.ring(1.95-s*.13,.22),[-6.4+s*2.5,0,1-s*.3],[0,Math.PI/2,0],3,1.5,1,[-(s+1)*.8,.95])])]}],_1=`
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
  }`,y1=`
  uniform vec3 uTint, uGlow; uniform float uHit, uHP; varying vec3 vB, vN; varying float vLook;
  void main(){
    vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), n = .5+.5*normalize(vN).y;
    vec3 c = vec3(.035,.03,.05)*(.6+n) + uTint*e*(.9 + uBeat*.4);
    if(vLook > .5) c = uTint*(1.1 + .5*sin(uTime*6.)) + uGlow*e;
    if(vLook > 1.5) c = mix(uGlow, uTint, .35)*(1.6 + .8*sin(uTime*9.)) * (.4 + .6*uHP);
    c += vec3(1.)*uHit*1.6;
    gl_FragColor = vec4(fog(c, 520.), 1.);
  }`,gl=class{constructor(t){this.group=new qi,t.add(this.group),this.u={uBoss:{value:new se(0,40,-400,0)},uHit:{value:0},uHP:{value:1},uTint:{value:new yt},uGlow:{value:new yt}},this.models=x1.map(i=>{let n=new qi;n.visible=!1,this.group.add(n);for(let r of i.parts){let a={...this.u,uPart:{value:new se(r.ax,r.sp,1,r.look)},uOff:{value:new F(...r.o)},uRot:{value:new F(...r.r)},uSway:{value:new Bt(...r.sway)}};$t(n,Ki(r.g),{vs:_1,fs:y1,uniforms:a},{reflect:!1,order:2})}return{g:n,tint:new yt(i.tint),glow:new yt(i.glow)}}),this.kind=-1,this.t=0,this.state="off",this.pos=new F(0,40,-400),this.hit=0,this.beam=0;let e=new si(1,1,1).translate(0,0,-.5);this.bu={uP0:{value:new F},uP1:{value:new F},uOn:{value:0}},$t(this.group,e,{uniforms:this.bu,transparent:!0,depthWrite:!1,blending:In,vs:"uniform vec3 uP0, uP1; varying float vT; void main(){ vT = -position.z; vec3 p = mix(uP0, uP1, vT); p.xy += position.xy*mix(.5, 2.2, vT); gl_Position = place(p); }",fs:"uniform float uOn; varying float vT; void main(){ gl_FragColor = vec4(vec3(1.,.82,.3)*uOn*(1.2 - vT*.5), 1.); }"},{reflect:!1,order:6})}get z(){return this.pos.z}update(t,e,i){let n=e.boss;if(n&&this.state==="off"&&(this.kind=n.kind,this.state="in",this.t=0,this.pos.set(0,46,-420),this.models.forEach((l,c)=>{l.g.visible=c===n.kind}),this.u.uTint.value.copy(this.models[n.kind].tint),this.u.uGlow.value.copy(this.models[n.kind].glow)),this.state==="off")return null;this.t+=t,n&&this.state==="in"&&n.down&&(this.state="down"),!n&&this.state==="in"&&(this.state="out");let r=Math.sin(this.t*.7)*4+Math.sin(this.t*1.9)*1,a=11+Math.sin(this.t*1.3)*.7;this.state==="in"?(this.pos.x=ce(this.pos.x,r,2,t),this.pos.y=ce(this.pos.y,a,1.6,t),this.pos.z=ce(this.pos.z,-68,1.3,t)):this.state==="out"?(this.pos.y+=t*18,this.pos.z-=t*160,this.pos.z<-600&&this.off()):this.state==="down"&&(this.pos.y-=t*(6+this.t),this.pos.z+=t*30,this.u.uBoss.value.w+=t*1.5,this.pos.y<-14&&this.off()),this.hit=Math.max(0,this.hit-t*5),this.beam=Math.max(0,this.beam-t*4);let o=this.u;return o.uBoss.value.x=this.pos.x,o.uBoss.value.y=this.pos.y,o.uBoss.value.z=this.pos.z,this.state==="in"&&(o.uBoss.value.w=Math.sin(this.t*.9)*.12),o.uHit.value=this.hit,o.uHP.value=n?n.hp/n.max:0,this.bu.uP0.value.set(i.x,i.y+.4,-1),this.bu.uP1.value.copy(this.pos),this.bu.uOn.value=this.beam,this.pos}struck(){this.hit=1,this.beam=1}off(){this.state="off",this.models.forEach(t=>{t.g.visible=!1}),this.u.uBoss.value.w=0,this.bu.uOn.value=0}};var uh=320,vl=9,xl=36,_l=class{constructor(t){this.u={uAmt:{value:0},uP1:{value:new yt},uP2:{value:new yt},uRun:{value:0},uTier:{value:0}};let e=new gi(15,15,uh,64,1,!0).rotateX(Math.PI/2).translate(0,2.5,-uh/2);$t(t,e,{...qe,side:Ge,uniforms:this.u,vs:"varying vec3 vW; void main(){ vW = position; gl_Position = place(position); }",fs:`uniform float uAmt, uRun, uTier; uniform vec3 uP1, uP2; varying vec3 vW;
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
        }`.replace(/LEN/g,uh.toFixed(1))},{reflect:!1,order:4}),this.rings=[];let i=new Be(9.5,.16,3,6).rotateZ(Math.PI/6);for(let l=0;l<vl;l++){let c={...this.u,uZ:{value:-l*xl}};$t(t,i,{...qe,uniforms:c,vs:`uniform float uZ, uTier, uRun; void main(){ float a = step(3.5, uTier)*(uRun*2. + uZ*.03); vec3 p = position; p.xy = mat2(cos(a), -sin(a), sin(a), cos(a))*p.xy;
          gl_Position = place(p + vec3(0., 3.2, uZ)); }`,fs:`uniform float uAmt, uZ, uTier, uRun; uniform vec3 uP1, uP2;
          void main(){ vec3 col = uTier > 3.5 ? .55 + .45*cos(6.283*(uZ*.01 + uRun*.3 + vec3(0.,.33,.67))) : uP1; float f = smoothstep(2., 20., -uZ)*smoothstep(${(vl*xl).toFixed(1)}, ${(vl*xl*.6).toFixed(1)}, -uZ);
            gl_FragColor = vec4(mix(col, vec3(1.), .3)*2.2*f*uAmt, 1.); }`},{reflect:!1,order:4}),this.rings.push(c.uZ)}this.au={uPos:{value:new F},uOd:{value:0},uBar:{value:0},uPop:{value:0},uP1:this.u.uP1},$t(t,new Mi(1,3),{...qe,uniforms:this.au,vs:`uniform vec3 uPos; uniform float uPop; varying vec3 vN, vV, vP;
        void main(){ vP = position; vec3 w = uPos + position*vec3(1.55, 1.05, 2.0)*(1. + uPop*1.5); vN = normal;
          vec4 v = modelViewMatrix*vec4(w, 1.); vV = -v.xyz; gl_Position = place(w); }`,fs:`uniform float uOd, uBar, uPop; uniform vec3 uP1; varying vec3 vN, vV, vP;
        void main(){
          float fr = pow(1. - abs(dot(normalize(vN), normalize(vec3(0., .25, 1.)))), 2.2);
          vec2 g = vec2(atan(vP.z, vP.x)*3., vP.y*5.); vec2 c = fract(g) - .5; float cell = smoothstep(.36, .46, max(abs(c.x)*1.15 + abs(c.y)*.6, abs(c.y)*1.2));
          float wave = .6 + .4*sin(vP.y*9. - uTime*7.);
          vec3 od = mix(uP1, vec3(1.), .25)*fr*wave*uOd*1.1;
          vec3 bar = vec3(.25, 1., .6)*(fr*.6 + cell*fr*.9 + cell*.05)*uBar;
          gl_FragColor = vec4((od + bar)*(1. - uPop*.6), 1.);
        }`},{reflect:!1,order:6});let n=7,r=9,a=new Float32Array(n*r*6*3),o=new Float32Array(n*r*6*2);this.ag=new _e,this.ag.setAttribute("position",new Ie(a,3).setUsage(Ms)),this.ag.setAttribute("fade",new Ie(o,2)),this.arcU={uArc:{value:0},uP1:this.u.uP1},this.arcN=n,this.arcS=r,this.arcT=0,$t(t,this.ag,{...qe,side:pe,uniforms:this.arcU,vs:"attribute vec2 fade; varying vec2 vF; void main(){ vF = fade; gl_Position = place(position); }",fs:"uniform float uArc; uniform vec3 uP1; varying vec2 vF; void main(){ float x = abs(vF.y), core = smoothstep(.35, 0., x), glow = (1. - x)*(1. - x); gl_FragColor = vec4((mix(uP1, vec3(1.), .3)*glow*1.2 + vec3(1.)*core*1.6)*vF.x*uArc, 1.); }"},{reflect:!1,order:7}),this.bu={uBlast:{value:0},uR:{value:45},uNovaC:{value:0},uP1:this.u.uP1},$t(t,new Be(1,.06,4,48),{...qe,uniforms:this.bu,vs:`uniform float uBlast, uR; varying float vA; void main(){ float k = 1. - pow(1. - uBlast, 2.);
        vec3 p = position*(2.5 + k*9.); p.y = max(p.y, -.2); vA = 1. - uBlast; gl_Position = place(p + vec3(0., 1.4, -k*uR)); }`,fs:`uniform float uBlast, uNovaC; uniform vec3 uP1; varying float vA;
        void main(){ vec3 c = mix(mix(uP1, vec3(1.), .5), .6 + .4*cos(6.283*(uBlast*2. + vec3(0.,.33,.67))), uNovaC); gl_FragColor = vec4(c*3.*vA*step(.001, uBlast), 1.); }`},{reflect:!1,order:7}),this.blastT=0,this.run=0,this.amt=0,this.pop=0}blast(t,e){this.blastT=1,this.bu.uR.value=t,this.bu.uNovaC.value=e?1:0}arcs(t,e){let i=this.ag.attributes.position.array,n=this.ag.attributes.fade.array,r=this.arcN,a=this.arcS,o=0,l=0;for(let c=0;c<r;c++){let h=e&&Math.random()<.8,d=Math.random()*Math.PI*2,u=1.4+Math.random()*2.2,f=.05+Math.random()*.04,p=t.x+Math.cos(d)*.7,v=t.y+.45+Math.sin(d)*.35,m=(Math.random()-.3)*1.6,g=Math.cos(d)*u/a,_=Math.sin(d)*u/a*.8,w=(Math.random()-.5)*u/a;for(let M=0;M<a;M++){let T=p+g+(Math.random()-.5)*.38,E=Math.max(.05,v+_+(Math.random()-.5)*.38),x=m+w+(Math.random()-.5)*.25,S=-(E-v),L=T-p,C=Math.hypot(S,L)||1,I=S/C*f,O=L/C*f,k=h?1-M/a:0,R=[[p-I,v-O,m],[p+I,v+O,m],[T+I,E+O,x],[p-I,v-O,m],[T+I,E+O,x],[T-I,E-O,x]],H=[-1,1,1,-1,1,-1];for(let W=0;W<6;W++){let q=R[W];i[o++]=q[0],i[o++]=q[1],i[o++]=q[2],n[l++]=k,n[l++]=H[W]}p=T,v=E,m=x}}this.ag.attributes.position.needsUpdate=!0,this.ag.attributes.fade.needsUpdate=!0}update(t,e,i,n){let r=e.odBlend,a=e.odTier||0;this.u.uTier.value=a,this.arcU.uArc.value=ce(this.arcU.uArc.value,e.od>0&&a>=1?1:0,8,t),this.arcU.uArc.value>.01&&(this.arcT-=t)<=0&&(this.arcT=.045,this.arcs(i,e.od>0)),this.blastT=Math.max(0,this.blastT-t*1.6),this.bu.uBlast.value=this.blastT>0?1-this.blastT:0,this.amt=ce(this.amt,e.od>0?1:0,e.od>0?5:2.5,t),this.u.uAmt.value=this.amt*(.85+.15*Math.sin(this.run*40)),this.u.uP1.value.copy(n.a),this.u.uP2.value.copy(n.b),this.run+=t*(.8+r*1.6),this.u.uRun.value=this.run;for(let l of this.rings)l.value+=e.speed*t*1.25,l.value>4&&(l.value-=vl*xl);this.pop=Math.max(0,this.pop-t*2.5);let o=this.au;o.uPos.value.set(i.x,i.y+.45,.1),o.uOd.value=ce(o.uOd.value,r,8,t),o.uBar.value=ce(o.uBar.value,e.bubble?1:this.pop,10,t),o.uPop.value=this.pop>0?1-this.pop:0}burst(){this.pop=1}};function dh(s,t=0,e=t){let i=[],n=[],r=([l,c,h,d,u,f=0])=>[[f,h,l],[f+c*.62,d+(h-d)*.62,l],[f+c,d,l],[f+c*.5,u,l],[f-c*.5,u,l],[f-c,d,l],[f-c*.62,d+(h-d)*.62,l]],a=(l,c,h,d)=>{i.push(...l,...c,...h),n.push(d,d,d)};for(let l=0;l<s.length-1;l++){let c=r(s[l]),h=r(s[l+1]);for(let d=0;d<7;d++){let u=(d+1)%7;a(c[d],h[d],h[u],t),a(c[d],h[u],c[u],t)}}let o=r(s[s.length-1]);for(let l=1;l<6;l++)a(o[0],o[l],o[l+1],e);return{pos:i,glow:n}}function yl(s,t,e=0){let i=[],n=[],r=s.map(l=>[l[0],l[1]+t,l[2]]),a=s.map(l=>[l[0],l[1]-t,l[2]]),o=(l,c,h)=>{i.push(...l,...c,...h),n.push(e,e,e)};for(let l=1;l<s.length-1;l++)o(r[0],r[l],r[l+1]),o(a[0],a[l+1],a[l]);for(let l=0;l<s.length;l++){let c=(l+1)%s.length;o(r[l],a[l],a[c]),o(r[l],a[c],r[c])}return{pos:i,glow:n}}function b1(){let s=[dh([[-1.95,.02,.2,.18,.16],[-1.2,.17,.34,.22,.12],[-.3,.3,.5,.28,.08],[.6,.32,.48,.28,.1],[1.05,.2,.38,.28,.16]],0,1),dh([[-.95,.02,.38,.36,.34],[-.45,.13,.57,.46,.4],[.15,.13,.6,.48,.4],[.7,.03,.5,.46,.4]],.55)];for(let e of[-1,1])s.push(yl([[e*.26,.27,-.75],[e*.95,.2,.45],[e*1.02,.2,.95],[e*.3,.27,.8]],.025),yl([[e*.93,.2,.2],[e*1.06,.2,.5],[e*1.08,.2,1.25],[e*.98,.2,1.1]],.05,1),yl([[e*.17,.27,-1.35],[e*.4,.23,-.95],[e*.2,.27,-.85]],.02,1),dh([[-.25,.04,.34,.28,.22,e*.5],[.15,.15,.42,.28,.14,e*.5],[.95,.15,.4,.28,.16,e*.5],[1.15,.11,.36,.28,.2,e*.5]],0,1),(()=>{let i=yl([[0,0,.35],[0,0,1.1],[.46,0,1.3],[.46,0,1.02]],.018);for(let n=0;n<i.pos.length;n+=3){let[r,a]=[i.pos[n],i.pos[n+1]];i.pos[n]=e*(.46+r*.45+a),i.pos[n+1]=.38+r*.9}return i})());let t=new _e;return t.setAttribute("position",new Yt(s.flatMap(e=>e.pos),3)),t.setAttribute("glow",new Yt(s.flatMap(e=>e.glow),1)),Ki(t)}var qd={ion:{style:0,off:[-.5,.5],width:.16,len:1},helix:{style:1,off:[0,0],width:.13,len:1.2,helix:.62},ribbon:{style:2,off:[0],width:1,len:1.1},spectrum:{style:3,off:[-.95,-.32,.32,.95],width:.13,len:1.25},pulse:{style:4,off:[-1,1],width:.3,len:1.1},comet:{style:5,off:[-.5,0,.5],width:.42,len:1.5},prismatic:{style:6,off:[0],width:.85,len:1.4}},vn=44,bl=class{constructor(t){this.group={x:0,y:0,roll:0,pitch:0,yaw:0,squash:1},this.m={value:new we},this.heat={value:0},this.vis={value:1},this.shield={value:0};let e="uniform mat4 uM; vec3 ship(vec3 p){ return (uM*vec4(p,1.)).xyz; }";this.meshes=[],this.paint={uHull:{value:new yt},uS1:{value:new yt},uS2:{value:new yt},uPaint:{value:new F(-1,0,0)},uShow:{value:0}};let i=$t(t,b1(),{uniforms:{uM:this.m,uHeat:this.heat,uVis:this.vis,uShield:this.shield,...this.paint},side:pe,vs:e+`attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
        void main(){ vL = position; vB = bary; vG = glow; vN = mat3(uM)*normal; vW = ship(position); gl_Position = place(vW); }`,fs:`varying vec3 vB, vN, vW, vL; varying float vG; uniform float uHeat, uVis, uShield, uShow; uniform vec3 uHull, uS1, uS2, uPaint;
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
          gl_FragColor = vec4(uMirror < 0. ? c*.42 : c, 1.); }`},{order:3}),n=[],r=[];for(let[f,p]of[[-.5,.17],[.5,.17],[0,.2]])for(let v of[0,1]){let m=v?[[f-p,.28],[f+p,.28]]:[[f,.28-p],[f,.28+p]],g=1.08,_=[[...m[0],g,0,0],[...m[1],g,1,0],[...m[1],g+1,1,1],[...m[0],g+1,0,1]];for(let w of[0,1,2,0,2,3])n.push(_[w][0],_[w][1],_[w][2]),r.push(_[w][3],_[w][4])}let a=new _e;a.setAttribute("position",new Yt(n,3)),a.setAttribute("uv",new Yt(r,2)),this.flame={value:1};let o=$t(t,a,{uniforms:{uM:this.m,uLen:this.flame,uVis:this.vis},...qe,side:pe,vs:e+"uniform float uLen; varying vec2 vU; void main(){ vU = uv; vec3 p = position; p.z = 1.08 + (p.z-1.08)*uLen; gl_Position = place(ship(p)); }",fs:`varying vec2 vU; uniform float uVis; void main(){ if(uVis < .5) discard; float r = abs(vU.x-.5)*2., t = vU.y;
        float n = noise(vec2(vU.x*4., t*5. - uTime*26.)); float a = smoothstep(1.-t*.75,0.,r)*pow(max(0.,1.-t),1.4)*(.65+.7*n);
        gl_FragColor = vec4(mix(uA, vec3(1.), smoothstep(.55,1.2,a)*.7 + uOD*.3)*a*(.6+uOD*.7), 1.); }`},{order:6});this.meshes.push(i,o),this.hist=[],this.trailMeshes=[];let l=4,c=this.tg=new _e,h=l*(vn+1)*2,d=[];c.setAttribute("position",new Ie(new Float32Array(h*3),3).setUsage(Ms));let u=new Float32Array(h*3);for(let f=0;f<l;f++)for(let p=0;p<=vn;p++)for(let v=0;v<2;v++){let m=(f*(vn+1)+p)*2+v;u.set([v*2-1,p/vn,f],m*3),p<vn&&!v&&d.push(m,m+1,m+2,m+1,m+3,m+2)}c.setAttribute("tuv",new Ie(u,3)),c.setIndex(d),this.tStyle={value:0},this.trail=$t(t,c,{uniforms:{uStyle:this.tStyle,uVis:this.vis},...qe,side:pe,vs:"attribute vec3 tuv; varying vec3 vT; void main(){ vT = tuv; gl_Position = place(position); }",fs:`varying vec3 vT; uniform float uStyle, uVis;
        void main(){ if(uVis < .5) discard; float r = abs(vT.x), t = vT.y, a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t); vec3 c = uA;
          if(uStyle < .5) a *= exp(-r*r*3.);
          else if(uStyle < 1.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : uB; }
          else if(uStyle < 2.5){ a *= .16 + smoothstep(.12,.0,abs(r-.93))*.9 + .3*step(.7,fract(t*16.-uTime*5.)); c = mix(uA,uB,t); }
          else if(uStyle < 3.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : (vT.z < 1.5 ? uC*1.3 : (vT.z < 2.5 ? uB : vec3(.9,.95,1.))); }
          else if(uStyle < 4.5){ a *= step(.42,fract(t*9. - uTime*3.5 + r*.22))*smoothstep(1.,.75,r)*1.1; c = mix(uB,vec3(1.),.15); }
          else { a *= exp(-r*r*4.)*(.35+.9*noise(vec2(vT.x*3.+vT.z*7., t*13.-uTime*16.))); c = mix(vec3(1.),uA,smoothstep(0.,.35,t)); c = mix(c,uB,smoothstep(.3,1.,t)); }
          if(uStyle > 5.5){ a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t)*(.5+.5*smoothstep(1.,.7,r)); c = .55+.45*cos(6.283*(vT.x*.42+t*.8-uTime*.5+vec3(0.,.67,.33))); }
          c = mix(c, vec3(1.), uOD*.35); gl_FragColor = vec4(c*a*(.30+uOD*.45), 1.); }`},{order:5}),this.setTrail("ion")}setPaint(t){let e=Mn[t]||Mn.stock,i=this.paint;i.uHull.value.set(e[2]),i.uS1.value.set(e[3]),i.uS2.value.set(e[4]),i.uPaint.value.set(e[5],{4:.9,0:.35,7:.15,6:.1}[e[5]]??.3,0)}setTrail(t){this.t=qd[t]||qd.ion,this.tStyle.value=this.t.style,this.tg.setDrawRange(0,this.t.off.length*vn*6)}reset(){this.hist.length=0}update(t,e,{time:i,visible:n,hover:r=1}){let a=e.p,o=this.group,l=a.slide>0;o.x=a.x,o.y=ce(o.y,a.y+(l?.02:.3+Math.sin(i*5)*.035*r),a.ground?22:60,t),o.roll=ce(o.roll,Math.max(-.95,Math.min(.95,-a.vx*.032)),16,t),o.yaw=ce(o.yaw,Math.max(-.4,Math.min(.4,-a.vx*.012)),14,t),o.pitch=ce(o.pitch,a.ground?l?-.05:0:Math.max(-.4,Math.min(.45,a.vy*.026)),14,t),o.squash=ce(o.squash,l?.6:1,24,t),this.m.value.compose(M1.set(o.x,o.y,0),S1.setFromEuler(w1.set(o.pitch,o.yaw,o.roll)),E1.set(l?1.2:1.12,o.squash*1.12,1.08));let c=e.invuln>0&&e.alive&&Math.sin(i*48)<-.2&&!e.mode.zen;for(this.vis.value=n&&!c?1:0,this.heat.value=ce(this.heat.value,e.invuln>0?1:0,8,t),this.shield.value=ce(this.shield.value,e.grace>0?1.2*(.5+.5*Math.sin(i*30)):e.shield?.12:0,12,t),this.flame.value=.8+Kt.uSpeed.value*1.3+e.odBlend*1.8+Math.sin(i*70)*.08,this.trail.visible=n,this.trail.userData.mirror.visible=n,this.hist.unshift({t:i,x:o.x,y:o.y+.28,r:o.roll});this.hist.length>2&&this.hist[this.hist.length-2].t<i-1.1;)this.hist.pop();let h=this.tg.attributes.position,d=h.array,u=this.t,f=.5*u.len,p=17+e.odBlend*6,v=0,m=0;for(let g=0;g<=vn;g++){let _=g/vn*f,w=i-_;for(;v<this.hist.length-2&&this.hist[v+1].t>w;)v++;let M=this.hist[v],T=this.hist[v+1]||M,E=M.t>T.t?Math.min(1,Math.max(0,(M.t-w)/(M.t-T.t))):0,x=M.x+(T.x-M.x)*E,S=M.y+(T.y-M.y)*E,L=M.r+(T.r-M.r)*E,C=1.15+_*p,I=Math.cos(L),O=Math.sin(L);for(let k=0;k<u.off.length;k++){m=(k*(vn+1)+g)*6;let R=u.off[k],H=0,W=u.width*(u.style===2?1-g/vn*.5:1);if(u.helix){let q=w*17+k*Math.PI;R=Math.cos(q)*u.helix,H=Math.sin(q)*u.helix*.5}d[m]=x+(R-W)*I-H*O,d[m+1]=Math.max(.06,S+(R-W)*O+H*I),d[m+2]=C,d[m+3]=x+(R+W)*I-H*O,d[m+4]=Math.max(.06,S+(R+W)*O+H*I),d[m+5]=C}}h.needsUpdate=!0}},M1=new F,S1=new Xi,w1=new fn,E1=new F;var or=3e3,ve={spark:0,shard:1,ring:2,pixel:3,glow:4},Ml=class{constructor(t){this.inst=new Pe(new He(1,1),{p0:4,p1:4,p2:4,p3:4},or),this.inst.n=or,this.inst.commit(),this.head=0,this.lo=or,this.hi=-1,this.density=1,$t(t,this.inst.geo,{...qe,side:pe,vs:`attribute vec4 p0, p1, p2, p3; varying vec2 vU; varying vec4 vC; varying float vSh, vT;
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
          gl_FragColor = vec4(vC.rgb*vC.a*a*(uMirror < 0. ? .4 : 1.), 1.); }`},{order:7})}emit(t,e,i,n,r,a,o,l,c,h,d=0,u=.25,f=0){let p=this.head,v=this.inst;this.head=(p+1)%or,v.set("p0",p,t,e,i,Kt.uTime.value),v.set("p1",p,n,r,a,o),v.set("p2",p,l.r*c,l.g*c,l.b*c,h),v.set("p3",p,u,Kt.uDist.value,f,d),this.lo=Math.min(this.lo,p),this.hi=Math.max(this.hi,p)}burst(t,e){t=Math.round(t*this.density);let{x:i,y:n,z:r=0,w:a=0,h:o=0,d:l=0,speed:c=8,up:h=0,back:d=0,life:u=.6,colors:f,gain:p=1.6,size:v=.4,shape:m=0,scroll:g=.25,gravity:_=0}=e;for(let w=0;w<t;w++){let M=Math.random()*6.283,T=Math.acos(Math.random()*2-1),E=c*(.35+Math.random()*.9);this.emit(i+(Math.random()-.5)*a,n+(Math.random()-.5)*o,r-Math.random()*l,Math.sin(T)*Math.cos(M)*E,Math.cos(T)*E+h,Math.sin(T)*Math.sin(M)*E+d,u*(.5+Math.random()*.8),f[Math.random()*f.length|0],p*(.6+Math.random()*.7),v*(.5+Math.random()),m,g,_)}}flush(){if(!(this.hi<0)){for(let t in this.inst.a){let e=this.inst.a[t];e.clearUpdateRanges(),e.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),e.needsUpdate=!0}this.lo=or,this.hi=-1}}clear(){this.inst.a.p1.array.fill(0),this.lo=0,this.hi=or-1}};var Jr={low:{name:"LOW",pr:.75,samples:1,msaa:0,reflect:!1,particles:.4},medium:{name:"MEDIUM",pr:1,samples:4,msaa:2,reflect:!0,particles:.75},high:{name:"HIGH",pr:1.5,samples:8,msaa:4,reflect:!0,particles:1},ultra:{name:"ULTRA",pr:2,samples:12,msaa:4,reflect:!0,particles:1.5}},be=s=>new yt(s),Zr=(s,t,e,i)=>({a:be(s),b:be(t),c:be(e),fog:be(i)}),Xd={hyperlight:{style:0,pal:Zr("#8df2ff","#19c8ff","#3b6bff","#061233"),tint:be("#2fd0ff")},singularity:{style:1,pal:Zr("#b98cff","#7a35ff","#ff4fd0","#10042c"),tint:be("#8a3dff")},fracture:{style:2,pal:Zr("#ff6cc0","#ff2f9a","#b34dff","#1c0418"),tint:be("#ff2f8a")},whiteout:{style:3,pal:Zr("#ffffff","#ffd2ec","#b9c0e0","#15161f"),tint:be("#cfd6ff")},solar:{style:0,pal:Zr("#ffd58a","#ff9a2e","#ff5a2a","#2a0d02"),tint:be("#ff9a3a")}},T1={sparks:ve.spark,shards:ve.shard,rings:ve.ring,pixels:ve.pixel},Ui=be("#2fe4ff"),ti=be("#ff2f8e"),On=be("#9a5cff"),kt=be("#ffffff"),$d=new yt(1,.72,.15),fh={block:[ti,ti,kt],popup:[ti,kt],wall:[ti,On],mover:[ti,kt,On],low:[Ui,kt],high:[On,kt],pit:[Ui,kt],crusher:[ti,On,kt],drop:[ti,kt],roller:[ti,kt,On],pendulum:[ti,kt],laser:[Ui,kt]},Sl=class{constructor(t){this.r=new nl({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.r.outputColorSpace=ds,this.scene=new fs,this.cam=new mi(72,16/9,.1,1200),this.env=new dl(this.scene),this.portals=new fl(this.scene),this.ents=new ml(this.scene),this.boss=new gl(this.scene),this.warp=new _l(this.scene),this.ship=new bl(this.scene),this.parts=new Ml(this.scene),this.post=new ol(this.r),this.fx={trauma:0,flash:0,flashC:kt,shock:0,shockR:9,punch:0,hurt:0,kick:0,chroma:0},this.opt={blur:.25,shake:.5,flash:.6,bloom:.45,fov:66},this.camT=0,this.garage=0,this.offset=0,this.orbit=0,this.look=new F(0,1.2,-14),this.spin=2.3,this.gP=new F(5,1.4,-1),this.gL=new F(0,.8,-1.5),this.time=0,this.scale=1,this.dead=!1,this.fxShape=0,this.x=0,this.y=0,this.setOD("hyperlight")}setOD(t){this.odStyle=Xd[t]||Xd.hyperlight,this.post.u.uStyle.value=this.odStyle.style,this.post.u.uTint.value.copy(this.odStyle.tint)}equip(t){this.env.set(t.env),this.ship.setPaint(t.paint),this.ship.setTrail(t.trail),this.ents.setOrb(t.orb),this.fxShape=T1[t.fx]??0,this.setOD(t.od)}configure(t){let e=this.q=Jr[t.quality]||Jr.high;Object.assign(this.opt,{blur:t.blur,shake:t.shake,flash:t.flash,bloom:t.bloom,fov:t.fov}),this.post.configure({samples:t.blur>.01?e.samples:1,msaa:e.msaa,bloom:t.bloom>.01}),this.parts.density=e.particles,this.env.floor.u.uGloss.value=e.reflect?1:0,this.reflect=this.portals.reflect=e.reflect;for(let i of sh)i.visible=e.reflect;this.resize()}resize(){let t=window.innerWidth||1280,e=window.innerHeight||720;this.r.setPixelRatio(1);let i=window.devicePixelRatio||1,n=this.q.pr,r=(n>1.5?Math.min(2,i*1.25):n>1?Math.min(i,n):n)*this.scale;this.r.setSize(t*r,e*r,!1),this.post.resize(t*r,e*r),this.cam.aspect=t/e,this.w=t,this.h=e}setScale(t){this.scale=t,this.resize()}shake(t){this.fx.trauma=Math.min(1,this.fx.trauma+t)}flash(t,e){this.fx.flashC=t,this.fx.flash=Math.max(this.fx.flash,e)}shock(t=1){this.fx.shock=t,this.fx.shockR=0}reset(){this.dead=!1,this.ship.reset(),this.boss.off(),this.parts.clear(),Object.assign(this.fx,{hurt:0,trauma:0,chroma:0}),this.env.floor.u.uPB.value=-1}on(t,e){let i=e.p,n=this.parts,r=i.y+.5,a=this.fx,o=this.fxShape;switch(t.type){case"orb":{let l=t.prism?[ti,kt,On]:[Ui,kt];n.burst(t.prism?46:9,{x:t.o.px,y:t.o.py,z:-.6,speed:t.prism?11:6,back:-6,life:t.prism?.7:.4,colors:l,size:(t.prism?.45:.3)*(o===ve.ring?.7:1),gain:1.7,shape:o,scroll:.12}),n.emit(t.o.px,t.o.py,-.7,0,0,0,.26,l[0],1.1,t.prism?1.1:.5,ve.ring,.05),t.prism&&(this.flash(ti,.1),a.punch+=.35,this.shake(.12));break}case"near":{let l=i.x+t.side*.95;n.burst(26,{x:l,y:t.side?.9:r+(t.o.type==="high"?.5:-.3),z:.2,h:t.side?1.6:.2,w:t.side?.1:1.6,speed:5,back:16,up:2,life:.5,colors:fh[t.o.type],size:.42,gain:2.2,shape:ve.spark,scroll:.35,gravity:-9}),a.kick=-t.side*.6,a.punch+=.4,a.chroma=Math.max(a.chroma,.6),this.shake(.2),this.flash(kt,.07);break}case"perfect":this.flash(Ui,.14),a.punch+=.5,n.burst(50,{x:i.x,y:r,speed:12,life:.7,colors:[Ui,kt,On],size:.4,shape:o,scroll:.05}),n.emit(i.x,r,0,0,0,-8,.6,kt,1,2.4,ve.ring,0);break;case"mult":t.up&&(a.punch+=.3,n.emit(i.x,r,0,0,0,-4,.45,On,1.3,1.6,ve.ring,0));break;case"ready":n.emit(i.x,r,0,0,0,0,.6,Ui,1.2,2,ve.ring,0),this.flash(Ui,.08);break;case"overdrive":{let l=t.tier||0;if(this.flash(kt,.75),this.shock(1.5+l*.15),a.punch+=2.4+l*.3,a.chroma=2.2+l*.4,this.shake(.85),l>=1)for(let c=0;c<l+1;c++)n.emit(i.x,r,0,0,0,0,.5+c*.12,c%2?this.odStyle.pal.b:kt,1.4,3.5+c*2.2,ve.ring,0);l>=4&&n.burst(120,{x:i.x,y:r,speed:34,life:1.1,colors:[be("#ff3fa8"),be("#ffd21a"),be("#4dff3a"),be("#19e3ff"),be("#9a5cff")],size:.55,gain:2.6,shape:o,scroll:.05})}n.burst(170,{x:i.x,y:r,speed:26,life:.9,colors:[kt,this.odStyle.pal.a,this.odStyle.pal.b],size:.6,gain:2.4,shape:o,scroll:.1});for(let l=0;l<4;l++)n.emit(i.x,r,-l*4,0,0,-20-l*14,.8,l%2?kt:this.odStyle.pal.a,1.3,3+l,ve.ring,0);break;case"odend":this.shock(.6),a.punch-=1.2,a.chroma=.8;break;case"blast":{this.warp.blast(t.range,t.nova),this.shock(t.nova?2:1.3),this.shake(t.nova?.7:.45),a.chroma=Math.max(a.chroma,t.nova?2.5:1.4),t.nova&&(this.flash(kt,.55),a.punch+=1.5),n.burst(t.nova?160:90,{x:i.x,y:.6,z:-2,w:7,h:.4,speed:9,back:-60,up:3,life:.8,colors:t.nova?[kt,be("#ff3fa8"),be("#ffd21a"),be("#19e3ff")]:[kt,this.odStyle.pal.a,this.odStyle.pal.b],size:.5,gain:2.4,shape:o,scroll:.1});break}case"smash":{let l=t.o,c=Math.min(l.hw*2,6);n.burst(34,{x:t.x,y:(l.y0+Math.min(l.y1,3))/2,z:-1,w:c,h:Math.min(3,l.y1-l.y0),speed:13,back:-18,up:4,life:.85,colors:fh[l.type],size:.75,gain:1.7,shape:ve.shard,scroll:.45,gravity:-20}),n.burst(16,{x:i.x,y:r,z:-1.4,speed:20,back:6,life:.4,colors:[kt,this.odStyle.pal.a],size:.5,gain:2.4,scroll:.3}),n.emit(i.x,r,-1.5,0,0,0,.35,kt,1.3,1.9,ve.ring,.1),this.shake(.3),a.chroma=Math.max(a.chroma,.9),this.flash(kt,.09),a.punch+=.25;break}case"hit":case"ghost":{let l=t.type==="ghost",c=t.o;n.burst(l?20:60,{x:t.x,y:1.2,z:-.8,w:Math.min(4,c.hw*2),h:1.8,speed:l?5:15,back:l?0:-8,up:2,life:.8,colors:fh[c.type],size:l?.4:.6,gain:l?1:2,shape:ve.shard,scroll:.3,gravity:l?0:-16}),l||(this.shake(.8),a.hurt=1,a.chroma=2.4,this.flash(ti,.35),a.punch-=1.4,this.shock(.8));break}case"scrape":n.burst(18,{x:t.x,y:.7,z:-.4,h:.5,speed:4,back:18,up:3,life:.4,colors:[ti,kt],size:.35,gain:2.2,scroll:.3,gravity:-14}),this.shake(.15);break;case"death":this.dead=!0,this.shake(1),a.hurt=1,a.chroma=3,this.flash(kt,.8),this.shock(1.8),a.punch-=2,n.burst(150,{x:i.x,y:r,speed:17,back:-4,up:3,life:1.6,colors:[kt,Ui,ti],size:.75,gain:2,shape:ve.shard,scroll:.2,gravity:-9}),n.burst(120,{x:i.x,y:r,speed:28,life:1.1,colors:[kt,Ui,Kt.uA.value.clone()],size:.6,gain:2.6,scroll:.1});for(let l=0;l<3;l++)n.emit(i.x,r,0,0,0,0,.9+l*.3,l?ti:kt,1.4,3+l*2,ve.ring,0);n.emit(i.x,r,0,0,0,0,.5,kt,3,9,ve.glow,0);break;case"portal":{let l=be(Ce[t.world].tint);this.env.set(t.world),this.flash(l.clone().multiplyScalar(.7),.8),this.shock(1.4),a.punch+=2.2,a.chroma=1.4,this.shake(.4);for(let c=0;c<5;c++)n.emit(i.x,r+.6,-c*5,0,0,-16-c*12,.8,c%2?kt:l,1.1,3+c,ve.ring,0);n.burst(120,{x:i.x,y:r,speed:22,life:.9,colors:[kt,l],size:.5,gain:1.8,shape:o,scroll:.1});break}case"best":this.flash(kt,.3),a.punch+=.8,n.burst(110,{x:i.x,y:r+1,z:-3,w:8,speed:15,up:6,life:1.3,colors:[kt,Ui,ti,On],size:.5,shape:ve.shard,scroll:.05,gravity:-14});break;case"shield":n.emit(i.x,r,0,0,0,0,.6,Ui,1.2,1.8,ve.ring,0);break;case"land":n.burst(8,{x:i.x,y:.1,z:.2,w:1.4,speed:4,back:8,life:.3,colors:[Kt.uA.value.clone()],size:.3,scroll:.3}),this.shake(.05);break;case"jump":n.emit(i.x,.15,.4,0,0,0,.3,Ui,.7,1.1,ve.ring,.3);break;case"power":{let l=be(oi[t.kind].tint);this.flash(l,.07),a.punch+=.6,a.chroma=Math.max(a.chroma,.8),n.burst(50,{x:i.x,y:r,z:-1,speed:7,back:-14,up:3,life:.55,colors:[l,kt],size:.36,gain:1.6,shape:ve.shard,scroll:.05});for(let c=0;c<3;c++)n.emit(i.x,r,-c*1.5,0,0,-3-c*4,.55,c%2?kt:l,1.3,2+c,ve.ring,0);break}case"bubble":this.warp.burst(),this.flash(be("#46ff9c"),.12),this.shake(.4),a.chroma=1.6,n.burst(60,{x:i.x,y:r,z:-1,speed:9,back:-12,up:3,life:.6,colors:[be("#46ff9c"),kt],size:.4,gain:1.6,shape:ve.shard,scroll:.2});break;case"bossIn":this.shake(.25),this.flash(ti,.12);break;case"strike":{this.boss.struck();let l=this.boss.pos;n.burst(30,{x:l.x,y:l.y,z:l.z,w:3,h:3,speed:14,life:.6,colors:[$d,kt],size:1.2,gain:2,scroll:0}),this.shake(.08);break}case"bossDown":{let l=this.boss.pos;for(let c=0;c<3;c++)n.burst(80,{x:l.x,y:l.y,z:l.z,w:10,h:6,d:6,speed:26,life:1.4,colors:[$d,kt,ti],size:1.6,gain:2.4,scroll:0,gravity:9});this.flash(kt,.5),this.shock(1),this.shake(.6);break}}}update(t,e,i,{mode:n,beat:r,intensity:a}){let o=this.fx,l=this.opt,c=i.p,h=i.odBlend,d=this.cam;this.time+=t,Kt.uTime.value=this.time,Kt.uDist.value=i.dist,Kt.uBeat.value=r;let u=Math.min(1,Math.max(0,(as(i.speed)-330)/820));Kt.uSpeed.value=ce(Kt.uSpeed.value,u,6,e);let f=i.od>0&&i.od<1.2?.82+.18*Math.sin(this.time*15):1;Kt.uOD.value=h*f;let p=n==="game",v=p&&i.mode.heat||0;this.hyper=ce(this.hyper||0,p&&i.hyper?1:0,4,e),this.stretchK=ce(this.stretchK||0,p&&i.stretch?1:0,2,e),this.env.update(e,{od:h,odPal:this.odStyle.pal,speed:Kt.uSpeed.value,playerX:c.x,curve:n==="garage"?.2:1,bend:1+v*.9+this.stretchK*.3});let m=null;if(p){for(let k of i.gen.phrases)if(k.twist&&k.twist.b>i.dist-5&&k.twist.a-i.dist<700){m=k.twist;break}}Kt.uTwist.value.set(m?m.a-i.dist:0,m?m.b-i.dist:1,m?m.turns*Math.PI*2:0,v*8e-4*Math.sin(this.time*.31)*Math.min(1,l.shake*2+.3)),this.ents.skinId!==this.env.id&&this.ents.setSkin(this.env.id),Kt.uLevel.value=v,this.ents.update(i,this.time,n==="garage"?this.cam.position:null),this.portals.update(n==="game"?i.portal:null,i.dist,ul,i.portalSide),this.ship.update(t,i,{time:this.time,visible:!this.dead}),this.bossPos=this.boss.update(t,i,c),this.warp.update(t,i,this.ship.group,this.odStyle.pal),!this.dead&&t>0&&(c.slide>0&&Math.random()<t*70&&this.parts.burst(2,{x:c.x,y:.1,z:.9,w:1.1,speed:2.5,back:12,up:4,life:.35,colors:[kt,Kt.uA.value.clone()],size:.3,gain:2,scroll:.3,gravity:-18}),h>.4&&Math.random()<t*90&&this.parts.burst(2,{x:c.x,y:c.y+.5,z:1.2,w:1.8,h:.5,speed:3,back:18,life:.5,colors:[this.odStyle.pal.a,kt],size:.4,gain:2,shape:this.fxShape===ve.ring?0:this.fxShape,scroll:.2})),this.parts.flush();for(let[k,R]of[["trauma",1.5],["flash",5.5],["hurt",1.8],["chroma",3.2]])o[k]=k==="trauma"?Math.max(0,o[k]-R*e):o[k]*Math.exp(-R*e);o.punch*=Math.exp(-4.5*e),o.kick*=Math.exp(-6*e),o.shockR+=e*1.7,o.shock*=Math.exp(-2.6*e);let g=n==="game";this.camT=ce(this.camT,g?1:0,g?5.5:3,e),this.garage=ce(this.garage,n==="garage"?1:0,4,e),this.x=ce(this.x,c.x,11,e),this.y=ce(this.y,c.y,7,e),this.orbit+=e*(n==="garage"?.32:.1);let _=this.camT,w=this.garage,M=this.dead?-1.4:0,T=w>.01?-.55+Math.sin(this.orbit)*1.1*w-.1:-.62+Math.sin(this.orbit)*.1,E=5.6-w*1.7;if(ph.set(c.x*.6+Math.sin(T)*E,1.35+w*.45+Math.sin(this.orbit*1.3)*.12,Math.cos(T)*E),mh.set(c.x*.6,.75-w*.25,-1.5+w*1.4),w>.01){this.spin+=e*.28;let k=this.spin,R=this.x,H=this.y,W=4.9+Math.sin(k*.5)*.5;this.gP.set(R+Math.sin(k)*W,1.05+Math.sin(k*.7+1)*.5+H*.6,Math.cos(k)*W+.2),this.gL.set(R,.48+H*.8,.2),this.gF=33,ph.lerp(this.gP,w),mh.lerp(this.gL,w)}this.ship.paint.uShow.value=w,Yd.set(this.x*.78,5.3+this.y*.25-(c.slide>0?.35:0)-h*.35,7.6+M+h*.5),Kd.set(this.x*.6,.55+this.y*.15,-14),d.position.lerpVectors(ph,Yd,_),this.look.lerpVectors(mh,Kd,_);let x=o.trauma*o.trauma*l.shake,S=this.time*31,L=(Kt.uSpeed.value*.012+h*.03)*l.shake*_;d.position.x+=(Math.sin(S*1.1)+Math.sin(S*2.3))*(.22*x+L*.4),d.position.y+=(Math.sin(S*1.7+2)+Math.sin(S*2.9))*(.2*x+L*.4),d.position.y=Math.max(.4,d.position.y),d.lookAt(this.look),d.rotateZ((-c.vx*.0024+o.kick*.035*l.shake)*_+Math.sin(S*1.3)*.035*x);let C=Math.min(1,this.w/this.h/1.6);d.fov=46+(l.fov-46)*_-(46-(this.gF||46))*w*(1-_)+_*(Kt.uSpeed.value*9+h*12-o.punch*4.5*(o.punch>0?1:.6))+(1-C)*14,d.fov+=_*(r*v*3.2+this.hyper*9+this.stretchK*2),d.fov=Math.max(30,Math.min(128,d.fov)),this.offset=(1-_)*(this.w>900?.17+w*.07:.05),this.offset>.002?d.setViewOffset(this.w,this.h,-this.w*this.offset,0,this.w,this.h):d.view&&d.clearViewOffset(),d.updateProjectionMatrix(),d.updateMatrixWorld();let I=this.post.u;gh.set(Kt.uCurve.value.x*14400,1.2+Kt.uCurve.value.y*14400,-120).project(d);let O=k=>Number.isFinite(k)?Math.max(-1,Math.min(2,k)):.5;I.uCenter.value.set(O(gh.x*.5+.5),O(gh.y*.5+.5)),I.uTime.value=this.time,I.uOD.value=h,I.uBloom.value=l.bloom*(.62+h*.3+r*(.05+v*.1)+this.stretchK*.08),I.uBlur.value=l.blur*_*(Kt.uSpeed.value*.16+h*.2+this.hyper*.15+Math.max(0,o.punch)*.06),I.uChroma.value=(4e-4+Kt.uSpeed.value*6e-4+h*.003+o.chroma*.011)*(h>.2&&this.odStyle.style===2?1.8:1),I.uFlash.value.set(o.flashC.r,o.flashC.g,o.flashC.b,Math.min(.85,o.flash*l.flash)),I.uHurt.value=o.hurt*(.3+.7*l.flash),I.uShock.value.set(this.scr(0),this.scr(1),o.shockR,o.shock),I.uRain.value=ce(I.uRain.value,i.od>0&&i.odTier>=4?1:Math.max(this.hyper*.8,this.stretchK*v*.7),4,e),this.nova=ce(this.nova||0,i.od>0&&i.odTier>=5?h:0,3,e),I.uNova.value=this.nova*Math.min(1,l.flash*2+.3),I.uSat.value=ce(I.uSat.value,this.dead?.25:(this.env.air.mesh.visible?1.25:1)*(1-i.warpBlend*.35),3,e),I.uWarp.value=i.warpBlend}scr(t){return t?vh.y*.5+.5:(vh.set(this.ship.group.x,this.ship.group.y+.3,0).project(this.cam),vh.x*.5+.5)}render(){this.post.render(this.scene,this.cam)}warm(){this.r.compile(this.scene,this.cam);let t=this.ents;for(let i of[t.solid,t.field,t.mover,t.mark,t.core,t.halo,t.ball,t.top,t.cage,...t.pow])i.geo.instanceCount||(i.geo.instanceCount=1);for(let i of this.boss.models)i.g.visible=!0;let e=this.env.id;this.portals.show(!0);for(let i in Ce)this.env.set(i),this.render();this.portals.show(!1),this.env.set(e),this.boss.off()}},ph=new F,Yd=new F,mh=new F,Kd=new F,gh=new F,vh=new F;var wi=Math.PI*2,xi=()=>Math.random()*2-1;function Le(s,t,e,i=1){let n=s.sampleRate,r=Math.floor(n*t),a=s.createBuffer(i,r,n);for(let o=0;o<i;o++){let l=a.getChannelData(o),c=e(n,o),h=0;for(let u=0;u<r;u++)l[u]=c(u/n,u),h=Math.max(h,Math.abs(l[u]));let d=Math.min(r,200);for(let u=0;u<d;u++)l[r-1-u]*=u/d;if(h>0)for(let u=0;u<r;u++)l[u]/=h}return a}function on(s){let t=0,e=0;return(i,n,r)=>{let a=2*Math.sin(Math.PI*Math.min(n,s/6.5)/s);t+=a*e;let o=i-t-r*e;return e+=a*o,{l:t,b:e,h:o}}}function Zd(s){let t={};t.kick=Le(s,.42,()=>{let r=0;return a=>{let o=46+190*Math.exp(-a*42)+60*Math.exp(-a*12);return r+=wi*o/s.sampleRate,Math.tanh((Math.sin(r)*Math.exp(-a*7.5)+xi()*Math.exp(-a*420)*.5)*2.6)}}),t.softkick=Le(s,.4,()=>{let r=0;return a=>(r+=wi*(44+80*Math.exp(-a*30))/s.sampleRate,Math.sin(r)*Math.exp(-a*9))}),t.clap=Le(s,.36,r=>{let a=on(r);return o=>{let l=0;for(let h of[0,.011,.023])o>=h&&(l=Math.max(l,Math.exp(-(o-h)*130)));l=Math.max(l,o>.032?Math.exp(-(o-.032)*17)*.75:0);let c=a(xi(),1500,.55);return Math.tanh((c.b+c.h*.25)*l*2.4)}},2),t.snare=Le(s,.28,r=>{let a=on(r),o=0;return l=>(o+=wi*(185+120*Math.exp(-l*50))/r,Math.tanh(Math.sin(o)*Math.exp(-l*24)*.9+a(xi(),3800,.8).h*Math.exp(-l*19)*.8))});let e=(r,a)=>{let o=on(r),l=[3120,4170,5320,6410,7730,8890];return c=>{let h=0;for(let d of l)h+=Math.sign(Math.sin(wi*d*c));return o(h*.12+xi()*.75,7200,.7).h*Math.exp(-c*a)}};t.hat=Le(s,.09,r=>e(r,62)),t.openhat=Le(s,.3,r=>e(r,13)),t.crash=Le(s,1.9,r=>e(r,2.3),2),t.bell=Le(s,.42,r=>{let a=on(r),o=on(r);return l=>{let c=Math.sign(Math.sin(wi*554.4*l))+Math.sign(Math.sin(wi*831.6*1.003*l))*.8,h=a(c,1650,.5),d=o(c,900,.8);return Math.tanh((h.b*.9+d.b*.55)*(Math.exp(-l*40)*1.1+Math.exp(-l*9)*.75)*1.7)}}),t.impact=Le(s,1.7,r=>{let a=on(r),o=0;return l=>(o+=wi*(28+95*Math.exp(-l*7))/r,Math.tanh(Math.sin(o)*Math.exp(-l*2.4)*2.2+a(xi(),300+5200*Math.exp(-l*9),.9).l*Math.exp(-l*5)*1.6))},2),t.crunch=Le(s,.5,r=>{let a=on(r),o=0;return(l,c)=>(c%Math.floor(3+l*70)===0&&(o=xi()),Math.tanh(a(o,900+4200*Math.exp(-l*14),.7).l*Math.exp(-l*9)*3.2))},2),t.glass=Le(s,.55,r=>{let a=on(r),o=Array.from({length:11},()=>[1900+Math.random()*6200,Math.random()*.07,14+Math.random()*26]);return l=>{let c=0;for(let[h,d,u]of o)l>d&&(c+=Math.sin(wi*h*(l-d))*Math.exp(-(l-d)*u)*.22);return c+a(xi(),4600,.9).h*Math.exp(-l*34)*.55}},2),t.whoosh=Le(s,.42,r=>{let a=on(r);return o=>{let l=o/.42,c=Math.sin(Math.PI*Math.pow(l,.55))**2;return a(xi(),380+3400*Math.sin(Math.PI*Math.pow(l,.6)),.42).b*c}}),t.riser=Le(s,1.1,r=>{let a=on(r);return o=>a(xi(),300+7e3*(o/1.1)**2,.35).b*(o/1.1)**2},2),t.tom=Le(s,.36,()=>{let r=0;return a=>(r+=wi*(118+95*Math.exp(-a*26))/s.sampleRate,Math.tanh(Math.sin(r)*Math.exp(-a*12)*1.5+xi()*Math.exp(-a*260)*.5))}),t.rim=Le(s,.09,()=>r=>(Math.sin(wi*1720*r)+Math.sin(wi*2310*r)*.6)*Math.exp(-r*85)+xi()*Math.exp(-r*500)*.4);let i=r=>()=>{let a=0;return(o,l)=>(l%r===0&&(a=xi()>0?1:-1),a)};t.chipnoise=Le(s,.2,()=>{let r=i(5)();return(a,o)=>r(a,o)*Math.exp(-a*20)}),t.chiphat=Le(s,.05,()=>{let r=i(2)();return(a,o)=>r(a,o)*Math.exp(-a*75)}),t.marimba=Le(s,.8,()=>r=>Math.sin(wi*440*r)*Math.exp(-r*7)+Math.sin(wi*1760*r)*Math.exp(-r*26)*.4+Math.sin(wi*4350*r)*Math.exp(-r*70)*.16);let n=(r,a,o,l)=>{let c=Math.round(r/a),h=new Float32Array(c),d=0;for(let f=0;f<c;f++)d+=(xi()-d)*l,h[f]=d;let u=0;return()=>{let f=h[u],p=h[(u+1)%c];return h[u]=(f+p)*.5*o,u=(u+1)%c,f}};return t.oud=Le(s,1.1,r=>{let a=n(r,220,.994,.55),o=n(r,220.9,.994,.45);return l=>Math.tanh((a()+o())*1.5)*Math.exp(-l*1.6)}),t.chug=Le(s,.3,r=>{let a=n(r,82.41,.975,.8),o=n(r,123.6,.975,.8),l=n(r,164.8,.97,.7),c=on(r);return h=>c(Math.tanh((a()+o()+l()*.7)*9),2700,.9).l*Math.exp(-h*7)}),t.noise=Le(s,2,()=>()=>xi()),t}function Jd(s,t=1.9){let e=Math.floor(s.sampleRate*t),i=s.createBuffer(2,e,s.sampleRate);for(let n=0;n<2;n++){let r=i.getChannelData(n),a=0;for(let o=0;o<e;o++){let l=o/e;a+=(xi()-a)*(.75-.55*l),r[o]=a*(1-l)**2.6*(o<600?o/600:1)}}return i}function xh(s,t){let e=s.createWaveShaper(),i=new Float32Array(1025);for(let n=0;n<1025;n++){let r=n/512-1;i[n]=Math.tanh(r*t+.08*r*r*t)}return e.curve=i,e.oversample="2x",e}var jn=s=>440*2**((s-69)/12);var Qn="9...9...9...9...",xn="....9.......9...",jd={coast:{name:"GOLDEN HOUR LOOP",key:33,bpm:122,lead:2.1,gain:1,scale:[0,3,5,7,10],drums:{k:Qn,s:xn,h:"5.7.5.7.5.7.5.75",o:"..6...6...6...6.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,null,0,0,12,null,0,null,0,null,0,0,12,null,0,10,0,null,0,0,12,null,0,null,0,null,0,0,12,null,7,10],hookVoice:"supersaw",hooks:{A:[12,null,null,null,null,null,10,null,7,null,null,null,3,null,5,null,7,null,null,null,null,null,5,null,3,null,null,null,2,null,3,null],B:[15,null,null,14,null,null,12,null,null,null,10,null,12,null,null,null,7,null,null,10,null,null,12,null,null,null,14,null,10,null,null,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:.9,arpVoice:"pluck",arp:[0,1,2,3,2,1,0,2]},reef:{name:"BLUE HOUR ROLLERS",key:29,bpm:172,push:.4,lead:.95,gain:1,scale:[0,3,5,7,10],drums:{k:"9.........8.....",s:xn,h:"7.5.6.5.7.5.6.57",p:".......3.2.....3",od:{k:"9.....7...8....."}},snare:"snare",perc:"rim",bassVoice:"reese",bassLen:5,bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,3,null,0,null,null,null,null,null,0,null,null,null,-5,null,null,null,-2,null],hookVoice:"keys",hooks:{A:[14,null,null,null,12,null,null,10,null,null,7,null,null,null,null,null,10,null,null,null,7,null,null,5,null,null,3,null,null,null,null,null],B:[7,null,null,10,null,null,14,null,null,null,null,null,15,null,14,null,10,null,null,7,null,null,12,null,null,null,null,null,null,null,10,null]},chords:[[0,"m9"],[-4,"M9"],[-2,"M"],[-5,"m9"]],pad:1.2,arpVoice:"soft",arp:[2,0,3,1]},dune:{name:"SERPENT ROAD",key:30,bpm:144,lead:1.75,gain:1,scale:[0,1,4,5,7],drums:{k:"9.....7...8.....",s:"........9.......",h:"7.5.7.5.7.5575.5",p:"8..55.6.8.5.6.55",od:{k:"9..9..7...8..9.."}},snare:"clap",perc:"tom",bassVoice:"808",bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,null,null,0,null,null,null,null,null,1,null,null,null,0,null,null,null,4,null],hookVoice:"oud",hooks:{A:[12,null,13,12,null,null,10,null,8,null,7,null,5,4,null,null,5,null,7,null,8,7,5,null,4,null,1,null,0,null,null,null],B:[0,null,4,null,5,null,7,null,8,7,8,null,10,null,8,null,7,null,null,8,7,5,4,null,5,4,1,null,0,null,null,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[0,"5"]],pad:.7,arpVoice:"oud",arp:[0,1,2,1]},frost:{name:"NORTHERN ENGINE",key:30,bpm:138,lead:2.4,gain:1,scale:[0,3,5,7,10],drums:{k:Qn,s:xn,h:"3.5.3.5.3.5.3.5.",o:"..8...8...8...8."},snare:"clap",bassVoice:"saw",bass:[null,null,0,0,null,null,0,0,null,null,0,0,null,null,0,12,null,null,0,0,null,null,0,0,null,null,0,0,null,null,12,0],hookVoice:"supersaw",hooks:{A:[7,null,null,7,null,null,10,null,null,12,null,null,10,null,7,null,8,null,null,8,null,null,7,null,null,5,null,null,3,null,5,null],B:[12,null,null,12,null,null,14,null,null,15,null,null,14,null,12,null,10,null,null,10,null,null,12,null,null,7,null,null,8,null,10,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:1.1,arpVoice:"pluck",arp:[0,2,3,1,2,3,0,3]},candy:{name:"LEVEL SUGAR",key:36,bpm:156,lead:2.7,gain:.9,scale:[0,2,4,7,9],drums:{k:"9...9...9...9.7.",s:xn,h:"6.4.6.4.6.4.6.44",od:{k:"9.9.9.9.9.9.9.9."}},snare:"chipnoise",hat:"chiphat",bassVoice:"pulse",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,7,0,null,12,null,0,null,12,null,0,null,12,null,7,null,12,null],hookVoice:"chip",hooks:{A:[12,null,16,null,19,null,16,null,21,null,19,null,16,14,12,null,14,null,17,null,21,null,17,null,19,null,17,16,14,null,null,null],B:[24,null,23,null,19,null,16,null,21,null,null,19,null,null,16,null,17,null,21,null,24,null,21,null,23,null,21,19,17,null,14,null]},chords:[[0,"M"],[-5,"M"],[-3,"m"],[5,"M"]],arpVoice:"chip",arp:[0,1,2,3],arpMin:0},haunt:{name:"MIDNIGHT MANSION",key:31,bpm:124,swing:.34,lead:1.8,gain:1,scale:[0,3,5,7,11],drums:{k:Qn,s:"....8.......8..4",h:"7.457.457.457.45",p:"..5...5...5...5.",od:{s:"....9..5....9.55"}},snare:"snare",perc:"rim",bassVoice:"upright",bass:[0,null,null,null,7,null,null,null,3,null,null,null,7,null,null,null,0,null,null,null,7,null,null,6,5,null,null,null,7,null,10,null],hookVoice:"brass",hooks:{A:[7,null,null,6,7,null,3,null,null,null,0,null,2,3,null,null,5,null,null,4,5,null,2,null,null,null,-1,null,0,null,null,null],B:[12,null,11,12,null,null,7,null,8,null,7,8,null,null,3,null,5,null,3,5,null,null,2,null,3,null,2,-1,0,null,null,null]},chords:[[0,"m"],[5,"m"],[-5,"7"],[0,"m"]],compVoice:"organ",comp:"..7...7...7..57.",arpVoice:"organ",arp:[3,2,1,2],arpMin:.6},caldera:{name:"MOLTEN THRONE",key:28,bpm:160,lead:1.9,gain:.72,scale:[0,3,5,7,10],drums:{k:"9.7.9.779.7.9.77",s:xn,h:"8...8...8...8...",o:"....3.......3...",od:{k:"9797979797979797"}},snare:"snare",bassVoice:"pick",bass:[0,null,0,0,null,0,null,0,0,null,0,null,0,0,null,0,0,null,0,0,null,0,null,0,0,null,0,null,3,null,1,null],hookVoice:"guitar",hooks:{A:[12,null,null,null,15,null,14,null,12,null,null,null,7,null,null,null,8,null,null,null,10,null,8,null,7,null,null,null,3,null,1,null],B:[0,7,12,7,15,7,12,7,0,7,12,7,14,7,12,7,1,8,13,8,15,8,13,8,3,10,15,10,17,15,14,10]},chords:[[0,"5"],[0,"5"],[-4,"5"],[1,"5"]],compVoice:"chug",comp:"9.69.6.69.6.96.6",arpVoice:null},canopy:{name:"ROOTS OF THE SUN",key:33,bpm:126,lead:1.6,gain:1,scale:[0,3,5,7,10],drums:{k:Qn,s:"............7...",h:"4564456445644564",p:"8..6..7...6.7.5.",o:"..5...5...5...5.",od:{s:xn}},snare:"clap",perc:"tom",perc2:["rim","7..7...7..7.7..."],bassVoice:"round",bass:[0,null,null,0,null,null,0,null,null,null,7,null,null,10,null,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,3,null,null],hookVoice:"marimba",hooks:{A:[12,null,null,10,null,7,null,null,10,null,12,null,null,7,null,null,12,null,null,10,null,14,null,null,12,null,10,null,7,null,5,null],B:[0,null,7,null,12,7,null,10,null,7,null,5,7,null,3,null,0,null,7,null,12,7,null,15,null,14,null,12,10,null,7,null]},chords:[[0,"m"],[0,"m"],[5,"M"],[3,"M"]],pad:.7,arpVoice:"marimba",arp:[0,2,1,3,2]},cloud:{name:"SKY HIGH DRIFT",key:33,bpm:156,lead:2.2,gain:.95,scale:[0,3,5,7,10],drums:{k:Qn,s:xn,h:"..7...7...7...7.",o:"..5...5...5...5.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,10,12],hookVoice:"supersaw",hooks:{A:[12,null,12,null,14,null,15,null,null,null,14,null,12,null,10,null,12,null,null,null,7,null,null,null,10,null,12,null,14,null,15,null],B:[19,null,17,null,15,null,14,null,15,null,17,null,19,null,null,null,22,null,19,null,17,null,15,null,14,null,12,null,14,null,null,null]},chords:[[0,"m"],[-4,"M"],[-2,"M"],[3,"M"]],pad:.8,arpVoice:"pluck",arp:[0,1,2,3,2,1,2,3]},lunar:{name:"LOW ORBIT BOOGIE",key:29,bpm:118,lead:1.9,gain:1,scale:[0,3,5,7,10],drums:{k:Qn,s:xn,h:"5.7.5.7.5.7.5.7.",o:"..8...8...8...8.",p:"...5.....5..5...",od:{k:"9...9...9...9.9."}},snare:"clap",perc:"rim",bassVoice:"round",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,10,0,null,12,null,0,null,12,null,3,null,15,null,5,null,17,null],hookVoice:"keys",hooks:{A:[12,null,null,10,12,null,15,null,null,null,12,null,10,null,7,null,10,null,null,7,null,5,null,3,null,null,5,null,7,null,null,null],B:[15,null,15,null,17,null,15,null,12,null,null,null,10,null,12,null,15,null,15,null,19,null,17,null,15,null,12,null,10,null,null,null]},chords:[[0,"m9"],[5,"M9"],[3,"M9"],[-2,"M"]],compVoice:"stab",comp:"..7..7....7..7..",arpVoice:"soft",arp:[0,2,1,3],arpMin:.3},sakura:{name:"PETAL FREEWAY",key:34,bpm:112,lead:1.8,gain:1,scale:[0,2,4,7,9],drums:{k:"9.....7.9.......",s:xn,h:"6.5.6.5.6.5.6.56",o:"..............6.",od:{k:"9.....7.9.7....."}},snare:"snare",bassVoice:"round",bass:[0,null,null,0,null,null,7,null,12,null,null,7,null,null,5,null,0,null,null,0,null,null,7,null,9,null,null,7,null,5,4,null],hookVoice:"keys",hooks:{A:[16,null,null,14,null,null,12,null,14,null,16,null,19,null,null,null,21,null,null,19,null,null,16,null,14,null,12,null,14,null,null,null],B:[12,null,14,null,16,null,null,19,null,null,16,null,14,null,12,null,9,null,12,null,14,null,null,16,null,null,14,null,12,null,null,null]},chords:[[0,"M9"],[-3,"m9"],[5,"M9"],[7,"7"]],pad:.9,arpVoice:"pluck",arp:[0,2,1,3,2,1],arpMin:.25},rust:{name:"IRON LUNG",key:28,bpm:136,push:.3,lead:1.5,gain:.9,scale:[0,1,3,7,10],drums:{k:"9.....9.9.....7.",s:"....9..5....9...",h:"7.5.7.5.7.5.7.57",p:"...6.......6..6.",od:{k:"9..9..9.9..9..7.",s:"....9..5.5..9.55"}},snare:"snare",perc:"tom",bassVoice:"reese",bassLen:3,bass:[0,null,null,0,null,null,0,null,null,null,1,null,null,null,3,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,null,-5,null],hookVoice:"stab",hooks:{A:[12,null,null,12,null,null,13,null,null,null,12,null,10,null,null,null,7,null,null,7,null,null,8,null,null,null,7,null,3,null,null,null],B:[0,null,12,null,0,null,13,null,0,null,15,null,13,null,12,null,0,null,12,null,0,null,10,null,0,null,8,null,7,null,3,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[-2,"5"]],compVoice:"chug",comp:"9..9..9...9..9..",arpVoice:null},hexcore:{name:"REACTOR HYMN",key:28,bpm:140,lead:1.35,gain:1,scale:[0,3,5,7,10],drums:{k:Qn,s:"....6.......6...",h:"4.4.4.4.4.4.4.44",o:"..9...9...9...9.",p:"...5..5....5..5."},snare:"clap",perc:"rim",bassVoice:"rumble",bass:[null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,1,0],hookVoice:"acid",hooks:{A:[0,null,0,12,null,0,3,null,0,0,null,12,0,null,1,null,0,null,0,12,null,0,3,null,0,7,null,12,10,null,1,null],B:[12,0,null,0,15,null,0,12,null,0,0,null,13,null,0,null,12,0,null,0,15,null,0,18,null,12,0,null,13,null,1,0]},chords:[[0,"m"],[0,"m"],[1,"M"],[0,"m"]],pad:.5,arpVoice:null,compVoice:"stab",comp:"...6..6.....6..."},storm:{name:"EYE OF THE STORM",key:29,bpm:140,lead:1.5,gain:1.05,scale:[0,1,3,7,8],drums:{k:"9.........9.....",s:"........9.......",h:"6.4.6.4.6.4.6.46",p:"......5.......5.",od:{k:"9.....9...9.9...",s:"........9.....5."}},snare:"snare",perc:"rim",bassVoice:"reese",bassLen:2,bass:[0,null,0,0,null,0,null,0,0,null,null,0,12,null,0,null,0,null,0,0,null,1,null,1,0,null,null,0,13,null,12,null],hookVoice:"acid",hooks:{A:[12,null,null,null,13,null,12,null,null,null,8,null,7,null,null,null,12,null,null,null,15,null,13,null,null,null,12,null,8,null,7,null],B:[0,null,12,null,0,12,null,13,0,null,15,null,13,null,12,null,0,null,12,null,0,12,null,8,0,null,7,null,8,null,1,null]},chords:[[0,"m"],[0,"m"],[1,"M"],[-4,"M"]],pad:.6,compVoice:"stab",comp:"9.....9...9.....",arpVoice:null},savanna:{name:"RED SUN STRUT",key:31,bpm:108,swing:.2,lead:1.7,gain:1,scale:[0,3,5,7,10],drums:{k:"9.....9...9.....",s:"....8.......8...",h:"7.5.7557.5.7557.",p:"..6..6.6..6..6.6",o:"......5.......5.",od:{k:"9..9..9...9..9.."}},snare:"clap",perc:"tom",perc2:["rim","7.7..7.7.7..7..."],bassVoice:"round",bass:[0,null,null,0,null,null,7,null,10,null,12,null,10,null,7,null,0,null,null,0,null,null,5,null,7,null,10,null,7,null,3,null],hookVoice:"brass",hooks:{A:[12,null,12,null,15,null,12,null,10,null,7,null,10,null,null,null,12,null,12,null,17,null,15,null,12,null,10,null,12,null,null,null],B:[7,null,10,12,null,10,null,7,null,5,7,null,3,null,0,null,7,null,10,12,null,15,null,17,null,15,12,null,10,null,7,null]},chords:[[0,"m"],[5,"M"],[0,"m"],[-2,"M"]],compVoice:"stab",comp:"..7..7.7..7..7..",arpVoice:"marimba",arp:[0,2,1,3,2,1],arpMin:.2},vapor:{name:"FOOD COURT FOREVER",key:34,bpm:118,lead:1.8,gain:1,scale:[0,2,4,7,9],drums:{k:Qn,s:xn,h:"..7...7...7...7.",o:"..6...6...6...6.",p:"...5......5.....",od:{k:"9...9...9...9.9."}},snare:"clap",perc:"rim",bassVoice:"round",bass:[0,null,12,null,null,12,0,null,10,null,12,null,null,7,9,null,0,null,12,null,null,12,0,null,5,null,7,null,9,null,12,null],hookVoice:"keys",hooks:{A:[16,null,null,14,16,null,19,null,null,null,16,null,14,null,12,null,14,null,null,12,14,null,16,null,null,null,12,null,9,null,null,null],B:[19,null,21,null,19,null,16,null,14,null,16,null,19,null,null,null,21,null,23,null,21,null,19,null,16,null,14,null,12,null,null,null]},chords:[[0,"M9"],[-3,"m9"],[2,"m9"],[7,"7"]],compVoice:"stab",comp:"..7...7..7..7...",pad:.8,arpVoice:"pluck",arp:[0,1,2,3,2,1],arpMin:.3},swamp:{name:"GATOR GAS",key:28,bpm:104,swing:.32,lead:1.6,gain:.95,scale:[0,3,5,7,10],drums:{k:"9.....9.9.......",s:"....9.......9..5",h:"7.57.57.57.57.57",p:"..........6.....",od:{k:"9..9..9.9..9...."}},snare:"snare",perc:"tom",bassVoice:"upright",bass:[0,null,null,0,3,null,5,null,6,null,7,null,null,null,5,null,0,null,null,0,3,null,5,null,7,null,10,null,7,null,5,null],hookVoice:"guitar",hooks:{A:[12,null,null,10,12,null,15,null,12,null,10,null,7,null,null,null,10,null,null,7,10,null,12,null,10,null,7,null,5,null,3,null],B:[0,null,3,null,5,6,7,null,null,null,10,null,7,null,5,null,3,null,5,null,3,null,0,null,-2,null,0,null,null,null,null,null]},chords:[[0,"7"],[5,"7"],[0,"7"],[7,"7"]],compVoice:"chug",comp:"9..9..9.9..9..9.",arpVoice:"organ",arp:[0,1,2,3],arpMin:.6}};var B=null,wl={meridian:{name:"DEAD STAR DRIFT",key:30,bpm:144,riffs:{A:[0,B,B,0,B,B,3,B,0,B,-2,B,0,B,B,7,0,B,B,0,B,B,5,B,3,B,2,B,-2,B,B,B],B:[7,B,7,B,B,5,B,3,B,B,5,B,3,B,2,B,0,B,0,B,B,3,B,2,B,B,-2,B,0,B,B,B],C:[12,B,B,10,B,B,7,B,8,B,7,B,5,B,3,B,5,B,B,3,B,B,2,B,3,B,2,B,0,B,-2,B]},chords:{A:[0,0,-4,-2],B:[0,3,-4,-2],C:[-4,-2,0,0]}},prism:{name:"AURORA SLIP",key:33,bpm:140,riffs:{A:[7,B,B,3,B,B,5,B,B,7,B,B,10,B,7,B,5,B,B,3,B,B,0,B,B,2,B,B,3,B,B,B],B:[0,B,B,7,B,B,12,B,B,10,B,B,7,B,5,B,3,B,B,7,B,B,10,B,B,7,B,B,5,B,2,B],C:[15,B,14,B,12,B,B,7,B,B,10,B,12,B,B,B,14,B,12,B,10,B,B,5,B,B,7,B,3,B,B,B]},chords:{A:[0,-4,3,-2],B:[-4,-2,0,3],C:[5,0,-4,-2]}},blackline:{name:"ZERO LIGHT",key:29,bpm:152,riffs:{A:[0,B,B,B,0,B,0,B,B,B,6,B,5,B,B,B,0,B,B,B,0,B,0,B,B,B,3,B,-1,B,B,B],B:[12,B,0,B,11,B,0,B,7,B,0,B,6,B,5,B,12,B,0,B,11,B,0,B,7,B,0,B,3,B,2,B],C:[0,3,B,0,B,5,B,0,B,6,B,5,B,3,B,B,0,3,B,0,B,7,B,0,B,6,B,5,B,3,2,B]},chords:{A:[0,0,0,-1],B:[0,0,-4,-5],C:[5,5,0,-1]}},...jd},Qd=[0,3,5,7,10],A1={m:[0,3,7,12],M:[0,4,7,12],5:[0,7,12,19],7:[0,4,7,10],m9:[0,3,10,14],M9:[0,4,11,14]},tf=Object.fromEntries(Object.entries(wl).map(([s,t])=>[s,t.name])),R1="AABACCBADUCCBACA",C1="AABACCBADUBBCCAB",ws=4,P1={A:"x...x...x...x...",B:"x...x..x..x.x...",C:"x..x..x...x.x..x"},I1=(s,t)=>s.map(e=>{if(e===null)return null;let i=Math.floor(e/12),n=(e%12+12)%12,r=t.findIndex(a=>a>=n);return r<0&&(r=t.length),r+1<t.length?i*12+t[r+1]:(i+1)*12+t[(r+1)%t.length]}),L1={A:[0,3,6,10,14],B:[0,2,6,8,11,14],C:[0,3,6,8,10,13]},El=class{constructor(t,e,i,n){Object.assign(this,{ctx:t,S:e,intensity:0,od:0,style:"menu",on:!1,beats:[],step:0,nextT:0,tempo:144,speed:0}),this.song=wl.meridian;let r=(u,f)=>{let p=t.createGain();return p.gain.value=u,p.connect(f),p};this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=900,this.filter.Q.value=.6,this.out=r(1,i),this.trim=r(1,this.out),this.filter.connect(this.trim),this.duck=r(1,this.filter),this.L={drums:r(.9,this.filter),perc:r(0,this.filter),bass:r(.6,this.duck),bell:r(0,this.duck),pad:r(.2,this.duck),arp:r(0,this.duck),lead:r(0,this.duck)},this.rev=r(.5,n);for(let u of["bell","pad","lead","arp"])this.L[u].connect(this.rev);this.clap=r(.22,n),this.L.perc.connect(this.clap),this.sub=t.createOscillator(),this.sub.type="sine",this.sub.frequency.value=46,this.saw=t.createOscillator(),this.saw.type="sawtooth",this.saw.frequency.value=46;let a=r(.22,this.bassEnv=r(0,this.drive=xh(t,3.4)));this.sub.connect(this.bassEnv),this.saw.connect(a),this.bassLP=t.createBiquadFilter(),this.bassLP.type="lowpass",this.bassLP.frequency.value=420,this.drive.connect(this.bassLP),this.bassLP.connect(this.L.bass),this.sub.start(),this.saw.start();let o=xh(t,7),l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=3600,this.amp=t.createGain(),this.amp.connect(o),o.connect(l),l.connect(r(.3,this.L.bell));let c=new Float32Array(24),h=new Float32Array(24);for(let u=1;u<24;u++)c[u]=2/(u*Math.PI)*Math.sin(u*Math.PI*.25);this.thin=t.createPeriodicWave(h,c);let d=new Float32Array(9);for(let[u,f]of[[1,1],[2,.7],[3,.45],[4,.35],[6,.2],[8,.16]])d[u]=f;this.organ=t.createPeriodicWave(new Float32Array(9),d)}setSong(t){this.song=wl[t]||wl.meridian}secOf(t,e){return this.boss?Math.floor(t/ws)%2?"B":"C":e[Math.floor(t/ws)%e.length]}hookC(t){return t._c||=[...I1(t.hooks.A.slice(0,16),t.scale||Qd),...t.hooks.B.slice(16)]}get key(){return this.song.key}get scale(){return this.song.scale||Qd}travel(t){let e=this.ctx.currentTime;this.setSong(t),this.step=0,this.nextT=e+.06,this.beats.length=0,this.arrived=!0,this.bassEnv.gain.cancelScheduledValues(e),this.bassEnv.gain.setTargetAtTime(0,e,.02)}start(t,{restart:e=!0}={}){let i=this.ctx.currentTime;this.style=t,(e||!this.on)&&(this.step=0,this.nextT=i+.04,this.beats.length=0,this.arrived=!1),this.on=!0,this.out.gain.cancelScheduledValues(i),this.out.gain.setTargetAtTime(1,i,.02),this.mix(.05)}stop(t=.5){let e=this.ctx.currentTime;this.on=!1,this.filter.frequency.cancelScheduledValues(e),this.filter.frequency.setTargetAtTime(90,e,t*.35),this.out.gain.setTargetAtTime(0,e+t*.5,t*.3),this.bassEnv.gain.cancelScheduledValues(e),this.bassEnv.gain.setTargetAtTime(0,e,.08),this.sub.frequency.setTargetAtTime(20,e,.2)}muffle(t){this.muffled=t,this.mix(.08)}set(t,e,i){this.intensity=t,this.od=e,this.speed=i}mix(t=.25){let e=this.ctx.currentTime,i=this.intensity,n=this.od,r=this.L,a=(h,d)=>h.gain.setTargetAtTime(d,e,t),o=this.style,l=(h,d)=>Math.min(1,Math.max(0,(i-h)/(d-h))),c=18e3;o==="menu"?(a(r.drums,.45),a(r.perc,.5),a(r.bass,.22),a(r.bell,.42),a(r.pad,.3),a(r.arp,.1),a(r.lead,0),c=2100):o==="zen"?(a(r.drums,.4),a(r.perc,.26),a(r.bass,.2),a(r.bell,.16),a(r.pad,.75),a(r.arp,.62),a(r.lead,n*.22),c=3800+n*9e3):this.song.drums?(a(r.drums,.62),a(r.perc,.72+.2*l(0,.5)),a(r.bass,.34+n*.04),a(r.bell,.6+.1*l(0,.5)),a(r.pad,.34+.12*l(.2,.8)),a(r.arp,.3+.3*l(.1,.6)),a(r.lead,.25*l(.5,1)+n*.4),c=11e3+7e3*Math.max(l(0,.4),n)):(a(r.drums,.58+.1*l(0,.4)),a(r.perc,.55+.55*l(.03,.4)+n*.1),a(r.bass,.25+.08*l(.1,.8)+n*.04),a(r.bell,.46+.3*l(0,.35)),a(r.pad,.16+.34*l(.25,.8)+n*.14),a(r.arp,.5*l(.25,.6)+n*.16),a(r.lead,.42*l(.65,1)+n*.5),c=5200+12e3*Math.max(l(0,.3),n)),this.trim.gain.setTargetAtTime(this.song.gain||1,e,.03),this.muffled&&(c=420),a(this.rev,this.muffled?.04:.5),a(this.clap,this.muffled?.02:.22),this.filter.frequency.setTargetAtTime(c,e,t),this.bassLP.frequency.setTargetAtTime(380+500*i+900*n,e,t)}tick(t=.14){if(!this.on)return;let e=this.ctx.currentTime;for(this.nextT<e-.3&&(this.nextT=e+.02),e-(this.lastMix||0)>.1&&(this.lastMix=e,this.mix());this.nextT<e+t;)this.tempo=this.style==="zen"?this.song.drums?this.song.bpm*.86:118:this.song.bpm+(this.style==="menu"?-8:(this.speed*20+this.od*5)*(this.song.push??1)+(this.boss?6:0)),this.song.drums?this.playGenre(this.step,this.nextT):this.play(this.step,this.nextT),this.step++,this.nextT+=15/this.tempo}one(t,e,i,n,{rate:r=1,pan:a=0}={}){let o=this.ctx.createBufferSource(),l=this.ctx.createGain();if(o.buffer=t,o.playbackRate.value=r,l.gain.value=i,o.connect(l),a){let c=this.ctx.createStereoPanner();c.pan.value=a,l.connect(c),c.connect(n)}else l.connect(n);o.start(e)}tone(t,e,i,n,r,a,{cut:o=3e3,q:l=1,det:c=0,att:h=.004,sweep:d=1}={}){let u=this.ctx,f=u.createOscillator(),p=u.createGain(),v=u.createBiquadFilter();typeof t=="string"?f.type=t:f.setPeriodicWave(t),f.frequency.value=jn(e),f.detune.value=c,v.type="lowpass",v.Q.value=l,v.frequency.setValueAtTime(o*d,i),v.frequency.exponentialRampToValueAtTime(Math.max(80,o),i+n*.6),p.gain.setValueAtTime(0,i),p.gain.linearRampToValueAtTime(r,i+h),p.gain.setTargetAtTime(0,i+n*.55,n*.2),f.connect(v),v.connect(p),p.connect(a),f.start(i),f.stop(i+n*1.6)}play(t,e){let{S:i,L:n,song:r}=this,a=this.intensity,o=this.od>.5||this.boss,l=this.style==="menu",c=this.style==="zen",h=t%16,d=Math.floor(t/16),u=l||c?"A":this.secOf(d,R1),f=d%ws,p=15/this.tempo,v=u==="D",m=u==="U",g=v||m?"A":u;if(m){this.build(t,e,f,h,p);return}let _=r.riffs[g],w=r.chords[g][d%4],M=r.key,T=f===ws-1&&h>=8&&!l&&!c&&!o&&!v,E=d%4===3;if(v||c?h%8===0:o?h%4===0||h===14&&d%2:P1[g][h]==="x"&&!T){this.one(c||l||v?i.softkick:i.kick,e,c?.8:.95,n.drums);let C=this.duck.gain;C.cancelScheduledValues(e),C.setValueAtTime(c?.75:.34,e),C.linearRampToValueAtTime(1,e+p*3.1),this.beats.push(e)}f===0&&h===0&&(d>0||this.arrived)&&!c&&this.one(i.crash,e,l?.15:.34,n.drums),(h===4||h===12)&&!v&&this.one(i.clap,e,c?.3:.85,n.perc),T&&this.one(i.snare,e,.3+(h-8)*.07,n.perc,{rate:1+(h-8)*.035}),d%8===7&&h===0&&!l&&!c&&this.one(i.riser,e,.2,n.drums,{rate:1.1*this.tempo/240});let S=h%2?p*.08:0;if((v?h%2===0:h%2===0||a>.25&&(h*7+d)%5<2||o)&&this.one(i.hat,e+S,(h%4===2?.34:.18)*(.85+Math.random()*.3),n.perc,{pan:h%4===1?-.3:.18,rate:.96+Math.random()*.08}),h%4===2&&(a>.15||l)&&this.one(i.openhat,e,c?.08:.22,n.perc,{rate:1.05}),a>.5&&E&&h>=12&&this.one(i.hat,e+p/2,.2,n.perc,{rate:1.1,pan:.35}),!T&&(c||v?h===0||h===10&&!v:L1[g].includes(h)||o&&h%4===2)){let C=h===14&&d%2?12:h===10&&a>.3&&d%4===1?7:0,I=M+w+C,O=jn(I),k=this.bassEnv.gain,R=p*(c?7:2.6);for(let H of[this.sub,this.saw])H.frequency.cancelScheduledValues(e),H.frequency.setTargetAtTime(O,e,h===0?.004:.018);k.cancelScheduledValues(e),k.setTargetAtTime(c?.5:.92,e,.004),k.setTargetAtTime(0,e+R*.6,R*.3)}let L=_[t%32];if(L!==B&&!(l&&d%4===3&&h>8)){let C=2**((M+24+L+12-73)/12);if(n.bell.gain.value>.01&&(this.one(i.bell,e,.62,n.bell,{rate:C,pan:-.06}),this.one(i.bell,e+p*3,.13,n.bell,{rate:C,pan:.5}),a>.45&&f>=ws/2&&this.one(i.bell,e,.2,n.bell,{rate:C*2,pan:.2})),o||a>.7&&!c)for(let I of[-13,0,12])this.tone("sawtooth",M+36+L,e,p*2.4,.15,n.lead,{det:I,cut:2600+a*2500,sweep:2.2,q:3})}if(h===0){let C=[0,5,-5].includes(w)?3:4,I=p*15;for(let[O,k]of[0,C,7,12].entries())for(let R of[-9,8])this.tone("sawtooth",M+24+w+k,e,I,v?.19:.085,n.pad,{det:R+O,cut:c?1300:900+a*900,att:I*.2,q:1.5})}if(a>.28||c||o||l){let C=[0,5,-5].includes(w)?3:4,I=[0,7,12,C+12,7,12,C,19][(t*3+d%2*2)%8];(c?h%2===0:(h*5+d)%8!==3)&&this.tone(c?"triangle":"square",M+36+w+I+(c?12:0),e+S,p*(c?3:1.2),c?.34:.13,n.arp,{cut:900+2600*a+(c?900:0),sweep:2,q:4})}}voice(t,e,i,n,r,a){let o=15/this.tempo,l=n*o,c=this.intensity,h=(d,u,f)=>this.one(this.S[d],i,r*f,a,{rate:2**((e-u)/12)});switch(t){case"supersaw":for(let d of[-16,-6,7,15])this.tone("sawtooth",e,i,l*1.1,r*.2,a,{det:d,cut:2600+c*3500,sweep:1.5,q:.8,att:.01});break;case"pluck":this.tone("sawtooth",e,i,o*1.5,r*.42,a,{cut:700+c*900,sweep:4.5,q:3});break;case"soft":this.tone("triangle",e,i,o*3,r*.5,a,{cut:2600});break;case"keys":this.tone("sine",e,i,o*5,r*.62,a,{cut:6e3}),this.tone("triangle",e+12,i,o*2,r*.2,a,{cut:5e3}),this.tone("sine",e+24,i,o,r*.12,a,{cut:9e3});break;case"chip":this.tone(this.thin,e,i,Math.min(l,o*1.5),r*.5,a,{cut:9e3,q:.3,att:.001});break;case"brass":for(let d of[-8,7])this.tone("sawtooth",e,i,l*.9,r*.36,a,{det:d,cut:1900,sweep:.5,q:1.4,att:.022});this.tone("square",e,i,l*.8,r*.1,a,{cut:1400,att:.02});break;case"organ":this.tone(this.organ,e,i,Math.min(l,o*2),r*.34,a,{cut:4200,q:.4});break;case"stab":for(let d of[-10,9])this.tone("sawtooth",e,i,o*1.4,r*.24,a,{det:d,cut:900,sweep:3,q:3});break;case"acid":this.tone("sawtooth",e,i,o*1.7,r*.42,a,{cut:260+c*700+420*(1+Math.sin(this.step*.11)),sweep:4.2,q:13});break;case"guitar":for(let d of[-5,4])this.tone("sawtooth",e,i,l*1.2,r*.5,this.amp,{det:d,cut:5200,q:.5});break;case"chug":h("chug",40,.5);break;case"oud":h("oud",57,.75);break;case"marimba":h("marimba",69,.85);break}}bassNote(t,e,i,n,r){let a=15/this.tempo,o=this.L.bass,l=n*a;if(t==="808"){let c=jn(e),h=this.bassEnv.gain;for(let d of[this.sub,this.saw])d.frequency.cancelScheduledValues(i),d.frequency.setTargetAtTime(c,i,.012);h.cancelScheduledValues(i),h.setTargetAtTime(r,i,.004),h.setTargetAtTime(0,i+a*2.4,a*1.4);return}if(t==="saw")this.tone("sawtooth",e,i,a*1.1,r*.95,o,{cut:420+this.intensity*500,sweep:3,q:2}),this.tone("sine",e,i,a*1.2,r*.8,o);else if(t==="reese"){for(let c of[-18,17])this.tone("sawtooth",e+12,i,l,r*.5,o,{det:c,cut:360+this.intensity*300,q:1});this.tone("sine",e,i,l,r*1.1,o)}else t==="pulse"?this.tone("triangle",e,i,a*1.6,r*1.5,o,{cut:5e3}):t==="upright"?(this.tone("triangle",e,i,a*3.2,r*1.3,o,{cut:700,sweep:2.5}),this.tone("sine",e,i,a*3,r*.8,o)):t==="pick"?(this.tone("sawtooth",e,i,a*1.1,r*.9,o,{cut:900,sweep:2}),this.tone("sine",e,i,a*1.2,r*.6,o)):t==="round"?(this.tone("sine",e,i,a*2.6,r*1.5,o,{cut:900}),this.tone("triangle",e+12,i,a*1.2,r*.35,o,{cut:800})):t==="rumble"&&(this.tone("sine",e,i,a,r*1.2,o,{cut:300}),this.tone("sawtooth",e,i,a*.9,r*.4,o,{cut:240,q:2}))}playGenre(t,e){let{S:i,L:n,song:r}=this,a=this.intensity,o=this.od>.5||this.boss,l=this.style==="menu",c=this.style==="zen",h=t%16,d=Math.floor(t/16),u=15/this.tempo,f=e+(h%2?u*(r.swing||0):0),p=r.key,v=l||c?"A":this.secOf(d,C1),m=v==="D";if(v==="U"){this.build(t,e,d%ws,h,u,r);return}let g=o&&r.drums.od?{...r.drums,...r.drums.od}:r.drums,_=R=>R&&R[h]!=="."?+R[h]/9:0,w=(R,H)=>{let W=1;for(;W<8&&R[(H+W)%32]===null;)W++;return W},M=d%4===3&&h>=12&&!l&&!c,T=m?0:_(g.k);if(T&&!(c&&h%8)&&(this.one(c||l?i.softkick:i.kick,f,.95*T,n.drums),h%4===0&&this.beats.push(f),T>.8)){let R=this.duck.gain;R.cancelScheduledValues(f),R.setValueAtTime(c?.8:.45,f),R.linearRampToValueAtTime(1,f+u*2.8)}h===0&&d%8===0&&(d||this.arrived)&&!c&&this.one(i.crash,f,l?.12:.32,n.drums);let E=m?0:_(g.s);M&&!m&&(E=Math.max(E,.4+(h-12)*.12)),E&&this.one(i[r.snare],f,E*(c?.35:.85),n.perc),(E=_(g.h)*(m?h%4===2?.7:0:1))&&this.one(i[r.hat||"hat"],f,E*.42*(.88+Math.random()*.24),n.perc,{pan:h%4===1?-.3:.2,rate:.96+Math.random()*.08}),(E=_(g.o))&&!m&&this.one(i.openhat,f,E*.3,n.perc,{rate:1.05}),(E=_(g.p))&&r.perc&&!m&&this.one(i[r.perc],f,E*.62,n.perc,{rate:[1,1.34,.89,1.12][(h*5+d)%4],pan:Math.sin(h*2.1)*.5}),r.perc2&&!m&&(E=_(r.perc2[1]))&&this.one(i[r.perc2[0]],f,E*.36,n.perc,{pan:.35});let[x,S]=r.chords[v==="C"?(d+2)%4:d%4],L=A1[S],C=t%32,I=v==="B"?r.hooks.B:v==="C"?this.hookC(r):r.hooks.A,O=m?h===0?0:null:r.bass[C];if(O!==null&&!(c&&h%4)&&this.bassNote(r.bassVoice,p+x+O,f,r.bassLen||w(r.bass,C),.6),h===0&&(r.pad||c||m))for(let[R,H]of L.entries())for(let W of[-9,8])this.tone("sawtooth",p+24+x+H,f,u*15,.14*(r.pad||.8)*(m?1.6:1),n.pad,{det:W+R,cut:1e3+a*1200,att:u*2.5,q:.9});if(r.comp&&!m&&(E=_(r.comp))&&!(c&&h%4))if(r.compVoice==="chug")this.voice("chug",p+12+x,f,1,E*(l?.5:1),n.pad);else for(let R of L.slice(0,3))this.voice(r.compVoice,p+24+x+R,f,1,E*.62,n.pad);let k=I[C];if(k!==null){let R=p+24+k+(r.key<33?12:0)+(m?12:0),H=w(I,C);if(m){this.voice("soft",R,f,H,.5*r.lead,n.bell),this.voice("soft",R,f+u*6,H,.16*r.lead,n.bell);return}if(this.voice(r.hookVoice,R,f,H,.62*r.lead,n.bell),r.hookVoice!=="guitar"&&this.voice(r.hookVoice,R,f+u*3,Math.min(H,2),.13*r.lead,n.bell),o||a>.7)for(let W of[-12,11])this.tone("sawtooth",R+12,f,u*Math.min(H,3),.11,n.lead,{det:W,cut:2600+a*2500,sweep:2,q:2})}if(r.arpVoice&&(a>(r.arpMin??.08)||c||l)&&!(c&&h%2)){let R=L[r.arp[t%r.arp.length]];this.voice(r.arpVoice,p+36+x+R,f,1,h%4===0?.85:.62,n.arp)}}build(t,e,i,n,r,a=null){let{S:o,L:l}=this,c=this.song.key,h=a?a.chords[0][0]:this.song.chords.A[0];if(i===ws-1&&n>=14)return;i===0&&n===0&&this.one(o.riser,e,.3,l.drums,{rate:.95*this.tempo/240}),n%(i<2?4:2)===0&&(this.one(o.kick,e,.8,l.drums),this.beats.push(e));let d=[4,2,1,1][i],u=i*16+n;if(n%d===0&&this.one(o[a?.snare||"snare"],e,.22+u/64*.6,l.perc,{rate:1+u/64*.25}),n%2===0&&this.tone("sawtooth",c+12+h,e,r*1.2,.2+i*.05,l.bass,{cut:300+u*30,q:3}),n===0)for(let f of[0,7,12])this.tone("sawtooth",c+24+h+f,e,r*15,.06,l.pad,{cut:600+i*900,att:r*6,q:2})}pulse(){let t=this.ctx.currentTime;for(;this.beats.length>1&&this.beats[1]<=t;)this.beats.shift();let e=this.beats[0];return e!==void 0&&e<=t?Math.exp(-(t-e)*7.5):0}};var Es=s=>1+(Math.random()*2-1)*s,ef={whoosh:["chipnoise",1.6,.55],glass:["chiphat",.8,.8],crunch:["chipnoise",.7,.9],riser:["chipnoise",2.2,.35],crash:["chipnoise",.5,.5],bell:["chiphat",1.4,.7]},jr=class{constructor(t=null){this.vol={master:.8,music:.75,sfx:.85},t&&this.build(t)}init(){if(!this.ctx)try{this.build(new AudioContext({latencyHint:"interactive"}))}catch{return}this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume()}get ready(){return!!this.ctx}build(t){this.ctx=t,this.S=Zd(t);let e=(a,o)=>{let l=t.createGain();return l.gain.value=a,l.connect(o),l},i=t.createDynamicsCompressor();i.threshold.value=-8,i.ratio.value=12,i.knee.value=6,i.attack.value=.002,i.release.value=.14,i.connect(t.destination),this.master=e(this.vol.master,i),this.musicBus=e(1,this.master),this.sfxBus=e(1,this.master);let n=t.createConvolver();n.buffer=Jd(t),n.connect(e(.5,this.master)),this.send=n,this.musicSend=e(1,n),this.sfxSend=e(.35,n),this.sfxBus.connect(this.sfxSend),this.music=new El(t,this.S,this.musicBus,this.musicSend),this.eng=e(0,this.sfxBus),this.engF=t.createBiquadFilter(),this.engF.type="lowpass",this.engF.frequency.value=240,this.engF.connect(this.eng),this.engO=[0,7].map(a=>{let o=t.createOscillator();return o.type="sawtooth",o.detune.value=a*2,o.frequency.value=48,o.connect(this.engF),o.start(),o}),this.wind=e(0,this.sfxBus),this.windF=t.createBiquadFilter(),this.windF.type="bandpass",this.windF.Q.value=.7,this.windF.frequency.value=700,this.windF.connect(this.wind);let r=t.createBufferSource();r.buffer=this.S.noise,r.loop=!0,r.connect(this.windF),r.start(),this.last={},this.setVolumes(this.vol)}setVolumes(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master**1.5,e,.03);for(let i of[this.musicBus,this.musicSend])i.gain.setTargetAtTime(this.vol.music**1.5*.8,e,.03);this.sfxBus.gain.setTargetAtTime(this.vol.sfx**1.5,e,.03)}suspend(t){this.paused=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}hit(t,e,{rate:i=1,pan:n=0,when:r=0,cut:a=0}={}){if(!this.ctx)return;let o=this.ctx,l=o.createBufferSource(),c=o.createGain(),h=o.createStereoPanner();if(this.retro&&ef[t]){let[d,u,f]=ef[t];t=d,i*=u,e*=f}if(l.buffer=this.S[t],l.playbackRate.value=i,c.gain.value=e,h.pan.value=n,a){let d=o.createBiquadFilter();d.type="lowpass",d.frequency.value=a,l.connect(d),d.connect(c)}else l.connect(c);c.connect(h),h.connect(this.sfxBus),l.start(o.currentTime+r)}note(t,e,i,{type:n="sine",when:r=0,pan:a=0,to:o=null,det:l=0}={}){if(!this.ctx)return;e*=2,this.retro&&(n=n==="sawtooth"?"square":n==="sine"?"triangle":n,l=0,n==="square"&&(e*=.45));let c=this.ctx,h=c.currentTime+r,d=c.createOscillator(),u=c.createGain(),f=c.createStereoPanner();if(d.type=n,d.detune.value=l,d.frequency.setValueAtTime(jn(t),h),o!==null&&this.retro){let p=Math.max(2,Math.round(i*30));for(let v=1;v<=p;v++)d.frequency.setValueAtTime(jn(t+(o-t)*v/p),h+i*v/p)}else o!==null&&d.frequency.exponentialRampToValueAtTime(jn(o),h+i);u.gain.setValueAtTime(0,h),u.gain.linearRampToValueAtTime(e,h+.004),u.gain.exponentialRampToValueAtTime(6e-4,h+i),f.pan.value=a,d.connect(u),u.connect(f),f.connect(this.sfxBus),d.start(h),d.stop(h+i+.02)}limit(t,e){let i=performance.now();return i-(this.last[t]||0)<e?!0:(this.last[t]=i,!1)}get penta(){return this.music?.scale||[0,3,5,7,10]}get root(){return(this.music?.key||30)+48}duckMusic(t,e,i=.25){let n=this.music.out.gain,r=this.ctx.currentTime;n.cancelScheduledValues(r),n.setTargetAtTime(t,r,.015),n.setTargetAtTime(1,r+e,i)}orb(t,e,i){if(e){[0,7,12,19,24].forEach((o,l)=>this.note(this.root+o,.15,.5,{type:"triangle",when:l*.045,pan:i*.5})),this.hit("glass",.16,{rate:1.3});return}if(this.limit("orb",34))return;let n=t-1,r=n<15?n:10+[0,2,1,3,4,2][n%6],a=this.penta[r%5]+12*Math.floor(r/5);this.note(this.root+a,.2,.22,{pan:i}),this.note(this.root+a+12,.07,.11,{type:"triangle",pan:i}),this.note(this.root+a+24,.02,.05,{type:"square",pan:i})}near(t,e){this.hit("whoosh",.62,{rate:1.15*Es(.08)+t*.05,pan:e*.75}),this.note(this.root+12+this.penta[Math.min(4,t-1)],.13,.28,{type:"triangle",when:.03,pan:e*.3}),this.note(this.root+(t>1?24:19)+(t>1?this.penta[Math.min(4,t-1)]:0),.09,.32,{type:"triangle",when:.085,pan:e*.3})}mult(t,e){if(!t){this.note(this.root-5,.1,.3,{type:"triangle",to:this.root-12});return}let i=this.penta;[0,i[1],i[3],i[4],12,12+i[1],12+i[3]].slice(0,2+Math.min(5,e-1)).forEach((r,a)=>{this.note(this.root+r,.1,.45,{type:"sawtooth",when:a*.035,det:-6}),this.note(this.root+r,.1,.45,{type:"triangle",when:a*.035})}),this.hit("clap",.25,{rate:1.2})}overdrive(t=0){this.hit("impact",1.15),this.hit("crash",.4,{rate:.8}),this.note(62,.24,1,{type:"sine",to:24});for(let[e,i]of[0,7,12,19,24].entries())for(let n of[-14,12])this.note(this.root-12+i,.075,1.1,{type:"sawtooth",det:n,when:e*.012,pan:n/20});this.hit("whoosh",.9,{rate:.5,when:.3}),this.hit("impact",.9,{rate:.7,when:.38}),this.note(this.root-24,.2,1.6,{type:"sawtooth",when:.38,to:this.root-12}),this.duckMusic(.12,.42,.05);for(let e=1;e<=t;e++)this.note(this.root+12+[0,7,12,19,24][e-1],.06,1.2,{type:e>3?"square":"triangle",when:.38+e*.06,pan:(e%2?-1:1)*.4});t>=5&&this.hit("riser",.5,{rate:1.4,when:.4})}blast(t){this.hit("impact",t?1.3:1,{rate:t?.55:.8}),this.hit("crash",t?.6:.35,{rate:.7}),this.hit("crunch",.7,{rate:.6,when:.05}),this.note(this.root-12,.18,.9,{type:"sawtooth",to:this.root-36})}power(t){let e={magnet:[0,4,7,12],double:[0,12,0,12,24],warp:[24,19,12,7,0],barrier:[0,7,12,19],charge:[0,5,7,12,17,19,24]}[t]||[0,12];e.forEach((i,n)=>this.note(this.root+12+i,.11,.35,{type:n%2?"square":"triangle",when:n*.045,pan:(n/e.length-.5)*.8})),this.hit("riser",.25,{rate:2.2}),this.hit("bell",.3,{rate:1.2})}bubble(){this.hit("glass",.9,{rate:.9}),this.hit("impact",.5,{rate:1.6}),[12,7,0].forEach((t,e)=>this.note(this.root+12+t,.1,.3,{type:"triangle",when:e*.05}))}powerEnd(){this.note(this.root+12,.06,.25,{type:"triangle",to:this.root})}odend(){this.note(this.root+12,.14,.6,{type:"sawtooth",to:this.root-24}),this.hit("whoosh",.5,{rate:.55})}ready_(){[0,7,12].forEach((t,e)=>this.note(this.root+12+t,.15,.4,{type:"square",when:e*.07})),this.hit("riser",.28,{rate:2})}smash(t,e){this.limit("smash",40)||(this.hit("crunch",.75,{rate:Es(.12),pan:e}),this.hit("glass",.4,{rate:Es(.2),pan:e}),this.note(this.root-24+this.penta[t%5],.22,.2,{type:"triangle"}))}warn(t,e){if(!this.limit("warn",110))if(t==="mover")this.note(this.root+18,.12,.07,{type:"square",pan:e}),this.note(this.root+24,.12,.07,{type:"square",pan:e,when:.09});else if(t==="popup")for(let i of[0,.07,.14])this.note(this.root-11,.15,.05,{type:"square",pan:e,when:i});else this.note(this.root,.1,.24,{type:"sawtooth",to:this.root+13,pan:e})}jump(){this.hit("whoosh",.24,{rate:1.9*Es(.06)}),this.note(this.root-12,.09,.16,{type:"triangle",to:this.root})}pad(){this.hit("whoosh",.5,{rate:1.6}),[0,7,12].forEach((t,e)=>this.note(this.root+12+t,.09,.14,{type:"square",when:e*.035}))}bossIn(){this.hit("impact",1);for(let t=0;t<4;t++)this.note(this.root+(t%2?6:0),.12,.3,{type:"square",when:t*.32,to:this.root+(t%2?0:6)});this.note(this.root-24,.2,1.4,{type:"sawtooth",to:this.root-12})}strike(){this.hit("crunch",.8,{rate:1.3}),this.hit("impact",.6,{rate:1.4}),this.note(this.root+24,.12,.25,{type:"square",to:this.root+12})}bossDown(){this.hit("impact",1.3,{rate:.6}),this.hit("crash",.7,{rate:.6}),this.hit("crunch",1,{rate:.5,when:.1}),this.best()}land(){this.hit("softkick",.35,{rate:1.5})}slide(){this.hit("whoosh",.34,{rate:.95*Es(.06),cut:2600})}lane(t){this.limit("lane",60)||this.hit("whoosh",.13,{rate:2.3*Es(.08),pan:t*.35})}scrape(t){this.hit("crunch",.3,{rate:1.7*Es(.1),pan:t})}collide(){this.hit("impact",.85,{rate:1.25}),this.hit("crunch",.85,{rate:.75}),this.hit("glass",.4,{rate:.7}),this.duckMusic(.2,.35,.3)}death(){this.hit("impact",1.3,{rate:.8}),this.hit("crunch",1,{rate:.5}),this.hit("glass",.6,{rate:.5,when:.05}),this.note(50,.2,1.4,{type:"sawtooth",to:22}),this.music.stop(.9)}ghost(){this.note(this.root-12,.07,.4,{type:"sine",to:this.root-17})}shield(){[0,5,12].forEach((t,e)=>this.note(this.root+t,.1,.4,{when:e*.06,type:"triangle"}))}perfect(){let t=this.penta;[12,12+t[1],12+t[3],24,24+t[1]].forEach((e,i)=>this.note(this.root+e,.1,.5,{type:"triangle",when:i*.05,pan:(i-2)*.25})),this.hit("crash",.14,{rate:1.5})}approach(){this.hit("riser",.5,{rate:1.15}),this.note(this.root-12,.05,.9,{type:"sawtooth",to:this.root+7})}portal(){this.hit("impact",.9),this.hit("whoosh",.8,{rate:.6}),this.hit("glass",.2,{rate:1.5}),this.note(80,.1,.5,{to:36})}sector(){this.hit("impact",.6,{rate:1.1}),this.hit("riser",.3,{rate:1.6}),[0,12,19].forEach(t=>this.note(this.root+t,.09,.9,{type:"sawtooth"}))}best(){[0,7,12,16,19,24,28,31].forEach((t,e)=>this.note(this.root+t,.11,.8,{type:"triangle",when:e*.06,pan:Math.sin(e)*.5})),this.hit("crash",.35)}tick(t){this.note(this.root+(t?12:24),.12,.12,{type:"square"})}unlock(){[0,4,7,12,16].forEach((t,e)=>this.note(this.root+12+t,.09,.6,{type:"triangle",when:e*.07}))}hover(){this.limit("hover",35)||this.note(this.root+12,.035,.05,{type:"triangle"})}click(){this.hit("bell",.16,{rate:1.5}),this.hit("softkick",.3,{rate:1.8})}back(){this.hit("bell",.12,{rate:1})}launch(){this.hit("impact",.8),this.hit("whoosh",.7,{rate:.7}),this.hit("crash",.3)}update({running:t,speed:e,od:i,intensity:n}){if(!this.ctx)return;this.music.set(n,i,e),this.music.tick();let r=this.ctx.currentTime,a=t?1:0;this.eng.gain.setTargetAtTime(a*(.05+i*.03),r,.1),this.engF.frequency.setTargetAtTime(170+e*340+i*600,r,.1);for(let o of this.engO)o.frequency.setTargetAtTime(40+e*42+i*26,r,.1);this.wind.gain.setTargetAtTime(a*(.012+e*.05+i*.05),r,.12),this.windF.frequency.setTargetAtTime(500+e*1500+i*1400,r,.12)}};var Vt=s=>Math.floor(s).toLocaleString("en-US"),nf=20,D1=s=>{let t=(180+s*9+.9)*Math.PI/180,e=t+7.2*Math.PI/180,i=n=>`${(60+50*Math.cos(n)).toFixed(2)} ${(60+50*Math.sin(n)).toFixed(2)}`;return`<path d="M${i(t)}A50 50 0 0 1 ${i(e)}"/>`},N1={magnet:"MAGNET",double:"x2 SCORE",warp:"WARP",barrier:"BARRIER"},Tl=class{constructor(t){t.innerHTML=`
      <div class="h-tl"><div class="lab">SCORE</div><div class="h-score" data-h="score">0</div>
        <div class="h-best"><i data-h="bestbar"></i></div><div class="h-bestt" data-h="best"></div></div>
      <div class="h-tr"><div class="lab" data-h="sector">WORLD 1</div><div class="h-dist"><b data-h="dist">0</b><span>M</span></div></div>
      <div class="h-time" data-h="time"></div>
      <div class="h-bl"><div class="h-speed"><b data-h="speed">0</b><span>KM/H</span></div><div class="h-sbar"><i data-h="sbar"></i></div></div>
      <div class="h-br" data-h="cbox"><div class="h-mult" data-h="mult">x1</div><div class="h-combo"><b data-h="combo">0</b> COMBO</div>
        <div class="h-cbar"><i data-h="cbar"></i></div><div class="h-nbar"><i data-h="nbar"></i></div></div>
      <div class="h-od" data-h="od"><div class="h-pws" data-h="pws"></div>
        <div class="h-dial"><svg viewBox="0 0 120 62"><path class="h-spin" d="M21 60A39 39 0 0 1 99 60"/><path class="h-spin2" d="M27 60A33 33 0 0 1 93 60"/><g class="h-segs">${Array.from({length:nf},(e,i)=>D1(i)).join("")}</g></svg>
          <b data-h="odv">0</b><span data-h="odl">OVERDRIVE</span></div>
        <div class="h-side"><span class="h-shield" data-h="shield"></span></div></div>
      <div class="h-gate" data-h="gate"><div></div><div></div></div><div class="h-hint" data-h="hint"></div><div class="h-banner" data-h="banner"></div><div class="h-bossbar" data-h="bossbar"><b data-h="bossname"></b><i><s data-h="bosshp"></s></i></div><div class="h-pops" data-h="pops"></div><div class="h-toasts" data-h="toasts"></div><div class="h-frame"></div>`,this.root=t,this.e={},this.c={},t.querySelectorAll("[data-h]").forEach(e=>{this.e[e.dataset.h]=e}),this.segs=[...t.querySelectorAll(".h-segs path")],this.chips={},this.shown=0}txt(t,e){this.c[t]!==e&&(this.c[t]=e,this.e[t].textContent=e)}bar(t,e){e=Math.round(Math.max(0,Math.min(1,e))*400)/400,this.c["b"+t]!==e&&(this.c["b"+t]=e,this.e[t].style.transform=`scaleX(${e})`)}cls(t,e,i){let n=e+(t.dataset.h||"root");this.c[n]!==i&&(this.c[n]=i,t.classList.toggle(e,i))}reset(t,e){this.best=e,this.shown=0,this.e.pops.innerHTML="",this.e.banner.className="h-banner",this.e.banner.innerHTML="",this.hint(null),this.gate(null),this.e.time.style.display=t.mode.limit?"":"none",this.e.pws.innerHTML="",this.chips={},this.txt("best",e?`BEST ${Vt(e)}`:"SET A RECORD"),this.cls(this.root,"zen",!!t.mode.zen),this.cls(this.root,"record",!1)}update(t,e){this.shown+=(t.score-this.shown)*(1-Math.exp(-e*14)),t.score-this.shown<2&&(this.shown=t.score);{let c=String(Math.floor(this.shown)),h=Math.max(0,8-c.length);this.c.score!==c&&(this.c.score=c,this.e.score.innerHTML=`<i>${"0".repeat(h)}</i>${c}`)}this.bar("bestbar",this.best?t.score/this.best:1);{let c=t.boss;if(this.cls(this.e.bossbar,"on",!!c&&!c.down),c){this.txt("bossname",`${c.name}   ${c.hp} HITS LEFT`);let h=`${c.hp/c.max*100}%`;this.c.bw!==h&&(this.c.bw=h,this.e.bosshp.style.width=h)}}this.txt("dist",Vt(t.dist)),this.txt("sector",t.mode.length?`${Ce[t.world].name}  ${Math.min(99,Math.floor(t.dist/t.mode.length*100))}%`:Ce[t.world].name),this.txt("speed",String(Math.round(as(t.speed)/3)*3)),this.bar("sbar",(as(t.speed)-250)/1100),this.txt("mult",`x${t.multTotal}`),this.txt("combo",String(t.combo));let i=t.mult,n=ns[i-1],r=ns[i];this.bar("nbar",r?(t.combo-n)/(r-n):1),this.bar("cbar",t.od>0?1:t.combo?t.comboT/hr:0),this.cls(this.e.cbox,"off",t.combo===0),this.cls(this.e.cbox,"low",t.combo>0&&t.od<=0&&t.comboT<1.3),this.c.tier!==i&&(this.c.tier=i,this.e.cbox.style.setProperty("--t",(i-1)/7));let a=t.od>0,o=a?t.od/Hi.time:t.energy/100,l=Math.ceil(o*nf-.001);this.c.seg!==l&&(this.c.seg=l,this.segs.forEach((c,h)=>c.classList.toggle("on",h<l))),this.cls(this.root,"od",a),this.cls(this.e.od,"ready",!a&&t.energy>=100),this.cls(this.e.od,"ending",a&&t.od<1.5),this.txt("odl",a?`LV${(t.odTier||0)+1} OVERDRIVE`:t.energy>=100?"PRESS E":"ENERGY"),this.txt("odv",a?t.od.toFixed(1):String(Math.floor(t.energy))),this.powers(t),this.txt("shield",t.mode.shield?t.shield?"SHIELD UP":t.mode.regen?`SHIELD ${Math.floor(t.shieldT/t.mode.regen*100)}%`:"SHIELD LOST":""),this.cls(this.e.shield,"down",!!t.mode.shield&&!t.shield),t.mode.limit&&(this.txt("time",t.timeLeft.toFixed(t.timeLeft<10?1:0)),this.cls(this.e.time,"low",t.timeLeft<10))}powers(t){let e=Object.keys(t.pw).filter(n=>t.pw[n]>0);t.bubble&&e.push("barrier");let i=this.e.pws;for(let n in this.chips)if(!e.includes(n)){let r=this.chips[n].el;r.classList.add("gone"),setTimeout(()=>r.remove(),250),delete this.chips[n]}for(let n of e){if(!this.chips[n]){let o=document.createElement("div");o.className="chip",o.style.setProperty("--c",oi[n].tint),o.innerHTML=`<b>${N1[n]}</b><i><s></s></i>`,i.append(o),this.chips[n]={el:o,bar:o.querySelector("s"),v:-1}}let r=this.chips[n],a=n==="barrier"?1:Math.round(t.pw[n]/oi[n].time*200)/200;r.v!==a&&(r.v=a,r.bar.style.transform=`scaleX(${a})`,r.el.classList.toggle("low",n!=="barrier"&&t.pw[n]<1.8))}}bump(t){let e=this.e[t];e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}pop(t,e,i,n,r="",a=""){let o=this.e.pops;for(;o.childElementCount>5;)o.firstChild.remove();let l=document.createElement("div");l.className=`pop ${r}`,l.style.left=`${i}px`,l.style.top=`${n}px`,a&&l.style.setProperty("--c",a),l.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,l.addEventListener("animationend",()=>l.remove()),o.append(l)}gate(t,e){let i=this.e.gate,n=t?t[0].id+t[1].id:"";this.c.gate!==n&&(this.c.gate=n,t&&t.forEach((r,a)=>{i.children[a].style.setProperty("--c",r.tint),i.children[a].innerHTML=`<b>${r.name}</b><span>${r.genre}</span>`}),i.classList.toggle("show",!!t)),t&&this.c.gside!==e&&(this.c.gside=e,i.children[0].classList.toggle("on",e===0),i.children[1].classList.toggle("on",e===1))}struck(){let t=this.e.bossbar;t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit")}bannerOn(){return performance.now()<this.bannerT}banner(t,e,i="",n=""){this.bannerT=performance.now()+1050;let r=this.e.banner;r.style.setProperty("--c",n||"#fff"),r.className="h-banner",r.offsetWidth,r.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,r.className=`h-banner show ${i}`}toast(t,e){let i=document.createElement("div");i.className="toast",i.innerHTML=`<b>${t}</b><span>${e}</span>`,i.addEventListener("animationend",()=>i.remove());let n=this.e.toasts;for(;n.childElementCount>2;)n.firstChild.remove();n.append(i)}hint(t){let e=t?t.key+t.text:"";this.c.hint!==e&&(this.c.hint=e,this.e.hint.innerHTML=t?`${t.key.split(" ").map(i=>`<kbd>${i}</kbd>`).join("")}<span>${t.text}</span>`:"",this.e.hint.classList.toggle("show",!!t))}};var O1=[...Ll,"levels"],sf={easy:"#46ff9c",medium:"#ffd45c",hard:"#ff3b5c"},U1={O:"M19 7H53V60L41 73H7V20Z",V:"M5 0L30 71L55 0",E:"M56 7H7V73H56M9 40H46",R:"M7 80V7H42L53 18V35L44 45H9M33 45L54 80",D:"M7 7H39L53 21V59L39 73H7Z",I:"M7 0V80"};function F1(){let s=0,t="";return[..."OVERDRIVE"].forEach((e,i)=>{let n=e==="I"?14:60;t+=`<path d="${U1[e]}" transform="translate(${s} 0)" stroke="url(#${i<4?"lg1":"lg2"})"/>`,s+=n+13}),`<svg class="logo" viewBox="-70 -6 690 92" role="img" aria-label="OVERDRIVE"><defs>
    <linearGradient id="lg1" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#7defff"/></linearGradient>
    <linearGradient id="lg2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset="0" stop-color="#ff8fcf"/><stop offset=".5" stop-color="#ff2f9a"/><stop offset="1" stop-color="#8a3dff"/></linearGradient>
    <mask id="cut" maskUnits="userSpaceOnUse" x="-80" y="-10" width="760" height="110"><rect x="-80" y="-10" width="760" height="110" fill="#fff"/><g fill="#000"><rect class="slit" x="-80" y="52" width="760" height="3.4"/><rect x="-80" y="61" width="760" height="2.2"/></g></mask></defs>
    <g transform="skewX(-14)" mask="url(#cut)"><g fill="none" stroke-width="14" stroke-linejoin="miter">${t}</g></g>
    <g transform="skewX(-14)" class="dash"><rect x="-52" y="18" width="46" height="5" fill="#19e3ff"/><rect x="-30" y="32" width="26" height="5" fill="#fff"/><rect x="-62" y="67" width="54" height="5" fill="#ff2f9a"/></g></svg>`}var B1=[["GRAPHICS",[["quality","Quality","pick",Object.keys(Jr).map(s=>[s,Jr[s].name])],["dynamic","Adaptive resolution","bool"],["bloom","Bloom",0,1],["blur","Motion blur",0,1],["fov","Field of view",55,95],["fullscreen","Fullscreen","bool"],["fps","Show frame rate","bool"]]],["COMFORT",[["shake","Camera shake",0,1],["flash","Screen flashes",0,1]]],["RETRO",[["crt","CRT scanlines","bool"],["retro","Chiptune sound effects","bool"]]],["AUDIO",[["master","Master",0,1],["music","Music",0,1],["sfx","Effects",0,1]]],["CONTROLS",[["mouse","Mouse steering","bool"],["sens","Mouse sensitivity",.4,2],["rumble","Controller vibration","bool"]]]],k1=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,z1=s=>s>=3600?`${(s/3600).toFixed(1)} h`:`${Math.floor(s/60)} min`,Al=class{constructor(t,e){this.root=t,this.api=e,this.screen=null,this.cat="paint",this.stab="records",t.addEventListener("click",i=>{let n=i.target.closest("[data-act]");n&&this.act(n.dataset.act,n.dataset.v,n)}),t.addEventListener("mouseover",i=>{let n=i.target.closest(".nav");n&&n!==this.sel&&this.select(n)}),t.addEventListener("input",i=>{i.target.dataset.set&&this.slider(i.target)})}get d(){return this.api.save.data}show(t,e){this.screen=t,this.data=e,this.root.dataset.screen=t||"",this.root.innerHTML=t?`<div class="screen s-${t}">${this[t](e)}</div>`:"",this.sel=null;let i=this.root.querySelector(".nav.first")||this.root.querySelector(".nav");i&&(this.select(i,!0),i.scrollIntoView({block:"nearest"}))}refresh(t){let e=this.sel?.dataset,i=this.root.querySelector(".scroll")?.scrollTop;this.show(this.screen,this.data),this.root.firstChild?.classList.add("still");let n=this.root.querySelector(".scroll");if(n&&i&&(n.scrollTop=i),e&&t!==!1){let r=[...this.root.querySelectorAll(".nav")].find(a=>a.dataset.act===e.act&&a.dataset.v===e.v&&a.dataset.set===e.set);r&&this.select(r,!0)}}select(t,e){this.sel&&this.sel.classList.remove("sel"),this.sel=t,t.classList.add("sel"),e||this.api.audio.hover()}key(t){if(!this.screen)return!1;let e={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]}[t];if(e&&this.sel){if(e[0]&&this.sel.matches("input")){let l=this.sel;return l.value=+l.value+e[0]*(l.max-l.min)*.05,this.slider(l),!0}let i=this.sel.getBoundingClientRect(),n=i.x+i.width/2,r=i.y+i.height/2,a=null,o=1e9;for(let l of this.root.querySelectorAll(".nav")){if(l===this.sel)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-n,d=c.y+c.height/2-r,u=h*e[0]+d*e[1],f=Math.abs(h*e[1])+Math.abs(d*e[0]);u>4&&u+f*(e[0]?4:.6)<o&&(!e[0]||f<40)&&(o=u+f*(e[0]?4:.6),a=l)}return a&&(this.select(a),a.scrollIntoView({block:"nearest"})),!0}return(t==="Enter"||t==="Space"||t==="NumpadEnter")&&this.sel?(this.screen==="over"&&performance.now()-this.shownAt<200||this.sel.matches("input")||this.sel.click(),!0):!1}act(t,e,i){let n=this.api,r=n.audio;if(t!=="play"&&t!=="resume"&&t!=="restart"&&(t==="back"||t==="menu"?r.back():r.click()),t==="mode"){if(this.d.mode===e){n.play();return}this.d.mode=e,n.save.write(),this.refresh()}else if(t==="cat")this.cat=e,n.prog.markSeen(e),n.save.write(),this.refresh(),n.preview(e);else if(t==="equip")n.prog.has(this.cat,e)?(this.d.equipped[this.cat]=e,n.save.write(),n.equip(this.cat),this.refresh()):(i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny"));else if(t==="diff")this.d.levelDiff=e,n.save.write(),this.refresh();else if(t==="deny"||t==="buy"&&!n.buy(e))i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny");else if(t!=="buy")if(t==="stab")this.stab=e,this.refresh();else if(t==="toggle")this.d.settings[e]=!this.d.settings[e],n.settings(e),this.refresh();else if(t==="pick"){let[a,o]=e.split(":");this.d.settings[a]=o,n.settings(a),this.refresh()}else t==="wipe"?i.dataset.arm?(n.save.reset(),n.equip(),this.refresh()):(i.dataset.arm=1,i.textContent="PRESS AGAIN TO ERASE EVERYTHING"):n[t]?.(e)}slider(t){let e=t.dataset.set;this.d.settings[e]=+t.value,t.style.setProperty("--p",(t.value-t.min)/(t.max-t.min)),t.nextElementSibling.textContent=this.val(e,+t.value),this.api.settings(e)}val(t,e){return t==="fov"?`${Math.round(e)}\xB0`:`${Math.round(e*100)}%`}menu(){let{prog:t}=this.api,e=this.d.mode,i=this.d.levelDiff||"medium",n=t.bestFor(rs(e,i)),r=this.api.dailyInfo(),a=t.newCount,o=t.next({...this.d.totals,dist:0,score:0,time:0,near:0,perfect:0,overdrives:0,orbs:0,cleanDist:0,mode:""}),l=e==="levels",c=l?`${Re.length} fixed courses, each wilder than the last. Three stars on every difficulty.`:e==="daily"?`Today: <em>${r.name}</em>. ${r.desc}.`:ss.includes(e)?ea({...Ji[e]},i).tag:Ji[e].tag,h=l||ss.includes(e),d={easy:"Slower, roomier, three shields that recharge",medium:"As designed",hard:`Faster and denser, no shield. ${Math.round(cr.hard.flux*100-100)}% more FLUX`},u={classic:"CLASSIC",time:"TIME ATTACK",zen:"ZEN",daily:"DAILY",levels:"LEVELS"};return`<div class="col"><div class="brand">${F1()}</div>
      <button class="nav first play" data-act="play"><b>PLAY</b><span>${l?"LEVELS":Ji[e].name}</span></button>
      <div class="modes">${O1.map(f=>`<button class="nav mode ${f===e?"on":""}" data-act="mode" data-v="${f}">${u[f]}</button>`).join("")}</div>
      <div class="diffs ${h?"":"off"}">${h?bn.map(f=>`<button class="nav dif ${f===i?"on":""}" data-act="diff" data-v="${f}" style="--c:${sf[f]}">${Gi[f].name}</button>`).join("")+`<span>${l?Gi[i].tag:`${d[i]}.`}</span>`:`<span>${e==="daily"?"The Daily is the same for everyone: no difficulty to pick":"Zen has no difficulty: nothing can stop you"}</span>`}</div>
      <div class="mtag">${c}<br><span>${l?`${t.levelsDone()} of ${Re.length} finished, ${t.starCount()} of ${Re.length*9} stars`:n.score?`${e==="daily"?"Best today":"Your best"} <b>${Vt(n.score)}</b> at ${Vt(n.dist)} m`:"No score yet. Set the first one."}</span></div>
      <nav class="links"><button class="nav" data-act="garage">GARAGE${a?`<i>${a} NEW</i>`:""}</button><button class="nav" data-act="upgrades">UPGRADES<i class="fx">${Vt(this.d.flux||0)} FLUX</i></button><button class="nav" data-act="stats">STATISTICS</button><button class="nav" data-act="settingsOpen">SETTINGS</button><button class="nav" data-act="quit">QUIT</button></nav></div>
      <div class="keys"><span><kbd>A</kbd><kbd>D</kbd> move</span><span><kbd>SPACE</kbd> jump</span><span><kbd>SHIFT</kbd> or <kbd>S</kbd> slide</span><span><kbd>E</kbd> OVERDRIVE</span><span>Controllers work too</span></div>
      ${o?`<div class="target"><div class="lab">NEXT TARGET</div><b>${o.a.name}</b><span>${o.a.desc}${this.reward(o.a)}</span></div>`:""}`}reward(t){return t.reward?`<em>Unlocks ${Ti[t.reward[0]].items[t.reward[1]][0]} ${Ti[t.reward[0]].name.toLowerCase()}</em>`:""}garage(){let{prog:t}=this.api,e=this.cat,i=this.d.equipped[e];return`<div class="col wide"><h1>GARAGE</h1>
      <div class="tabs">${Object.entries(Ti).map(([n,r])=>{let a=Object.keys(r.items).some(o=>t.isNew(n,o));return`<button class="nav tab ${n===e?"on":""}" data-act="cat" data-v="${n}">${r.name}${a?"<i></i>":""}</button>`}).join("")}</div>
      <div class="items ${e==="env"||e==="paint"?"many":""} ${e==="paint"?"paints":""}">${Object.entries(Ti[e].items).map(([n,[r,a]])=>{let o=t.has(e,n),l=mr(e,n),c=e==="paint"?`<i class="sw" style="--h:${Mn[n][2]};--s:${Mn[n][3]};--t:${Mn[n][4]}"></i>`:"";return`<button class="nav item ${n===i?"on first":""} ${o?"":"locked"}" data-act="equip" data-v="${n}">${c}<b>${r}</b><span>${o?a:l?`Locked: ${l.desc.toLowerCase()}`:"Locked: reach it through a portal"}</span><u>${n===i?"EQUIPPED":o?"EQUIP":"LOCKED"}</u></button>`}).join("")}</div>
      ${e==="od"?(()=>{let n=this.d.up.core|0;return`<p class="note">Your OVERDRIVE is <b>LV${n+1} ${Bn[n].name}</b>. ${n<5?`Next, LV${n+2} ${Bn[n+1].name}: ${Bn[n+1].adds.toLowerCase()}. Level it up with OVERDRIVE CORE in Upgrades.`:"Maximum level."}</p>`})():""}
      ${e==="env"?`<p class="note">Runs start here; portals take you onward. Now playing: ${tf[i]} (${Ce[i].genre.toLowerCase()})</p>`:""}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>
      <div class="livecam"><i></i>LIVE <b>SHOWROOM</b><span>${Mn[this.d.equipped.paint]?.[0]||"STOCK"} PAINT  /  ${Ti.trail.items[this.d.equipped.trail][0]} TRAIL  /  OVERDRIVE LV${(this.d.up.core|0)+1}</span></div>`}stats(){let t=this.d.totals,e=this.stab==="records",i=os.filter(a=>this.d.ach[a.id]).length,n=(a,o)=>`<div><dt>${a}</dt><dd>${o}</dd></div>`,r=e?`<table><thead><tr><th>MODE</th><th>SCORE</th><th>DISTANCE</th><th>COMBO</th><th>TOP SPEED</th></tr></thead><tbody>${Ll.flatMap(a=>ss.includes(a)?bn.map(o=>[a,o]):[[a,null]]).map(([a,o])=>{let l=this.d.best[rs(a,o)];return`<tr><th>${Ji[a].name}${o?` <small style="color:${sf[o]}">${Gi[o].name}</small>`:""}</th>${l?`<td>${Vt(l.score)}</td><td>${Vt(l.dist)} m</td><td>${Vt(l.combo)}</td><td>${Vt(l.speed)} km/h</td>`:'<td colspan="4" class="dim">Not raced yet</td>'}</tr>`}).join("")}</tbody></table>
      <dl>${n("Runs",Vt(t.runs))}${n("Time raced",z1(t.time))}${n("Distance",`${(t.dist/1e3).toFixed(1)} km`)}${n("Energy collected",Vt(t.orbs))}${n("Prisms",Vt(t.prisms))}${n("Near misses",Vt(t.near))}${n("Perfect sequences",Vt(t.perfect))}${n("OVERDRIVES",Vt(t.overdrives))}${n("Hazards smashed",Vt(t.smashes))}${n("Best smash chain",Vt(t.bestSmash))}${n("Highest combo",Vt(t.maxCombo))}${n("Daily courses",Vt(Object.keys(this.d.daily).length))}</dl>`:`<div class="ach">${os.map(a=>`<div class="${this.d.ach[a.id]?"got":""}"><b>${a.name}</b><span>${a.desc}${this.reward(a)}</span></div>`).join("")}</div>`;return`<div class="col xwide"><h1>STATISTICS</h1><div class="tabs"><button class="nav tab ${e?"on first":""}" data-act="stab" data-v="records">RECORDS</button><button class="nav tab ${e?"":"on first"}" data-act="stab" data-v="ach">ACHIEVEMENTS ${i}/${os.length}</button></div>
      <div class="scroll">${r}</div><button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}settings(){let t=this.d.settings;return`<div class="col xwide"><h1>SETTINGS</h1><div class="scroll sets">${B1.map(([e,i])=>`<section><h2>${e}</h2>${i.map(([n,r,a,o])=>`<div class="set"><label>${r}</label>${a==="bool"?`<button class="nav tog ${t[n]?"on":""}" data-act="toggle" data-v="${n}" role="switch" aria-checked="${!!t[n]}">${t[n]?"ON":"OFF"}</button>`:a==="pick"?`<div class="picks">${o.map(([l,c])=>`<button class="nav pick ${t[n]===l?"on":""}" data-act="pick" data-v="${n}:${l}">${c}</button>`).join("")}</div>`:`<input class="nav" type="range" tabindex="-1" aria-label="${r}" data-set="${n}" min="${a}" max="${o}" step="0.01" value="${t[n]}" style="--p:${(t[n]-a)/(o-a)}"><output>${this.val(n,t[n])}</output>`}</div>`).join("")}</section>`).join("")}
      <section><h2>DATA</h2><div class="set"><label>Scores, unlocks and statistics</label><button class="nav pick" data-act="wipe">ERASE PROGRESS</button></div></section></div>
      <button class="nav back first" data-act="back">BACK<kbd>ESC</kbd></button></div>`}pause(){return`<div class="center"><h1>PAUSED</h1><button class="nav first big" data-act="resume">RESUME</button><button class="nav big" data-act="restart">RESTART<kbd>R</kbd></button><button class="nav big" data-act="settingsOpen">SETTINGS</button>${this.data?.zen?'<button class="nav big" data-act="finish">FINISH RUN</button>':""}<button class="nav big" data-act="menu">MAIN MENU</button></div>`}levels(){let{prog:t}=this.api,e=this.d.levelDiff||"medium",i=Re.map((r,a)=>({...r,i:a,open:t.levelOpen(a),r:this.d.levels[a]?.[e]})),n=this.lastLevel??Math.max(0,...i.filter(r=>r.open).map(r=>r.i));return`<div class="col xwide"><h1>LEVELS</h1>
      <div class="tabs">${bn.map(r=>`<button class="nav tab ${r===e?"on":""}" data-act="diff" data-v="${r}">${Gi[r].name}</button>`).join("")}<span class="startot">${t.starCount()} / ${Re.length*9} <s>&#9733;</s></span></div>
      <p class="note">${Gi[e].tag} Stars: finish, collect 70% of the energy, take no hits.</p>
      <div class="scroll lvscroll">${[0,12,24].filter(r=>r<Re.length).map(r=>`<h2 class="circ">CIRCUIT ${["I","II","III"][r/12]}</h2><div class="levels">${i.slice(r,r+12).map(a=>{let o=Ce[a.world],l=a.r?.stars||[0,0,0];return`<button class="nav lvl ${a.open?"":"locked"} ${a.i===n?"first":""}" data-act="${a.open?"playLevel":"deny"}" data-v="${a.i}" style="--c:${o.tint}"><em>${a.i+1}</em><b>${a.name}</b><span>${a.open?`${o.name}  /  ${o.genre}`:"Finish the previous level"}</span><i>${l.map(c=>`<s class="${c?"on":""}">&#9733;</s>`).join("")}</i><u>${a.r?.score?Vt(a.r.score):`${Vt(a.len)} m`}</u></button>`}).join("")}</div>`).join("")}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}upgrades(){let t=this.d,e=t.flux||0;return`<div class="col wide"><h1>UPGRADES</h1><div class="flux">FLUX <b>${Vt(e)}</b></div>
      <div class="items ups">${Nh.map((i,n)=>{let r=t.up[i.id]|0,a=r>=5,o=ia[r];return`<button class="nav item ${n?"":"first"} ${a?"on":e<o?"locked":""}" data-act="buy" data-v="${i.id}"><b>${i.name}</b><span>${a?i.show(r):`${i.show(r)}  >  ${i.show(r+1)}`}${i.next&&!a?`<em>Next: ${i.next(r)}</em>`:""}</span><i>${[0,1,2,3,4].map(l=>`<s class="${l<r?"on":""}"></s>`).join("")}</i><u>${a?"MAX":`${Vt(o)} FLUX`}</u></button>`}).join("")}</div>
      <p class="note">Every run earns FLUX; new level stars earn a bonus. Upgrades apply everywhere except the Daily Challenge, which stays the same for everyone.</p>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}over({run:t,res:e,unlocked:i,next:n,cause:r,flux:a=0,level:o=null}){let l=(v,m)=>`<div><dt>${v}</dt><dd>${m}</dd></div>`,c=e.previous-t.score,h=o?.got[0],d=o&&!h?`<div class="miss">${Vt(t.dist)} of ${Vt(Re[o.i].len)} m</div>`:e.isBest?'<div class="pb">NEW PERSONAL BEST</div>':`<div class="miss">${c>0?`${Vt(c)} short of your best`:"Matched your best"}</div>`,u=o?`LEVEL ${o.i+1} ${Re[o.i].name}  /  ${Gi[o.diff].name}`:`${Ji[t.mode].name}${t.diff?`  /  ${Gi[t.diff].name}`:""}`,f=o?`<div class="stars">${["FINISH","70% ENERGY","NO HITS"].map((v,m)=>`<div class="${o.got[m]?"on":""}" style="--i:${m}"><s>&#9733;</s><span>${v}</span></div>`).join("")}</div>`:"",p=o?`${o.next!==null?`<button class="nav first play" data-act="nextLevel"><b>NEXT LEVEL</b><span>${Re[o.next].name}</span></button><div class="row"><button class="nav" data-act="restart">RETRY</button>`:'<button class="nav first play" data-act="restart"><b>RETRY</b><span>R</span></button><div class="row">'}<button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="menu">MAIN MENU</button></div>`:'<button class="nav first play" data-act="restart"><b>RACE AGAIN</b><span>SPACE</span></button><div class="row"><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="upgrades">UPGRADES</button><button class="nav" data-act="menu">MAIN MENU</button></div>';return`<div class="center over ${e.isBest?"isbest":""}"><div class="lab">${r} / ${u}</div><div class="final" data-n="${t.score}">0</div>${d}
      <dl>${l("Distance",`${Vt(t.dist)} m`)}${l("Max speed",`${Vt(t.maxSpeed)} km/h`)}${l("Highest combo",Vt(t.maxCombo))}${l("Near misses",t.near)}${l("Perfects",t.perfect)}${l("Time",k1(t.time))}</dl>
      ${f}<div class="fluxwin">+${Vt(a)} FLUX</div>
      ${o?"":`<div class="route">${t.route.slice(-6).map(v=>`<span style="--c:${Ce[v].tint}">${Ce[v].name}</span>`).join("")}</div>`}
      ${i.length?`<div class="earned"><div class="lab">REWARDS EARNED</div>${i.map((v,m)=>`<div style="--i:${m}"><b>${v.name}</b><span>${v.desc}${this.reward(v)}</span></div>`).join("")}</div>`:""}
      ${n&&!o?`<div class="nexts"><span>Next: <b>${n.a.name}</b> ${n.a.desc}</span><i><u style="width:${Math.round(n.pct*100)}%"></u></i></div>`:""}
      ${p}</div>`}animateOver(){this.shownAt=performance.now();let t=this.root.querySelector(".final"),e=+t.dataset.n,i=performance.now(),n=()=>{if(!t.isConnected)return;let r=Math.min(1,(performance.now()-i)/380),a=1-(1-r)**4;t.textContent=Vt(e*a),r<1&&requestAnimationFrame(n)};n(),setTimeout(()=>{t.isConnected&&(t.textContent=Vt(e))},450)}bye(){return'<div class="center"><h1>SEE YOU OUT THERE</h1><p>Your progress is saved. You can close this window.</p><button class="nav first big" data-act="menu">BACK TO MENU</button></div>'}};var _n=s=>document.getElementById(s),H1={...Ji.zen,id:"attract",v0:70,vMax:70,gapScale:1.2},rf=["menu","garage","stats","settings","bye","levels","upgrades"],Rl={rush:["ORB RUSH","Grab every orb"],surge:["SURGE","Double score. Stay clean"],boost:["BOOST LANE","Hit every pad"],corkscrew:["CORKSCREW","The road twists. Ride the spiral"],hyper:["HYPERSPEED","30% faster. Double score"],stampede:["STAMPEDE","Heavy hazards. Double score"]},_h=class{constructor(){this.save=new na,this.prog=new da(this.save),this.audio=new jr,this.input=new ra,this.view=new Sl(_n("view")),this.hud=new Tl(_n("hud")),this.ui=new Al(_n("ui"),{save:this.save,prog:this.prog,audio:this.audio,dailyInfo:()=>this.daily(),play:()=>this.play(),restart:()=>this.restart(),playLevel:t=>this.playLevel(+t),nextLevel:()=>this.playLevel(this.result.level.next,this.level.diff),levelsOpen:()=>{this.state==="over"&&this.attract(),this.go("levels")},upgrades:()=>this.go("upgrades"),buy:t=>this.buy(t),resume:()=>this.resume(),menu:()=>this.menu(),finish:()=>{this.ui.show(null),this.sim.alive=!1,this.finish("RUN COMPLETE")},garage:()=>{this.attract(),this.showroom(),this.go("garage")},stats:()=>this.go("stats"),settingsOpen:()=>{this.back=this.state,this.state="settings",this.ui.show("settings")},goBack:()=>this.goBack(),back:()=>this.goBack(),quit:()=>this.quit(),settings:t=>this.applySettings(t),equip:t=>{this.equip(),this.preview(t)},preview:t=>this.preview(t)}),this.state="menu",this.slowmo=1,this.slowT=0,this.frames=[],this.scaleUps=0,this.good=0,this.input.onKey=(t,e)=>this.key(t,e),this.input.onOverdrive=()=>this.trigger(),this.input.onMouseToggle=()=>{let t=this.save.data.settings;t.mouse=!t.mouse,this.applySettings("mouse"),this.hud.banner(t.mouse?"MOUSE STEERING":"KEYBOARD STEERING",t.mouse?"Click jumps, right-click slides":"")},addEventListener("resize",()=>this.view.resize()),addEventListener("pointerdown",()=>this.gesture(),!0),addEventListener("keydown",()=>this.gesture(),!0),addEventListener("blur",()=>this.pause()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.pause(),this.audio.suspend(document.hidden)}),document.addEventListener("fullscreenchange",()=>{!!document.fullscreenElement?navigator.keyboard?.lock?.(["Escape"]).catch(()=>{}):this.wantFS&&(this.wantFS=!1,this.save.data.settings.fullscreen=!1,this.save.write(),this.state==="settings"&&this.ui.refresh())}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.save.data.settings.mouse&&this.pause()}),this.applySettings(),this.equip(),this.attract(),this.ui.show("menu"),this.view.warm(),this.audio.init(),this.last=performance.now(),requestAnimationFrame(t=>this.loop(t)),requestAnimationFrame(()=>_n("boot").classList.add("off"))}gesture(){let t=!this.audio.ready||this.audio.ctx.state!=="running";this.audio.init(),t&&this.audio.ready&&!this.audio.music.on&&this.startMenuMusic(),this.gestured||(this.gestured=!0,this.setFullscreen(this.save.data.settings.fullscreen))}setFullscreen(t){t&&!document.fullscreenElement?document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{this.wantFS=!0}).catch(()=>{}):!t&&document.fullscreenElement&&(this.wantFS=!1,document.exitFullscreen())}applySettings(t){let e=this.save.data.settings;(!t||["quality","blur","bloom","shake","flash","fov"].includes(t))&&(t==="quality"&&(this.view.scale=1,this.scaleUps=0),this.view.configure(e)),(!t||["master","music","sfx"].includes(t))&&this.audio.setVolumes({master:e.master,music:e.music,sfx:e.sfx}),t==="fullscreen"&&this.setFullscreen(e.fullscreen),t==="dynamic"&&!e.dynamic&&this.view.setScale(1),this.view.post.u.uCRT.value=e.crt===!1?0:1,this.audio.retro=e.retro!==!1,this.input.mouseOn=e.mouse,this.input.sens=e.sens,this.input.rumbleOn=e.rumble!==!1,_n("fps").style.display=e.fps?"block":"none",t&&(clearTimeout(this.saveT),this.saveT=setTimeout(()=>this.save.write(),200))}equip(){let t=this.save.data.equipped;for(let e in t)(!Ti[e].items[t[e]]||!this.prog.has(e,t[e]))&&(t[e]=Object.keys(Ti[e].items)[0]);this.view.equip(t),this.audio.ready&&this.audio.music.song&&rf.includes(this.state)&&this.startMenuMusic(!1)}startMenuMusic(t=!0){if(!this.audio.ready)return;let e=this.audio.music;e.setSong(this.save.data.equipped.env),e.muffle(!1),e.start("menu",{restart:t})}daily(){let t=Ts(),e=Fh(`OVERDRIVE-${t}`),i=Dl[e%Dl.length];return{key:t,seed:e,...i,mod:i}}attract(){this.sim=new pr({...H1},Math.random()*1e9|0),this.sim.dist=30,this.sim.boost=0,this.bot=new Ps,this.view.reset(),this.view.env.set(this.save.data.equipped.env),this.input.attach(null),this.hudOn(!1),this.slowT=0}go(t){this.state=t,this.ui.show(t),document.body.classList.remove("racing")}menu(){let t=this.state;this.attract(),this.go("menu"),(!["garage","stats","settings","bye"].includes(t)||!this.audio.music?.on)&&this.startMenuMusic()}goBack(){if(this.state==="garage"&&this.attract(),this.state==="settings"&&this.back==="pause"){this.state="pause",this.ui.show("pause",{zen:this.sim.mode.zen});return}this.go("menu"),this.audio.ready&&!this.audio.music.on&&this.startMenuMusic()}hudOn(t){_n("hud").classList.toggle("show",t)}play(){let t=this.save.data,e=t.mode;if(e==="levels"){this.level=null,this.go("levels");return}let i={...Ji[e]},n=Math.random()*2**31|0;if(this.level=null,e==="daily"){let r=this.daily();r.mod.apply(i),n=r.seed}else Nl(ea(i,t.levelDiff),t.up);this.run(i,n,t.equipped.env)}playLevel(t,e=this.save.data.levelDiff){this.level={i:t,diff:e},this.ui.lastLevel=t,this.run(Nl(Ih(t,e),this.save.data.up),Dh(t),Re[t].world)}restart(){this.level?this.playLevel(this.level.i,this.level.diff):this.play()}run(t,e,i){let n=this.save.data,r=t.id,a=this.level;this.sim=new pr(t,e,i),this.audio.music&&(this.audio.music.boss=!1),this.bot=null,this.state="play",this.ui.show(null),document.body.classList.add("racing");let o=a?this.prog.levelBest(a.i,a.diff):this.prog.bestFor(rs(r,t.diff));if(this.best=o.score,this.beaten=!1,this.earned=[],this.checkT=0,this.tickN=11,this.slowT=0,this.lastHint=null,this.env=i,n.envs.includes(i)||n.envs.push(i),this.gateNear=0,this.view.reset(),this.view.env.set(this.env),this.view.env.floor.u.uPB.value=o.dist>60?o.dist:-1,this.hud.reset(this.sim,o.score),this.hud.update(this.sim,1),this.hudOn(!0),this.input.attach(this.sim),n.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}if(this.view.fx.punch=1.6,this.view.flash(this.view.env.target.a,.25),this.view.shake(.35),this.audio.ready){let l=this.audio.music;l.setSong(this.env),l.muffle(!1),l.start(t.zen?"zen":"game"),this.audio.launch()}a?this.hud.banner(Re[a.i].name,`LEVEL ${a.i+1}  ${Gi[a.diff].name}  ${Re[a.i].intro}`):r==="daily"?this.hud.banner(this.daily().name,this.daily().desc):this.hud.banner(t.name,`${t.diff?`${Gi[t.diff].name}  `:""}${o.score?`Beat ${Vt(o.score)}`:""}`)}pause(){this.state==="play"&&(this.state="pause",this.input.clear(),this.input.sim=null,this.ui.show("pause",{zen:this.sim.mode.zen}),document.body.classList.remove("racing"),document.exitPointerLock?.(),this.audio.ready&&this.audio.music.muffle(!0))}resume(){if(this.state==="pause"){if(this.state="play",this.ui.show(null),this.input.attach(this.sim),document.body.classList.add("racing"),this.slow(.6,.35),this.save.data.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}this.audio.ready&&this.audio.music.muffle(!1)}}slow(t,e){this.slowmo=t,this.slowT=this.slowDur=e}trigger(){this.state==="play"&&!this.sim.overdrive()&&this.sim.od<=0&&this.hud.bump("odl")}finish(t){let e=this.prog.snapshot(this.sim,this.env,!0),i=this.prog.check(e);this.earned.push(...i);let n=this.level?this.prog.commitLevel(e,this.level,this.sim):null,r=n?{isBest:n.isBest,previous:n.previous}:this.prog.commit(e);n&&this.earned.push(...this.prog.check(e));let a=Oh(e)+(n?n.bonus:0);this.save.data.flux+=a,this.save.write(),this.result={run:e,res:r,unlocked:this.earned,next:this.prog.next(e),cause:t,flux:a,level:n},this.input.attach(null),this.state="dying",this.dyingT=this.sim.over||t==="RUN COMPLETE"?.3:.5,document.exitPointerLock?.()}showOver(){if(this.state="over",this.hudOn(!1),document.body.classList.remove("racing"),this.ui.show("over",this.result),this.ui.animateOver(),this.audio.ready){let t=this.audio.music;t.start("menu"),t.muffle(!1),this.result.res.isBest?this.audio.best():this.result.unlocked.length&&this.audio.unlock()}}buy(t){let e=this.save.data,i=e.up[t]|0,n=ia[i];return i>=5||e.flux<n?(this.audio.back(),!1):(e.flux-=n,e.up[t]=i+1,this.save.write(),this.audio.unlock(),this.ui.refresh(),!0)}quit(){this.save.write(),this.go("bye"),this.audio.music?.stop(.4),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),setTimeout(()=>window.close(),250)}showroom(){let t=this.sim;t.mode={...t.mode,zen:!0},t.grace=1e9,t.odTier=this.save.data.up.core|0,this.bot={update(){}},this.demoT=0}showcase(t){let e=this.sim,i=(this.demoT||0)+t,n=(a,o=0)=>Math.floor((i+o)/a)!==Math.floor((i+o-t)/a);this.demoT=i;for(let a of e.gen.obstacles)a.dead=!0;for(let a of e.gen.orbs)a.got=!0;for(let a of e.gen.pows)a.got=!0;e.setMouse(Math.sin(i*.5)*.32),e.grace=1e9,n(7.5,3)&&e.jump();let r=this.ui.cat;r==="od"&&n(8,6)&&e.od<=0&&this.preview("od",!0),r==="fx"&&n(2.2)&&this.preview("fx",!0)}preview(t,e){if(this.state!=="garage")return;let i=this.sim.p,n=this.view;if(t==="od"&&(this.sim.energy=100,this.sim.od=0,this.sim.overdrive(),this.sim.od=3.4),t==="fx")for(let r=0;r<3;r++)setTimeout(()=>n.on({type:"orb",prism:!0,o:{px:i.x+(r-1)*1.1,py:1.2}},this.sim),r*130)}key(t){let e=this.state;return t==="F11"?!0:t==="Escape"?(e==="play"?this.pause():e==="pause"?this.resume():e==="over"?this.level?this.ui.act("levelsOpen"):this.menu():["garage","stats","settings","bye","levels","upgrades"].includes(e)&&(this.audio.back(),this.goBack()),!0):t==="KeyR"&&["over","dying","pause"].includes(e)?(this.restart(),!0):e==="play"?!1:e==="dying"?!0:this.ui.key(t)}events(){let t=this.sim,e=this.state==="play",i=this.audio,n=this.hud,r=this.view;for(let a of t.events){if(!e&&a.type==="portal")continue;if(!e&&this.bot){["orb","smash","overdrive","odend","jump","land","blast"].includes(a.type)&&(i.ready&&a.type==="overdrive"&&i.overdrive(a.tier),i.ready&&a.type==="blast"&&i.blast(a.nova),r.on(a,t));continue}r.on(a,t);let o=innerWidth*Math.max(.12,Math.min(.88,r.scr(0))),l=innerHeight*(1-r.scr(1))-innerHeight*.13,c=Math.max(-.8,Math.min(.8,t.p.x/6));if(i.ready)switch(a.type){case"orb":i.orb(a.streak,a.prism,c);break;case"near":i.near(a.streak,a.side);break;case"mult":i.mult(a.up,a.mult);break;case"overdrive":i.overdrive(a.tier);break;case"blast":i.blast(a.nova);break;case"odend":i.odend();break;case"ready":i.ready_();break;case"smash":i.smash(a.n,c);break;case"warn":i.warn(a.o.type==="mover"||a.o.type==="crusher"?"mover":a.o.type==="popup"||a.o.type==="drop"?"popup":"shift",Math.max(-.9,Math.min(.9,a.x/5)));break;case"jump":i.jump();break;case"land":i.land();break;case"slide":i.slide();break;case"lane":i.lane(a.dir);break;case"scrape":i.scrape(a.side*-.7);break;case"hit":i.collide();break;case"ghost":i.ghost();break;case"death":i.death();break;case"shield":i.shield();break;case"perfect":i.perfect();break;case"event":i.sector();break;case"stretch":i.sector(),i.perfect();break;case"eventEnd":a.ok&&i.unlock();break;case"pad":i.pad();break;case"power":i.power(a.kind);break;case"bubble":i.bubble();break;case"powerEnd":i.powerEnd();break;case"bossIn":i.bossIn(),i.music.boss=!0;break;case"finish":i.music.boss=!1;break;case"strike":i.strike();break;case"bossDown":i.bossDown(),i.music.boss=!1;break;case"bossEscape":i.odend(),i.music.boss=!1;break;case"portal":i.portal(),i.music.travel(a.world);break}switch(a.type){case"orb":a.prism&&n.pop("PRISM",`+${Vt(a.pts)}`,o,l,"prism");break;case"near":n.pop(a.streak>1?`NEAR MISS x${a.streak}`:"NEAR MISS",`+${Vt(a.pts)}`,o+a.side*innerWidth*.06,l,"near");break;case"mult":a.up&&n.bump("mult");break;case"perfect":n.pop("PERFECT",`+${Vt(a.pts)}`,innerWidth/2,innerHeight*(n.bannerOn()?.44:.3),"perfect");break;case"bossIn":n.banner("WARNING",`${a.boss.name} APPROACHING`,"boss","#ff3b5c");break;case"strike":n.struck();break;case"bossDown":{let h=this.save.data;h.bossKinds=[...new Set([...h.bossKinds||[],a.boss.kind])]}n.banner(`${a.boss.name} DOWN`,`+${Vt(a.pts)}`,"event","#ffd45c");break;case"bossEscape":n.banner("IT GOT AWAY",`${a.boss.max-a.boss.hp} of ${a.boss.max} hits`,"");break;case"event":n.banner(Rl[a.name][0],Rl[a.name][1],"event","#ffd45c");break;case"stretch":n.banner("FINAL STRETCH","Double score to the line","event","#ffd45c");break;case"eventEnd":n.banner(a.ok?`${Rl[a.name][0]} CLEAR`:`${Rl[a.name][0]} OVER`,a.ok?`+${Vt(a.pts)}  ${a.got} of ${a.of}`:`${a.got} of ${a.of}`,a.ok?"event":"",a.ok?"#ffd45c":"");break;case"pad":n.bump("mult");break;case"power":n.pop(oi[a.kind].name,oi[a.kind].desc,innerWidth/2,innerHeight*(n.bannerOn()?.5:.36),"power",oi[a.kind].tint);break;case"bubble":n.pop("BARRIER BROKEN","Combo saved",innerWidth/2,innerHeight*.36,"power",oi.barrier.tint);break;case"overdrive":n.banner("OVERDRIVE",`LV${a.tier+1} ${Bn[a.tier].name}`,"od"),this.slow(.2,.4);break;case"blast":a.nova?n.banner("HYPERNOVA",a.n?`${a.n} SMASHED`:"","od"):a.n&&n.pop("SHOCKWAVE",`${a.n} cleared`,innerWidth/2,innerHeight*.3,"power","#ff5fd2");break;case"odend":a.smashed>3&&n.banner(`${a.smashed} SMASHED`,"OVERDRIVE complete","good");break;case"smash":a.pts&&!a.blast&&n.pop(`SMASH ${a.n}`,`+${Vt(a.pts)}`,o+(Math.random()-.5)*160,l-20,"smash small");break;case"hit":n.pop(a.penalty?`-${a.penalty} SECONDS`:"SHIELD DOWN",a.lost>5?`${a.lost} combo lost`:"",innerWidth/2,innerHeight*.36,"bad");break;case"portal":this.enterWorld(a);break;case"shield":n.pop("SHIELD RESTORED","",innerWidth/2,innerHeight*.4,"small");break;case"death":this.slow(.4,.3),this.finish("CRASHED");break;case"timeup":i.ready&&(i.music.stop(.6),i.sector()),this.finish("TIME UP"),this.coast();break;case"finish":i.ready&&(i.perfect(),i.portal()),n.banner("FINISH","","world",Ce[t.world].tint),this.finish("LEVEL COMPLETE"),this.coast();break}switch(a.type){case"hit":this.input.rumble(.7,220);break;case"death":this.input.rumble(1,450);break;case"overdrive":this.input.rumble(.45,350);break;case"near":this.input.rumble(.18,70);break;case"pad":this.input.rumble(.3,90);break;case"power":this.input.rumble(.35,120);break;case"bubble":this.input.rumble(.6,200);break;case"strike":this.input.rumble(.5,120);break;case"bossDown":this.input.rumble(1,600);break;case"portal":case"finish":this.input.rumble(.4,220);break;case"scrape":this.input.rumble(.14,60);break}}t.events.length=0}enterWorld(t){let e=Ce[t.world],i=this.save.data,n=!i.envs.includes(e.id);this.env=e.id,this.hud.banner(e.name,`${e.genre}  +${Vt(t.pts)}`,"world",e.tint),this.hud.gate(null),n&&(i.envs.push(e.id),this.save.write(),this.prog.viaPortal("env",e.id)&&this.hud.toast("NEW WORLD",`${e.name} unlocked as a start`))}gate(){let t=this.sim,e=t.portal.s-t.dist,i=e<t.speed*3;if(t.portal.finish){this.hud.gate(null);return}this.hud.gate(i?t.portal.worlds.map(n=>Ce[n]):null,t.portalSide),e<t.speed*1.1&&this.gateNear!==t.sector&&(this.gateNear=t.sector,this.audio.ready&&this.audio.approach())}coast(){let t=this.sim;t.over=!1,t.mode={...t.mode,zen:!0,limit:0},t.grace=1e9,t.od=0,this.bot=new Ps}hints(){if(this.save.data.totals.runs>=3)return;let t=this.sim,e=t.gen.path.find(r=>r.end>t.dist),i=e?(e.s+e.end)/2-t.dist:1e9,n=null;t.energy>=100&&t.od<=0?n={key:"E",text:"OVERDRIVE"}:e&&t.od<=0&&i<t.speed*.95&&(e.action===Ei&&t.p.ground&&i>t.speed*.12?n={key:"SPACE",text:"JUMP"}:e.action===zn&&t.p.slide<=0?n={key:"SHIFT",text:"SLIDE"}:!e.action&&e.lane!==t.p.lane&&t.gen.obstacles.some(r=>Math.abs(r.s-e.s)<1&&Math.abs(r.x-t.p.x)<r.hw)&&(n=e.lane<t.p.lane?{key:"A",text:"LEFT"}:{key:"D",text:"RIGHT"})),this.hud.hint(n)}loop(t){requestAnimationFrame(i=>this.loop(i));let e=Math.min(.05,Math.max(5e-4,(t-this.last)/1e3));this.perf(t-this.last),this.last=t,this.frame(e)}frame(t){this.input.poll(t);let e=this.sim,i=this.state,n=1;if(this.slowT>0){this.slowT-=t;let u=Math.max(0,this.slowT/this.slowDur);n=this.slowmo+(1-this.slowmo)*(1-Math.min(1,u*1.6))**2}let r=i==="pause"||i==="settings"&&this.back==="pause"?0:t*n;r>0&&(this.bot?this.bot.update(e):i==="play"&&this.input.update(t),e.alive?e.update(r):(e.speed*=Math.exp(-r*1.6),e.dist+=e.speed*r,e.gen.ensure(e.dist+340),e.gen.prune(e.dist-16)),rf.includes(i)&&e.od<=0&&e.dist>6e4&&(this.attract(),i==="garage"&&this.showroom())),this.events(),this.state==="play"&&this.live(t),i==="garage"?this.showcase(t):this.demoT=0,this.state==="dying"&&(this.dyingT-=t)<=0&&this.showOver();let a=this.state==="play",o=Math.min(1,Math.max(0,(e.speed-40)/75)),l=e.mode.heat||0,c=a?e.stretch?1:Math.min(1,e.dist/5200+(e.mult-1)*.055+.04+l*.35+(e.hyper||e.surge?.25:0)):.1;this.audio.update({running:a||this.state==="dying",speed:a?o:.1,od:e.odBlend,intensity:c});let h=this.audio.ready&&this.audio.music.on?this.audio.music.pulse():0,d=["play","pause","dying","over"].includes(this.state)||this.state==="settings"&&this.back==="pause"?"game":this.state==="garage"?"garage":"menu";this.view.update(r,t,e,{mode:d,beat:h,intensity:c}),this.view.render()}live(t){let e=this.sim;if(this.hud.update(e,t),this.hints(),this.gate(),!this.beaten&&this.best>0&&e.score>this.best&&(this.beaten=!0,this.hud.cls(_n("hud"),"record",!0),this.hud.txt("best","NEW RECORD"),this.hud.banner("NEW RECORD",`Old best ${Vt(this.best)}`,"rec"),this.view.on({type:"best"},e),this.audio.ready&&this.audio.best()),e.mode.limit){let i=Math.ceil(e.timeLeft);i<=10&&i<this.tickN&&(this.tickN=i,this.audio.ready&&i&&this.audio.tick(i>3))}if((this.checkT+=t)>.4){this.checkT=0;for(let i of this.prog.check(this.prog.snapshot(e,this.env)))this.earned.push(i),this.hud.toast(i.name,i.reward?`Unlocked ${Ti[i.reward[0]].items[i.reward[1]][0]}`:i.desc),this.audio.ready&&this.audio.unlock()}}perf(t){if(document.hidden||t>250){this.frames.length=0;return}if(this.frames.push(t),this.frames.length<90)return;let e=this.frames.reduce((r,a)=>r+a)/this.frames.length;this.frames.length=0;let i=this.save.data.settings,n=this.view;i.fps&&(_n("fps").textContent=`${Math.round(1e3/e)} FPS  ${Math.round(n.scale*100)}%`),i.dynamic&&(e>19.5&&n.scale>.5?(n.setScale(Math.max(.5,n.scale*.85)),this.good=0):e<17.2&&n.scale<1&&++this.good>8&&this.scaleUps<2&&(this.scaleUps++,this.good=0,n.setScale(Math.min(1,n.scale/.85))))}};try{let s=new _h;location.search.includes("debug")&&(window.game=s,window.Bot=Ps,window.AudioRig=jr)}catch(s){console.error(s),_n("fail").style.display="grid",_n("boot").remove()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
