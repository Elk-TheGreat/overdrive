(()=>{var Ae=s=>(s-2)*2.2;var ee={halfW:.5,halfLen:.7,height:1,slideHeight:.5,jumpHeight:2.4,jumpTime:.62,slideTime:.58,laneSharpness:27,mouseSharpness:32,jumpBuffer:.2,edgeGrace:.34};ee.gravity=8*ee.jumpHeight/ee.jumpTime**2;ee.jumpVel=4*ee.jumpHeight/ee.jumpTime;var fl=340,pi={metre:2,orb:50,prism:600,near:250,smash:200,perfect:1500,portal:1e3,discover:2500,pad:300,event:3e3,strike:800,boss:25e3},An={orb:1.5,prism:15,near:6,perfect:12,dodge:.6},qn=[0,12,30,60,105,170,260,380],Zs=4,Ai={time:6,maxTime:11,speed:1.42,orbExtend:.05,smashExtend:.14,grace:1.3,orbValue:3},Zi={classic:{id:"classic",name:"CLASSIC",tag:"Endless. Faster every second.",v0:44,vMax:108,vLen:4600,diffOffset:0,diffLen:4600,startEnergy:50,shield:1,regen:16,lethal:!0},time:{id:"time",name:"TIME ATTACK",tag:"75 seconds. Every hit costs five.",v0:56,vMax:108,vLen:4200,diffOffset:500,diffLen:4600,startEnergy:60,shield:0,regen:0,lethal:!1,limit:75,hitPenalty:5},zen:{id:"zen",name:"ZEN",tag:"Nothing can stop you. Just flow.",v0:46,vMax:60,vLen:6e3,diffOffset:0,diffLen:3e4,gapScale:1.45,zen:!0,startEnergy:40,shield:0,regen:0,lethal:!1},daily:{id:"daily",name:"DAILY CHALLENGE",tag:"One course a day, the same for everyone.",v0:50,vMax:108,vLen:4300,diffOffset:350,diffLen:4400,startEnergy:50,shield:1,regen:0,lethal:!0}},pl=["classic","time","zen","daily"],ml=[{id:"surge",name:"SURGE",desc:"Everything runs 10% faster",apply:s=>{s.v0*=1.1,s.vMax*=1.08}},{id:"reactor",name:"REACTOR",desc:"Energy charges twice as fast",apply:s=>{s.energyMul=2}},{id:"swarm",name:"SWARM",desc:"Starts deep in the difficulty curve",apply:s=>{s.diffOffset=1600}},{id:"glass",name:"GLASS",desc:"No shield. Near misses pay double",apply:s=>{s.shield=0,s.nearMul=2}},{id:"static",name:"STATIC",desc:"Moving hazards from the first second",apply:s=>{s.early=!0,s.diffOffset=900}}],Xn={easy:{id:"easy",name:"EASY",tag:"Slower, roomier, three shields that recharge.",speed:.86,gap:1.22,diff:-500,shield:3,regen:9},medium:{id:"medium",name:"MEDIUM",tag:"The course as designed. One shield.",speed:1,gap:1,diff:0,shield:1,regen:16},hard:{id:"hard",name:"HARD",tag:"Faster and denser. No shield.",speed:1.12,gap:.92,diff:1300,shield:0,regen:0}},$n=["easy","medium","hard"],ge=(s,t,e,i,n,r,a=null)=>({name:s,world:t,len:e,at:i,phrases:n,intro:r,boss:a}),Ie=[ge("FIRST LIGHT","meridian",1300,0,["scatter","hurdles","ducks"],"Go around magenta, jump cyan, slide under violet"),ge("LOW TIDE","coast",1500,150,["scatter","hurdles","ducks","pits","weave"],"New: pits. Jump the cyan-rimmed gaps"),ge("UNDERTOW","reef",1700,300,["scatter","weave","movers","corridor","pits"],"Movers drift, then lock into their lane"),ge("SANDSTORM","dune",1900,500,["scatter","popups","needle","pits","hurdles"],"Pop-ups rise from the road. Read the floor"),ge("WHITEOUT","frost",2100,700,["weave","shifters","slalom","drops","ducks"],"New: drops. Blocks fall from the sky"),ge("SUGAR CRASH","candy",2600,900,["mixed","crushers","scatter","hurdles","popups"],"Boss: the Warden. Grab the gold cores to strike",0),ge("NIGHT SHIFT","haunt",2500,1100,["drops","squeeze","popups","corridor","shifters"],"The road closes in. Keep calm"),ge("MELTDOWN","caldera",2700,1400,["pits","crushers","needle","movers","mixed"],"Everything moves. Trust the telegraphs"),ge("OVERGROWN","canopy",2900,1700,["slalom","drops","weave","corridor","crushers","pits"],"Long weaves through the jungle"),ge("CORE BREACH","hexcore",3100,2e3,["movers","shifters","needle","squeeze","crushers","popups"],"Tight gaps at speed"),ge("REFRACTION","prism",3400,2400,["mixed","slalom","drops","pits","shifters","gauntlet"],"Every hazard, mixed"),ge("THE LINE","blackline",3800,2900,["gauntlet","needle","crushers","drops","pits","squeeze","movers"],"Boss: the Juggernaut. The end of circuit one",1),ge("SKY HIGH","cloud",3e3,1800,["weave","pits","drops","slalom","hurdles","lasers"],"New: laser sweeps. Jump the cyan beams"),ge("LOW GRAVITY","lunar",3200,2e3,["hurdles","pits","shifters","needle","lasers","rollers"],"New: rollers rush in at double speed"),ge("PETAL STORM","sakura",3300,2200,["slalom","ducks","popups","corridor","pendulums","drops"],"New: wrecking balls swing, then hang still"),ge("SCRAP HEAP","rust",3400,2400,["crushers","squeeze","rollers","drops","pendulums","pits"],"The yard closes in from both sides"),ge("NEON RERUN","meridian",3500,2600,["needle","scatter","movers","shifters","gauntlet"],"Back where it started. Faster"),ge("RIPTIDE","coast",3500,2700,["weave","pits","crushers","slalom","popups","hurdles","rollers"],"Boss: the Hydra rises from the surf",2),ge("ABYSS","reef",3600,2800,["movers","squeeze","corridor","drops","needle"],"Deep water, tight walls"),ge("MIRAGE","dune",3600,2900,["popups","shifters","pits","lasers","crushers","rollers"],"Nothing stays where it was"),ge("AVALANCHE","frost",3700,3e3,["drops","slalom","ducks","needle","pendulums","gauntlet"],"The sky keeps falling"),ge("DEAD OF NIGHT","haunt",3800,3100,["squeeze","shifters","popups","corridor","movers","drops"],"Read every telegraph"),ge("ERUPTION","caldera",4e3,3300,["gauntlet","crushers","pits","rollers","lasers","drops"],"Everything at once, at full heat"),ge("LIGHTSPEED","blackline",4400,3600,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums"],"Boss: the Warden returns. The last run",0)];function hh(s,t){let e=Ie[s],i=Xn[t];return{id:"level",name:`LEVEL ${s+1}`,level:s,diff:t,length:e.len,phrases:e.phrases,boss:e.boss,v0:(44+s*1.6)*i.speed,vMax:(68+s*3.4)*i.speed,vLen:2600,diffOffset:Math.max(0,e.at+i.diff),diffLen:4600,gapScale:i.gap,startEnergy:40,shield:i.shield,regen:i.regen,lethal:!0}}var uh=.7,dh=s=>7700+s*131,zr=[250,600,1200,2400,4500],fh=[{id:"shield",name:"SHIELD CAPACITOR",desc:"Your shield recharges faster",show:s=>`${(16*(1-.08*s)).toFixed(1)} s recharge (Classic)`},{id:"magnet",name:"ORB MAGNET",desc:"Collect energy from further away",show:s=>`+${s*12}% pickup range`},{id:"core",name:"OVERDRIVE CORE",desc:"OVERDRIVE lasts longer",show:s=>`${(6+s*.5).toFixed(1)} s base`},{id:"charge",name:"PRE-CHARGE",desc:"Start every run with more energy",show:s=>`${Math.min(100,50+s*8)}% start (Classic)`},{id:"keeper",name:"COMBO KEEPER",desc:"Your combo waits longer before fading",show:s=>`${(4+s*.35).toFixed(2)} s window`}];function gl(s,t={}){let e=i=>Math.max(0,Math.min(5,t[i]|0));return s.regen&&(s.regen*=1-.08*e("shield")),s.magnet=1+.12*e("magnet"),s.odTime=Ai.time+.5*e("core"),s.odMax=Ai.maxTime+.8*e("core"),s.startEnergy=Math.min(100,s.startEnergy+8*e("charge")),s.comboTime=Zs+.35*e("keeper"),s}var ph=s=>Math.floor((s.score/2500+s.dist/45)*(s.mode==="zen"?.5:1)),ps=(s=new Date)=>s.toISOString().slice(0,10),ms=(s,t)=>s.v0+(s.vMax-s.v0)*(1-Math.exp(-t/s.vLen)),mh=(s,t)=>1-Math.exp(-(t+s.diffOffset)/s.diffLen),Yn=s=>s*9;function gh(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var ue=class{constructor(t){this.a=t>>>0}next(){let t=this.a+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}weighted(t){let e=this.next()*t.reduce((i,n)=>i+n[1],0);for(let[i,n]of t)if((e-=n)<=0)return i;return t[t.length-1][0]}};var vh="overdrive.save.v1",vl=()=>({settings:{quality:"high",dynamic:!0,bloom:.45,blur:0,shake:.5,flash:.6,fov:66,look:3,crt:!0,retro:!0,fps:!1,fullscreen:location.hash==="#app",master:.8,music:.75,sfx:.85,mouse:!1,sens:1,rumble:!0},equipped:{env:"meridian",trail:"ion",fx:"sparks",orb:"orb",od:"hyperlight"},mode:"classic",best:{},daily:{},ach:{},seen:[],envs:[],flux:0,up:{},levels:{},levelDiff:"medium",totals:{runs:0,time:0,dist:0,orbs:0,prisms:0,near:0,perfect:0,smashes:0,overdrives:0,hits:0,score:0,maxCombo:0,maxMult:1,maxSpeed:0,bestSmash:0,bestNearStreak:0}}),Hr=class{constructor(){this.ok=!0;let t=vl(),e=null;try{e=JSON.parse(localStorage.getItem(vh))}catch{}if(this.data=t,e&&typeof e=="object")for(let i in t)e[i]===void 0||e[i]===null||(t[i]=Array.isArray(t[i])?Array.isArray(e[i])?e[i]:t[i]:typeof t[i]=="object"?{...t[i],...e[i]}:e[i]);this.migrate(e)}migrate(t){if(t?.settings&&t.settings.look!==3){let e=vl().settings;for(let i of t.settings.look===2?["blur","look","crt","retro"]:["bloom","blur","shake","flash","fov","look","crt","retro"])this.data.settings[i]=e[i];this.write()}}write(){try{localStorage.setItem(vh,JSON.stringify(this.data)),this.ok=!0}catch{this.ok=!1}}reset(){let t=this.data.settings;this.data=vl(),this.data.settings=t,this.write()}};var xl=["KeyA","ArrowLeft"],_l=["KeyD","ArrowRight"],kd=["Space","KeyW","ArrowUp"],Vr=["ShiftLeft","ShiftRight","KeyS","ArrowDown","ControlLeft"];var Gr=class{constructor(){this.held=new Set,this.dir=0,this.rep=0,this.sim=null,this.mouseOn=!1,this.sens=1,this.mx=0,this.onKey=()=>{},this.onOverdrive=()=>{},this.onMouseToggle=()=>{},addEventListener("keydown",t=>this.down(t)),addEventListener("keyup",t=>this.up(t.code)),addEventListener("blur",()=>this.clear()),addEventListener("contextmenu",t=>t.preventDefault()),addEventListener("mousemove",t=>{document.pointerLockElement?this.mx=Math.max(-1,Math.min(1,this.mx+t.movementX/innerWidth*3.2*this.sens)):this.mx=Math.max(-1,Math.min(1,(t.clientX/innerWidth*2-1)*1.7*this.sens)),this.sim&&this.mouseOn&&this.sim.setMouse(this.mx)}),addEventListener("mousedown",t=>{!this.sim||!this.mouseOn||(t.button===0?this.sim.jump():t.button===2?this.sim.slide():this.onOverdrive())}),addEventListener("mouseup",t=>{t.button===2&&this.sim&&this.sim.slideEnd()})}attach(t){this.sim=t,this.clear(),t&&this.mouseOn&&(this.mx=t.p.x/4.4)}clear(){this.held.clear(),this.dir=0,this.sim&&this.sim.slideEnd()}down(t){let e=t.code,i=this.sim;(/^(Arrow|Space|Tab|F1$|F3|Slash|Quote)/.test(e)||i&&e!=="F11"&&e!=="F12"&&!t.altKey)&&t.preventDefault(),!t.repeat&&(this.held.add(e),!this.onKey(e,t)&&i&&(xl.includes(e)?this.steer(-1):_l.includes(e)?this.steer(1):kd.includes(e)?i.jump():Vr.includes(e)?i.slide():e==="KeyE"||e==="Enter"?this.onOverdrive():e==="KeyM"&&this.onMouseToggle()))}steer(t){this.dir=t,this.rep=.15,this.sim.move(t)}up(t){if(this.held.delete(t),!this.sim)return;Vr.includes(t)&&!Vr.some(n=>this.held.has(n))&&this.sim.slideEnd();let e=xl.some(n=>this.held.has(n)),i=_l.some(n=>this.held.has(n));this.dir<0&&!e?(this.dir=i?1:0,this.rep=.15):this.dir>0&&!i&&(this.dir=e?-1:0,this.rep=.15)}poll(t){let e=[...navigator.getGamepads?.()||[]].find(h=>h&&h.connected)||null;if(this.pad=e,!e){this.padWas=null;return}let i=h=>!!e.buttons[h]?.pressed,n=e.axes[0]||0,r=e.axes[1]||0,a={L:i(14)||n<-.5,R:i(15)||n>.5,U:i(12)||r<-.6,D:i(13)||r>.6,A:i(0),B:i(1),O:i(2)||i(3)||i(5)||i(7),S:i(6),ST:i(9)||i(8)},o=this.padWas||a;this.padWas=a;let l=h=>a[h]&&!o[h];l("ST")&&this.onKey("Escape",{});let c=this.sim;if(c){let h=a.L?-1:a.R?1:0;h!==this.padDir&&(this.padDir=h,h?this.steer(h):xl.concat(_l).some(f=>this.held.has(f))||(this.dir=0)),(l("A")||l("U"))&&c.jump();let d=a.B||a.S||a.D,u=o.B||o.S||o.D;d&&!u?c.slide():!d&&u&&!Vr.some(f=>this.held.has(f))&&c.slideEnd(),l("O")&&this.onOverdrive()}else{this.padDir=0;let h=a.U?"ArrowUp":a.D?"ArrowDown":a.L?"ArrowLeft":a.R?"ArrowRight":null;h!==this.padNav?(this.padNav=h,this.navT=.38,h&&this.onKey(h,{})):h&&(this.navT-=t)<=0&&(this.navT=.11,this.onKey(h,{})),l("A")&&this.onKey("Enter",{}),l("B")&&this.onKey("Escape",{})}}rumble(t,e){this.rumbleOn&&this.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:e,strongMagnitude:Math.min(1,t),weakMagnitude:Math.min(1,t*1.4)})?.catch?.(()=>{})}update(t){this.sim&&this.dir&&(this.rep-=t)<=0&&(this.rep=.085,this.sim.move(this.dir))}};var Ze=(s,t,e,i,n)=>({id:s,name:t,desc:e,genre:i,tint:n}),be=Object.fromEntries([Ze("meridian","MERIDIAN","A midnight city under a dead star","PHONK","#19e3ff"),Ze("coast","SOL COAST","Palms, surf and a sun that never sets","SYNTHWAVE","#ffa24a"),Ze("reef","CORAL DEEP","The road runs along the sea bed","DRUM & BASS","#2fd6c8"),Ze("dune","RED SANDS","Pyramids and ruins under two suns","DESERT TRAP","#e8b25c"),Ze("frost","FROSTLINE","Snowbound pines beneath the peaks","TRANCE","#a9dcff"),Ze("candy","SUGAR RUSH","Lollipops, gumdrops, no brakes","CHIPTUNE","#8dffb0"),Ze("haunt","GRAVE SHIFT","Something is awake in the manor","ELECTRO SWING","#9be36a"),Ze("caldera","CALDERA","Straight through the volcano","METAL","#ff7a2a"),Ze("canopy","LOST CANOPY","Temples, giants and green light","TRIBAL HOUSE","#b6e04a"),Ze("cloud","CLOUDREACH","Islands adrift above the clouds","EUROBEAT","#7fd8ff"),Ze("lunar","TRANQUILITY","A moon base under a full Earth","SPACE DISCO","#c9d4ff"),Ze("sakura","PETAL PASS","Shrines and blossom at dusk","CITY POP","#ff9ec8"),Ze("rust","RUSTWORKS","Furnaces, cranes and scrap","BREAKBEAT","#ff9a3c"),Ze("hexcore","HEXCORE","Inside the reactor shaft","TECHNO","#7d6bff"),Ze("prism","PRISM VOID","Crystal shards, endless aurora","MELODIC PHONK","#b98cff"),Ze("blackline","BLACKLINE","White light. Nothing else","DARK PHONK","#e6edff")].map(s=>[s.id,s])),zd=Object.keys(be),yl={secs:45,before:60,after:.75},Wr=[];{let s=0,t=0;for(let e=1;e<=300;e++){for(;t<e*yl.secs;)s+=ms(Zi.classic,s)*.05,t+=.05;Wr.push(Math.round(s))}}var gs=s=>Wr[Math.min(s,Wr.length)-1],bl=s=>{let t=s>>1,e=t?gs(t):0,i=gs(t+1);return e+(i-e)*(s%2?.68:.34)};function xh(s,t,e){let i=Math.max(45,e*yl.after),n=1;for(;n<Wr.length&&gs(n)+i<=s;)n++;let r=gs(n);return s+t>r-yl.before&&s<r+i?r+i:s}var qr=class{constructor(t){this.rng=new ue((t^1592611294)>>>0),this.last=[]}draw(t,e=[t]){let i=zd.map(n=>[n,this.rng.next()+(e.includes(n)?10:0)+(this.last.includes(n)?5:0)]);return this.last=i.filter(([n])=>n!==t).sort((n,r)=>n[1]-r[1]).slice(0,2).map(([n])=>n),this.last}};var Ji=0,mi=1,Rn=2,_h={L:mi,J:mi,G:mi,Z:mi,H:Rn,K:Rn},vs=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s));function Kr(s,t){return s.slideIn?t<=s.settle0?s.x:s.x+s.slideIn*vs((t-s.settle0)/(s.settle1-s.settle0)):!s.amp||t<=s.settle0?s.x:s.x+s.amp*Math.sin((t-s.settle0)*s.freq)*vs((t-s.settle0)/(s.settle1-s.settle0))}function Zr(s,t,e){if(s.type==="popup"){let i=1-vs((t-s.settle0)/(s.settle1-s.settle0));e.y0=s.y0,e.y1=s.y1*i-.05,e.k=i}else if(s.shift){let i=vs((t-s.settle0)/(s.settle1-s.settle0));e.y0=s.y0+s.shift*i,e.y1=s.y1+s.shift*i,e.k=1-i}else e.y0=s.y0,e.y1=s.y1,e.k=1;return e}var Ml={B:{type:"block",y0:0,y1:3.4,len:1.6},L:{type:"low",y0:0,y1:.95,len:.6},H:{type:"high",y0:.75,y1:3.6,len:.7},M:{type:"mover",y0:0,y1:2.6,len:1.8},P:{type:"popup",y0:0,y1:3.4,len:1.6},J:{type:"low",y0:0,y1:.95,len:.6,shift:2.6},K:{type:"high",y0:.75,y1:3.6,len:.7,shift:-.75},G:{type:"pit",y0:-3,y1:.2,len:6},C:{type:"crusher",y0:0,y1:3,len:1.5},D:{type:"drop",y0:0,y1:3.4,len:1.6,shift:12},R:{type:"roller",y0:0,y1:2.6,len:2.4,roll:1},W:{type:"pendulum",y0:.15,y1:3,len:2.2},Z:{type:"laser",y0:0,y1:.9,len:.4}},Hd="LHJKGZ",Vd=[["scatter",0,3,1],["hurdles",0,2,1],["ducks",250,2,1],["weave",700,2,2.2],["needle",800,1.5,2],["corridor",1e3,1.4,1.6],["movers",1200,1.5,2.4],["mixed",1300,1.5,3],["slalom",1700,1,2.4],["popups",1900,1,2.2],["squeeze",2200,.8,1.5],["shifters",2400,.8,2],["gauntlet",3e3,.5,4],["pits",900,1.2,1.8],["crushers",1500,1,2],["drops",1700,1,2],["lasers",1e3,1.2,1.8],["rollers",1300,1,2],["pendulums",1600,1,2]],Gd=["movers","popups","shifters","crushers","drops","rollers","pendulums"],Xr=[{name:"THE WARDEN",attacks:["drops","lasers","drops","needle"]},{name:"THE JUGGERNAUT",attacks:["rollers","crushers","rollers","scatter"]},{name:"THE HYDRA",attacks:["pendulums","popups","movers","pendulums"]}],Wd=["gauntlet","squeeze","slalom","needle","popups"],$r=class{constructor(t,e){this.mode=t,this.rng=new ue(e),this.obstacles=[],this.orbs=[],this.rows=[],this.path=[],this.phrases=[],this.pads=[],this.ev=0,this.lastEvent="",this.bossN=0,this.bossDone=!1,this.nextId=1,this.prev={s:0,end:20,lane:2,action:Ji},this.lastPhrase="",this.phrase=null,this.opening()}get d(){return mh(this.mode,this.prev.end)}get v(){return ms(this.mode,this.prev.end)}ensure(t){for(;this.prev.end<t;)this.nextPhrase()}opening(){this.begin("opening"),this.reward(.9,2),this.row("LLLLL",2,{orbs:!0}),this.row("B.BBB",1,{orbs:!0}),this.row("BBB.B",3,{orbs:!0}),this.end()}begin(t,e=null){this.phrase={id:this.nextId++,name:t,event:e,s:this.prev.end,orbs:0,got:0,pads:0,padGot:0,hit:!1,end:1/0},this.phrases.push(this.phrase)}end(){this.phrase.end=this.prev.end+6,this.phrase=null,this.reward(this.mode.zen?2.2:1.35-.55*this.d,this.clampLane(this.rng.int(0,4),2))}nextPhrase(){let t=this.mode;if(t.boss!=null&&!this.bossDone&&this.prev.end>=t.length*.34){this.bossDone=!0,this.fight(t.boss);return}for(;bl(this.ev)<this.prev.end-this.v*3;)this.ev++;if(this.prev.end+this.v>=bl(this.ev)){let o=this.ev++;!t.zen&&!t.length&&o%6===2?this.fight(this.bossN++%Xr.length):this.event();return}let e=this.rng,i=this.d,n=this.prev.end+this.mode.diffOffset,r=Vd.filter(([o,l])=>o!==this.lastPhrase&&(this.mode.phrases?this.mode.phrases.includes(o):n>=l||this.mode.early&&Gd.includes(o))&&!(this.mode.zen&&Wd.includes(o))).map(([o,,l,c])=>[o,l+(c-l)*i]),a=e.weighted(r);this.lastPhrase=a,this.begin(a),this[a](Math.round(4+4*i*e.range(.7,1.1))),this.end()}clampLane(t,e){let i=this.prev.lane;return Math.max(0,Math.min(4,Math.max(i-e,Math.min(i+e,t))))}step(t=2,e=0){let i=this.prev.lane,n=[];for(let r=0;r<5;r++){let a=Math.abs(r-i);a<=t&&a>=e&&n.push([r,a===0?.6:a===1?2:1.5])}return this.rng.weighted(n)}need(t,e){let i=Math.abs(t-this.prev.lane),n=this.prev.action,r=.2+.125*i;return e!==Ji&&(r=Math.max(r,.42+.05*i)),n===mi&&e!==Ji&&(r=Math.max(r,.74)),n===Rn&&e===mi&&(r=Math.max(r,.56)),r}gap(t,e,i=1,n=2){let r=(1.02-.56*this.d)*i*(this.mode.gapScale||1),a=this.prev.end+Math.max(r,this.need(t,e))*this.v;return xh(a,n,this.v)-this.prev.end}newRow(t){return{id:this.nextId++,s:t,end:t,phrase:this.phrase,n:0,passed:!1,near:!1,hit:!1}}row(t,e,i={}){let n=this.rng,r=this.v,a=_h[t[e]]||Ji,o=this.prev.end+this.gap(e,a,i.scale),l=this.newRow(o);for(let c=0;c<5;c++){let h=t[c];if(h===".")continue;let d=c;if(Hd.includes(h))for(;d+1<5&&t[d+1]===h;)d++;let u=this.add(Ml[h],o,(Ae(c)+Ae(d))/2,(d-c+1)*2.2/2-.12,l);h==="M"?(u.amp=n.range(2.6,4.6)*(n.chance(.5)?1:-1),u.freq=Math.PI*2/(r*n.range(1.1,1.5)),u.settle0=r*.42,u.settle1=r*1):h==="P"?(u.settle0=r*.78,u.settle1=r*1.3):h==="C"?(u.slideIn=(Math.sign(u.x-Ae(e))||1)*9,u.settle0=r*.55,u.settle1=r*1.25):h==="D"?(u.settle0=r*.62,u.settle1=r*1.3):h==="R"?(u.settle0=0,u.settle1=r*1.5):h==="W"?(u.amp=n.range(3,5)*(n.chance(.5)?1:-1),u.freq=Math.PI*2/(r*n.range(1.4,1.8)),u.settle0=r*.48,u.settle1=r*1.1):h==="Z"?(u.slideIn=(Math.sign(u.x)||(n.chance(.5)?1:-1))*11,u.settle0=r*.6,u.settle1=r*1.2):(h==="J"||h==="K")&&(u.settle0=r*.72,u.settle1=r*1.15),c=d}return this.commit(l,e,a,i)}add(t,e,i,n,r){let a={id:this.nextId++,...t,s:e,x:i,hw:n,row:r,danger:-9,dead:!1,passed:!1,warned:!1};return this.obstacles.push(a),r.n++,r.end=Math.max(r.end,e+a.len),a}commit(t,e,i,n={}){this.rows.push(t);let r={s:t.s,end:t.end,lane:e,action:i},a=n.orbs?1:this.mode.zen?.95:.62;return this.rng.chance(a)&&this.trail(this.prev,r),this.prev=r,this.path.push(r),r}trail(t,e,i=1){let n=this.v,r=e.s-t.end,a=Math.max(3.2,n*.072)/i,o=Ae(t.lane),l=Ae(e.lane),c=Math.min(r*.6,n*.42),h=n*ee.jumpTime*.5,d=(f,g)=>{let x=(g-(f.s+f.end)/2)/h;return f.action===mi?Math.max(0,1-x*x)*ee.jumpHeight:0},u=e.s+(e.action===mi?h*.4:-1);for(let f=t.end+2;f<u;f+=a){let g=o+(l-o)*vs((f-t.end-1)/c),x=e.action===Rn&&e.s-f<n*.14?.45:.7;this.orb(f,g,x+Math.max(d(t,f),d(e,f)))}}orb(t,e,i,n=!1,r=!1){(!this.mode.length||t<this.mode.length)&&(this.orbTotal=(this.orbTotal||0)+1),this.orbs.push({id:this.nextId++,s:t,x:e,y:i,prism:n,strike:r,phrase:n?null:this.phrase,got:!1,px:e,py:i,pull:0}),this.phrase&&!n&&this.phrase.orbs++}reward(t,e){let i=this.rng,n=this.v,r=this.prev,a=Math.max(t,.5)*n,o=r.end+4,l=Math.floor(a/Math.max(3.2,n*.072)),c=Ae(r.lane),h=Ae(e),d=i.chance(.35)&&!r.action?1.1:0;for(let f=0;f<l;f++){let g=f/l,x=(o+g*a-(r.s+r.end)/2)/(n*ee.jumpTime*.5),p=r.action===mi?Math.max(0,1-x*x)*ee.jumpHeight:0;this.orb(o+g*a,c+(h-c)*vs(g*1.3)+Math.sin(g*9)*d*g*(1-g)*4,.7+p)}if(r.s>0&&i.chance(.5)){let f=e<=2?e+i.int(1,2):e-i.int(1,2);this.orb(o+a*.6,Ae(f),i.chance(.5)?2.3:.9,!0)}let u={s:o+a,end:o+a,lane:e,action:Ji};this.prev=u,this.path.push(u)}event(){let t=(this.mode.zen?["rush","boost"]:["rush","surge","boost"]).filter(i=>i!==this.lastEvent),e=this.lastEvent=this.rng.pick(t);this.begin(e,e),this[e](),this.end()}hop(t,e,i=1,n=!1){let r=this.prev.end+Math.max(this.need(t,Ji)*this.v,.5*e*this.v),a={s:r,end:r,lane:t,action:Ji};this.trail(this.prev,a,i),n&&(this.pads.push({id:this.nextId++,s:r,x:Ae(t),got:!1,phrase:this.phrase}),this.phrase.pads++),this.prev=a,this.path.push(a)}fight(t){this.begin("boss","boss");let e=Xr[t],i=this.phrase;i.boss={kind:t,strikes:0},this.reward(2.4,this.prev.lane);for(let n=0;n<3;n++){for(let r=0;r<2+n;r++)this[e.attacks[(r+n)%e.attacks.length]](2);for(let r=0;r<4;r++)this.hop(this.step(1,r?1:0),.7),this.orb(this.prev.end,Ae(this.prev.lane),.95,!1,!0),i.boss.strikes++}i.boss.hp=Math.ceil(i.boss.strikes*.7),this.end()}rollers(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.8),i,"R");if(this.d>.4)for(let r=0;r<5;r++)r!==i&&n[r]==="."&&this.rng.chance(.3)&&(n[r]="B");this.row(n,i,{scale:1.05})}}pendulums(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.4),i,"W");this.row(n,i,{scale:1.15})}}lasers(t){for(let e=0;e<t;e++){let i=this.step(1);e%2&&this.d>.2?this.row(this.cells(this.density(),i),i):this.row(this.fillWith(this.cells(Math.floor(this.d*2.5),i),"Z"),i,{scale:1.05})}}rush(){let t=9+Math.round(this.d*4),e=this.prev.lane<2?1:-1;for(let i=0;i<t;i++)(this.prev.lane+e<0||this.prev.lane+e>=5)&&(e=-e,this.orb(this.prev.end+this.v*.2,Ae(this.prev.lane),1.6,!0)),this.hop(this.prev.lane+e,.62,2)}boost(){let t=7+Math.round(this.d*3);for(let e=0;e<t;e++)this.hop(this.step(1,1),.72,1,!0)}surge(){let t=2+Math.round(this.d*2),e=(this.mode.phrases||["needle","mixed","scatter"]).filter(i=>!["corridor","squeeze","gauntlet","slalom"].includes(i));for(let i=0;i<3;i++)this[this.rng.pick(e)](t)}cells(t,e,i="B"){let n=Array(5).fill("."),r=[0,1,2,3,4].filter(a=>a!==e);for(let a=0;a<t&&r.length;a++)n[r.splice(this.rng.int(0,r.length-1),1)[0]]=i;return n}fillWith(t,e){return t.map(i=>i==="."?e:i)}density(){return Math.min(4,1+Math.floor(this.d*3.2+this.rng.next()*1.4))}scatter(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(this.density(),i);i!==this.prev.lane&&this.rng.chance(.7)&&(n[this.prev.lane]="B"),this.row(n,i)}}bars(t,e){for(let i=0;i<t;i++){let n=this.step(1);i%2&&this.d>.12?this.row(this.cells(this.density(),n),n):this.row(this.fillWith(this.cells(Math.floor(this.d*3),n),e),n)}}hurdles(t){this.bars(t,"L")}ducks(t){this.bars(t,"H")}weave(t){let e=this.rng.chance(.5);for(let i=0;i<t;i++,e=!e){let n=this.step(this.d>.5?1:0);this.row(this.fillWith(this.cells(this.d>.4?2:0,n),e?"L":"H"),n)}}needle(t){for(let e=0;e<t;e++){let i=this.step(2,1);this.row(this.cells(4,i),i)}}slalom(t){let e=this.prev.lane<2?1:this.prev.lane>2?-1:this.rng.pick([1,-1]);for(let i=0;i<t+2;i++){(this.prev.lane+e<0||this.prev.lane+e>=5)&&(e=-e);let n=this.prev.lane+e;this.row(this.cells(4,n),n,{scale:i?.66:1,orbs:!0})}}mixed(t){for(let e=0;e<t;e++){let i=this.step(2),n=[];for(let r=0;r<5;r++)n.push(this.rng.weighted(r===i?[[".",1.2],["L",1.5],["H",1.5]]:[["B",2.4+this.d*2],["L",1],["H",1],[".",1.2-this.d]]));n.every(r=>r===".")&&(n[(i+1)%5]="B"),this.row(n,i)}}movers(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.8),i,"M");if(this.d>.45)for(let r=0;r<5;r++)r!==i&&n[r]==="."&&this.rng.chance(.4)&&(n[r]="B");this.d>.5&&this.rng.chance(.35)&&(n[i]=this.rng.pick(["L","H"])),this.row(n,i,{scale:1.1})}}popups(t){for(let e=0;e<t;e++){let i=this.step(2,1),n=this.cells(2+Math.floor(this.d*2),i,"P");n[this.prev.lane]="P",this.row(n,i)}}shifters(t){for(let e=0;e<t;e++){let i=this.step(1);this.row(this.fillWith(this.cells(Math.floor(this.d*2.4),i),this.rng.pick(["J","K"])),i,{scale:1.1})}}corridor(t){for(let e=0;e<Math.ceil(t/3);e++){let i=this.step(2,1),n=this.v,r=n*this.rng.range(.9,1.3),a=this.prev.end+this.gap(i,Ji,1.1,r),o=this.newRow(a),l={type:"wall",y0:0,y1:2.6,len:r};for(let d=0;d<5;d++)d!==i&&this.add(Math.abs(d-i)===1?l:Ml.B,a,Ae(d),.98,o);o.end=a+2,this.commit(o,i,Ji,{orbs:!0});let c=this.rng.pick(["L","H"]),h=this.newRow(a+r*.55);this.add(Ml[c],h.s,Ae(i),.98,h),this.commit(h,i,_h[c],{orbs:!0}),this.prev={...this.prev,end:a+r},this.path.push({s:a+r,end:a+r,lane:i,action:Ji})}}squeeze(t){for(let e=0;e<Math.ceil(t/3);e++){let i=this.clampLane(this.rng.int(1,3),2),n=Array(5).fill("."),r=[0,4,1,3,2].filter(a=>a!==i);for(let a=0;a<3;a++)n[r[a]]="B",a===2&&(n[r[3]]="B"),this.row([...n],i,{scale:.62,orbs:!0});this.row(this.rng.pick(["LLLLL","HHHHH"]),i)}}gauntlet(t){for(let e=0;e<t+1;e++)this[this.rng.pick(["needle","mixed","movers","popups","shifters","weave","pits","crushers","drops","lasers","rollers","pendulums"])](1)}pits(t){for(let e=0;e<t;e++){let i=this.step(1),n=this.cells(Math.max(0,this.density()-1),i);if(this.d>.25&&this.rng.chance(.3))this.row("GGGGG",i);else{n[i]="G";for(let r of[i-1,i+1])n[r]==="."&&this.rng.chance(.25+this.d*.4)&&(n[r]="G");this.row(n,i)}}}crushers(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(2+Math.floor(this.d*1.6),i,"C");this.row(n,i,{scale:1.12})}}drops(t){for(let e=0;e<t;e++){let i=this.step(2,1),n=this.cells(1+Math.floor(this.d*2.4),i,"D");n[this.prev.lane]="D",this.row(n,i,{scale:1.08})}}prune(t){let e=(i,n)=>{let r=0;for(;r<i.length&&n(i[r]);)r++;r&&i.splice(0,r)};this.obstacles.length&&this.obstacles[0].s<t&&(this.obstacles=this.obstacles.filter(i=>i.s+i.len>t)),this.orbs.length&&(this.orbs[0].s<t||this.orbs[0].got)&&(this.orbs=this.orbs.filter(i=>i.s>t&&!i.got)),e(this.pads,i=>i.s<t),e(this.rows,i=>i.passed),e(this.path,i=>i.end<t),e(this.phrases,i=>i.done)}};var qd=1/120,Sl={y0:0,y1:0,k:1},Jr=(s,t,e)=>Math.max(t,Math.min(e,s)),wl=s=>Jr(Math.round(s/2.2+4/2),0,4),Js=class{constructor(t,e,i="meridian"){this.mode=t,this.world=i,this.visited=[i],this.deck=new qr(e),this.lastDir=1,this.gen=new $r(t,e),this.events=[],this.boss=null,this.time=0,this.dist=0,this.boost=.35,this.speed=t.v0*1.35,this.timeLeft=t.limit||0,this.p={x:0,y:0,vx:0,vy:0,lane:2,ground:!0,slide:0,slideHeld:!1,jumpBuf:0,mouse:null,h:ee.height},this.score=0,this.combo=0,this.mult=1,this.comboT=0,this.energy=t.startEnergy,this.ready=!1,this.od=0,this.odUsed=0,this.odSmash=0,this.odBlend=0,this.grace=0,this.shield=t.shield,this.shieldT=0,this.invuln=0,this.slow=0,this.orbStreak=0,this.orbT=0,this.alive=!0,this.over=!1,this.finished=!1,this.sector=1,this.lastHit=0,this.odTime=t.odTime||Ai.time,this.odMax=t.odMax||Ai.maxTime,this.comboTime=t.comboTime||Zs,this.magnet=t.magnet||1,t.length?this.portal={s:t.length,worlds:[i,i],finish:!0}:this.nextPortal(),this.stats={orbs:0,prisms:0,bosses:0,events:0,near:0,dodges:0,perfect:0,smashes:0,bestSmash:0,overdrives:0,hits:0,maxCombo:0,maxMult:1,worlds:1,maxSpeed:0,jumps:0,slides:0,nearStreak:0,bestNearStreak:0,cleanDist:0},this.gen.ensure(fl)}emit(t,e={}){e.type=t,this.events.push(e)}get invincible(){return this.od>0||this.grace>0}get multTotal(){return this.mult*(this.od>0?2:1)*(this.surge?2:1)}move(t){let e=this.p,i=Jr(e.lane+t,0,4);e.mouse=null,this.lastDir=t,i!==e.lane&&(e.lane=i,this.emit("lane",{dir:t}))}setMouse(t){this.p.mouse=Jr(t,-1,1)*Ae(4)}jump(){this.p.jumpBuf=ee.jumpBuffer}slide(){let t=this.p;t.slideHeld=!0,t.ground||(t.vy=Math.min(t.vy,-26)),t.slide<=0&&(this.stats.slides++,this.emit("slide")),t.slide=ee.slideTime,t.jumpBuf=0}slideEnd(){this.p.slideHeld=!1}overdrive(){return!this.alive||this.over||this.energy<100||this.od>0?!1:(this.od=this.odTime,this.odUsed=this.odTime,this.odSmash=0,this.energy=0,this.ready=!1,this.grace=0,this.stats.overdrives++,this.comboT=this.comboTime,this.emit("overdrive"),!0)}update(t){if(!this.alive||this.over)return;let e=Math.max(1,Math.ceil(t/qd));for(let i=0;i<e&&this.alive&&!this.over;i++)this.step(t/e);this.gen.ensure(this.dist+fl),this.gen.prune(this.dist-16)}step(t){let e=this.mode,i=this.p,n=this.stats;this.time+=t,this.odBlend+=((this.od>0?1:0)-this.odBlend)*(1-Math.exp(-t*(this.od>0?9:2.6))),this.boost*=Math.exp(-t*1.4),this.slow*=Math.exp(-t*2.4),this.speed=ms(e,this.dist)*(1+(Ai.speed-1)*this.odBlend+this.boost)*(1-this.slow);let r=this.speed*t;if(this.dist+=r,n.maxSpeed=Math.max(n.maxSpeed,Yn(this.speed)),n.cleanDist=Math.max(n.cleanDist,this.dist-this.lastHit),this.score+=r*pi.metre*this.multTotal,e.limit&&(this.timeLeft-=t)<=0){this.timeLeft=0,this.over=!0,n.bestSmash=Math.max(n.bestSmash,this.odSmash),this.emit("timeup");return}this.od>0&&(this.od-=t)<=0&&(this.od=0,this.grace=Ai.grace,n.bestSmash=Math.max(n.bestSmash,this.odSmash),this.emit("odend",{smashed:this.odSmash})),this.grace=Math.max(0,this.grace-t),this.invuln=Math.max(0,this.invuln-t),e.regen&&this.shield<e.shield&&(this.shieldT+=t)>=e.regen&&(this.shield=e.shield,this.shieldT=0,this.emit("shield")),(this.orbT-=t)<=0&&(this.orbStreak=0),this.combo>0&&this.od<=0&&(this.comboT-=t)<=0&&this.fadeCombo();let a=i.mouse!==null,o=a?i.mouse:Ae(i.lane),l=i.x;if(i.x+=(o-i.x)*(1-Math.exp(-t*(a?ee.mouseSharpness:ee.laneSharpness))),a&&(i.lane=wl(i.x)),this.dist>=this.portal.s)if(!this.portal.finish)this.enterPortal();else{this.over=this.finished=!0,this.portal.s=1e12,this.emit("finish");return}i.slide>0&&(i.slide-=t,i.slideHeld&&(i.slide=Math.max(i.slide,.05))),i.jumpBuf>0&&(i.jumpBuf-=t,i.ground&&(i.vy=ee.jumpVel,i.ground=!1,i.slide=0,i.slideHeld=!1,i.jumpBuf=0,n.jumps++,this.emit("jump"))),i.ground||(i.vy-=ee.gravity*t,i.y+=i.vy*t,i.y<=0&&(i.y=0,i.ground=!0,this.emit("land",{v:-i.vy}),i.vy=0)),i.h=i.slide>0?ee.slideHeight:ee.height,this.collide(l),this.alive&&(i.vx=(i.x-l)/t,this.collect(t),this.passRows())}nextPortal(){this.portal={s:gs(this.sector),worlds:this.deck.draw(this.world,this.visited),near:!1}}get portalSide(){return this.p.x<-.3?0:this.p.x>.3?1:this.lastDir<0?0:1}enterPortal(){let t=this.portalSide,e=!this.visited.includes(this.portal.worlds[t]);this.world=this.portal.worlds[t],this.sector++,e&&(this.visited.push(this.world),this.stats.worlds=this.visited.length),this.emit("portal",{world:this.world,side:t,fresh:e,n:this.sector,pts:this.addScore(e?pi.discover:pi.portal)}),this.addCombo(3,!0),this.nextPortal()}collide(t){let e=this.p,i=this.speed;for(let n of this.gen.obstacles){let r=n.s-this.dist;if(r>i*2)break;if(!n.warned&&n.settle1&&r<n.settle1&&(n.warned=!0,this.emit("warn",{o:n,x:n.x})),n.dead||n.passed)continue;if(r+n.len<=-ee.halfLen){n.passed=!0,this.passObstacle(n);continue}if(r>i*.45)continue;let a=Kr(n,Math.max(0,r)),o=n.hw+ee.halfW;if(Zr(n,Math.max(0,r),Sl),Math.abs(e.x-a)<o&&e.y<Sl.y1-.08&&e.y+e.h>Sl.y0+.04){if(r>=ee.halfLen){n.danger=this.time;continue}if(!(n.type==="pit"&&this.invincible)){if(this.invincible){this.smash(n,a);continue}if(n.type!=="wall"&&o-Math.abs(e.x-a)<ee.edgeGrace){let c=Math.sign(t-a)||Math.sign(e.x-a)||1;e.x=a+c*(o+.01),e.mouse===null&&Math.abs(Ae(e.lane)-a)<o&&(e.lane=wl(e.x+c*2.2*.45)),this.time-n.scraped<.25||(n.scraped=this.time,this.emit("scrape",{x:e.x-c*.5,side:c,edge:!0}));continue}if(n.type==="wall"&&Math.abs(t-a)>=o-.02&&r<-ee.halfLen){let c=Math.sign(t-a)||1;e.x=a+c*o,e.mouse===null&&(e.lane=wl(e.x)),this.time-n.scraped<.25||(n.scraped=this.time,this.emit("scrape",{x:e.x-c*.5,side:c}));continue}if(this.invuln>0){n.dead=!0,n.row.hit=!0,this.emit("ghost",{o:n,x:a});continue}if(this.hit(n,a),!this.alive)return}}}}passObstacle(t){if(t.row.near||t.row.hit||this.invincible)return;let e=this.p,i=this.time-t.danger,n=Math.abs(e.x-t.x)-t.hw-ee.halfW,r=n<0;if(i<(r?.17:.24)||!r&&n<.28&&t.type!=="wall"){let a=this.stats;t.row.near=!0,a.near++,a.nearStreak++,a.bestNearStreak=Math.max(a.bestNearStreak,a.nearStreak);let o=this.addScore(pi.near*(this.mode.nearMul||1)*(1+Math.min(a.nearStreak-1,4)*.25));this.addEnergy(An.near),this.addCombo(3,!0),this.emit("near",{pts:o,streak:a.nearStreak,side:r?0:Math.sign(t.x-e.x)||1,o:t})}}passRows(){for(let t of this.gen.rows){if(t.end>this.dist-ee.halfLen-.5)break;t.passed||(t.passed=!0,!t.hit&&(this.stats.dodges++,t.near||(this.stats.nearStreak=0),this.addCombo(1,!1),this.addEnergy(An.dodge),this.emit("dodge")))}this.surge=!1;for(let t of this.gen.phrases){if(t.s-this.speed*(t.boss?2.6:1.9)>this.dist)break;t.event&&(t.told||(t.told=!0,t.boss?(this.boss={...t.boss,max:t.boss.hp,name:Xr[t.boss.kind].name,down:!1,ph:t},this.emit("bossIn",{boss:this.boss})):this.emit("event",{name:t.event})),t.event==="surge"&&this.dist>=t.s&&this.dist<t.end&&(this.surge=!0))}for(let t of this.gen.phrases){if(t.end>this.dist)break;if(!t.done){if(t.done=!0,t.boss){this.boss&&!this.boss.down&&this.emit("bossEscape",{boss:this.boss}),this.boss=null;continue}if(t.event){let e=t.event==="rush"?t.got>=t.orbs*.85:t.event==="boost"?t.padGot>=t.pads-1:!t.hit;e&&(this.stats.events=(this.stats.events||0)+1),this.emit("eventEnd",{name:t.event,ok:e,pts:e?this.addScore(pi.event):0,got:t.event==="boost"?t.padGot:t.got,of:t.event==="boost"?t.pads:t.orbs}),e&&(this.addEnergy(An.perfect),this.addCombo(5,!0));continue}if(!t.hit&&t.orbs>=6&&t.got>=t.orbs*.85){this.stats.perfect++;let e=this.addScore(pi.perfect);this.addEnergy(An.perfect),this.addCombo(5,!0),this.emit("perfect",{pts:e})}}}}collect(t){let e=this.p,i=this.od>0,n=e.y+e.h*.6;for(let r of this.gen.orbs){let a=r.s-this.dist;if(a>46)break;if(r.got||a<-2.5)continue;if(i||r.pull>0){r.pull=Math.min(1,r.pull+t*4);let l=1-Math.exp(-t*26*r.pull*(1-Jr(a/46,0,1)));r.px+=(e.x-r.px)*l,r.py+=(n-r.py)*l}let o=this.magnet;Math.abs(a)<1.3*o&&Math.abs(r.px-e.x)<(r.prism?1.3:1.15)*o&&Math.abs(r.py-n)<1.25*o&&this.take(r,i)}for(let r of this.gen.pads){let a=r.s-this.dist;if(a>3)break;r.got||a<-2||Math.abs(a)<1.6&&Math.abs(r.x-e.x)<1.35&&e.y<1.6&&(r.got=!0,r.phrase&&r.phrase.padGot++,this.boost=Math.min(.42,this.boost+.2),this.addEnergy(An.prism*.4),this.addCombo(2,!0),this.emit("pad",{pts:this.addScore(pi.pad),x:r.x}))}}take(t,e){t.got=!0,t.phrase&&t.phrase.got++,this.orbStreak++,this.orbT=.9,this.stats.orbs++,t.prism&&this.stats.prisms++,t.strike&&this.strike(e);let i=this.addScore((t.prism?pi.prism:pi.orb)*(e?Ai.orbValue:1));e?this.extend(t.prism?.8:Ai.orbExtend):this.addEnergy(t.prism?An.prism:An.orb),this.addCombo(t.prism?5:1,!0),this.emit("orb",{o:t,pts:i,streak:this.orbStreak,prism:t.prism,hot:e})}strike(t){let e=this.boss;!e||e.down||(e.hp=Math.max(0,e.hp-(t?2:1)),this.addScore(pi.strike),this.emit("strike",{boss:e}),e.hp<=0&&(e.down=!0,this.stats.bosses=(this.stats.bosses||0)+1,this.addEnergy(40),this.addCombo(10,!0),this.emit("bossDown",{boss:e,pts:this.addScore(pi.boss)})))}extend(t){let e=Math.min(t,this.odMax-this.odUsed,this.odTime-this.od);e>0&&(this.od+=e,this.odUsed+=e)}smash(t,e){let i=this.od>0;t.dead=!0,t.row.near=!0;let n=0;i&&(this.stats.smashes++,this.odSmash++,n=this.addScore(pi.smash),this.extend(Ai.smashExtend),this.addCombo(1,!0)),this.emit("smash",{o:t,x:e,pts:n,n:this.odSmash})}hit(t,e){let i=this.mode;if(t.dead=!0,t.row.hit=!0,t.row.phrase&&(t.row.phrase.hit=!0),this.stats.nearStreak=0,i.zen){this.invuln=.5,this.slow=.18,this.emit("ghost",{o:t,x:e,zen:!0});return}this.stats.hits++,this.lastHit=this.dist;let n=this.combo;if(this.setCombo(0),i.lethal&&this.shield<=0){this.alive=!1,this.stats.bestSmash=Math.max(this.stats.bestSmash,this.odSmash),this.emit("death",{o:t,x:e,lost:n});return}i.lethal&&(this.shield--,this.shieldT=0),i.hitPenalty&&(this.timeLeft=Math.max(.01,this.timeLeft-i.hitPenalty)),this.invuln=1.6,this.slow=.5,this.emit("hit",{o:t,x:e,lost:n,penalty:i.hitPenalty})}addScore(t){let e=Math.round(t*this.multTotal);return this.score+=e,e}addEnergy(t){this.od>0||(this.energy=Math.min(100,this.energy+t*(this.mode.energyMul||1)),this.energy>=100&&!this.ready&&(this.ready=!0,this.emit("ready")))}addCombo(t,e){e&&(this.comboT=this.comboTime),this.setCombo(this.combo+t)}setCombo(t){let e=this.mult,i=0;for(;i+1<qn.length&&t>=qn[i+1];)i++;this.combo=t,this.mult=i+1,this.stats.maxCombo=Math.max(this.stats.maxCombo,t),this.stats.maxMult=Math.max(this.stats.maxMult,this.mult),this.mult!==e&&this.emit("mult",{up:this.mult>e,mult:this.mult})}fadeCombo(){this.comboT=1.3,this.setCombo(this.mult>1?qn[this.mult-1]-1:0),this.emit("fade")}};var xs=class{constructor({useOD:t=!1,err:e=0,rand:i=Math.random}={}){Object.assign(this,{useOD:t,err:e,rand:i,done:null,seen:null,miss:!1})}update(t){let e=t.dist,i=t.speed;this.useOD&&t.energy>=100&&t.overdrive();let n=t.gen.path.find(o=>o.end+ee.halfLen+.1>e);if(!n||(this.seen!==n&&(this.seen=n,this.miss=this.rand()<this.err),this.miss)||(n.lane!==t.p.lane&&t.move(Math.sign(n.lane-t.p.lane)),this.done===n))return;let r=(n.s+n.end)/2-e,a=Math.abs(t.p.x-Ae(n.lane))<1.6;n.action===mi&&r<i*ee.jumpTime*.5&&a&&(t.jump(),this.done=n),n.action===Rn&&r<i*.2+.5&&(t.slide(),t.slideEnd(),this.done=n)}};var oe=(s,t,e,i,n,r=null)=>({id:s,name:t,desc:e,goal:i,value:n,reward:r}),Kn=[oe("ignition","IGNITION","Activate OVERDRIVE",1,s=>s.overdrives,["trail","helix"]),oe("warm","WARMED UP","Reach a x3 multiplier",3,s=>s.maxMult,["orb","shard"]),oe("close","TOO CLOSE","5 near misses in one run",5,s=>s.near,["fx","shards"]),oe("escape","ESCAPE VELOCITY","Travel 1,500 m in one run",1500,s=>s.dist,["env","hexcore"]),oe("clean","CLEAN LINE","4 perfect sequences in one run",4,s=>s.perfect,["orb","halo"]),oe("wreck","WRECKING LIGHT","Smash 12 hazards in one OVERDRIVE",12,s=>s.bestSmash,["od","fracture"]),oe("overclock","OVERCLOCKED","Reach a x6 multiplier",6,s=>s.maxMult,["trail","ribbon"]),oe("horizon","EVENT HORIZON","Travel 4,000 m in one run",4e3,s=>s.dist,["env","prism"]),oe("razor","RAZOR","15 near misses in one run",15,s=>s.near,["trail","pulse"]),oe("wish","DEATH WISH","4 near misses back to back",4,s=>s.bestNearStreak,["fx","rings"]),oe("chain","CHAIN REACTION","4 OVERDRIVES in one run",4,s=>s.overdrives,["od","singularity"]),oe("untouched","UNTOUCHED","3,000 m without taking a hit",3e3,s=>s.mode==="zen"?0:s.cleanDist,["trail","spectrum"]),oe("seven","SEVEN FIGURES","Score 1,000,000 in Classic",1e6,s=>s.mode==="classic"?s.score:0,["env","blackline"]),oe("clock","AGAINST THE CLOCK","Score 750,000 in Time Attack",75e4,s=>s.mode==="time"?s.score:0,["fx","pixels"]),oe("flow","FLOW STATE","Collect 300 orbs in one Zen run",300,s=>s.mode==="zen"?s.orbs:0,["orb","cube"]),oe("driver","DAILY DRIVER","Finish a Daily Challenge run",1,s=>s.mode==="daily"&&s.finished?1:0,["orb","delta"]),oe("again","ONE MORE TIME","Beat your own Daily best on the same day",1,s=>s.mode==="daily"&&s.finished&&s.prevDaily>0&&s.score>s.prevDaily?1:0,["trail","comet"]),oe("terminal","TERMINAL VELOCITY","Travel 8,000 m in one run",8e3,s=>s.dist,["od","whiteout"]),oe("barrier","SOUND BARRIER","Hit 1,235 km/h",1235,s=>s.maxSpeed),oe("cold","COLD RUN","Travel 2,500 m without OVERDRIVE",2500,s=>s.overdrives||s.mode==="zen"?0:s.dist),oe("redline","REDLINE","Reach the maximum x8 multiplier",8,s=>s.maxMult),oe("jumper","WORLD HOPPER","Visit 4 worlds in one run",4,s=>s.worlds,["trail","prismatic"]),oe("voyager","VOYAGER","Visit 8 worlds in one run",8,s=>s.worlds,["orb","star"]),oe("campaign","CAMPAIGN",`Finish all ${Ie.length} levels`,Ie.length,(s,t)=>Ie.filter((e,i)=>$n.some(n=>t.levels[i]?.[n]?.stars?.[0])).length),oe("ace","ACE","Earn all three stars on a Hard level",1,(s,t)=>Object.values(t.levels).some(e=>e.hard?.stars?.every(Boolean))?1:0),oe("tourist","GRAND TOUR",`Race in all ${Object.keys(be).length} worlds`,Object.keys(be).length,(s,t)=>t.envs.length,["od","solar"]),oe("slayer","GIANT SLAYER","Bring down a boss",1,s=>s.bosses||0),oe("titan","TITAN FALL","Bring down two bosses in one run",2,s=>s.bosses||0),oe("showtime","SHOWTIME","Clear 6 events in one run",6,s=>s.events||0)],Ri={env:{name:"WORLD",items:Object.fromEntries(Object.values(be).map(s=>[s.id,[s.name,s.desc]]))},trail:{name:"TRAIL",items:{ion:["ION","Twin engine wash"],helix:["HELIX","Two strands, one path"],ribbon:["RIBBON","A wide sheet of light"],pulse:["PULSE","Chevrons off each wingtip"],spectrum:["SPECTRUM","Four-line light staff"],comet:["COMET","Burning triple plume"],prismatic:["PRISMATIC","Every colour at once"]}},fx:{name:"IMPACT FX",items:{sparks:["SPARKS","Hot streaks"],shards:["SHARDS","Broken glass"],rings:["RINGS","Sonic ripples"],pixels:["PIXELS","Voxel scatter"]}},orb:{name:"ENERGY",items:{orb:["ORB","Standard issue"],shard:["SHARD","Cut crystal"],halo:["HALO","Hex rings"],cube:["CUBE","Perfect solids"],delta:["DELTA","Tetrahedra"],star:["STAR","Spiked sparks"]}},od:{name:"OVERDRIVE",items:{hyperlight:["HYPERLIGHT","Everything turns to light"],fracture:["FRACTURE","Reality splinters at the edges"],singularity:["SINGULARITY","Space bends around you"],whiteout:["WHITEOUT","Colour itself burns away"],solar:["SOLAR","Ride the flare"]}}},yh={};for(let s of Kn)s.reward&&(yh[s.reward.join(":")]=s);var js=(s,t)=>yh[`${s}:${t}`]||null,jr=class{constructor(t){this.save=t}get d(){return this.save.data}viaPortal(t,e){return t==="env"&&e!=="meridian"&&!js(t,e)}has(t,e){if(this.viaPortal(t,e))return this.d.envs.includes(e);let i=js(t,e);return!i||!!this.d.ach[i.id]}isNew(t,e){return(!!js(t,e)||this.viaPortal(t,e))&&this.has(t,e)&&!this.d.seen.includes(`${t}:${e}`)}get newCount(){let t=0;for(let e in Ri)for(let i in Ri[e].items)this.isNew(e,i)&&t++;return t}markSeen(t){for(let e in Ri[t].items)this.isNew(t,e)&&this.d.seen.push(`${t}:${e}`)}snapshot(t,e,i=!1){let n=t.stats,r=this.d.daily[ps()];return{...n,bestSmash:Math.max(n.bestSmash,t.odSmash),score:Math.floor(t.score),dist:t.dist,time:t.time,mode:t.mode.id,env:e,route:t.visited,finished:i,prevDaily:r?r.score:0}}check(t){let e=[];for(let i of Kn)!this.d.ach[i.id]&&i.value(t,this.d)>=i.goal&&(this.d.ach[i.id]=new Date().toISOString(),e.push(i));return e.length&&this.save.write(),e}next(t){let e=null;for(let i of Kn){if(this.d.ach[i.id])continue;let n=Math.min(1,i.value(t,this.d)/i.goal);(!e||n>e.pct)&&(e={a:i,pct:n,value:Math.min(i.goal,i.value(t,this.d))})}return e}commit(t){let e=this.d,i=e.totals,n=e.best[t.mode]||{score:0,dist:0,time:0,combo:0,speed:0};i.runs++,i.time+=t.time;for(let o of["dist","orbs","prisms","near","perfect","smashes","overdrives","hits","score"])i[o]+=t[o];for(let o of["maxCombo","maxMult","maxSpeed","bestSmash","bestNearStreak"])i[o]=Math.max(i[o],t[o]);let r=t.score>n.score,a=n.score;if(t.mode==="daily"){let o=ps(),l=e.daily[o]||{score:0,dist:0,runs:0};a=l.score,r=t.score>l.score,e.daily[o]={score:Math.max(l.score,t.score),dist:Math.max(l.dist,t.dist),runs:l.runs+1};let c=Object.keys(e.daily).sort();for(;c.length>60;)delete e.daily[c.shift()]}return t.mode==="level"?(this.save.write(),{isBest:!1,previous:0}):(e.best[t.mode]={score:Math.max(n.score,t.score),dist:Math.max(n.dist,t.dist),time:Math.max(n.time,t.time),combo:Math.max(n.combo,t.maxCombo),speed:Math.max(n.speed,t.maxSpeed)},this.save.write(),{isBest:r,previous:a})}commitLevel(t,{i:e,diff:i},n){this.commit(t);let r=this.d.levels[e]||={},a=r[i]||{stars:[!1,!1,!1],score:0},o=n.finished,l=[o,o&&n.stats.orbs>=n.gen.orbTotal*uh,o&&n.stats.hits===0],c=a.stars.map((d,u)=>d||l[u]),h=c.filter(Boolean).length-a.stars.filter(Boolean).length;return r[i]={stars:c,score:o?Math.max(a.score,t.score):a.score},this.save.write(),{i:e,diff:i,got:l,stars:c,isBest:o&&t.score>a.score,previous:a.score,bonus:h*150*(1+$n.indexOf(i)),next:o&&e+1<Ie.length?e+1:null}}levelBest(t,e){return{score:this.d.levels[t]?.[e]?.score||0,dist:0}}levelOpen(t){return t===0||$n.some(e=>this.d.levels[t-1]?.[e]?.stars?.[0])}levelsDone(){return Ie.filter((t,e)=>$n.some(i=>this.d.levels[e]?.[i]?.stars?.[0])).length}starCount(){let t=0;for(let e in this.d.levels)for(let i in this.d.levels[e])t+=this.d.levels[e][i].stars.filter(Boolean).length;return t}bestFor(t){return t==="daily"?this.d.daily[ps()]||{score:0,dist:0,runs:0}:this.d.best[t]||{score:0,dist:0}}};var Vh=0,jl=1,Gh=2;var yr=1,Wh=2,zs=3,Oi=0,$e=1,de=2,as=0,Hs=1,_n=2,Ql=3,tc=4,qh=5;var os=100,Xh=101,$h=102,Yh=103,Kh=104,Zh=200,Jh=201,jh=202,Qh=203,ec=204,ic=205,tu=206,eu=207,iu=208,nu=209,su=210,ru=211,au=212,ou=213,lu=214,ba=0,Ma=1,Sa=2,Ds=3,wa=4,Ea=5,Ta=6,Aa=7,nc=0,cu=1,hu=2,sn=0,sc=1,rc=2,ac=3,oc=4,lc=5,cc=6,hc=7;var uc=300,ls=301,Vs=302,to=303,eo=304,Ra=1e3,Qi=1001,Ca=1002,ze=1003,uu=1004;var br=1005;var He=1006,io=1007;var yn=1008;var yi=1009,dc=1010,fc=1011,Gs=1012,no=1013,Wi=1014,qi=1015,bi=1016,so=1017,ro=1018,cs=1020,pc=35902,mc=35899,gc=1021,vc=1022,Xi=1023,vn=1026,bn=1027,xc=1028,ao=1029,zn=1030,oo=1031;var lo=1033,Mr=33776,Sr=33777,wr=33778,Er=33779,co=35840,ho=35841,uo=35842,fo=35843,po=36196,mo=37492,go=37496,vo=37488,xo=37489,Tr=37490,_o=37491,yo=37808,bo=37809,Mo=37810,So=37811,wo=37812,Eo=37813,To=37814,Ao=37815,Ro=37816,Co=37817,Po=37818,Io=37819,Lo=37820,Do=37821,No=36492,Uo=36494,Oo=36495,Fo=36283,Bo=36284,Ar=36285,ko=36286;var sr=2300,Pa=2301,_a=2302,Xl=2303,$l=2400,Yl=2401,Kl=2402;var du=3200;var _c=0,fu=1,Mn="",xi="srgb",ts="srgb-linear",rr="linear",ne="srgb";var ya=7680;var pu=519,mu=512,gu=513,vu=514,yc=515,xu=516,_u=517,bc=518,Mc=519,yu=35044,Rr=35048;var Sc="300 es",Pi=2e3,ar=2001;function Xd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function $d(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bu(){let s=or("canvas");return s.style.display="block",s}var bh={},Ns=null;function wc(...s){let t="THREE."+s.shift();Ns?Ns("log",t,...s):console.log(t,...s)}function Mu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function It(...s){s=Mu(s);let t="THREE."+s.shift();if(Ns)Ns("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Lt(...s){s=Mu(s);let t="THREE."+s.shift();if(Ns)Ns("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function nr(...s){let t=s.join(" ");t in bh||(bh[t]=!0,It(...s))}function Su(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var wu={[ba]:ba,[Sa]:Ta,[wa]:wa,[Ds]:Ea,[Ma]:Ma,[Ta]:Sa,[Aa]:Aa,[Ea]:Ds},tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var El=Math.PI/180,Ia=180/Math.PI;function Cr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[s&255]+Je[s>>8&255]+Je[s>>16&255]+Je[s>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function Yd(s,t){return(s%t+t)%t}function Tl(s,t,e){return(1-e)*s+e*t}function Eu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ec(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kd(s,t){if(t.constructor===Float32Array)return s;let e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Zd(s,t){if(t.constructor===Float32Array)return s;let e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Li=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*x;p<0&&(u=-u,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let _=Math.acos(p),E=Math.sin(_);m=Math.sin(m*_)/E,o=Math.sin(o*_)/E,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new U,Mh=new Li,Nt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=n[0],p=n[3],m=n[6],_=n[1],E=n[4],M=n[7],T=n[2],w=n[5],v=n[8];return r[0]=a*x+o*_+l*T,r[3]=a*p+o*E+l*w,r[6]=a*m+o*M+l*v,r[1]=c*x+h*_+d*T,r[4]=c*p+h*E+d*w,r[7]=c*m+h*M+d*v,r[2]=u*x+f*_+g*T,r[5]=u*p+f*E+g*w,r[8]=u*m+f*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new Nt,Sh=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){let s={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(n.r=gn(n.r),n.g=gn(n.g),n.b=gn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(n.r=Ls(n.r),n.g=Ls(n.g),n.b=Ls(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Mn?rr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ts]:{primaries:t,whitePoint:i,transfer:rr,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:t,whitePoint:i,transfer:ne,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),s}var Kt=Jd();function gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _s,La=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_s===void 0&&(_s=or("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=_s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=or("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=gn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gn(e[i]/255)*255):e[i]=gn(e[i]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jd=0,Us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Cl(n[a].image)):r.push(Cl(n[a]))}else r=Cl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Cl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?La.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Qd=0,Pl=new U,ui=class s extends tn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Qi,n=Qi,r=He,a=yn,o=Xi,l=yi,c=s.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Cr(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ra:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ra:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=uc;ui.DEFAULT_ANISOTROPY=1;var ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(f+1)/2,T=(m+1)/2,w=(h+u)/4,v=(d+x)/4,S=(g+p)/4;return E>M&&E>T?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=w/i,r=v/i):M>T?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=w/n,r=S/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=v/r,n=S/r),this.set(i,n,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends tn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ui({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Da{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},lr=class extends ui{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends ui{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ve=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,d,u,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,f,g,x,p)}set(t,e,i,n,r,a,o,l,c,h,d,u,f,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tf,t,ef)}lookAt(t,e,i){let n=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Cn.crossVectors(i,gi),Cn.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Cn.crossVectors(i,gi)),Cn.normalize(),Qr.crossVectors(gi,Cn),n[0]=Cn.x,n[4]=Qr.x,n[8]=gi.x,n[1]=Cn.y,n[5]=Qr.y,n[9]=gi.y,n[2]=Cn.z,n[6]=Qr.z,n[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],_=i[3],E=i[7],M=i[11],T=i[15],w=n[0],v=n[4],S=n[8],L=n[12],R=n[1],D=n[5],O=n[9],G=n[13],C=n[2],V=n[6],X=n[10],q=n[14],nt=n[3],Y=n[7],tt=n[11],et=n[15];return r[0]=a*w+o*R+l*C+c*nt,r[4]=a*v+o*D+l*V+c*Y,r[8]=a*S+o*O+l*X+c*tt,r[12]=a*L+o*G+l*q+c*et,r[1]=h*w+d*R+u*C+f*nt,r[5]=h*v+d*D+u*V+f*Y,r[9]=h*S+d*O+u*X+f*tt,r[13]=h*L+d*G+u*q+f*et,r[2]=g*w+x*R+p*C+m*nt,r[6]=g*v+x*D+p*V+m*Y,r[10]=g*S+x*O+p*X+m*tt,r[14]=g*L+x*G+p*q+m*et,r[3]=_*w+E*R+M*C+T*nt,r[7]=_*v+E*D+M*V+T*Y,r[11]=_*S+E*O+M*X+T*tt,r[15]=_*L+E*G+M*q+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15],_=l*f-c*u,E=o*f-c*d,M=o*u-l*d,T=a*f-c*h,w=a*u-l*h,v=a*d-o*h;return e*(x*_-p*E+m*M)-i*(g*_-p*T+m*w)+n*(g*E-x*T+m*v)-r*(g*M-x*w+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],_=e*o-i*a,E=e*l-n*a,M=e*c-r*a,T=i*l-n*o,w=i*c-r*o,v=n*c-r*l,S=h*x-d*g,L=h*p-u*g,R=h*m-f*g,D=d*p-u*x,O=d*m-f*x,G=u*m-f*p,C=_*G-E*O+M*D+T*R-w*L+v*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/C;return t[0]=(o*G-l*O+c*D)*V,t[1]=(n*O-i*G-r*D)*V,t[2]=(x*v-p*w+m*T)*V,t[3]=(u*w-d*v-f*T)*V,t[4]=(l*R-a*G-c*L)*V,t[5]=(e*G-n*R+r*L)*V,t[6]=(p*M-g*v-m*E)*V,t[7]=(h*v-u*M+f*E)*V,t[8]=(a*O-o*R+c*S)*V,t[9]=(i*R-e*O-r*S)*V,t[10]=(g*w-x*M+m*_)*V,t[11]=(d*M-h*w-f*_)*V,t[12]=(o*L-a*D-l*S)*V,t[13]=(e*D-i*L+n*S)*V,t[14]=(x*E-g*T-p*_)*V,t[15]=(h*T-d*E+u*_)*V,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,x=a*h,p=a*d,m=o*d,_=l*c,E=l*h,M=l*d,T=i.x,w=i.y,v=i.z;return n[0]=(1-(x+m))*T,n[1]=(f+M)*T,n[2]=(g-E)*T,n[3]=0,n[4]=(f-M)*w,n[5]=(1-(u+m))*w,n[6]=(p+_)*w,n[7]=0,n[8]=(g+E)*v,n[9]=(p-_)*v,n[10]=(1-(u+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ys.set(n[0],n[1],n[2]).length(),o=ys.set(n[4],n[5],n[6]).length(),l=ys.set(n[8],n[9],n[10]).length();r<0&&(a=-a),ki.copy(this);let c=1/a,h=1/o,d=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=d,ki.elements[9]*=d,ki.elements[10]*=d,e.setFromRotationMatrix(ki),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Pi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Pi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ar)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Pi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Pi)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ar)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ys=new U,ki=new ve,tf=new U(0,0,0),ef=new U(1,1,1),Cn=new U,Qr=new U,gi=new U,Eh=new ve,Th=new Li,en=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nf=0,Ah=new U,bs=new Li,un=new ve,ta=new U,Qs=new U,sf=new U,rf=new Li,Rh=new U(1,0,0),Ch=new U(0,1,0),Ph=new U(0,0,1),Ih={type:"added"},af={type:"removed"},Ms={type:"childadded",child:null},Il={type:"childremoved",child:null},Di=class s extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new en,i=new Li,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ve},normalMatrix:{value:new Nt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Ph,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ta.copy(t):ta.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Qs,ta,this.up):un.lookAt(ta,Qs,this.up),this.quaternion.setFromRotationMatrix(un),n&&(un.extractRotation(n.matrixWorld),bs.setFromRotationMatrix(un),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ih),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(af),Il.child=t,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ih),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Di.DEFAULT_UP=new U(0,1,0);Di.DEFAULT_MATRIX_AUTO_UPDATE=!0;Di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=class extends Di{constructor(){super(),this.isGroup=!0,this.type="Group"}},of={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(of)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},ea={h:0,s:0,l:0};function Ll(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=Yd(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ll(a,r,t+1/3),this.g=Ll(a,r,t),this.b=Ll(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,n),this}setStyle(t,e=xi){function i(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xi){let i=Tu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xi){return Kt.workingToColorSpace(je.copy(this),t),Math.round(Jt(je.r*255,0,255))*65536+Math.round(Jt(je.g*255,0,255))*256+Math.round(Jt(je.b*255,0,255))}getHexString(t=xi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(je.copy(this),e);let i=je.r,n=je.g,r=je.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=xi){Kt.workingToColorSpace(je.copy(this),t);let e=je.r,i=je.g,n=je.b;return t!==xi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(ea);let i=Tl(Pn.h,ea.h,e),n=Tl(Pn.s,ea.s,e),r=Tl(Pn.l,ea.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Tt;Tt.NAMES=Tu;var es=class extends Di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zi=new U,dn=new U,Dl=new U,fn=new U,Ss=new U,ws=new U,Lh=new U,Nl=new U,Ul=new U,Ol=new U,Fl=new ie,Bl=new ie,kl=new ie,Nn=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),zi.subVectors(t,e),n.cross(zi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){zi.subVectors(n,e),dn.subVectors(i,e),Dl.subVectors(t,e);let a=zi.dot(zi),o=zi.dot(dn),l=zi.dot(Dl),c=dn.dot(dn),h=dn.dot(Dl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fn.x),l.addScaledVector(a,fn.y),l.addScaledVector(o,fn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Fl.setScalar(0),Bl.setScalar(0),kl.setScalar(0),Fl.fromBufferAttribute(t,e),Bl.fromBufferAttribute(t,i),kl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(Bl,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(t,e,i,n){return zi.subVectors(i,e),dn.subVectors(t,e),zi.cross(dn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),zi.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Ss.subVectors(n,i),ws.subVectors(r,i),Nl.subVectors(t,i);let l=Ss.dot(Nl),c=ws.dot(Nl);if(l<=0&&c<=0)return e.copy(i);Ul.subVectors(t,n);let h=Ss.dot(Ul),d=ws.dot(Ul);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ss,a);Ol.subVectors(t,r);let f=Ss.dot(Ol),g=ws.dot(Ol);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ws,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Lh.subVectors(r,n),o=(d-h)/(d-h+(f-g)),e.copy(n).addScaledVector(Lh,o);let m=1/(p+x+u);return a=x*m,o=u*m,e.copy(i).addScaledVector(Ss,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Un=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ia.copy(i.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),na.subVectors(this.max,tr),Es.subVectors(t.a,tr),Ts.subVectors(t.b,tr),As.subVectors(t.c,tr),In.subVectors(Ts,Es),Ln.subVectors(As,Ts),Zn.subVectors(Es,As);let e=[0,-In.z,In.y,0,-Ln.z,Ln.y,0,-Zn.z,Zn.y,In.z,0,-In.x,Ln.z,0,-Ln.x,Zn.z,0,-Zn.x,-In.y,In.x,0,-Ln.y,Ln.x,0,-Zn.y,Zn.x,0];return!zl(e,Es,Ts,As,na)||(e=[1,0,0,0,1,0,0,0,1],!zl(e,Es,Ts,As,na))?!1:(sa.crossVectors(In,Ln),e=[sa.x,sa.y,sa.z],zl(e,Es,Ts,As,na))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pn=[new U,new U,new U,new U,new U,new U,new U,new U],Hi=new U,ia=new Un,Es=new U,Ts=new U,As=new U,In=new U,Ln=new U,Zn=new U,tr=new U,na=new U,sa=new U,Jn=new U;function zl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Jn.fromArray(s,r);let o=n.x*Math.abs(Jn.x)+n.y*Math.abs(Jn.y)+n.z*Math.abs(Jn.z),l=t.dot(Jn),c=e.dot(Jn),h=i.dot(Jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Re=new U,ra=new kt,lf=0,Qe=class extends tn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yu,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=t!==void 0?Ec(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zd(t,this.array)}};var hr=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ur=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},cf=new Un,er=new U,Hl=new U,Fs=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(er,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(Hl)),this.expandByPoint(er.copy(t.center).sub(Hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hf=0,Ci=new ve,Vl=new Di,Rs=new U,vi=new Un,ir=new Un,ke=new U,Me=class s extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xd(t)?ur:hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Nt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,i){return Ci.makeTranslation(t,e,i),this.applyMatrix4(Ci),this}scale(t,e,i){return Ci.makeScale(t,e,i),this.applyMatrix4(Ci),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(vi.min,ir.min),vi.expandByPoint(ke),ke.addVectors(vi.max,ir.max),vi.expandByPoint(ke)):(vi.expandByPoint(ir.min),vi.expandByPoint(ir.max))}vi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),ke.add(Rs)),n=Math.max(n,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new U,l[L]=new U;let h=new U,d=new U,u=new U,f=new kt,g=new kt,x=new kt,p=new U,m=new U;function _(L,R,D){c[L]=c[R]=c[D]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),d.sub(h),u.sub(h),g.sub(f),x.sub(f);let O=1/(g.x*x.y-x.x*g.y);isFinite(O)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(O),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(O),o[L].add(p),o[R].add(p),o[D].add(p),l[L].add(m),l[R].add(m),l[D].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,R=E.length;L<R;++L){let D=E[L],O=D.start,G=D.count;for(let C=O,V=O+G;C<V;C+=3)_(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let M=new U,T=new U,w=new U,v=new U;function S(L){w.fromBufferAttribute(n,L),v.copy(w);let R=o[L];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(v,R);let O=T.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,O)}for(let L=0,R=i.count;L<R;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Qe(u,h,d)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gl=new U,uf=new U,df=new Nt,Vi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Gl.subVectors(i,e).cross(uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Gl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||df.getNormalMatrix(t),n=this.coplanarPoint(Gl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ff=0,is=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=Hs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=ic,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Vi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var mn=new U,Wl=new U,aa=new U,oa=new U,Ua=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Wl.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),oa.copy(this.origin).sub(Wl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(aa),o=oa.dot(this.direction),l=-oa.dot(aa),c=oa.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Wl).addScaledVector(aa,u),f}intersectSphere(t,e){if(t.radius<0)return null;mn.subVectors(t.center,this.origin);let i=mn.dot(this.direction),n=mn.dot(mn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=i.x-a.x,_=i.y-a.y,E=i.z-a.z,M=Math.abs(l),T=Math.abs(c),w=Math.abs(h),v,S,L,R,D,O,G,C,V,X,q,nt;if(M>=T&&M>=w?(L=l,O=d,V=g,nt=m,l>=0?(v=c,S=h,R=u,D=f,G=x,C=p,X=_,q=E):(v=h,S=c,R=f,D=u,G=p,C=x,X=E,q=_)):T>=w?(L=c,O=u,V=x,nt=_,c>=0?(v=h,S=l,R=f,D=d,G=p,C=g,X=E,q=m):(v=l,S=h,R=d,D=f,G=g,C=p,X=m,q=E)):(L=h,O=f,V=p,nt=E,h>=0?(v=l,S=c,R=d,D=u,G=g,C=x,X=m,q=_):(v=c,S=l,R=u,D=d,G=x,C=g,X=_,q=m)),L===0)return null;let Y=v/L,tt=S/L,et=1/L,St=R-Y*O,Ot=D-tt*O,J=G-Y*V,gt=C-tt*V,yt=X-Y*nt,Rt=q-tt*nt,vt=yt*gt-Rt*J,Bt=St*Rt-Ot*yt,Ee=J*Ot-gt*St;if(n){if(vt<0||Bt<0||Ee<0)return null}else if((vt<0||Bt<0||Ee<0)&&(vt>0||Bt>0||Ee>0))return null;let Pt=vt+Bt+Ee;if(Pt===0)return null;let re=et*(vt*O+Bt*V+Ee*nt);return(Pt>0?re<0:re>0)?null:this.at(re/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oa=class extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dh=new ve,jn=new Ua,la=new Fs,Nh=new U,ca=new U,ha=new U,ua=new U,ql=new U,da=new U,Uh=new U,fa=new U,Xe=class extends Di{constructor(t=new Me,e=new Oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(ql.fromBufferAttribute(d,t),a?da.addScaledVector(ql,h):da.addScaledVector(ql.sub(e),h))}e.add(da)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(la.containsPoint(jn.origin)===!1&&(jn.intersectSphere(la,Nh)===null||jn.origin.distanceToSquared(Nh)>(t.far-t.near)**2))&&(Dh.copy(r).invert(),jn.copy(t.ray).applyMatrix4(Dh),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,T=E;M<T;M+=3){let w=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);n=pa(this,m,t,i,c,h,d,w,v,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let _=o.getX(p),E=o.getX(p+1),M=o.getX(p+2);n=pa(this,a,t,i,c,h,d,_,E,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,T=E;M<T;M+=3){let w=M,v=M+1,S=M+2;n=pa(this,m,t,i,c,h,d,w,v,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let _=p,E=p+1,M=p+2;n=pa(this,a,t,i,c,h,d,_,E,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function pf(s,t,e,i,n,r,a,o){let l;if(t.side===$e?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Oi,o),l===null)return null;fa.copy(o),fa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:s}}function pa(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,ca),s.getVertexPosition(l,ha),s.getVertexPosition(c,ua);let h=pf(s,t,e,i,ca,ha,ua,Uh);if(h){let d=new U;Nn.getBarycoord(Uh,ca,ha,ua,d),n&&(h.uv=Nn.getInterpolatedAttribute(n,o,l,c,d,new kt)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,o,l,c,d,new kt)),a&&(h.normal=Nn.getInterpolatedAttribute(a,o,l,c,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Nn.getNormal(ca,ha,ua,u.normal),h.face=u,h.barycoord=d}return h}var Fa=class extends ui{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ze,h=ze,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends Qe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Qn=new Fs,mf=new kt(.5,.5),ma=new U,ns=class{constructor(t=new Vi,e=new Vi,i=new Vi,n=new Vi,r=new Vi,a=new Vi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],_=r[12],E=r[13],M=r[14],T=r[15];if(n[0].setComponents(c-a,f-h,m-g,T-_).normalize(),n[1].setComponents(c+a,f+h,m+g,T+_).normalize(),n[2].setComponents(c+o,f+d,m+x,T+E).normalize(),n[3].setComponents(c-o,f-d,m-x,T-E).normalize(),i)n[4].setComponents(l,u,p,M).normalize(),n[5].setComponents(c-l,f-u,m-p,T-M).normalize();else if(n[4].setComponents(c-l,f-u,m-p,T-M).normalize(),e===Pi)n[5].setComponents(c+l,f+u,m+p,T+M).normalize();else if(e===ar)n[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){Qn.center.set(0,0,0);let e=mf.distanceTo(t.center);return Qn.radius=.7071067811865476+e,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ma.x=n.normal.x>0?t.max.x:t.min.x,ma.y=n.normal.y>0?t.max.y:t.min.y,ma.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oh=new ve,Ba=class s{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new ns),i[n].setFromProjectionMatrix(Oh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ns),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var fr=class extends ui{constructor(t=[],e=ls,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var xn=class extends ui{constructor(t,e,i=Wi,n,r,a,o=ze,l=ze,c,h=vn,d=1){if(h!==vn&&h!==bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pr=class extends xn{constructor(t,e=Wi,i=ls,n,r,a=ze,o=ze,l,c=vn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mr=class extends ui{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ei=class s extends Me{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function g(x,p,m,_,E,M,T,w,v,S,L){let R=M/v,D=T/S,O=M/2,G=T/2,C=w/2,V=v+1,X=S+1,q=0,nt=0,Y=new U;for(let tt=0;tt<X;tt++){let et=tt*D-G;for(let St=0;St<V;St++){let Ot=St*R-O;Y[x]=Ot*_,Y[p]=et*E,Y[m]=C,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[m]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(St/v),d.push(1-tt/S),q+=1}}for(let tt=0;tt<S;tt++)for(let et=0;et<v;et++){let St=u+et+V*tt,Ot=u+et+V*(tt+1),J=u+(et+1)+V*(tt+1),gt=u+(et+1)+V*tt;l.push(St,Ot,gt),l.push(Ot,J,gt),nt+=6}o.addGroup(f,nt,L),f+=nt,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gr=class s extends Me{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nn=class s extends Me{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],p=i/2,m=0;_(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function _(){let M=new U,T=new U,w=0,v=(e-t)/i;for(let S=0;S<=r;S++){let L=[],R=S/r,D=R*(e-t)+t;for(let O=0;O<=n;O++){let G=O/n,C=G*l+o,V=Math.sin(C),X=Math.cos(C);T.x=D*V,T.y=-R*i+p,T.z=D*X,d.push(T.x,T.y,T.z),M.set(V,v,X).normalize(),u.push(M.x,M.y,M.z),f.push(G,1-R),L.push(g++)}x.push(L)}for(let S=0;S<n;S++)for(let L=0;L<r;L++){let R=x[L][S],D=x[L+1][S],O=x[L+1][S+1],G=x[L][S+1];(t>0||L!==0)&&(h.push(R,D,G),w+=3),(e>0||L!==r-1)&&(h.push(D,O,G),w+=3)}c.addGroup(m,w,0),m+=w}function E(M){let T=g,w=new kt,v=new U,S=0,L=M===!0?t:e,R=M===!0?1:-1;for(let O=1;O<=n;O++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;let D=g;for(let O=0;O<=n;O++){let C=O/n*l+o,V=Math.cos(C),X=Math.sin(C);v.x=L*X,v.y=p*R,v.z=L*V,d.push(v.x,v.y,v.z),u.push(0,R,0),w.x=V*.5+.5,w.y=X*.5*R+.5,f.push(w.x,w.y),g++}for(let O=0;O<n;O++){let G=T+O,C=D+O;M===!0?h.push(C,C+1,G):h.push(C+1,C,G),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},On=class s extends nn{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bs=class s extends Me{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let E=new U,M=new U,T=new U;for(let w=0;w<e.length;w+=3)f(e[w+0],E),f(e[w+1],M),f(e[w+2],T),l(E,M,T,_)}function l(_,E,M,T){let w=T+1,v=[];for(let S=0;S<=w;S++){v[S]=[];let L=_.clone().lerp(M,S/w),R=E.clone().lerp(M,S/w),D=w-S;for(let O=0;O<=D;O++)O===0&&S===w?v[S][O]=L:v[S][O]=L.clone().lerp(R,O/D)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){let R=Math.floor(L/2);L%2===0?(u(v[S][R+1]),u(v[S+1][R]),u(v[S][R])):(u(v[S][R+1]),u(v[S+1][R+1]),u(v[S+1][R]))}}function c(_){let E=new U;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(_),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let _=new U;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let M=p(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;a.push(M,1-T)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){let E=a[_+0],M=a[_+2],T=a[_+4],w=Math.max(E,M,T),v=Math.min(E,M,T);w>.9&&v<.1&&(E<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,E){let M=_*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function g(){let _=new U,E=new U,M=new U,T=new U,w=new kt,v=new kt,S=new kt;for(let L=0,R=0;L<r.length;L+=9,R+=6){_.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),w.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),T.copy(_).add(E).add(M).divideScalar(3);let D=p(T);x(w,R+0,_,D),x(v,R+2,E,D),x(S,R+4,M,D)}}function x(_,E,M,T){T<0&&_.x===1&&(a[E]=_.x-1),M.x===0&&M.z===0&&(a[E]=T/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Gi=class s extends Bs{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ni=class s extends Bs{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ve=class s extends Me{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*u-a;for(let E=0;E<c;E++){let M=E*d-r;g.push(M,-_,0),x.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let E=_+c*m,M=_+c*(m+1),T=_+1+c*(m+1),w=_+1+c*m;f.push(E,M,w),f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ss=class s extends Me{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new U,u=new U,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let _=[],E=m/i,M=a+E*o,T=t*Math.cos(M),w=Math.sqrt(t*t-T*T),v=0;m===0&&a===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let L=S/e,R=n+L*r;d.x=-w*Math.cos(R),d.y=T,d.z=w*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(L+v,1-E),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let E=h[m][_+1],M=h[m][_],T=h[m+1][_],w=h[m+1][_+1];(m!==0||a>0)&&f.push(E,M,w),(m!==i-1||l<Math.PI)&&f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vr=class s extends Bs{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ui=class s extends Me{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new U,f=new U,g=new U;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let m=0;m<=n;m++){let _=m/n*r;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/n),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=n;p++){let m=(n+1)*x+p-1,_=(n+1)*(x-1)+p-1,E=(n+1)*(x-1)+p,M=(n+1)*x+p;l.push(m,_,M),l.push(_,E,M)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Fh(n))n.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Fh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ni(s){let t={};for(let e=0;e<s.length;e++){let i=hs(s[e]);for(let n in i)t[n]=i[n]}return t}function Fh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function gf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Tc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Au={clone:hs,merge:ni},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Tt().setHex(n.value);break;case"v2":this.uniforms[i].value=new kt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ie().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Nt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ka=class extends ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var za=class extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ha=class extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ga(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Fn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Va=class extends Fn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yl:r=t,o=2*e-i;break;case Kl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yl:a=t,l=2*i-e;break;case Kl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,_=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,E=(-1-f)*p+(1.5+f)*x+.5*g,M=f*p-f*x;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+_*a[c+T]+E*a[l+T]+M*a[d+T];return r}},Ga=class extends Fn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Wa=class extends Fn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},qa=class extends Fn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(n-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],m=f*u+g*2,_=d[m],E=d[m+1],M=t*u+g*2,T=h[M],w=h[M+1],v=yf(i,e,_,T,n);r[g]=Ru(v,x,E,w,p)}return r}};function Ru(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function _f(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function yf(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Ru(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=_f(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _i=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cs(e,this.TimeBufferType),this.values=Cs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Cs(t.times,Array),values:Cs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ga(t.settings)&&(i.settings={inTangents:Cs(t.settings.inTangents,Array),outTangents:Cs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sr:e=this.InterpolantFactoryMethodDiscrete;break;case Pa:e=this.InterpolantFactoryMethodLinear;break;case _a:e=this.InterpolantFactoryMethodSmooth;break;case Xl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return It("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Pa;case this.InterpolantFactoryMethodSmooth:return _a;case this.InterpolantFactoryMethodBezier:return Xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ga(this.settings)&&(Bh(this.settings.inTangents,t),Bh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ga(this.settings)&&(kh(this.settings.inTangents,t),kh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Lt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&$d(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===_a,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ga(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Bh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function kh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Pa;var Bn=class extends _i{constructor(t,e,i){super(t,e,i)}};Bn.prototype.ValueTypeName="bool";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=sr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};Xa.prototype.ValueTypeName="color";var $a=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};$a.prototype.ValueTypeName="number";var Ya=class extends Fn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Li.slerpFlat(r,0,a,c-o,a,c,l);return r}},xr=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends _i{constructor(t,e,i){super(t,e,i)}};kn.prototype.ValueTypeName="string";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=sr;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};Ka.prototype.ValueTypeName="vector";var Za=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cu=new Za,Ja=class{constructor(t){this.manager=t!==void 0?t:Cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var va=new U,xa=new Li,ji=new U,rs=class extends Di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(va,xa,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,xa,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(va,xa,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,xa,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Dn=new U,zh=new kt,Hh=new kt,oi=class extends rs{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z)}getViewSize(t,e){return this.getViewBounds(t,zh,Hh),e.subVectors(Hh,zh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(El*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ja=class extends rs{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var _r=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ps=-90,Is=1,ks=class extends Di{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new oi(Ps,Is,t,e);n.layers=this.layers,this.add(n);let r=new oi(Ps,Is,t,e);r.layers=this.layers,this.add(r);let a=new oi(Ps,Is,t,e);a.layers=this.layers,this.add(a);let o=new oi(Ps,Is,t,e);o.layers=this.layers,this.add(o);let l=new oi(Ps,Is,t,e);l.layers=this.layers,this.add(l);let c=new oi(Ps,Is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qa=class extends oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ac="\\[\\]\\.:\\/",bf=new RegExp("["+Ac+"]","g"),Rc="[^"+Ac+"]",Mf="[^"+Ac.replace("\\.","")+"]",Sf=/((?:WC+[\/:])*)/.source.replace("WC",Rc),wf=/(WCOD+)?/.source.replace("WCOD",Mf),Ef=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),Tf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),Af=new RegExp("^"+Sf+wf+Ef+Tf+"$"),Rf=["material","materials","bones","map"],Zl=class{constructor(t,e,i){let n=i||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bf,"")}static parseTrackName(t){let e=Af.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Rf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Zl;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ax=new Float32Array(1);var Jl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Cc(s,t,e,i){let n=Cf(i);switch(e){case gc:return s*t;case xc:return s*t/n.components*n.byteLength;case ao:return s*t/n.components*n.byteLength;case zn:return s*t*2/n.components*n.byteLength;case oo:return s*t*2/n.components*n.byteLength;case vc:return s*t*3/n.components*n.byteLength;case Xi:return s*t*4/n.components*n.byteLength;case lo:return s*t*4/n.components*n.byteLength;case Mr:case Sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wr:case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ho:case fo:return Math.max(s,16)*Math.max(t,8)/4;case co:case uo:return Math.max(s,8)*Math.max(t,8)/2;case po:case mo:case vo:case xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case go:case Tr:case _o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case So:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case wo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case To:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ro:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Co:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Po:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Io:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Lo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Do:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case No:case Uo:case Oo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fo:case Bo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ar:case ko:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cf(s){switch(s){case yi:case dc:return{byteLength:1,components:1};case Gs:case fc:case bi:return{byteLength:2,components:1};case so:case ro:return{byteLength:2,components:4};case Wi:case no:case qi:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ju(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function If(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qf=`#ifdef USE_IRIDESCENCE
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
#endif`,Xf=`#ifdef USE_BUMPMAP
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ep=`#define PI 3.141592653589793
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
} // validated`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,_p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Cp=`uniform sampler2D dfgLUT;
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
}`,Pp=`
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform float backgroundBlurriness;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,$0=`#define LAMBERT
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
}`,Y0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,J0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,im=`#define STANDARD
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
}`,nm=`#define TOON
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
}`,sm=`#define TOON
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
}`,rm=`uniform float size;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:Nf,alphamap_pars_fragment:Uf,alphatest_fragment:Of,alphatest_pars_fragment:Ff,aomap_fragment:Bf,aomap_pars_fragment:kf,batching_pars_vertex:zf,batching_vertex:Hf,begin_vertex:Vf,beginnormal_vertex:Gf,bsdfs:Wf,iridescence_fragment:qf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:Kf,clipping_planes_vertex:Zf,color_fragment:Jf,color_pars_fragment:jf,color_pars_vertex:Qf,color_vertex:tp,common:ep,defaultnormal_vertex:ip,displacementmap_pars_vertex:np,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:Sp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:vp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:_p,lights_lambert_fragment:yp,lights_lambert_pars_fragment:bp,lights_pars_begin:Mp,lights_toon_fragment:wp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ap,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Pp,lights_fragment_maps:Ip,lights_fragment_end:Lp,lightprobes_pars_fragment:Dp,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:Fp,map_fragment:Bp,map_pars_fragment:kp,map_particle_fragment:zp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Gp,morphinstance_vertex:Wp,morphcolor_vertex:qp,morphnormal_vertex:Xp,morphtarget_pars_vertex:$p,morphtarget_vertex:Yp,normal_fragment_begin:Kp,normal_fragment_maps:Zp,normal_pars_fragment:Jp,normal_pars_vertex:jp,normal_vertex:Qp,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:a0,premultiplied_alpha_fragment:o0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:v0,skinning_pars_vertex:x0,skinning_vertex:_0,skinnormal_vertex:y0,specularmap_fragment:b0,specularmap_pars_fragment:M0,tonemapping_fragment:S0,tonemapping_pars_fragment:w0,transmission_fragment:E0,transmission_pars_fragment:T0,uv_pars_fragment:A0,uv_pars_vertex:R0,uv_vertex:C0,worldpos_vertex:P0,background_vert:I0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:N0,cube_vert:U0,cube_frag:O0,depth_vert:F0,depth_frag:B0,distance_vert:k0,distance_frag:z0,equirect_vert:H0,equirect_frag:V0,linedashed_vert:G0,linedashed_frag:W0,meshbasic_vert:q0,meshbasic_frag:X0,meshlambert_vert:$0,meshlambert_frag:Y0,meshmatcap_vert:K0,meshmatcap_frag:Z0,meshnormal_vert:J0,meshnormal_frag:j0,meshphong_vert:Q0,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:im,meshtoon_vert:nm,meshtoon_frag:sm,points_vert:rm,points_frag:am,shadow_vert:om,shadow_frag:lm,sprite_vert:cm,sprite_frag:hm},mt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},an={basic:{uniforms:ni([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ni([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ni([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ni([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ni([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ni([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ni([mt.points,mt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ni([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ni([mt.common,mt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ni([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ni([mt.sprite,mt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:ni([mt.common,mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:ni([mt.lights,mt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};an.physical={uniforms:ni([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var zo={r:0,b:0,g:0},um=new ve,ju=new Nt;ju.set(-1,0,0,0,1,0,0,0,1);function dm(s,t,e,i,n,r){let a=new Tt(0),o=n===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let M=_.backgroundBlurriness>0;E=t.get(E,M)}return E}function g(_){let E=!1,M=f(_);M===null?p(a,o):M&&M.isColor&&(p(M,1),E=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(_,E){let M=f(E);M&&M.isCubeTexture?(c===void 0&&(c=new Xe(new ei(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:hs(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ju),c.material.toneMapped=Kt.getTransfer(M.colorSpace)!==ne,(h!==M||d!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Xe(new Ve(2,2),new ii({name:"BackgroundMaterial",uniforms:hs(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(M.colorSpace)!==ne,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,E){_.getRGB(zo,Tc(s)),e.buffers.color.setClear(zo.r,zo.g,zo.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,E=1){a.set(_),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:g,addToRenderList:x,dispose:m}}function fm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(D,O,G,C,V){let X=!1,q=d(D,C,G,O);r!==q&&(r=q,c(r.object)),X=f(D,C,G,V),X&&g(D,C,G,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(D,O,G,C),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function d(D,O,G,C){let V=C.wireframe===!0,X=i[O.id];X===void 0&&(X={},i[O.id]=X);let q=D.isInstancedMesh===!0?D.id:0,nt=X[q];nt===void 0&&(nt={},X[q]=nt);let Y=nt[G.id];Y===void 0&&(Y={},nt[G.id]=Y);let tt=Y[V];return tt===void 0&&(tt=u(l()),Y[V]=tt),tt}function u(D){let O=[],G=[],C=[];for(let V=0;V<e;V++)O[V]=0,G[V]=0,C[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,O,G,C){let V=r.attributes,X=O.attributes,q=0,nt=G.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let et=V[Y],St=X[Y];if(St===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(St=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(St=D.instanceColor)),et===void 0||et.attribute!==St||St&&et.data!==St.data)return!0;q++}return r.attributesNum!==q||r.index!==C}function g(D,O,G,C){let V={},X=O.attributes,q=0,nt=G.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let et=X[Y];et===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));let St={};St.attribute=et,et&&et.data&&(St.data=et.data),V[Y]=St,q++}r.attributes=V,r.attributesNum=q,r.index=C}function x(){let D=r.newAttributes;for(let O=0,G=D.length;O<G;O++)D[O]=0}function p(D){m(D,0)}function m(D,O){let G=r.newAttributes,C=r.enabledAttributes,V=r.attributeDivisors;G[D]=1,C[D]===0&&(s.enableVertexAttribArray(D),C[D]=1),V[D]!==O&&(s.vertexAttribDivisor(D,O),V[D]=O)}function _(){let D=r.newAttributes,O=r.enabledAttributes;for(let G=0,C=O.length;G<C;G++)O[G]!==D[G]&&(s.disableVertexAttribArray(G),O[G]=0)}function E(D,O,G,C,V,X,q){q===!0?s.vertexAttribIPointer(D,O,G,V,X):s.vertexAttribPointer(D,O,G,C,V,X)}function M(D,O,G,C){x();let V=C.attributes,X=G.getAttributes(),q=O.defaultAttributeValues;for(let nt in X){let Y=X[nt];if(Y.location>=0){let tt=V[nt];if(tt===void 0&&(nt==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),nt==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let et=tt.normalized,St=tt.itemSize,Ot=t.get(tt);if(Ot===void 0)continue;let J=Ot.buffer,gt=Ot.type,yt=Ot.bytesPerElement,Rt=gt===s.INT||gt===s.UNSIGNED_INT||tt.gpuType===no;if(tt.isInterleavedBufferAttribute){let vt=tt.data,Bt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Ee=tt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Pt=0;Pt<Y.locationSize;Pt++)m(Y.location+Pt,vt.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Pt=0;Pt<Y.locationSize;Pt++)p(Y.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Pt=0;Pt<Y.locationSize;Pt++)E(Y.location+Pt,St/Y.locationSize,gt,et,Bt*yt,(Ee+St/Y.locationSize*Pt)*yt,Rt)}else{if(tt.isInstancedBufferAttribute){for(let vt=0;vt<Y.locationSize;vt++)m(Y.location+vt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<Y.locationSize;vt++)p(Y.location+vt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let vt=0;vt<Y.locationSize;vt++)E(Y.location+vt,St/Y.locationSize,gt,et,St*yt,St/Y.locationSize*vt*yt,Rt)}}else if(q!==void 0){let et=q[nt];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(Y.location,et);break;case 3:s.vertexAttrib3fv(Y.location,et);break;case 4:s.vertexAttrib4fv(Y.location,et);break;default:s.vertexAttrib1fv(Y.location,et)}}}}_()}function T(){L();for(let D in i){let O=i[D];for(let G in O){let C=O[G];for(let V in C){let X=C[V];for(let q in X)h(X[q].object),delete X[q];delete C[V]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let G in O){let C=O[G];for(let V in C){let X=C[V];for(let q in X)h(X[q].object),delete X[q];delete C[V]}}delete i[D.id]}function v(D){for(let O in i){let G=i[O];for(let C in G){let V=G[C];if(V[D.id]===void 0)continue;let X=V[D.id];for(let q in X)h(X[q].object),delete X[q];delete V[D.id]}}}function S(D){for(let O in i){let G=i[O],C=D.isInstancedMesh===!0?D.id:0,V=G[C];if(V!==void 0){for(let X in V){let q=V[X];for(let nt in q)h(q[nt].object),delete q[nt];delete V[X]}delete G[C],Object.keys(G).length===0&&delete i[O]}}}function L(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function pm(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==Xi&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==yi&&v!==qi&&!S&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:w}}function gm(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Vi,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!n||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,E=_*4,M=m.clippingState||null;l.value=M,M=h(g,u,E,f);for(let T=0;T!==E;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,M=f;E!==x;++E,M+=4)a.copy(d[E]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Lr=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new fr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ei(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:as});r.uniforms.tEquirect.value=e;let a=new Xe(n,r),o=e.minFilter;return e.minFilter===yn&&(e.minFilter=He),new ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Pu=256,vm=3,xm=20,Qu=256,td=16,_m=3,ym=new U,bm=new Tt,Vo=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new Xe(new ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=ym}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(bm));let p=new ks(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pu,Eu(t))}_fromTexture(t,e){t.mapping===ls||t.mapping===Vs?this._setSize(t.image.length===0?Pu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Iu(t,!1,!1),i=Math.log2(t)-vm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Iu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ls||t.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Du()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mm(),this._integrationMaterial=Sm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/td);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-_m)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Qu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wm());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Iu(s,t,e){return new Lr(s,{minFilter:yn,generateMipmaps:t,type:bi,colorSpace:ts,depthBuffer:e})}function Dr(s,t,e){return new ii({name:s,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:$e,blending:as,depthTest:!1,depthWrite:!1})}function Mm(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qu}u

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
	`)}function Sm(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:td}},`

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
	`)}function wm(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xm}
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
	`)}function Lu(){return Dr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Du(){return Dr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Em(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===to||f===eo)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Lr(g.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===to||f===eo,x=f===ls||f===Vs;if(g||x){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Vo(s)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return g&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Vo(s)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===to?u.mapping=ls:f===eo&&(u.mapping=Vs),u}function l(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Tm(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&nr("WebGLRenderer: "+i+" extension not supported."),n}}}function Am(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],s.ARRAY_BUFFER)}function d(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,E=p.count>=65535?ur:hr,M=new E(Math.ceil(_/3)*6,1),T=M.array;if(x!==null){let v=x.array;m=x.version;for(let S=0,L=0;S<_;S+=3){let R=v[S+0],D=v[S+1],O=v[S+2];T[L++]=R,T[L++]=D,T[L++]=D,T[L++]=O,T[L++]=O,T[L++]=R}}else{m=p.version;for(let v=0,S=0;v<_;v+=3){let L=v+0,R=v+1,D=v+2;T[S++]=L,T[S++]=R,T[S++]=R,T[S++]=D,T[S++]=D,T[S++]=L}}M.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,M)}function u(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in n){let x=n[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Rm(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Pm(s,t,e){let i=new WeakMap,n=new ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let M=o.attributes.position.count*E,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*T*4*d),v=new lr(w,M,T,d);v.type=qi,v.needsUpdate=!0;let S=E*4;for(let R=0;R<d;R++){let D=p[R],O=m[R],G=_[R],C=M*T*4*R;for(let V=0;V<D.count;V++){let X=V*S;f===!0&&(n.fromBufferAttribute(D,V),w[C+X+0]=n.x,w[C+X+1]=n.y,w[C+X+2]=n.z,w[C+X+3]=0),g===!0&&(n.fromBufferAttribute(O,V),w[C+X+4]=n.x,w[C+X+5]=n.y,w[C+X+6]=n.z,w[C+X+7]=0),x===!0&&(n.fromBufferAttribute(G,V),w[C+X+8]=n.x,w[C+X+9]=n.y,w[C+X+10]=n.z,w[C+X+11]=G.itemSize===4?n.w:1)}}u={count:d,texture:v,size:new kt(M,T)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Im(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Lm={[sc]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[ac]:"CINEON_TONE_MAPPING",[oc]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function Dm(s,t,e,i,n,r){let a=new ti(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Me;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let d=new ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xe(h,d),f=new ja(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,_=null,E=[],M=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let v=0;v<E.length;v++){let S=E[v];S.setSize&&S.setSize(T,w)}},this.setEffects=function(T){E=T,M=E.length>0&&E[0].isRenderPass===!0;let w=a.width,v=a.height;E.length>0&&o===null&&(o=new ti(w,v,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new ti(w,v,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&E.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new xn(w,v),r===!0&&(c.format=bn,c.type=cs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<E.length;L++){let R=E[L];R.setSize&&R.setSize(w,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(p||T.toneMapping===sn&&E.length===0)return!1;if(_=w,w!==null){let v=w.width,S=w.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=sn,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=m,p=!0;let v=a,S=o;for(let L=0;L<E.length;L++){let R=E[L];R.enabled!==!1&&(R.render(T,S,v,w),R.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,d.defines={},Kt.getTransfer(g)===ne&&(d.defines.SRGB_TRANSFER="");let L=Lm[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(_),T.render(u,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var ed=new ui,id=new xn(1,1),nd=new pr(1),sd=new lr,rd=new Na,ad=new fr,Nu=[],Uu=[],Ou=new Float32Array(16),Fu=new Float32Array(9),Bu=new Float32Array(4);function qs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Nu[n];if(r===void 0&&(r=new Float32Array(n),Nu[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Wo(s,t){let e=Uu[t];e===void 0&&(e=new Int32Array(t),Uu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Nm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Um(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function Om(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function Fm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function Bm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Bu.set(i),s.uniformMatrix2fv(this.addr,!1,Bu),Ne(e,i)}}function km(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Fu.set(i),s.uniformMatrix3fv(this.addr,!1,Fu),Ne(e,i)}}function zm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Ou.set(i),s.uniformMatrix4fv(this.addr,!1,Ou),Ne(e,i)}}function Hm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Vm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function Gm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function Wm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function qm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Xm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function $m(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function Ym(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function qo(s){return s.version===0&&(s.compareFunction=Mc,s.needsUpdate=!0),s}function Km(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=qo(id):r=ed,e.setTexture2D(t||r,n)}function Zm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||rd,n)}function Jm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=qo(nd):r=ad,e.setTextureCube(t||r,n)}function jm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||sd,n)}function Qm(s){switch(s){case 5126:return Nm;case 35664:return Um;case 35665:return Om;case 35666:return Fm;case 35674:return Bm;case 35675:return km;case 35676:return zm;case 5124:case 35670:return Hm;case 35667:case 35671:return Vm;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return qm;case 36294:return Xm;case 36295:return $m;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return jm}}function tg(s,t){s.uniform1fv(this.addr,t)}function eg(s,t){let e=qs(t,this.size,2);s.uniform2fv(this.addr,e)}function ig(s,t){let e=qs(t,this.size,3);s.uniform3fv(this.addr,e)}function ng(s,t){let e=qs(t,this.size,4);s.uniform4fv(this.addr,e)}function sg(s,t){let e=qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function rg(s,t){let e=qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ag(s,t){let e=qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function og(s,t){s.uniform1iv(this.addr,t)}function lg(s,t){s.uniform2iv(this.addr,t)}function cg(s,t){s.uniform3iv(this.addr,t)}function hg(s,t){s.uniform4iv(this.addr,t)}function ug(s,t){s.uniform1uiv(this.addr,t)}function dg(s,t){s.uniform2uiv(this.addr,t)}function fg(s,t){s.uniform3uiv(this.addr,t)}function pg(s,t){s.uniform4uiv(this.addr,t)}function mg(s,t,e){let i=this.cache,n=t.length,r=Wo(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=qo(id):a=ed;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function gg(s,t,e){let i=this.cache,n=t.length,r=Wo(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||rd,r[a])}function vg(s,t,e){let i=this.cache,n=t.length,r=Wo(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=qo(nd):a=ad;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function xg(s,t,e){let i=this.cache,n=t.length,r=Wo(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||sd,r[a])}function _g(s){switch(s){case 5126:return tg;case 35664:return eg;case 35665:return ig;case 35666:return ng;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}var Lc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Qm(e.type)}},Dc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}},Nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Pc=/(\w+)(\])?(\[|\.)?/g;function ku(s,t){s.seq.push(t),s.map[t.id]=t}function yg(s,t,e){let i=s.name,n=i.length;for(Pc.lastIndex=0;;){let r=Pc.exec(i),a=Pc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){ku(e,c===void 0?new Lc(o,s,t):new Dc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Nc(o),ku(e,d)),e=d}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);yg(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function zu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var bg=37297,Mg=0;function Sg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Hu=new Nt;function wg(s){Kt._getMatrix(Hu,Kt.workingColorSpace,s);let t=`mat3( ${Hu.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(s)){case rr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Vu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Sg(s.getShaderSource(t),o)}else return r}function Eg(s,t){let e=wg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tg={[sc]:"Linear",[rc]:"Reinhard",[ac]:"Cineon",[oc]:"ACESFilmic",[cc]:"AgX",[hc]:"Neutral",[lc]:"Custom"};function Ag(s,t){let e=Tg[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ho=new U;function Rg(){Kt.getLuminanceCoefficients(Ho);let s=Ho.x.toFixed(4),t=Ho.y.toFixed(4),e=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function Pg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ig(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ir(s){return s!==""}function Gu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(s){return s.replace(Lg,Dg)}function Dg(s,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uc(e)}var Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(s){return s.replace(Ng,Ug)}function Ug(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Xu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Og={[yr]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function Fg(s){return Og[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bg={[Vs]:"ENVMAP_MODE_REFRACTION"};function kg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Bg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zg={[nc]:"ENVMAP_BLENDING_MULTIPLY",[cu]:"ENVMAP_BLENDING_MIX",[hu]:"ENVMAP_BLENDING_ADD"};function Hg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":zg[s.combine]||"ENVMAP_BLENDING_NONE"}function Vg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Fg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kg(e),d=Hg(e),u=Cg(e),f=Pg(r),g=n.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ir).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ir).join(`
`),p.length>0&&(p+=`
`)):(x=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),p=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==sn?"#define TONE_MAPPING":"",e.toneMapping!==sn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==sn?Ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Eg("linearToOutputTexel",e.outputColorSpace),Rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),a=Uc(a),a=Gu(a,e),a=Wu(a,e),o=Uc(o),o=Gu(o,e),o=Wu(o,e),a=qu(a),o=qu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+x+a,E=m+p+o,M=zu(n,n.VERTEX_SHADER,_),T=zu(n,n.FRAGMENT_SHADER,E);n.attachShader(g,M),n.attachShader(g,T),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function w(R){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(g)||"",O=n.getShaderInfoLog(M)||"",G=n.getShaderInfoLog(T)||"",C=D.trim(),V=O.trim(),X=G.trim(),q=!0,nt=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,M,T);else{let Y=Vu(n,M,"vertex"),tt=Vu(n,T,"fragment");Lt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+Y+`
`+tt)}else C!==""?It("WebGLProgram: Program Info Log:",C):(V===""||X==="")&&(nt=!1);nt&&(R.diagnostics={runnable:q,programLog:C,vertexShader:{log:V,prefix:x},fragmentShader:{log:X,prefix:p}})}n.deleteShader(M),n.deleteShader(T),v=new Ws(n,g),S=Ig(n,g)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(g,bg)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var Gg=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Fc(t),e.set(t,i)),i}},Fc=class{constructor(t){this.id=Gg++,this.code=t,this.usedTimes=0}};function Wg(s){return s===zn||s===Tr||s===Ar}function qg(s,t,e,i,n,r){let a=new cr,o=new Oc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,L,R,D,O){let G=R.fog,C=D.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=t.get(v.envMap||V,X),nt=u[v.type],Y=i.precision;v.precision!==null&&(Y=i.getMaxPrecision(v.precision),Y!==v.precision&&It("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let tt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,et=tt!==void 0?tt.length:0,St=0;C.morphAttributes.position!==void 0&&(St=1),C.morphAttributes.normal!==void 0&&(St=2),C.morphAttributes.color!==void 0&&(St=3);let Ot,J,gt,yt;if(nt){let pt=an[nt];Ot=pt.vertexShader,J=pt.fragmentShader}else{Ot=v.vertexShader,J=v.fragmentShader;let pt=o.getVertexShaderStage(v),ae=o.getFragmentShaderStage(v);o.update(v,pt,ae),gt=pt.id,yt=ae.id}let Rt=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Bt=D.isInstancedMesh===!0,Ee=D.isBatchedMesh===!0,Pt=!!v.map,re=!!v.matcap,le=!!q,Xt=le&&q.isPMREMTexture===!0,We=!!v.aoMap,Ce=!!v.lightMap,hi=!!v.bumpMap&&v.wireframe===!1,xe=!!v.normalMap,Ki=!!v.displacementMap,Oe=!!v.emissiveMap,Si=!!v.metalnessMap,wi=!!v.roughnessMap,Ei=v.anisotropy>0,N=v.clearcoat>0,Ti=v.diffuseRoughness>0,pe=v.dispersion>0,me=v.retroreflectivity>0,ft=v.iridescence>0,Pe=v.sheen>0,Ct=v.transmission>0,Ut=Ei&&!!v.anisotropyMap,A=N&&!!v.clearcoatMap,y=N&&!!v.clearcoatNormalMap,k=N&&!!v.clearcoatRoughnessMap,it=Ti&&!!v.diffuseRoughnessMap,Q=ft&&!!v.iridescenceMap,at=ft&&!!v.iridescenceThicknessMap,ut=Pe&&!!v.sheenColorMap,K=Pe&&!!v.sheenRoughnessMap,Z=!!v.specularMap,lt=!!v.specularColorMap,P=!!v.specularIntensityMap,j=Ct&&!!v.transmissionMap,$=Ct&&!!v.thicknessMap,ct=!!v.gradientMap,rt=!!v.alphaMap,ot=v.alphaTest>0,Et=!!v.alphaHash,Vt=!!v.extensions,st=sn;v.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(st=s.toneMapping);let At=Xt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ht={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:Ot,fragmentShader:J,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:yt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:Ee,batchingColor:Ee&&D._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&D.instanceColor!==null,instancingMorph:Bt&&D.morphTexture!==null,outputColorSpace:Rt===null?s.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:re,envMap:le,envMapMode:le&&q.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?At.length-1:null,envMapSize:Xt?At[0].width:null,aoMap:We,lightMap:Ce,bumpMap:hi,normalMap:xe,displacementMap:Ki,emissiveMap:Oe,normalMapObjectSpace:xe&&v.normalMapType===fu,normalMapTangentSpace:xe&&v.normalMapType===_c,packedNormalMap:xe&&v.normalMapType===_c&&Wg(v.normalMap.format),metalnessMap:Si,roughnessMap:wi,anisotropy:Ei,anisotropyMap:Ut,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:Ti,diffuseRoughnessMap:it,dispersion:pe,retroreflection:me,iridescence:ft,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:Pe,sheenColorMap:ut,sheenRoughnessMap:K,specularMap:Z,specularColorMap:lt,specularIntensityMap:P,transmission:Ct,transmissionMap:j,thicknessMap:$,gradientMap:ct,opaque:v.transparent===!1&&v.blending===Hs&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:ot,alphaHash:Et,combine:v.combine,mapUv:Pt&&f(v.map.channel),aoMapUv:We&&f(v.aoMap.channel),lightMapUv:Ce&&f(v.lightMap.channel),bumpMapUv:hi&&f(v.bumpMap.channel),normalMapUv:xe&&f(v.normalMap.channel),displacementMapUv:Ki&&f(v.displacementMap.channel),emissiveMapUv:Oe&&f(v.emissiveMap.channel),metalnessMapUv:Si&&f(v.metalnessMap.channel),roughnessMapUv:wi&&f(v.roughnessMap.channel),anisotropyMapUv:Ut&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(v.sheenRoughnessMap.channel),specularMapUv:Z&&f(v.specularMap.channel),specularColorMapUv:lt&&f(v.specularColorMap.channel),specularIntensityMapUv:P&&f(v.specularIntensityMap.channel),transmissionMapUv:j&&f(v.transmissionMap.channel),thicknessMapUv:$&&f(v.thicknessMap.channel),alphaMapUv:rt&&f(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(xe||Ei),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Pt||rt),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&xe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&Kt.getTransfer(v.map.colorSpace)===ne,decodeVideoTextureEmissive:Oe&&v.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(v.emissiveMap.colorSpace)===ne,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===de,flipSided:v.side===$e,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)S.push(L),S.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(p(S,v),m(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=u[v.type],L;if(S){let R=an[S];L=Au.clone(R.uniforms)}else L=v.uniforms;return L}function E(v,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new Vg(s,S,v,n),c.push(L),h.set(S,L)),L}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function Xg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function $g(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function $u(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,p,m){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},s[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=g,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=p,_.group=m),t++,_}function l(u,f,g,x,p,m,_){_.reversedDepth===!0&&(p=-p);let E=o(u,f,g,x,p,m);g.transmission>0?i.push(E):g.transparent===!0?n.push(E):e.push(E)}function c(u,f,g,x,p,m){let _=o(u,f,g,x,p,m);g.transmission>0?i.unshift(_):g.transparent===!0?n.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||$g),i.length>1&&i.sort(f||$u),n.length>1&&n.sort(f||$u)}function d(){for(let u=t,f=s.length;u<f;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function Yg(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Yu,s.set(i,[a])):n>=r.length?(a=new Yu,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Kg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Tt};break;case"SpotLight":e={position:new U,direction:new U,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Zg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Jg=0;function jg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Qg(s){let t=new Kg,e=Zg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let n=new U,r=new ve,a=new ve;function o(c){let h=0,d=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,_=0,E=0,M=0,T=0,w=0,v=0,S=0,L=0,R=0;c.sort(jg);for(let O=0,G=c.length;O<G;O++){let C=c[O],V=C.color,X=C.intensity,q=C.distance,nt=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===zn?nt=C.shadow.map.texture:nt=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=V.r*X,d+=V.g*X,u+=V.b*X;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(C.sh.coefficients[Y],X);R++}else if(C.isSunLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,et=e.get(C);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=nt;let St=tt.getViewportCount();for(let Ot=0;Ot<St;Ot++)i.sunShadowMatrix[x+Ot]=tt.getMatrix(Ot),i.sunShadowCascade[x+Ot]=tt._cascadeData[Ot];x+=St,g++}i.sun[f]=Y,f++}else if(C.isDirectionalLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,et=e.get(C);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,i.directionalShadow[p]=et,i.directionalShadowMap[p]=nt,i.directionalShadowMatrix[p]=C.shadow.matrix,T++}i.directional[p]=Y,p++}else if(C.isSpotLight){let Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(V).multiplyScalar(X),Y.distance=q,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,i.spot[_]=Y;let tt=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,tt.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[_]=tt.matrix,C.castShadow){let et=e.get(C);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,i.spotShadow[_]=et,i.spotShadowMap[_]=nt,v++}_++}else if(C.isRectAreaLight){let Y=t.get(C);Y.color.copy(V).multiplyScalar(X),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),i.rectArea[E]=Y,E++}else if(C.isPointLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){let tt=C.shadow,et=e.get(C);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,et.shadowCameraNear=tt.camera.near,et.shadowCameraFar=tt.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=nt,i.pointShadowMatrix[m]=C.shadow.matrix,w++}i.point[m]=Y,m++}else if(C.isHemisphereLight){let Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(X),Y.groundColor.copy(C.groundColor).multiplyScalar(X),i.hemi[M]=Y,M++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let D=i.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==E||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==T||D.numPointShadows!==w||D.numSpotShadows!==v||D.numSpotMaps!==S||D.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=p,i.spot.length=_,i.rectArea.length=E,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=_,D.rectAreaLength=E,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=T,D.numPointShadows=w,D.numSpotShadows=v,D.numSpotMaps=S,D.numLightProbes=R,i.version=Jg++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){let M=c[_];if(M.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),u++}else if(M.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Ku(s){let t=new Qg(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function tv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Ku(s),t.set(n,[o])):r>=a.length?(o=new Ku(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iv=`uniform sampler2D shadow_pass;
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
}`,nv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],sv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Zu=new ve,Pr=new U,Ic=new U;function rv(s,t,e){let i=new ns,n=new kt,r=new kt,a=new ie,o=new za,l=new Ha,c={},h=e.maxTextureSize,d={[Oi]:$e,[$e]:Oi,[de]:de},u=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:ev,fragmentShader:iv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let m=this.type;this.render=function(w,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Wh&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let L=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),O=s.state;O.setBlending(as),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=m!==this.type;G&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(V=>V.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,V=w.length;C<V;C++){let X=w[C],q=X.shadow;if(q===void 0){It("WebGLShadowMap:",X,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;n.copy(q.mapSize);let nt=q.getFrameExtents();n.multiply(nt),r.copy(q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,q.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,q.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||G===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===zs){if(X.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ti(n.x,n.y,{format:zn,type:bi,minFilter:He,magFilter:He,generateMipmaps:!1}),q.map.texture.name=X.name+".shadowMap",q.map.depthTexture=new xn(n.x,n.y,qi),q.map.depthTexture.name=X.name+".shadowMapDepth",q.map.depthTexture.format=vn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ze,q.map.depthTexture.magFilter=ze}else X.isPointLight?(q.map=new Lr(n.x),q.map.depthTexture=new pr(n.x,Wi)):(q.map=new ti(n.x,n.y),q.map.depthTexture=new xn(n.x,n.y,Wi)),q.map.depthTexture.name=X.name+".shadowMap",q.map.depthTexture.format=vn,this.type===yr?(q.map.depthTexture.compareFunction=Y?bc:yc,q.map.depthTexture.minFilter=He,q.map.depthTexture.magFilter=He):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ze,q.map.depthTexture.magFilter=ze);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==n.x||q.map.height!==n.y)&&q.map.setSize(n.x,n.y);let tt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();X.isPointLight!==!0&&q.updateMatrices(X,S);let et=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let St=0;St<tt;St++){let Ot=q.getCamera(St);if(X.isPointLight){let J=q.camera,gt=q.matrix,yt=X.distance||J.far;yt!==J.far&&(J.far=yt,J.updateProjectionMatrix()),Pr.setFromMatrixPosition(X.matrixWorld),J.position.copy(Pr),Ic.copy(J.position),Ic.add(nv[St]),J.up.copy(sv[St]),J.lookAt(Ic),J.updateMatrixWorld(),gt.makeTranslation(-Pr.x,-Pr.y,-Pr.z),Zu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Zu,J.coordinateSystem,J.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,St),s.clear();else{St===0&&(s.setRenderTarget(q.map),s.clear());let J=q.getViewport(St);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}i=q.getFrustum(St),M(v,S,Ot,X,et,this.type)}q.isPointLightShadow!==!0&&this.type===zs&&_(q,S),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(L,R,D)};function _(w,v){let S=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ti(n.x,n.y,{format:zn,type:bi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,S,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,S,f,x,null)}function E(w,v,S,L){let R=null,D=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=R.uuid,G=v.uuid,C=c[O];C===void 0&&(C={},c[O]=C);let V=C[G];V===void 0&&(V=R.clone(),C[G]=V,v.addEventListener("dispose",T)),R=V}if(R.visible=v.visible,R.wireframe=v.wireframe,L===zs?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=s.properties.get(R);O.light=S}return R}function M(w,v,S,L,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===zs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let C=t.update(w),V=w.material;if(Array.isArray(V)){let X=C.groups;for(let q=0,nt=X.length;q<nt;q++){let Y=X[q],tt=V[Y.materialIndex];if(tt&&tt.visible){let et=E(w,tt,L,D);w.onBeforeShadow(s,w,v,S,C,et,Y),s.renderBufferDirect(S,null,C,et,w,Y),w.onAfterShadow(s,w,v,S,C,et,Y)}}}else if(V.visible){let X=E(w,V,L,D);w.onBeforeShadow(s,w,v,S,C,X,null),s.renderBufferDirect(S,null,C,X,w,null),w.onAfterShadow(s,w,v,S,C,X,null)}}let G=w.children;for(let C=0,V=G.length;C<V;C++)M(G[C],v,S,L,R,D)}function T(w){w.target.removeEventListener("dispose",T);for(let S in c){let L=c[S],R=w.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function av(s,t){function e(){let P=!1,j=new ie,$=null,ct=new ie(0,0,0,0);return{setMask:function(rt){$!==rt&&!P&&(s.colorMask(rt,rt,rt,rt),$=rt)},setLocked:function(rt){P=rt},setClear:function(rt,ot,Et,Vt,st){st===!0&&(rt*=Vt,ot*=Vt,Et*=Vt),j.set(rt,ot,Et,Vt),ct.equals(j)===!1&&(s.clearColor(rt,ot,Et,Vt),ct.copy(j))},reset:function(){P=!1,$=null,ct.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,$=null,ct=null,rt=null;return{setReversed:function(ot){if(j!==ot){let Et=t.get("EXT_clip_control");ot?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),j=ot;let Vt=rt;rt=null,this.setClear(Vt)}},getReversed:function(){return j},setTest:function(ot){ot?vt(s.DEPTH_TEST):Bt(s.DEPTH_TEST)},setMask:function(ot){$!==ot&&!P&&(s.depthMask(ot),$=ot)},setFunc:function(ot){if(j&&(ot=wu[ot]),ct!==ot){switch(ot){case ba:s.depthFunc(s.NEVER);break;case Ma:s.depthFunc(s.ALWAYS);break;case Sa:s.depthFunc(s.LESS);break;case Ds:s.depthFunc(s.LEQUAL);break;case wa:s.depthFunc(s.EQUAL);break;case Ea:s.depthFunc(s.GEQUAL);break;case Ta:s.depthFunc(s.GREATER);break;case Aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=ot}},setLocked:function(ot){P=ot},setClear:function(ot){rt!==ot&&(rt=ot,j&&(ot=1-ot),s.clearDepth(ot))},reset:function(){P=!1,$=null,ct=null,rt=null,j=!1}}}function n(){let P=!1,j=null,$=null,ct=null,rt=null,ot=null,Et=null,Vt=null,st=null;return{setTest:function(At){P||(At?vt(s.STENCIL_TEST):Bt(s.STENCIL_TEST))},setMask:function(At){j!==At&&!P&&(s.stencilMask(At),j=At)},setFunc:function(At,Ht,pt){($!==At||ct!==Ht||rt!==pt)&&(s.stencilFunc(At,Ht,pt),$=At,ct=Ht,rt=pt)},setOp:function(At,Ht,pt){(ot!==At||Et!==Ht||Vt!==pt)&&(s.stencilOp(At,Ht,pt),ot=At,Et=Ht,Vt=pt)},setLocked:function(At){P=At},setClear:function(At){st!==At&&(s.clearStencil(At),st=At)},reset:function(){P=!1,j=null,$=null,ct=null,rt=null,ot=null,Et=null,Vt=null,st=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,_=null,E=null,M=null,T=null,w=null,v=null,S=new Tt(0,0,0),L=0,R=!1,D=null,O=null,G=null,C=null,V=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=nt>=1):Y.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=nt>=2);let tt=null,et={},St=s.getParameter(s.SCISSOR_BOX),Ot=s.getParameter(s.VIEWPORT),J=new ie().fromArray(St),gt=new ie().fromArray(Ot);function yt(P,j,$,ct){let rt=new Uint8Array(4),ot=s.createTexture();s.bindTexture(P,ot),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Et=0;Et<$;Et++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(j+Et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return ot}let Rt={};Rt[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Rt[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Rt[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(s.DEPTH_TEST),a.setFunc(Ds),hi(!1),xe(jl),vt(s.CULL_FACE),We(as);function vt(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Bt(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Ee(P,j){return u[P]!==j?(s.bindFramebuffer(P,j),u[P]=j,P===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=j),P===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=j),!0):!1}function Pt(P,j){let $=g,ct=!1;if(P){$=f.get(j),$===void 0&&($=[],f.set(j,$));let rt=P.textures;if($.length!==rt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Et=rt.length;ot<Et;ot++)$[ot]=s.COLOR_ATTACHMENT0+ot;$.length=rt.length,ct=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,ct=!0);ct&&s.drawBuffers($)}function re(P){return x!==P?(s.useProgram(P),x=P,!0):!1}let le={[os]:s.FUNC_ADD,[Xh]:s.FUNC_SUBTRACT,[$h]:s.FUNC_REVERSE_SUBTRACT};le[Yh]=s.MIN,le[Kh]=s.MAX;let Xt={[Zh]:s.ZERO,[Jh]:s.ONE,[jh]:s.SRC_COLOR,[ec]:s.SRC_ALPHA,[su]:s.SRC_ALPHA_SATURATE,[iu]:s.DST_COLOR,[tu]:s.DST_ALPHA,[Qh]:s.ONE_MINUS_SRC_COLOR,[ic]:s.ONE_MINUS_SRC_ALPHA,[nu]:s.ONE_MINUS_DST_COLOR,[eu]:s.ONE_MINUS_DST_ALPHA,[ru]:s.CONSTANT_COLOR,[au]:s.ONE_MINUS_CONSTANT_COLOR,[ou]:s.CONSTANT_ALPHA,[lu]:s.ONE_MINUS_CONSTANT_ALPHA};function We(P,j,$,ct,rt,ot,Et,Vt,st,At){if(P===as){p===!0&&(Bt(s.BLEND),p=!1);return}if(p===!1&&(vt(s.BLEND),p=!0),P!==qh){if(P!==m||At!==R){if((_!==os||T!==os)&&(s.blendEquation(s.FUNC_ADD),_=os,T=os),At)switch(P){case Hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _n:s.blendFunc(s.ONE,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Lt("WebGLState: Invalid blending: ",P);break}else switch(P){case Hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _n:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ql:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",P);break}E=null,M=null,w=null,v=null,S.set(0,0,0),L=0,m=P,R=At}return}rt=rt||j,ot=ot||$,Et=Et||ct,(j!==_||rt!==T)&&(s.blendEquationSeparate(le[j],le[rt]),_=j,T=rt),($!==E||ct!==M||ot!==w||Et!==v)&&(s.blendFuncSeparate(Xt[$],Xt[ct],Xt[ot],Xt[Et]),E=$,M=ct,w=ot,v=Et),(Vt.equals(S)===!1||st!==L)&&(s.blendColor(Vt.r,Vt.g,Vt.b,st),S.copy(Vt),L=st),m=P,R=!1}function Ce(P,j){P.side===de?Bt(s.CULL_FACE):vt(s.CULL_FACE);let $=P.side===$e;j&&($=!$),hi($),P.blending===Hs&&P.transparent===!1?We(as):We(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ct=P.stencilWrite;o.setTest(ct),ct&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Oe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):Bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function hi(P){D!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),D=P)}function xe(P){P!==Vh?(vt(s.CULL_FACE),P!==O&&(P===jl?s.cullFace(s.BACK):P===Gh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Bt(s.CULL_FACE),O=P}function Ki(P){P!==G&&(q&&s.lineWidth(P),G=P)}function Oe(P,j,$){P?(vt(s.POLYGON_OFFSET_FILL),(C!==j||V!==$)&&(C=j,V=$,a.getReversed()&&(j=-j,$=-$),s.polygonOffset(j,$))):Bt(s.POLYGON_OFFSET_FILL)}function Si(P){P?vt(s.SCISSOR_TEST):Bt(s.SCISSOR_TEST)}function wi(P){P===void 0&&(P=s.TEXTURE0+X-1),tt!==P&&(s.activeTexture(P),tt=P)}function Ei(P,j,$){$===void 0&&(tt===null?$=s.TEXTURE0+X-1:$=tt);let ct=et[$];ct===void 0&&(ct={type:void 0,texture:void 0},et[$]=ct),(ct.type!==P||ct.texture!==j)&&(tt!==$&&(s.activeTexture($),tt=$),s.bindTexture(P,j||Rt[P]),ct.type=P,ct.texture=j)}function N(){let P=et[tt];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ti(){try{s.compressedTexImage2D(...arguments)}catch(P){Lt("WebGLState:",P)}}function pe(){try{s.compressedTexImage3D(...arguments)}catch(P){Lt("WebGLState:",P)}}function me(){try{s.texSubImage2D(...arguments)}catch(P){Lt("WebGLState:",P)}}function ft(){try{s.texSubImage3D(...arguments)}catch(P){Lt("WebGLState:",P)}}function Pe(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Lt("WebGLState:",P)}}function Ct(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Lt("WebGLState:",P)}}function Ut(){try{s.texStorage2D(...arguments)}catch(P){Lt("WebGLState:",P)}}function A(){try{s.texStorage3D(...arguments)}catch(P){Lt("WebGLState:",P)}}function y(){try{s.texImage2D(...arguments)}catch(P){Lt("WebGLState:",P)}}function k(){try{s.texImage3D(...arguments)}catch(P){Lt("WebGLState:",P)}}function it(P){return d[P]!==void 0?d[P]:s.getParameter(P)}function Q(P,j){d[P]!==j&&(s.pixelStorei(P,j),d[P]=j)}function at(P){J.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function ut(P){gt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),gt.copy(P))}function K(P,j){let $=c.get(j);$===void 0&&($=new WeakMap,c.set(j,$));let ct=$.get(P);ct===void 0&&(ct=s.getUniformBlockIndex(j,P.name),s.uniformBlockBinding(j,ct,ct),$.set(P,ct))}function Z(P,j,$){let rt=c.get(j).get(P);l[rt]!==$&&(s.bindBufferBase(s.UNIFORM_BUFFER,rt,$),l[rt]=$)}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,et={},u={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,_=null,E=null,M=null,T=null,w=null,v=null,S=new Tt(0,0,0),L=0,R=!1,D=null,O=null,G=null,C=null,V=null,J.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Bt,bindFramebuffer:Ee,drawBuffers:Pt,useProgram:re,setBlending:We,setMaterial:Ce,setFlipSided:hi,setCullFace:xe,setLineWidth:Ki,setPolygonOffset:Oe,setScissorTest:Si,activeTexture:wi,bindTexture:Ei,unbindTexture:N,compressedTexImage2D:Ti,compressedTexImage3D:pe,texImage2D:y,texImage3D:k,pixelStorei:Q,getParameter:it,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:Ut,texStorage3D:A,texSubImage2D:me,texSubImage3D:ft,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ct,scissor:at,viewport:ut,reset:lt}}function ov(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return p?new OffscreenCanvas(A,y):or("canvas")}function _(A,y,k){let it=1,Q=Ut(A);if((Q.width>k||Q.height>k)&&(it=k/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(it*Q.width),ut=Math.floor(it*Q.height);u===void 0&&(u=m(at,ut));let K=y?m(at,ut):u;return K.width=at,K.height=ut,K.getContext("2d").drawImage(A,0,0,at,ut),It("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ut+")."),K}else return"data"in A&&It("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.generateMipmaps}function M(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,y,k,it,Q,at=!1){if(A!==null){if(s[A]!==void 0)return s[A];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;it&&(ut=t.get("EXT_texture_norm16"),ut||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===s.RED&&(k===s.FLOAT&&(K=s.R32F),k===s.HALF_FLOAT&&(K=s.R16F),k===s.UNSIGNED_BYTE&&(K=s.R8),k===s.UNSIGNED_SHORT&&ut&&(K=ut.R16_EXT),k===s.SHORT&&ut&&(K=ut.R16_SNORM_EXT)),y===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.R8UI),k===s.UNSIGNED_SHORT&&(K=s.R16UI),k===s.UNSIGNED_INT&&(K=s.R32UI),k===s.BYTE&&(K=s.R8I),k===s.SHORT&&(K=s.R16I),k===s.INT&&(K=s.R32I)),y===s.RG&&(k===s.FLOAT&&(K=s.RG32F),k===s.HALF_FLOAT&&(K=s.RG16F),k===s.UNSIGNED_BYTE&&(K=s.RG8),k===s.UNSIGNED_SHORT&&ut&&(K=ut.RG16_EXT),k===s.SHORT&&ut&&(K=ut.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RG8UI),k===s.UNSIGNED_SHORT&&(K=s.RG16UI),k===s.UNSIGNED_INT&&(K=s.RG32UI),k===s.BYTE&&(K=s.RG8I),k===s.SHORT&&(K=s.RG16I),k===s.INT&&(K=s.RG32I)),y===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGB8UI),k===s.UNSIGNED_SHORT&&(K=s.RGB16UI),k===s.UNSIGNED_INT&&(K=s.RGB32UI),k===s.BYTE&&(K=s.RGB8I),k===s.SHORT&&(K=s.RGB16I),k===s.INT&&(K=s.RGB32I)),y===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),k===s.UNSIGNED_INT&&(K=s.RGBA32UI),k===s.BYTE&&(K=s.RGBA8I),k===s.SHORT&&(K=s.RGBA16I),k===s.INT&&(K=s.RGBA32I)),y===s.RGB&&(k===s.UNSIGNED_SHORT&&ut&&(K=ut.RGB16_EXT),k===s.SHORT&&ut&&(K=ut.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),y===s.RGBA){let Z=at?rr:Kt.getTransfer(Q);k===s.FLOAT&&(K=s.RGBA32F),k===s.HALF_FLOAT&&(K=s.RGBA16F),k===s.UNSIGNED_BYTE&&(K=Z===ne?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ut&&(K=ut.RGBA16_EXT),k===s.SHORT&&ut&&(K=ut.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(A,y){let k;return A?y===null||y===Wi||y===cs?k=s.DEPTH24_STENCIL8:y===qi?k=s.DEPTH32F_STENCIL8:y===Gs&&(k=s.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Wi||y===cs?k=s.DEPTH_COMPONENT24:y===qi?k=s.DEPTH_COMPONENT32F:y===Gs&&(k=s.DEPTH_COMPONENT16),k}function S(A,y){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==ze&&A.minFilter!==He?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function L(A){let y=new WeakRef(A);i.get(A).__ref=y,g.add(y),x.register(A,y,y)}function R(A){let y=i.get(A).__ref;y!==void 0&&(g.delete(y),x.unregister(y))}function D(A){G(A.target)}function O(A){C(A.target)}function G(A){A.removeEventListener("dispose",D),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function C(A){A.removeEventListener("dispose",O),R(A),nt(A)}function V(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?C(y):G(y))}g.clear(),d.clear()}function X(A){let y=i.get(A);if(y.__webglInit===void 0)return;let k=A.source,it=f.get(k);if(it){let Q=it[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&q(A),Object.keys(it).length===0&&f.delete(k)}i.remove(A)}function q(A){let y=i.get(A);s.deleteTexture(y.__webglTexture);let k=A.source,it=f.get(k);delete it[y.__cacheKey],a.memory.textures--}function nt(A){let y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&G(k),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let at=0;at<y.__webglFramebuffer[Q].length;at++)s.deleteFramebuffer(y.__webglFramebuffer[Q][at]);else s.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)s.deleteFramebuffer(y.__webglFramebuffer[Q]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let it=A.textures;for(let Q=0,at=it.length;Q<at;Q++){let ut=i.get(it[Q]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(it[Q])}i.remove(A)}let Y=0;function tt(){Y=0}function et(){return Y}function St(A){Y=A}function Ot(){let A=Y;return A>=n.maxTextures&&It("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),Y+=1,A}function J(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function gt(A,y){let k=i.get(A);if(A.isVideoTexture&&Pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let it=A.image;if(it===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(k,A,y);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+y)}function yt(A,y){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Ce(k,A,y);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+y)}function Rt(A,y){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Ce(k,A,y);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+y)}function vt(A,y){let k=i.get(A);if(A.version>0&&k.__version!==A.version){hi(k,A,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+y)}let Bt={[Ra]:s.REPEAT,[Qi]:s.CLAMP_TO_EDGE,[Ca]:s.MIRRORED_REPEAT},Ee={[ze]:s.NEAREST,[uu]:s.NEAREST_MIPMAP_NEAREST,[br]:s.NEAREST_MIPMAP_LINEAR,[He]:s.LINEAR,[io]:s.LINEAR_MIPMAP_NEAREST,[yn]:s.LINEAR_MIPMAP_LINEAR},Pt={[mu]:s.NEVER,[Mc]:s.ALWAYS,[gu]:s.LESS,[yc]:s.LEQUAL,[vu]:s.EQUAL,[bc]:s.GEQUAL,[xu]:s.GREATER,[_u]:s.NOTEQUAL};function re(A,y){if(y.type===qi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===He||y.magFilter===io||y.magFilter===br||y.magFilter===yn||y.minFilter===He||y.minFilter===io||y.minFilter===br||y.minFilter===yn)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Bt[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Bt[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Bt[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Ee[y.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Ee[y.minFilter]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ze||y.minFilter!==br&&y.minFilter!==yn||y.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function le(A,y){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",D),L(y));let it=y.source,Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));let at=J(y);if(at!==A.__cacheKey){Q[at]===void 0&&(Q[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[at].usedTimes++;let ut=Q[A.__cacheKey];ut!==void 0&&(Q[A.__cacheKey].usedTimes--,ut.usedTimes===0&&q(y)),A.__cacheKey=at,A.__webglTexture=Q[at].texture}return k}function Xt(A,y,k){return Math.floor(Math.floor(A/k)/y)}function We(A,y,k,it){let at=A.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,k,it,y.data);else{at.sort((P,j)=>P.start-j.start);let ut=0;for(let P=1;P<at.length;P++){let j=at[ut],$=at[P],ct=j.start+j.count,rt=Xt($.start,y.width,4),ot=Xt(j.start,y.width,4);$.start<=ct+1&&rt===ot&&Xt($.start+$.count-1,y.width,4)===rt?j.count=Math.max(j.count,$.start+$.count-j.start):(++ut,at[ut]=$)}at.length=ut+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let P=0,j=at.length;P<j;P++){let $=at[P],ct=Math.floor($.start/4),rt=Math.ceil($.count/4),ot=ct%y.width,Et=Math.floor(ct/y.width),Vt=rt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(s.TEXTURE_2D,0,ot,Et,Vt,st,k,it,y.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function Ce(A,y,k){let it=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(it=s.TEXTURE_3D);let Q=le(A,y),at=y.source;e.bindTexture(it,A.__webglTexture,s.TEXTURE0+k);let ut=i.get(at);if(at.version!==ut.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let st=Kt.getPrimaries(Kt.workingColorSpace),At=y.colorSpace===Mn?null:Kt.getPrimaries(y.colorSpace),Ht=y.colorSpace===Mn||st===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let Z=_(y.image,!1,n.maxTextureSize);Z=Ct(y,Z);let lt=r.convert(y.format,y.colorSpace),P=r.convert(y.type),j=w(y.internalFormat,lt,P,y.normalized,y.colorSpace,y.isVideoTexture);re(it,y);let $,ct=y.mipmaps,rt=y.isVideoTexture!==!0,ot=ut.__version===void 0||Q===!0,Et=at.dataReady,Vt=S(y,Z);if(y.isDepthTexture)j=v(y.format===bn,y.type),ot&&(rt?e.texStorage2D(s.TEXTURE_2D,1,j,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,j,Z.width,Z.height,0,lt,P,null));else if(y.isDataTexture)if(ct.length>0){rt&&ot&&e.texStorage2D(s.TEXTURE_2D,Vt,j,ct[0].width,ct[0].height);for(let st=0,At=ct.length;st<At;st++)$=ct[st],rt?Et&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,$.width,$.height,lt,P,$.data):e.texImage2D(s.TEXTURE_2D,st,j,$.width,$.height,0,lt,P,$.data);y.generateMipmaps=!1}else rt?(ot&&e.texStorage2D(s.TEXTURE_2D,Vt,j,Z.width,Z.height),Et&&We(y,Z,lt,P)):e.texImage2D(s.TEXTURE_2D,0,j,Z.width,Z.height,0,lt,P,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){rt&&ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,j,ct[0].width,ct[0].height,Z.depth);for(let st=0,At=ct.length;st<At;st++)if($=ct[st],y.format!==Xi)if(lt!==null)if(rt){if(Et)if(y.layerUpdates.size>0){let Ht=Cc($.width,$.height,y.format,y.type);for(let pt of y.layerUpdates){let ae=$.data.subarray(pt*Ht/$.data.BYTES_PER_ELEMENT,(pt+1)*Ht/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,pt,$.width,$.height,1,lt,ae)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,Z.depth,lt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,j,$.width,$.height,Z.depth,0,$.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Et&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,Z.depth,lt,P,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,j,$.width,$.height,Z.depth,0,lt,P,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{rt&&ot&&e.texStorage2D(s.TEXTURE_2D,Vt,j,ct[0].width,ct[0].height);for(let st=0,At=ct.length;st<At;st++)$=ct[st],y.format!==Xi?lt!==null?rt?Et&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,$.width,$.height,lt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,st,j,$.width,$.height,0,$.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Et&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,$.width,$.height,lt,P,$.data):e.texImage2D(s.TEXTURE_2D,st,j,$.width,$.height,0,lt,P,$.data)}else if(y.isDataArrayTexture)if(rt){if(ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,j,Z.width,Z.height,Z.depth),Et)if(y.layerUpdates.size>0){let st=Cc(Z.width,Z.height,y.format,y.type);for(let At of y.layerUpdates){let Ht=Z.data.subarray(At*st/Z.data.BYTES_PER_ELEMENT,(At+1)*st/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,At,Z.width,Z.height,1,lt,P,Ht)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,lt,P,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,Z.width,Z.height,Z.depth,0,lt,P,Z.data);else if(y.isData3DTexture)rt?(ot&&e.texStorage3D(s.TEXTURE_3D,Vt,j,Z.width,Z.height,Z.depth),Et&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,lt,P,Z.data)):e.texImage3D(s.TEXTURE_3D,0,j,Z.width,Z.height,Z.depth,0,lt,P,Z.data);else if(y.isFramebufferTexture){if(ot)if(rt)e.texStorage2D(s.TEXTURE_2D,Vt,j,Z.width,Z.height);else{let st=Z.width,At=Z.height;for(let Ht=0;Ht<Vt;Ht++)e.texImage2D(s.TEXTURE_2D,Ht,j,st,At,0,lt,P,null),st>>=1,At>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in s){let st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),Z.parentNode!==st){st.appendChild(Z),d.add(y),st.onpaint=At=>{let Ht=At.changedElements;for(let pt of d)Ht.includes(pt.image)&&(pt.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{let Ht=s.RGBA,pt=s.RGBA,ae=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ht,pt,ae,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ct.length>0){if(rt&&ot){let st=Ut(ct[0]);e.texStorage2D(s.TEXTURE_2D,Vt,j,st.width,st.height)}for(let st=0,At=ct.length;st<At;st++)$=ct[st],rt?Et&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,lt,P,$):e.texImage2D(s.TEXTURE_2D,st,j,lt,P,$);y.generateMipmaps=!1}else if(rt){if(ot){let st=Ut(Z);e.texStorage2D(s.TEXTURE_2D,Vt,j,st.width,st.height)}Et&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,P,Z)}else e.texImage2D(s.TEXTURE_2D,0,j,lt,P,Z);E(y)&&y.mipmapsAutoUpdate===!0&&M(it),ut.__version=at.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function hi(A,y,k){if(y.image.length!==6)return;let it=le(A,y),Q=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);let at=i.get(Q);if(Q.version!==at.__version||it===!0){e.activeTexture(s.TEXTURE0+k);let ut=Kt.getPrimaries(Kt.workingColorSpace),K=y.colorSpace===Mn?null:Kt.getPrimaries(y.colorSpace),Z=y.colorSpace===Mn||ut===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let lt=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,j=[];for(let pt=0;pt<6;pt++)!lt&&!P?j[pt]=_(y.image[pt],!0,n.maxCubemapSize):j[pt]=P?y.image[pt].image:y.image[pt],j[pt]=Ct(y,j[pt]);let $=j[0],ct=r.convert(y.format,y.colorSpace),rt=r.convert(y.type),ot=w(y.internalFormat,ct,rt,y.normalized,y.colorSpace),Et=y.isVideoTexture!==!0,Vt=at.__version===void 0||it===!0,st=Q.dataReady,At=S(y,$);re(s.TEXTURE_CUBE_MAP,y);let Ht;if(y.isDepthTexture){if(ot=v(y.format===bn,y.type),Vt)if(Et)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ot,$.width,$.height);else for(let pt=0;pt<6;pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,$.width,$.height,0,ct,rt,null)}else if(lt){Et&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,At,ot,$.width,$.height);for(let pt=0;pt<6;pt++){Ht=j[pt].mipmaps;for(let ae=0;ae<Ht.length;ae++){let Fe=Ht[ae];y.format!==Xi?ct!==null?Et?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae,0,0,Fe.width,Fe.height,ct,Fe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae,ot,Fe.width,Fe.height,0,Fe.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae,0,0,Fe.width,Fe.height,ct,rt,Fe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae,ot,Fe.width,Fe.height,0,ct,rt,Fe.data)}}}else{if(Ht=y.mipmaps,Et&&Vt){Ht.length>0&&At++;let pt=Ut(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,At,ot,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(P){Et?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,j[pt].width,j[pt].height,ct,rt,j[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,j[pt].width,j[pt].height,0,ct,rt,j[pt].data);for(let ae=0;ae<Ht.length;ae++){let En=Ht[ae].image[pt].image;Et?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae+1,0,0,En.width,En.height,ct,rt,En.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae+1,ot,En.width,En.height,0,ct,rt,En.data)}}else{Et?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,ct,rt,j[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,ct,rt,j[pt]);for(let ae=0;ae<Ht.length;ae++){let Fe=Ht[ae];Et?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae+1,0,0,ct,rt,Fe.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae+1,ot,ct,rt,Fe.image[pt])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),at.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function xe(A,y,k,it,Q,at){let ut=r.convert(k.format,k.colorSpace),K=r.convert(k.type),Z=w(k.internalFormat,ut,K,k.normalized,k.colorSpace),lt=i.get(y),P=i.get(k);if(P.__renderTarget=y,!lt.__hasExternalTextures){let j=Math.max(1,y.width>>at),$=Math.max(1,y.height>>at);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,Z,j,$,y.depth,0,ut,K,null):e.texImage2D(Q,at,Z,j,$,0,ut,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ft(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,Q,P.__webglTexture,0,me(y)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,Q,P.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ki(A,y,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){let it=y.depthTexture,Q=it&&it.isDepthTexture?it.type:null,at=v(y.stencilBuffer,Q),ut=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(y),at,y.width,y.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(y),at,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,at,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,A)}else{let it=y.textures;for(let Q=0;Q<it.length;Q++){let at=it[Q],ut=r.convert(at.format,at.colorSpace),K=r.convert(at.type),Z=w(at.internalFormat,ut,K,at.normalized,at.colorSpace);ft(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(y),Z,y.width,y.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(y),Z,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Z,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(A,y,k){let it=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(y.depthTexture);Q.__renderTarget=y;let at=it?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||at.width!==y.width||at.height!==y.height)&&(at.width=y.width,at.height=y.height,y.depthTexture.needsUpdate=!0),it?vt(y.depthTexture,0):gt(y.depthTexture,0);let ut=Q.__webglTexture,K=me(y),Z=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,lt=y.depthTexture.format===bn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===vn)ft(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Z,ut,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,lt,Z,ut,0);else if(y.depthTexture.format===bn)ft(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Z,ut,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,lt,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Si(A){let y=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let it=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),it){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=it}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let it=0;it<6;it++)Oe(y.__webglFramebuffer[it],A,it);else A.texture.mipmaps.length>0?Oe(y.__webglFramebuffer[0],A,0):Oe(y.__webglFramebuffer,A,0);else if(k){y.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[it]),y.__webglDepthbuffer[it]===void 0)y.__webglDepthbuffer[it]=s.createRenderbuffer(),Ki(y.__webglDepthbuffer[it],A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Ki(y.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function wi(A,y,k){let it=i.get(A);y!==void 0&&xe(it.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Si(A)}function Ei(A){let y=A.texture,k=i.get(A),it=i.get(y);A.addEventListener("dispose",O),L(A);let Q=A.textures,at=A.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=y.version,a.memory.textures++),at){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let Z=0;Z<y.mipmaps.length;Z++)k.__webglFramebuffer[K][Z]=s.createFramebuffer()}else k.__webglFramebuffer[K]=s.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)k.__webglFramebuffer[K]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ut)for(let K=0,Z=Q.length;K<Z;K++){let lt=i.get(Q[K]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ft(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let Z=Q[K];k.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let lt=r.convert(Z.format,Z.colorSpace),P=r.convert(Z.type),j=w(Z.internalFormat,lt,P,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),$=me(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,j,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,k.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Ki(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),re(s.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)xe(k.__webglFramebuffer[K][Z],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else xe(k.__webglFramebuffer[K],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(y)?M(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let K=0,Z=Q.length;K<Z;K++){let lt=Q[K],P=i.get(lt),j=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,P.__webglTexture),re(j,lt),xe(k.__webglFramebuffer,A,lt,s.COLOR_ATTACHMENT0+K,j,0),E(lt)&&M(j)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),re(K,y),y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)xe(k.__webglFramebuffer[Z],A,y,s.COLOR_ATTACHMENT0,K,Z);else xe(k.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,K,0);E(y)?M(K):y.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Si(A)}function N(A){let y=A.textures;for(let k=0,it=y.length;k<it;k++){let Q=y[k];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let at=T(A),ut=i.get(Q).__webglTexture;e.bindTexture(at,ut),M(at),e.unbindTexture()}}}let Ti=[];function pe(A){if(A.samples>0){if(ft(A)===!1){let y=A.textures,k=A.width,it=A.height,Q=s.COLOR_BUFFER_BIT,at=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(A),K=y.length>1;if(K)for(let lt=0;lt<y.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<y.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let P=i.get(y[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,k,it,0,0,k,it,Q,s.NEAREST),l===!0&&(Ti.length=0,Ti.push(s.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ti.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ti))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let lt=0;lt<y.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let P=i.get(y[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,P,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function me(A){return Math.min(n.maxSamples,A.samples)}function ft(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pe(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Ct(A,y){let k=A.colorSpace,it=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==ts&&k!==Mn&&(Kt.getTransfer(k)===ne?(it!==Xi||Q!==yi)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",k)),y}function Ut(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=tt,this.getTextureUnits=et,this.setTextureUnits=St,this.setTexture2D=gt,this.setTexture2DArray=yt,this.setTexture3D=Rt,this.setTextureCube=vt,this.rebindTextures=wi,this.setupRenderTarget=Ei,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Si,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ft,this.dispose=V}function lv(s,t){function e(i,n=Mn){let r,a=Kt.getTransfer(n);if(i===yi)return s.UNSIGNED_BYTE;if(i===so)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ro)return s.UNSIGNED_SHORT_5_5_5_1;if(i===pc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===mc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===dc)return s.BYTE;if(i===fc)return s.SHORT;if(i===Gs)return s.UNSIGNED_SHORT;if(i===no)return s.INT;if(i===Wi)return s.UNSIGNED_INT;if(i===qi)return s.FLOAT;if(i===bi)return s.HALF_FLOAT;if(i===gc)return s.ALPHA;if(i===vc)return s.RGB;if(i===Xi)return s.RGBA;if(i===vn)return s.DEPTH_COMPONENT;if(i===bn)return s.DEPTH_STENCIL;if(i===xc)return s.RED;if(i===ao)return s.RED_INTEGER;if(i===zn)return s.RG;if(i===oo)return s.RG_INTEGER;if(i===lo)return s.RGBA_INTEGER;if(i===Mr||i===Sr||i===wr||i===Er)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===co||i===ho||i===uo||i===fo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===po||i===mo||i===go||i===vo||i===xo||i===Tr||i===_o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===po||i===mo)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===go)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===vo)return r.COMPRESSED_R11_EAC;if(i===xo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Tr)return r.COMPRESSED_RG11_EAC;if(i===_o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yo||i===bo||i===Mo||i===So||i===wo||i===Eo||i===To||i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Lo||i===Do)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===So)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===To)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ao)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ro)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Co)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Po)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Io)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Do)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===No||i===Uo||i===Oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===No)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fo||i===Bo||i===Ar||i===ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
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

}`,Bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ii({vertexShader:cv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new Ve(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kc=class extends tn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new Bc,m={},_=e.getContextAttributes(),E=null,M=null,T=[],w=[],v=new kt,S=null,L=null,R=new oi;R.viewport=new ie;let D=new oi;D.viewport=new ie;let O=[R,D],G=new Qa,C=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let gt=T[J];return gt===void 0&&(gt=new Os,T[J]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(J){let gt=T[J];return gt===void 0&&(gt=new Os,T[J]=gt),gt.getGripSpace()},this.getHand=function(J){let gt=T[J];return gt===void 0&&(gt=new Os,T[J]=gt),gt.getHandSpace()};function X(J){let gt=w.indexOf(J.inputSource);if(gt===-1)return;let yt=T[gt];yt!==void 0&&(yt.update(J.inputSource,J.frame,c||a),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",nt);for(let J=0;J<T.length;J++){let gt=w[J];gt!==null&&(w[J]=null,T[J].disconnect(gt))}C=null,V=null,p.reset();for(let J in m)delete m[J];if(t.setRenderTarget(E),f=null,u=null,d=null,n=null,M=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(E=t.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",q),n.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Rt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?bn:vn,Rt=_.stencil?cs:Wi);let Bt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Bt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ti(u.textureWidth,u.textureHeight,{format:Xi,type:yi,depthTexture:new xn(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ti(f.framebufferWidth,f.framebufferHeight,{format:Xi,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ot.setContext(n),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function nt(J){for(let gt=0;gt<J.removed.length;gt++){let yt=J.removed[gt],Rt=w.indexOf(yt);Rt>=0&&(w[Rt]=null,T[Rt].disconnect(yt))}for(let gt=0;gt<J.added.length;gt++){let yt=J.added[gt],Rt=w.indexOf(yt);if(Rt===-1){for(let Bt=0;Bt<T.length;Bt++)if(Bt>=w.length){w.push(yt),Rt=Bt;break}else if(w[Bt]===null){w[Bt]=yt,Rt=Bt;break}if(Rt===-1)break}let vt=T[Rt];vt&&vt.connect(yt)}}function Y(J,gt){gt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(gt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let gt=J.near,yt=J.far;p.texture!==null&&(p.depthNear>0&&(gt=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),G.near=D.near=R.near=gt,G.far=D.far=R.far=yt,(C!==G.near||V!==G.far)&&(n.updateRenderState({depthNear:G.near,depthFar:G.far}),C=G.near,V=G.far),G.layers.mask=J.layers.mask|6,R.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let Rt=J.parent,vt=G.cameras;Y(G,Rt);for(let Bt=0;Bt<vt.length;Bt++)Y(vt[Bt],Rt);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,G,Rt)};function tt(J,gt,yt){yt===null?J.matrix.copy(gt.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(gt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(gt.projectionMatrix),J.projectionMatrixInverse.copy(gt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ia*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(J){return m[J]};let et=null;function St(J,gt){if(h=gt.getViewerPose(c||a),g=gt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Rt=!1;yt.length!==G.cameras.length&&(G.cameras.length=0,Rt=!0);for(let Pt=0;Pt<yt.length;Pt++){let re=yt[Pt],le=null;if(f!==null)le=f.getViewport(re);else{let We=d.getViewSubImage(u,re);le=We.viewport,Pt===0&&(t.setRenderTargetTextures(M,We.colorTexture,We.depthStencilTexture),t.setRenderTarget(M))}let Xt=O[Pt];Xt===void 0&&(Xt=new oi,Xt.layers.enable(Pt),Xt.viewport=new ie,O[Pt]=Xt),Xt.matrix.fromArray(re.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(re.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(le.x,le.y,le.width,le.height),Pt===0&&(G.matrix.copy(Xt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Rt===!0&&G.cameras.push(Xt)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Pt=d.getDepthInformation(yt[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,n.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Pt=0;Pt<yt.length;Pt++){let re=yt[Pt].camera;if(re){let le=m[re];le||(le=new mr,m[re]=le);let Xt=d.getCameraImage(re);le.sourceTexture=Xt}}}}for(let yt=0;yt<T.length;yt++){let Rt=w[yt],vt=T[yt];Rt!==null&&vt!==void 0&&vt.update(Rt,gt,c||a)}et&&et(J,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),g=null}let Ot=new Ju;Ot.setAnimationLoop(St),this.setAnimationLoop=function(J){et=J},this.dispose=function(){}}},uv=new ve,od=new Nt;od.set(-1,0,0,0,1,0,0,0,1);function dv(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Tc(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,_,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$e&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$e&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),E=_.envMap,M=_.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(od),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=E*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function fv(s,t,e,i){let n={},r={};function a(_,E){let M=E.program;i.uniformBlockBinding(_,M,n[_.id])}function o(_,E){let M=n[_.id];M===void 0&&(g(_),M=l(_),n[_.id]=M,_.addEventListener("dispose",p));let T=E.program;i.updateUBOMapping(_,T);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let E=s.createBuffer(),M=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(_){let E=n[_.id],M=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let w=0,v=M.length;w<v;w++){let S=M[w];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)h(S[L],w,L,T);else h(S,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,E,M,T){if(u(_,E,M,T)===!0){let w=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let L=0;L<v.length;L++){let R=v[L],D=x(R,!0);d(R,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,_.__data)}}function d(_,E,M){typeof _=="number"||typeof _=="boolean"?E[M]=_:_.isMatrix3?(E[M]=_.elements[0],E[M+1]=_.elements[1],E[M+2]=_.elements[2],E[M+3]=0,E[M+4]=_.elements[3],E[M+5]=_.elements[4],E[M+6]=_.elements[5],E[M+7]=0,E[M+8]=_.elements[6],E[M+9]=_.elements[7],E[M+10]=_.elements[8],E[M+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-M),M):_.toArray(E,M)}function u(_,E,M,T){let w=_.value,v=E+"_"+M;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);let S=T[v],L=!1;for(let R=0;R<w.length;R++)f(w[R],S,R)===!0&&(L=!0);return L}return f(w,T,v)}function f(_,E,M){if(E[M]===void 0)return typeof _=="number"||typeof _=="boolean"?E[M]=_:ArrayBuffer.isView(_)?E[M]=_.slice():E[M]=_.clone(),!0;{let T=E[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(_){let E=_.uniforms,M=0,T=16;for(let v=0,S=E.length;v<S;v++){let L=Array.isArray(E[v])?E[v]:[E[v]];for(let R=0,D=L.length;R<D;R++){let O=L[R],G=Array.isArray(O.value)?O.value:[O.value],C=Array.isArray(E[v])||Array.isArray(O.value),V=M;for(let q=0,nt=G.length;q<nt;q++){let Y=G[q],tt=x(Y,C),et=M%T,St=et%tt.boundary,Ot=et+St;M+=St,Ot!==0&&T-Ot<tt.storage&&(M+=T-Ot),q===0&&(V=M),M+=tt.storage}let X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((M-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let w=M%T;return w>0&&(M+=T-w),_.__size=M,_.__cache={},this}function x(_,E){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):It("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let E=_.target;E.removeEventListener("dispose",p),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function m(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:m}}var pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rn=null;function mv(){return rn===null&&(rn=new Fa(pv,16,16,zn,bi),rn.name="DFG_LUT",rn.minFilter=He,rn.magFilter=He,rn.wrapS=Qi,rn.wrapT=Qi,rn.generateMipmaps=!1,rn.needsUpdate=!0),rn}var Go=class{constructor(t={}){let{canvas:e=bu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=yi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=f,p=new Set([lo,oo,ao]),m=new Set([yi,Wi,Gs,cs,so,ro]),_=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,w=null,v=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,G=null,C=null,V=null;this._outputColorSpace=xi;let X=0,q=0,nt=null,Y=-1,tt=null,et=new ie,St=new ie,Ot=null,J=new Tt(0),gt=0,yt=e.width,Rt=e.height,vt=1,Bt=null,Ee=null,Pt=new ie(0,0,yt,Rt),re=new ie(0,0,yt,Rt),le=!1,Xt=new ns,We=new Ba,Ce=!1,hi=!1,xe=new ve,Ki=new U,Oe=new ie,Si={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wi=!1;function Ei(){return nt===null?vt:1}let N=i;function Ti(b,I){return e.getContext(b,I)}let pe,me,ft,Pe,Ct,Ut,A,y,k,it,Q,at,ut,K,Z,lt,P,j,$,ct,rt,ot,Et;try{let b={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",pt,!1),N===null){let I="webgl2";if(N=Ti(I,b),N===null)throw Ti(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(b){throw e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Lt("WebGLRenderer: "+b.message),b}function Vt(){pe=new Tm(N),pe.init(),rt=new lv(N,pe),me=new mm(N,pe,t,rt),ft=new av(N,pe),me.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),G=N.createFramebuffer(),C=N.createFramebuffer(),V=N.createFramebuffer(),Pe=new Cm(N),Ct=new Xg,Ut=new ov(N,pe,ft,Ct,me,rt,Pe),A=new Em(R),y=new If(N),ot=new fm(N,y),k=new Am(N,y,Pe,ot),it=new Im(N,k,y,ot,Pe),j=new Pm(N,me,Ut),Z=new gm(Ct),Q=new qg(R,A,pe,me,ot,Z),at=new dv(R,Ct),ut=new Yg,K=new tv(pe),P=new dm(R,A,ft,it,g,l),lt=new rv(R,it,me),Et=new fv(N,Pe,me,ft),$=new pm(N,pe,Pe),ct=new Rm(N,pe,Pe),Pe.programs=Q.programs,R.capabilities=me,R.extensions=pe,R.properties=Ct,R.renderLists=ut,R.shadowMap=lt,R.state=ft,R.info=Pe}x!==yi&&(L=new Dm(x,e.width,e.height,o,n,r));let st=new kc(R,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=pe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=pe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(b){b!==void 0&&(vt=b,this.setSize(yt,Rt,!1))},this.getSize=function(b){return b.set(yt,Rt)},this.setSize=function(b,I,W=!0){if(st.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=b,Rt=I,e.width=Math.floor(b*vt),e.height=Math.floor(I*vt),W===!0&&(e.style.width=b+"px",e.style.height=I+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(yt*vt,Rt*vt).floor()},this.setDrawingBufferSize=function(b,I,W){yt=b,Rt=I,vt=W,e.width=Math.floor(b*W),e.height=Math.floor(I*W),this.setViewport(0,0,b,I)},this.setEffects=function(b){if(x===yi){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let I=0;I<b.length;I++)if(b[I].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(et)},this.getViewport=function(b){return b.copy(Pt)},this.setViewport=function(b,I,W,B){b.isVector4?Pt.set(b.x,b.y,b.z,b.w):Pt.set(b,I,W,B),ft.viewport(et.copy(Pt).multiplyScalar(Ei()).round())},this.getScissor=function(b){return b.copy(re)},this.setScissor=function(b,I,W,B){b.isVector4?re.set(b.x,b.y,b.z,b.w):re.set(b,I,W,B),ft.scissor(St.copy(re).multiplyScalar(Ei()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(b){ft.setScissorTest(le=b)},this.setOpaqueSort=function(b){Bt=b},this.setTransparentSort=function(b){Ee=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,W=!0){let B=0;if(b){let H=!1;if(nt!==null){let dt=nt.texture.format;H=p.has(dt)}if(H){let dt=nt.texture.type,_t=m.has(dt),ht=P.getClearColor(),xt=P.getClearAlpha(),wt=ht.r,Ft=ht.g,$t=ht.b;_t?(_[0]=wt,_[1]=Ft,_[2]=$t,_[3]=xt,N.clearBufferuiv(N.COLOR,0,_)):(E[0]=wt,E[1]=Ft,E[2]=$t,E[3]=xt,N.clearBufferiv(N.COLOR,0,E))}else B|=N.COLOR_BUFFER_BIT}I&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),P.dispose(),ut.dispose(),K.dispose(),Ut.dispose(),Ct.dispose(),A.dispose(),it.dispose(),k.dispose(),ot.dispose(),Et.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",th),st.removeEventListener("sessionend",eh),Vn.stop()};function At(b){b.preventDefault(),wc("WebGLRenderer: Context Lost."),D=!0}function Ht(){wc("WebGLRenderer: Context Restored."),D=!1;let b=Pe.autoReset,I=lt.enabled,W=lt.autoUpdate,B=lt.needsUpdate,H=lt.type;Vt(),Pe.autoReset=b,lt.enabled=I,lt.autoUpdate=W,lt.needsUpdate=B,lt.type=H}function pt(b){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ae(b){let I=b.target;I.removeEventListener("dispose",ae),Fe(I)}function Fe(b){En(b),Ct.remove(b)}function En(b){let I=Ct.get(b).programs;I!==void 0&&(I.forEach(function(W){Q.releaseProgram(W)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,W,B,H,dt){I===null&&(I=Si);let _t=H.isMesh&&H.matrixWorld.determinantAffine()<0,ht=Od(b,I,W,B,H);ft.setMaterial(B,_t);let xt=W.index,wt=1;if(B.wireframe===!0){if(xt=k.getWireframeAttribute(W),xt===void 0)return;wt=2}let Ft=W.drawRange,$t=W.attributes.position,bt=Ft.start*wt,Yt=(Ft.start+Ft.count)*wt;dt!==null&&(bt=Math.max(bt,dt.start*wt),Yt=Math.min(Yt,(dt.start+dt.count)*wt)),xt!==null?(bt=Math.max(bt,0),Yt=Math.min(Yt,xt.count)):$t!=null&&(bt=Math.max(bt,0),Yt=Math.min(Yt,$t.count));let Te=Yt-bt;if(Te<0||Te===1/0)return;ot.setup(H,B,ht,W,xt);let he,ce=$;if(xt!==null&&(he=y.get(xt),ce=ct,ce.setIndex(he)),H.isMesh)B.wireframe===!0?(ft.setLineWidth(B.wireframeLinewidth*Ei()),ce.setMode(N.LINES)):ce.setMode(N.TRIANGLES);else if(H.isLine){let Ye=B.linewidth;Ye===void 0&&(Ye=1),ft.setLineWidth(Ye*Ei()),H.isLineSegments?ce.setMode(N.LINES):H.isLineLoop?ce.setMode(N.LINE_LOOP):ce.setMode(N.LINE_STRIP)}else H.isPoints?ce.setMode(N.POINTS):H.isSprite&&ce.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ye=H._multiDrawStarts,Mt=H._multiDrawCounts,ai=H._multiDrawCount,te=xt?y.get(xt).bytesPerElement:1,Gn=Ct.get(B).currentProgram.getUniforms();for(let Ke=0;Ke<ai;Ke++)Gn.setValue(N,"_gl_DrawID",Ke),ce.render(Ye[Ke]/te,Mt[Ke])}else if(H.isInstancedMesh)ce.renderInstances(bt,Te,H.count);else if(W.isInstancedBufferGeometry){let Ye=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Mt=Math.min(W.instanceCount,Ye);ce.renderInstances(bt,Te,Mt)}else ce.render(bt,Te)};function Qc(b,I,W,B){O!==null&&b.isNodeMaterial&&O.setObject(B,b),Ce===!0&&Z.setState(b,W,!1),b.transparent===!0&&b.side===de&&b.forceSinglePass===!1?(b.side=$e,b.needsUpdate=!0,Ks(b,I,B),b.side=Oi,b.needsUpdate=!0,Ks(b,I,B),b.side=de):Ks(b,I,B)}this.compile=function(b,I,W=null){W===null&&(W=b),O!==null&&O.renderStart(b,I,W),w=K.get(W),w.init(I),S.push(w),W.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),b!==W&&b.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),hi=this.localClippingEnabled,Ce=Z.init(this.clippingPlanes,hi),Ce===!0&&Z.setGlobalState(this.clippingPlanes,I),O!==null&&lt.render(w.state.shadowsArray,W,I);let B=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let dt=H.material;if(dt)if(Array.isArray(dt))for(let _t=0;_t<dt.length;_t++){let ht=dt[_t];Qc(ht,W,I,H),B.add(ht)}else Qc(dt,W,I,H),B.add(dt)}),w=S.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(b,I,W=null){let B=this.compile(b,I,W);return new Promise(H=>{function dt(){if(B.forEach(function(_t){let xt=Ct.get(_t).currentProgram;(xt===void 0||xt.isReady())&&B.delete(_t)}),B.size===0){H(b);return}setTimeout(dt,10)}pe.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ul=null;function Nd(b){ul&&ul(b)}function th(){Vn.stop()}function eh(){Vn.start()}let Vn=new Ju;Vn.setAnimationLoop(Nd),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(b){ul=b,st.setAnimationLoop(b),b===null?Vn.stop():Vn.start()},st.addEventListener("sessionstart",th),st.addEventListener("sessionend",eh),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(b,I);let W=st.enabled===!0&&st.isPresenting===!0,B=L!==null&&(nt===null||W)&&L.begin(R,nt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(I),I=st.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,I,nt),w=K.get(b,S.length),w.init(I),w.state.textureUnits=Ut.getTextureUnits(),S.push(w),xe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?We.setFromArrayCamera(I):Xt.setFromProjectionMatrix(xe,Pi,I.reversedDepth),hi=this.localClippingEnabled,Ce=Z.init(this.clippingPlanes,hi),T=ut.get(b,v.length),T.init(),v.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let _t=R.xr.getDepthSensingMesh();_t!==null&&dl(_t,I,-1/0,R.sortObjects)}dl(b,I,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Bt,Ee),wi=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,wi&&P.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Z.beginShadows();let H=w.state.shadowsArray;if(lt.render(H,b,I),Ce===!0&&Z.endShadows(),(B&&L.hasRenderPass())===!1){let _t=T.opaque,ht=T.transmissive;if(w.setupLights(),I.isArrayCamera){let xt=I.cameras;if(ht.length>0)for(let wt=0,Ft=xt.length;wt<Ft;wt++){let $t=xt[wt];nh(_t,ht,b,$t)}wi&&P.render(b);for(let wt=0,Ft=xt.length;wt<Ft;wt++){let $t=xt[wt];ih(T,b,$t,$t.viewport)}}else ht.length>0&&nh(_t,ht,b,I),wi&&P.render(b),ih(T,b,I)}nt!==null&&q===0&&(Ut.updateMultisampleRenderTarget(nt),Ut.updateRenderTargetMipmap(nt)),B&&L.end(R),b.isScene===!0&&b.onAfterRender(R,b,I),ot.resetDefaultState(),Y=-1,tt=null,S.pop(),S.length>0?(w=S[S.length-1],Ut.setTextureUnits(w.state.textureUnits),Ce===!0&&Z.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,O!==null&&O.renderEnd()};function dl(b,I,W,B){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let _t=I.isArrayCamera?We:Xt;if(!b.frustumCulled||b.intersectsFrustum(_t)){B&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(xe);let ht=it.update(b),xt=b.material;xt.visible&&T.push(b,ht,xt,W,Oe.z,null,I)}}else if(b.isMesh||b.isLine||b.isPoints){let _t=I.isArrayCamera?We:Xt;if(!b.frustumCulled||b.intersectsFrustum(_t)){let ht=it.update(b),xt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Oe.copy(ht.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(xe)),Array.isArray(xt)){let wt=ht.groups;for(let Ft=0,$t=wt.length;Ft<$t;Ft++){let bt=wt[Ft],Yt=xt[bt.materialIndex];Yt&&Yt.visible&&T.push(b,ht,Yt,W,Oe.z,bt,I)}}else xt.visible&&T.push(b,ht,xt,W,Oe.z,null,I)}}}let dt=b.children;for(let _t=0,ht=dt.length;_t<ht;_t++)dl(dt[_t],I,W,B)}function ih(b,I,W,B){let{opaque:H,transmissive:dt,transparent:_t}=b;w.setupLightsView(W),Ce===!0&&Z.setGlobalState(R.clippingPlanes,W),B&&ft.viewport(et.copy(B)),H.length>0&&Br(H,I,W),dt.length>0&&Br(dt,I,W),_t.length>0&&Br(_t,I,W),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function nh(b,I,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let bt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new ti(1,1,{generateMipmaps:!0,type:bt?bi:yi,minFilter:yn,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let dt=w.state.transmissionRenderTarget[B.id],_t=B.viewport||et;dt.setSize(_t.z*R.transmissionResolutionScale,_t.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),xt=R.getActiveCubeFace(),wt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(J),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),wi&&P.render(W);let Ft=R.toneMapping;R.toneMapping=sn;let $t=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),Ce===!0&&Z.setGlobalState(R.clippingPlanes,B),Br(b,W,B),Ut.updateMultisampleRenderTarget(dt),Ut.updateRenderTargetMipmap(dt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Yt=0,Te=I.length;Yt<Te;Yt++){let he=I[Yt],{object:ce,geometry:Ye,material:Mt,group:ai}=he;if(Mt.side===de&&ce.layers.test(B.layers)){let te=Mt.side;Mt.side=$e,Mt.needsUpdate=!0,sh(ce,W,B,Ye,Mt,ai),Mt.side=te,Mt.needsUpdate=!0,bt=!0}}bt===!0&&(Ut.updateMultisampleRenderTarget(dt),Ut.updateRenderTargetMipmap(dt))}R.setRenderTarget(ht,xt,wt),R.setClearColor(J,gt),$t!==void 0&&(B.viewport=$t),R.toneMapping=Ft}function Br(b,I,W){let B=I.isScene===!0?I.overrideMaterial:null;for(let H=0,dt=b.length;H<dt;H++){let _t=b[H],{object:ht,geometry:xt,group:wt}=_t,Ft=_t.material;Ft.allowOverride===!0&&B!==null&&(Ft=B),ht.layers.test(W.layers)&&sh(ht,I,W,xt,Ft,wt)}}function sh(b,I,W,B,H,dt){O!==null&&H.isNodeMaterial&&O.setObject(b,H),b.onBeforeRender(R,I,W,B,H,dt),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(R,I,W,B,b,dt),H.transparent===!0&&H.side===de&&H.forceSinglePass===!1?(H.side=$e,H.needsUpdate=!0,R.renderBufferDirect(W,I,B,H,b,dt),H.side=Oi,H.needsUpdate=!0,R.renderBufferDirect(W,I,B,H,b,dt),H.side=de):R.renderBufferDirect(W,I,B,H,b,dt),b.onAfterRender(R,I,W,B,H,dt)}function rh(b){let I=0;for(let W of b)W.texture!==null&&I++;return I}function Ks(b,I,W){I.isScene!==!0&&(I=Si);let B=Ct.get(b),H=w.state.lights,dt=w.state.shadowsArray,_t=H.state.version,ht=Q.getParameters(b,H.state,dt,I,W,w.state.lightProbeGridArray),xt=Q.getProgramCacheKey(ht),wt=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Ft=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=A.get(b.envMap||B.environment,Ft),B.envMapRotation=B.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,wt===void 0&&(b.addEventListener("dispose",ae),wt=new Map,B.programs=wt,B.programVariants=new Map);let $t=wt.get(xt);if($t!==void 0){if(B.currentProgram===$t&&B.lightsStateVersion===_t)return oh(b,ht),$t}else ht.uniforms=Q.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,W,ht),b.onBeforeCompile(ht,R),$t=Q.acquireProgram(ht,xt),wt.set(xt,$t),B.uniforms=ht.uniforms;let bt=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(bt.clippingPlanes=Z.uniform),oh(b,ht),B.needsLights=Bd(b),B.lightsStateVersion=_t,B.needsLights&&(bt.ambientLightColor.value=H.state.ambient,bt.lightProbe.value=H.state.probe,bt.sunLights.value=H.state.sun,bt.sunLightShadows.value=H.state.sunShadow,bt.directionalLights.value=H.state.directional,bt.directionalLightShadows.value=H.state.directionalShadow,bt.spotLights.value=H.state.spot,bt.spotLightShadows.value=H.state.spotShadow,bt.rectAreaLights.value=H.state.rectArea,bt.ltc_1.value=H.state.rectAreaLTC1,bt.ltc_2.value=H.state.rectAreaLTC2,bt.pointLights.value=H.state.point,bt.pointLightShadows.value=H.state.pointShadow,bt.hemisphereLights.value=H.state.hemi,bt.sunShadowMatrix.value=H.state.sunShadowMatrix,bt.sunShadowCascade.value=H.state.sunShadowCascade,bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,bt.spotLightMatrix.value=H.state.spotLightMatrix,bt.spotLightMap.value=H.state.spotLightMap,bt.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=rh(w.state.lightProbeGridArray),B.currentProgram=$t,B.uniformsList=null,$t}function Ud(b,I,W,B,H){let dt=Ct.get(b),_t=dt.currentProgram.id+","+B+","+H,ht=dt.programVariants.get(_t);return ht===void 0?(ht=Ks(b,I,W),dt.programVariants.set(_t,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=B,dt.toneMapping=H),ht}function ah(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=Ws.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function oh(b,I){let W=Ct.get(b);W.outputColorSpace=I.outputColorSpace,W.batching=I.batching,W.batchingColor=I.batchingColor,W.instancing=I.instancing,W.instancingColor=I.instancingColor,W.instancingMorph=I.instancingMorph,W.skinning=I.skinning,W.morphTargets=I.morphTargets,W.morphNormals=I.morphNormals,W.morphColors=I.morphColors,W.morphTargetsCount=I.morphTargetsCount,W.numClippingPlanes=I.numClippingPlanes,W.numIntersection=I.numClipIntersection,W.vertexAlphas=I.vertexAlphas,W.vertexTangents=I.vertexTangents,W.toneMapping=I.toneMapping}function Od(b,I,W,B,H){I.isScene!==!0&&(I=Si),Ut.resetTextureUnits();let dt=I.fog,_t=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,ht=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Kt.workingColorSpace,xt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,wt=A.get(B.envMap||_t,xt),Ft=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$t=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),bt=!!W.morphAttributes.position,Yt=!!W.morphAttributes.normal,Te=!!W.morphAttributes.color,he=sn;B.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(he=R.toneMapping);let ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ye=ce!==void 0?ce.length:0,Mt=Ct.get(B),ai=w.state.lights;if(Ce===!0&&(hi===!0||b!==tt)){let _e=b===tt&&B.id===Y;Z.setState(B,b,_e)}let te=!1,Gn=!1;B.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==ai.state.version||H.isBatchedMesh&&Mt.batching===!1||!H.isBatchedMesh&&Mt.batching===!0||H.isBatchedMesh&&Mt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Mt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Mt.instancing===!1||!H.isInstancedMesh&&Mt.instancing===!0||H.isSkinnedMesh&&Mt.skinning===!1||!H.isSkinnedMesh&&Mt.skinning===!0||H.isInstancedMesh&&Mt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Mt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Mt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Mt.instancingMorph===!1&&H.morphTexture!==null||Mt.envMap!==wt||B.fog===!0&&Mt.fog!==dt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Z.numPlanes||Mt.numIntersection!==Z.numIntersection)||Mt.vertexAlphas!==Ft||Mt.vertexTangents!==$t||Mt.morphTargets!==bt||Mt.morphNormals!==Yt||Mt.morphColors!==Te||Mt.morphTargetsCount!==Ye||Mt.numLightProbeGrids!==rh(w.state.lightProbeGridArray)?te=!0:(Mt.outputColorSpace!==ht||Mt.toneMapping!==he)&&(Gn=!0):(te=!0,Mt.__version=B.version);let Ke=Mt.currentProgram;(te===!0||Gn===!0)&&(Ke=Gn===!0?Ud(B,I,H,ht,he):Ks(B,I,H),O&&B.isNodeMaterial&&O.onUpdateProgram(B,Ke,Mt));let kr=!1,Tn=!1,Wn=!1,Qt=Ke.getUniforms(),qe=Mt.uniforms;if(ft.useProgram(Ke.program)&&(kr=!0,Tn=!0,Wn=!0),B.id!==Y&&(Y=B.id,Tn=!0),kr||tt!==b){ft.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Qt.setValue(N,"projectionMatrix",b.projectionMatrix),Qt.setValue(N,"viewMatrix",b.matrixWorldInverse);let Be=Qt.map.cameraPosition;Be!==void 0&&Be.setValue(N,Ki.setFromMatrixPosition(b.matrixWorld)),me.logarithmicDepthBuffer&&Qt.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Qt.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),tt!==b&&(tt=b,Tn=!0,Wn=!0)}if(Mt.needsLights&&(ai.state.sunShadowMap.length>0&&Qt.setValue(N,"sunShadowMap",ai.state.sunShadowMap,Ut),ai.state.directionalShadowMap.length>0&&Qt.setValue(N,"directionalShadowMap",ai.state.directionalShadowMap,Ut),ai.state.spotShadowMap.length>0&&Qt.setValue(N,"spotShadowMap",ai.state.spotShadowMap,Ut),ai.state.pointShadowMap.length>0&&Qt.setValue(N,"pointShadowMap",ai.state.pointShadowMap,Ut)),H.isSkinnedMesh){Qt.setOptional(N,H,"bindMatrix"),Qt.setOptional(N,H,"bindMatrixInverse");let _e=H.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),Qt.setValue(N,"boneTexture",_e.boneTexture,Ut))}H.isBatchedMesh&&(Qt.setOptional(N,H,"batchingTexture"),Qt.setValue(N,"batchingTexture",H._matricesTexture,Ut),Qt.setOptional(N,H,"batchingIdTexture"),Qt.setValue(N,"batchingIdTexture",H._indirectTexture,Ut),Qt.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&Qt.setValue(N,"batchingColorTexture",H._colorsTexture,Ut));let Bi=W.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&j.update(H,W,Ke),(Tn||Mt.receiveShadow!==H.receiveShadow)&&(Mt.receiveShadow=H.receiveShadow,Qt.setValue(N,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(qe.envMapIntensity.value=I.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=mv()),Tn){if(Qt.setValue(N,"toneMappingExposure",R.toneMappingExposure),Mt.needsLights&&Fd(qe,Wn),dt&&B.fog===!0&&at.refreshFogUniforms(qe,dt),at.refreshMaterialUniforms(qe,B,vt,Rt,w.state.transmissionRenderTarget[b.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let _e=M,Be=0;for(let hn of w.state.lightProbeGridArray)hn.texture!==null&&(_e.textures[Be]=hn.texture,_e.min[Be]=hn.boundingBox.min,_e.max[Be]=hn.boundingBox.max,_e.resolution[Be]=hn.resolution,Be++);for(let hn in _e)_e[hn].length=Be;qe.probesSH.value=_e.textures,qe.probesMin.value=_e.min,qe.probesMax.value=_e.max,qe.probesResolution.value=_e.resolution}Ws.upload(N,ah(Mt),qe,Ut)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ws.upload(N,ah(Mt),qe,Ut),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Qt.setValue(N,"center",H.center),Qt.setValue(N,"modelViewMatrix",H.modelViewMatrix),Qt.setValue(N,"normalMatrix",H.normalMatrix),Qt.setValue(N,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let _e=B.uniformsGroups;for(let Be=0,hn=_e.length;Be<hn;Be++){let ch=_e[Be];Et.update(ch,Ke),Et.bind(ch,Ke)}}return Ke}function Fd(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.sunLights.needsUpdate=I,b.sunLightShadows.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Bd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(b,I,W){let B=Ct.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ct.get(b.texture).__webglTexture=I,Ct.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){let W=Ct.get(b);W.__webglFramebuffer=I,W.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,W=0){nt=b,X=I,q=W;let B=null,H=!1,dt=!1;if(b){let ht=Ct.get(b);if(ht.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(N.FRAMEBUFFER,ht.__webglFramebuffer),et.copy(b.viewport),St.copy(b.scissor),Ot=b.scissorTest,ft.viewport(et),ft.scissor(St),ft.setScissorTest(Ot),Y=-1;return}else if(ht.__webglFramebuffer===void 0)Ut.setupRenderTarget(b);else if(ht.__hasExternalTextures)Ut.rebindTextures(b,Ct.get(b.texture).__webglTexture,Ct.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ft=b.depthTexture;if(ht.__boundDepthTexture!==Ft){if(Ft!==null&&Ct.has(Ft)&&(b.width!==Ft.image.width||b.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(b)}}let xt=b.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(dt=!0);let wt=Ct.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(wt[I])?B=wt[I][W]:B=wt[I],H=!0):b.samples>0&&Ut.useMultisampledRTT(b)===!1?B=Ct.get(b).__webglMultisampledFramebuffer:Array.isArray(wt)?B=wt[W]:B=wt,et.copy(b.viewport),St.copy(b.scissor),Ot=b.scissorTest}else et.copy(Pt).multiplyScalar(vt).floor(),St.copy(re).multiplyScalar(vt).floor(),Ot=le;if(W!==0&&(B=G),ft.bindFramebuffer(N.FRAMEBUFFER,B)&&ft.drawBuffers(b,B),ft.viewport(et),ft.scissor(St),ft.setScissorTest(Ot),H){let ht=Ct.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,ht.__webglTexture,W)}else if(dt){let ht=I;for(let xt=0;xt<b.textures.length;xt++){let wt=Ct.get(b.textures[xt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+xt,wt.__webglTexture,W,ht)}}else if(b!==null&&W!==0){let ht=Ct.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ht.__webglTexture,W)}Y=-1};function lh(b){let I=Ct.get(b);return(I.__readFormat!==b.format||I.__readType!==b.type)&&(I.__readFormat=b.format,I.__readType=b.type,I.__formatReadable=me.textureFormatReadable(b.format),I.__typeReadable=me.textureTypeReadable(b.type)),I}this.readRenderTargetPixels=function(b,I,W,B,H,dt,_t,ht=0){if(!(b&&b.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_t!==void 0&&(xt=xt[_t],Array.isArray(xt)&&(xt=xt[0])),xt){ft.bindFramebuffer(N.FRAMEBUFFER,xt);try{let wt=b.textures[ht],Ft=wt.format,$t=wt.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ht);let bt=lh(wt);if(bt.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-B&&W>=0&&W<=b.height-H&&N.readPixels(I,W,B,H,rt.convert(Ft),rt.convert($t),dt)}finally{let wt=nt!==null?Ct.get(nt).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(b,I,W,B,H,dt,_t,ht=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_t!==void 0&&(xt=xt[_t],Array.isArray(xt)&&(xt=xt[0])),xt)if(I>=0&&I<=b.width-B&&W>=0&&W<=b.height-H){ft.bindFramebuffer(N.FRAMEBUFFER,xt);let wt=b.textures[ht],Ft=wt.format,$t=wt.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ht);let bt=lh(wt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.bufferData(N.PIXEL_PACK_BUFFER,dt.byteLength,N.STREAM_READ),N.readPixels(I,W,B,H,rt.convert(Ft),rt.convert($t),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Te=nt!==null?Ct.get(nt).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,Te);let he=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Su(N,he,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,dt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Yt),N.deleteSync(he),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,W=0){let B=Math.pow(2,-W),H=Math.floor(b.image.width*B),dt=Math.floor(b.image.height*B),_t=I!==null?I.x:0,ht=I!==null?I.y:0;Ut.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,_t,ht,H,dt),ft.unbindTexture()},this.copyTextureToTexture=function(b,I,W=null,B=null,H=0,dt=0){let _t,ht,xt,wt,Ft,$t,bt,Yt,Te,he=b.isCompressedTexture?b.mipmaps[dt]:b.image;if(W!==null)_t=W.max.x-W.min.x,ht=W.max.y-W.min.y,xt=W.isBox3?W.max.z-W.min.z:1,wt=W.min.x,Ft=W.min.y,$t=W.isBox3?W.min.z:0;else{let Qt=Math.pow(2,-H);_t=Math.floor(he.width*Qt),ht=Math.floor(he.height*Qt),b.isDataArrayTexture?xt=he.depth:b.isData3DTexture?xt=Math.floor(he.depth*Qt):xt=1,wt=0,Ft=0,$t=0}B!==null?(bt=B.x,Yt=B.y,Te=B.z):(bt=0,Yt=0,Te=0);let ce=rt.convert(I.format),Ye=rt.convert(I.type),Mt;I.isData3DTexture?(Ut.setTexture3D(I,0),Mt=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ut.setTexture2DArray(I,0),Mt=N.TEXTURE_2D_ARRAY):(Ut.setTexture2D(I,0),Mt=N.TEXTURE_2D),ft.activeTexture(N.TEXTURE0),ft.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),ft.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ft.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let ai=ft.getParameter(N.UNPACK_ROW_LENGTH),te=ft.getParameter(N.UNPACK_IMAGE_HEIGHT),Gn=ft.getParameter(N.UNPACK_SKIP_PIXELS),Ke=ft.getParameter(N.UNPACK_SKIP_ROWS),kr=ft.getParameter(N.UNPACK_SKIP_IMAGES);ft.pixelStorei(N.UNPACK_ROW_LENGTH,he.width),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,he.height),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,wt),ft.pixelStorei(N.UNPACK_SKIP_ROWS,Ft),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,$t);let Tn=b.isDataArrayTexture||b.isData3DTexture,Wn=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){let Qt=Ct.get(b),qe=Ct.get(I),Bi=Ct.get(Qt.__renderTarget),_e=Ct.get(qe.__renderTarget);ft.bindFramebuffer(N.READ_FRAMEBUFFER,Bi.__webglFramebuffer),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Be=0;Be<xt;Be++)Tn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(b).__webglTexture,H,$t+Be),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(I).__webglTexture,dt,Te+Be)),N.blitFramebuffer(wt,Ft,wt+_t,Ft+ht,bt,Yt,bt+_t,Yt+ht,N.DEPTH_BUFFER_BIT,N.NEAREST);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Ct.has(b)){let Qt=Ct.get(b),qe=Ct.get(I);ft.bindFramebuffer(N.READ_FRAMEBUFFER,C),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Bi=0;Bi<xt;Bi++)Tn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qt.__webglTexture,H,$t+Bi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Qt.__webglTexture,H),Wn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qe.__webglTexture,dt,Te+Bi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qe.__webglTexture,dt),H!==0?N.blitFramebuffer(wt,Ft,wt+_t,Ft+ht,bt,Yt,bt+_t,Yt+ht,N.COLOR_BUFFER_BIT,N.NEAREST):Wn?N.copyTexSubImage3D(Mt,dt,bt,Yt,Te+Bi,wt,Ft,_t,ht):N.copyTexSubImage2D(Mt,dt,bt,Yt,wt,Ft,_t,ht);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Wn?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Mt,dt,bt,Yt,Te,_t,ht,xt,ce,Ye,he.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Mt,dt,bt,Yt,Te,_t,ht,xt,ce,he.data):N.texSubImage3D(Mt,dt,bt,Yt,Te,_t,ht,xt,ce,Ye,he):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,dt,bt,Yt,_t,ht,ce,Ye,he.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,dt,bt,Yt,he.width,he.height,ce,he.data):N.texSubImage2D(N.TEXTURE_2D,dt,bt,Yt,_t,ht,ce,Ye,he);ft.pixelStorei(N.UNPACK_ROW_LENGTH,ai),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,te),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,Gn),ft.pixelStorei(N.UNPACK_SKIP_ROWS,Ke),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,kr),dt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(Mt),ft.unbindTexture()},this.initRenderTarget=function(b){Ct.get(b).__webglFramebuffer===void 0&&Ut.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ut.setTextureCube(b,0):b.isData3DTexture?Ut.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ut.setTexture2DArray(b,0):Ut.setTexture2D(b,0),ft.unbindTexture()},this.resetState=function(){X=0,q=0,nt=null,ft.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var jt={uTime:{value:0},uDist:{value:0},uCurve:{value:new kt},uA:{value:new Tt},uB:{value:new Tt},uC:{value:new Tt},uFog:{value:new Tt},uOD:{value:0},uSpeed:{value:0},uBeat:{value:0},uWarn:{value:0},uSun:{value:new U(0,1,0)},uSunC:{value:new Tt},uAmb:{value:new Tt}},Xo=`
  uniform float uTime, uDist, uOD, uSpeed, uBeat, uWarn;
  uniform vec3 uA, uB, uC, uFog;
  float hash(float n){ return fract(sin(n*127.1)*43758.5453); }
  float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x), mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x), f.y); }
`,gv=`
  uniform vec2 uCurve; uniform float uMirror;
  varying float vDepth;
  // The world bends away from the player; at z = 0 the bend is zero, so collisions stay exact.
  vec4 place(vec3 w){
    w.y *= uMirror;
    float d = max(0., -w.z); vDepth = d;
    w.xy += uCurve * d * d;
    return projectionMatrix * viewMatrix * vec4(w, 1.);
  }
`,vv=`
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
`;function ld({vs:s,fs:t,uniforms:e={},mirror:i=!1,...n}){return new ii({uniforms:{...jt,uMirror:{value:i?-1:1},...e},vertexShader:Xo+gv+s,fragmentShader:Xo+vv+t,side:i?de:Oi,...n})}var Fi={transparent:!0,depthWrite:!1,blending:_n},zc=new Set;function se(s,t,e,{reflect:i=!0,order:n=2}={}){let r=new Xe(t,ld(e));if(r.frustumCulled=!1,r.renderOrder=n,s.add(r),i){let a=new Xe(t,ld({...e,mirror:!0}));a.frustumCulled=!1,a.renderOrder=n-10,s.add(a),r.userData.mirror=a,zc.add(a)}return r}var Ue=class{constructor(t,e,i,n=!0){let r=this.geo=new _r;r.index=t.index;for(let a in t.attributes)r.setAttribute(a,t.attributes[a]);this.max=i,this.n=0,this.a={};for(let[a,o]of Object.entries(e)){let l=new dr(new Float32Array(i*o),o);n&&l.setUsage(Rr),r.setAttribute(a,l),this.a[a]=l}r.instanceCount=0}reset(){this.n=0}set(t,e,i,n,r,a){let o=this.a[t],l=e*o.itemSize,c=o.array;c[l]=i,o.itemSize>1&&(c[l+1]=n),o.itemSize>2&&(c[l+2]=r),o.itemSize>3&&(c[l+3]=a)}next(){return this.n<this.max?this.n++:-1}commit(){this.geo.instanceCount=this.n;for(let t in this.a){let e=this.a[t];e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}}};function $i(s){let t=s.index?s.toNonIndexed():s;t.computeVertexNormals();let e=t.attributes.position.count,i=new Float32Array(e*3);for(let n=0;n<e;n++)i[n*3+n%3]=1;return t.setAttribute("bary",new Qe(i,3)),t}var Se=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i));var xv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Hc=(s,t,e={})=>new ii({vertexShader:xv,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,...e}),$o=class{constructor(t){this.r=t,this.scene=new es,this.cam=new rs,this.quad=new Xe(new Ve(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e=()=>({value:null});this.down=Hc(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c = min(max(texture2D(tex, vUv + o*px).rgb, vec3(0.)), vec3(24.)); return first > .5 ? c/(1. + .6*max(c.r, max(c.g, c.b))) : c; } // tame lone bright pixels, or the glow twinkles
      void main(){
        vec3 c = s(vec2(0))*.25 + (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125
               + (s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;
        if(first > .5){ float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.35, 1.1, l); }
        gl_FragColor = vec4(c, 1.);
      }`,{tex:e(),px:{value:new kt},first:{value:0}}),this.up=Hc(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float gain;
      vec3 s(vec2 o){ return texture2D(tex, vUv + o*px).rgb; }
      void main(){
        vec3 c = s(vec2(0))*4. + (s(vec2(-1,0))+s(vec2(1,0))+s(vec2(0,-1))+s(vec2(0,1)))*2.
               + s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1));
        gl_FragColor = vec4(c/16.*gain, 1.);
      }`,{tex:e(),px:{value:new kt},gain:{value:1}},{blending:_n,transparent:!0}),this.u={uCRT:{value:1},tex:e(),bloom:e(),uBloom:{value:.9},uBlur:{value:0},uChroma:{value:0},uCenter:{value:new kt(.5,.55)},uFlash:{value:new ie(1,1,1,0)},uVig:{value:1},uHurt:{value:0},uTime:{value:0},uAspect:{value:1.7},uShock:{value:new ie(.5,.4,0,0)},uOD:{value:0},uStyle:{value:0},uTint:{value:new Tt},uSat:{value:1},uFade:{value:1}},this.comp=Hc(`
      varying vec2 vUv;
      uniform sampler2D tex, bloom; uniform vec2 uCenter; uniform vec4 uFlash, uShock; uniform vec3 uTint;
      uniform float uCRT, uBloom, uBlur, uChroma, uVig, uHurt, uTime, uAspect, uOD, uStyle, uSat, uFade;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec2 cu = vUv - .5; cu *= 1. + dot(cu*vec2(uAspect*.6, 1.), cu*vec2(uAspect*.6, 1.))*.07*uCRT; // a gently curved tube
        vec2 uv = cu + .5, q = (uv - uCenter)*vec2(uAspect, 1.); float r = length(q);
        // expanding shockwave: uShock = centre.xy, radius, strength
        vec2 sd = (uv - uShock.xy)*vec2(uAspect,1.); float sr = length(sd), band = (sr - uShock.z)/.11;
        uv -= normalize(sd + 1e-5)*exp(-band*band)*uShock.w*.06;
        float edge = smoothstep(.34, 1.0, r);          // the racing line stays sharp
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
      }`,this.u,{defines:{SAMPLES:8}}),this.mips=[],this.bloomOn=!0}configure({samples:t,msaa:e,bloom:i}){this.comp.defines.SAMPLES=t,this.comp.needsUpdate=!0,this.msaa=e,this.bloomOn=i,this.w&&this.resize(this.w,this.h,!0)}resize(t,e,i){if(t=Math.max(2,Math.round(t)),e=Math.max(2,Math.round(e)),!i&&t===this.w&&e===this.h)return;this.w=t,this.h=e,this.rt?.dispose(),this.mips.forEach(o=>o.dispose()),this.mips=[];let n={type:bi,minFilter:He,magFilter:He};this.rt=new ti(t,e,{...n,samples:this.msaa,depthBuffer:!0});let r=t,a=e;for(let o=0;o<6;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.mips.push(new ti(r,a,{...n,depthBuffer:!1}));this.u.uAspect.value=t/e}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e){let i=this.r;if(i.autoClear=!0,i.setRenderTarget(this.rt),i.render(t,e),this.bloomOn){let r=this.rt,a=this.down.uniforms,o=this.up.uniforms;this.mips.forEach((l,c)=>{a.tex.value=r.texture,a.px.value.set(1/r.width,1/r.height),a.first.value=c?0:1,this.draw(this.down,l),r=l}),i.autoClear=!1;for(let l=this.mips.length-1;l>0;l--){let c=this.mips[l];o.tex.value=c.texture,o.px.value.set(1/c.width,1/c.height),o.gain.value=.82,this.draw(this.up,this.mips[l-1])}i.autoClear=!0}this.u.tex.value=this.rt.texture,this.u.bloom.value=this.mips[0].texture;let n=this.u.uBloom.value;this.bloomOn||(this.u.uBloom.value=0),this.draw(this.comp,null),this.u.uBloom.value=n}};var Yo=`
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
    } else {                                                      // RUSTWORKS: smog, sodium glow and chimneys
      c = mix(F*1.2, vec3(.05,.03,.03), smoothstep(0.,.6,h));
      c += vec3(.6,.25,.06)*exp(-h*6.)*.35*(1.+.2*sin(uTime*2.));
      float sm = fbm(vec2(sp.x*3.-uTime*.03, y*7.)); c = mix(c, vec3(.12,.07,.05), smoothstep(.45,.7,sm)*smoothstep(.02,.2,h)*.8);
      float cx = fract(sp.x*5.), id = floor(sp.x*5.), hh = .08+.12*hash2(vec2(id,3.)), stack = step(abs(cx-.5),.04+.02*hash2(vec2(id,5.)))*smoothstep(.003,-.003,y-hh);
      float sky2 = .04+.04*noise(vec2(sp.x*14.,2.)); c = mix(c, vec3(.03,.02,.02), max(stack, smoothstep(.003,-.003,y-sky2)));
      c += vec3(1.,.3,.05)*step(abs(cx-.5),.03)*smoothstep(.012,.0,abs(y-hh))*(.6+.4*sin(uTime*3.+id));
    }
    return c;
  }
`;var $s=s=>{let t=s.index?s.toNonIndexed():s;return t.computeVertexNormals(),t},Xs=s=>$s(s.translate(0,.5,0)),cd=(s,t=12)=>new Ui(.42,.08,6,t,s);function _v(){let s=[],e=n=>[n,.34*Math.sin(n*2.3)-.62*n*n*n,.17*Math.sin(Math.PI*Math.min(1,n*.92+.08))];for(let n=0;n<5;n++){let[r,a,o]=e(n/5),[l,c,h]=e((n+1)/5);for(let d of[-1,1])s.push(r,a,0,l,c,0,l,c-h*.5,d*h,r,a,0,l,c-h*.5,d*h,r,a-o*.5,d*o)}let i=new Me;return i.setAttribute("position",new Zt(s,3)),i.computeVertexNormals(),i}var yv={box:()=>Xs(new ei(1,1,1)),cyl:()=>Xs(new nn(.42,.5,1,7)),rod:()=>Xs(new nn(.5,.5,1,10)),hex:()=>Xs(new nn(.5,.5,1,6)),cone:()=>Xs(new On(.5,1,8)),pyr:()=>Xs(new On(.7071,1,4).rotateY(Math.PI/4)),dome:()=>$s(new ss(.5,12,5,0,Math.PI*2,0,Math.PI/2).scale(1,2,1)),ball:()=>$s(new Gi(.5,2)),gem:()=>$s(new Ni(.5)),ring:()=>$s(cd(Math.PI*2,18)),arch:()=>$s(cd(Math.PI)),frond:_v},li=class{constructor(){this.lists={}}add(t,e,i,n,r,a,{yaw:o=0,tilt:l=0,sway:c=0,spin:h=0,bob:d=0,glow:u=0,stripe:f=0,ph:g=e*1.7+n*.37}={}){(this.lists[t]||=[]).push([e,i,n,o,r,a,u,c,h,d,l,f,g])}build(t,e){for(let i in this.lists){let n=this.lists[i],r=new Ue(yv[i](),{iPos:4,iSize:4,iCol:4,iMove:4,iPh:1},n.length,!1);n.forEach(([a,o,l,c,h,d,u,f,g,x,p,m,_],E)=>{r.set("iPh",E,_),r.set("iPos",E,a,o,l,c),r.set("iSize",E,h[0],h[1],h[2],m),r.set("iCol",E,d[0],d[1],d[2],u),r.set("iMove",E,f,g,x,p)}),r.n=n.length,r.commit(),se(t,r.geo,{uniforms:{uLoop:{value:e},uSun:jt.uSun,uSunC:jt.uSunC,uAmb:jt.uAmb},side:i==="frond"?de:Oi,vs:bv,fs:Mv},{reflect:!1,order:1})}}},bv=`
  attribute vec4 iPos, iSize, iCol, iMove; attribute float iPh; uniform float uLoop; varying vec3 vN, vL; varying vec4 vC; varying float vSt;
  void main(){
    float z = mod(iPos.z + uDist, uLoop) - uLoop + 40., ph = iPh;
    vec3 q = position*iSize.xyz, n = normal/iSize.xyz; float c = cos(iMove.w), s = sin(iMove.w); mat2 t = mat2(c,s,-s,c); q.xy = t*q.xy; n.xy = t*n.xy;
    float a = iPos.w + uTime*iMove.y; c = cos(a); s = sin(a); mat2 y = mat2(c,s,-s,c); q.xz = y*q.xz; n.xz = y*n.xz;
    float lift = q.y*q.y/max(iSize.y*iSize.y, 1.); q.x += sin(uTime*1.3 + ph)*iMove.x*min(lift, 1.5); q.y += sin(uTime*.9 + ph)*iMove.z;
    vN = n; vL = position; vC = iCol; vSt = iSize.w; gl_Position = place(vec3(iPos.xy, z) + q);
  }`,Mv=`
  varying vec3 vN, vL; varying vec4 vC; varying float vSt; uniform vec3 uSun, uSunC, uAmb;
  void main(){
    vec3 n = normalize(vN), col = vC.rgb; if(!gl_FrontFacing) n = -n;
    if(vSt > .5){ float k = fract(vL.y*vSt + atan(vL.z, vL.x)*.159); col = mix(col, vec3(.80,.80,.76), mix(.5, smoothstep(.46,.52,k)*smoothstep(1.,.94,k), near(50., 140.))); }
    float l = max(0., dot(n, uSun)*.6 + .4);
    vec3 c = col*(uAmb*(.75 + .25*n.y) + uSunC*l*l) + vC.rgb*vC.w;
    gl_FragColor = vec4(fog(c, 235.), 1.);
  }`;var z=(s,t,e)=>[s,t,e],Wt=(s,t,e=.2)=>{let i=s.range(1-e,1+e);return[t[0]*i,t[1]*i,t[2]*i]},dd={coast:{sky:4,a:"#4fe3ff",b:"#ff8a3c",c:"#ffc46b",fog:[.42,.13,.085],sun:[[.15,.45,-.9],[.95,.5,.28],[.24,.17,.26]],air:{color:[1,.7,.4],size:.07,fall:-.2,drift:.8,alpha:.35}},reef:{sky:5,a:"#4ff0ff",b:"#3ad6b8",c:"#ffd27a",fog:[.012,.135,.185],sun:[[.2,1,.1],[.42,.75,.72],[.1,.23,.28]],air:{color:[.6,.95,1],size:.16,fall:-2.4,drift:.7,alpha:.35,ring:1}},dune:{sky:6,a:"#6fe9ff",b:"#ffb35c",c:"#ff8f4a",fog:[.4,.205,.09],sun:[[-.45,.6,-.5],[.95,.62,.34],[.24,.17,.15]],air:{color:[.9,.62,.35],size:.07,fall:.2,drift:7,alpha:.4}},frost:{sky:7,a:"#7fe8ff",b:"#8fb8ff",c:"#d8ecff",fog:[.27,.36,.49],sun:[[.4,.6,-.5],[.52,.52,.58],[.22,.28,.4]],air:{color:[.92,.96,1],size:.13,fall:3.2,drift:1.8,alpha:.75}},candy:{sky:8,a:"#5ff5ff",b:"#8dffb0",c:"#ffe27a",fog:[.17,.35,.36],sun:[[-.3,.8,.5],[.62,.6,.55],[.26,.26,.34]],air:{color:[1,.95,.7],size:.12,fall:.8,drift:1.2,alpha:.5}},haunt:{sky:9,a:"#8dffcf",b:"#8ae05a",c:"#ffae4a",fog:[.034,.072,.052],sun:[[.35,.7,-.6],[.26,.36,.26],[.05,.075,.1]],air:{color:[.75,1,.45],size:.1,fall:-.3,drift:1,alpha:.7}},caldera:{sky:10,a:"#ffc48a",b:"#ff7a2a",c:"#ffb04a",fog:[.155,.036,.014],sun:[[0,.25,-1],[.75,.25,.1],[.11,.07,.08]],air:{color:[1,.45,.1],size:.1,fall:-3.2,drift:1.6,alpha:.9}},cloud:{sky:12,a:"#5fe8ff",b:"#7fb8ff",c:"#ffd88a",fog:[.085,.15,.3],sun:[[.35,.75,-.5],[.8,.74,.62],[.22,.27,.4]],air:{color:[1,1,1],size:.22,fall:.3,drift:3.2,alpha:.22}},lunar:{sky:13,a:"#8fe9ff",b:"#a6b4ff",c:"#ffd27a",fog:[.016,.018,.03],sun:[[-.6,.45,-.4],[.95,.95,.9],[.07,.08,.12]],air:{color:[.8,.85,1],size:.06,fall:-.15,drift:.4,alpha:.3}},sakura:{sky:14,a:"#7ff0ff",b:"#ff8fc0",c:"#ffc27a",fog:[.36,.17,.2],sun:[[.1,.3,-.95],[.95,.62,.55],[.22,.16,.24]],air:{color:[1,.62,.78],size:.14,fall:1.1,drift:2.4,alpha:.8}},rust:{sky:15,a:"#6fe6ff",b:"#ff9a3c",c:"#ffcf6a",fog:[.17,.085,.04],sun:[[.3,.5,-.8],[.8,.46,.22],[.12,.09,.08]],air:{color:[1,.55,.2],size:.08,fall:-1.2,drift:1.4,alpha:.75}},canopy:{sky:11,a:"#7dffd8",b:"#b6e04a",c:"#ffe08a",fog:[.13,.19,.065],sun:[[.3,.8,-.45],[.6,.56,.28],[.1,.16,.1]],air:{color:[.9,1,.5],size:.09,fall:-.2,drift:.8,alpha:.65}}};function hd(s,t,e,i,n){let r=t.range(-.22,.22),a=[e-Math.sin(r)*n,Math.cos(r)*n];s.add("cyl",e,0,i,[.55,n,.55],Wt(t,z(.17,.085,.05)),{tilt:r});for(let o=0,l=t.next()*6;o<8;o++){let c=t.range(3.4,4.6);s.add("frond",a[0],a[1]-.1,i,[c,c*.8,c],Wt(t,z(.045,.16,.085),.35),{yaw:l+o*.785,sway:.25})}}function Sv(s,t,e,i,n){let r=Wt(t,z(.035,.115,.095),.3);s.add("cyl",e,0,i,[n*.08,n*.3,n*.08],z(.07,.04,.03));for(let a=0;a<3;a++){let o=n*(.48-a*.12),l=n*(.14+a*.24);s.add("cone",e,l,i,[o,n*.42,o],r,{yaw:a}),s.add("cone",e,l+n*.2,i,[o*.56,n*.235,o*.56],z(.55,.63,.72),{yaw:a})}}function wv(s,t,e,i,n){let r=z(.03,.034,.036),a=t.range(-.12,.12);s.add("cyl",e,0,i,[.8,n*.62,.8],r,{tilt:a});for(let o=0;o<6;o++){let l=n*t.range(.28,.6),c=n*t.range(.25,.5);s.add("cyl",e-Math.sin(a)*l,l,i,[.3,c,.3],r,{tilt:t.range(.5,1.15)*(o%2?1:-1),yaw:t.range(-1,1)})}}function Ev(s,t,e,i,n){s.add("cyl",e,0,i,[n*.11,n,n*.11],Wt(t,z(.085,.062,.036)));for(let r=0;r<4;r++)s.add("ball",e+t.range(-.2,.2)*n,n*t.range(.78,1.08),i+t.range(-.2,.2)*n,[n*t.range(.45,.7),n*t.range(.22,.34),n*t.range(.45,.7)],Wt(t,z(.045,.13,.035),.4));for(let r=0;r<2;r++)s.add("rod",e+t.range(-.25,.25)*n,n*.35,i,[.12,n*.5,.12],z(.05,.12,.03),{sway:.5})}function Vc(s,t,e,i,n){let r=z(.085,.125,.075),a=z(.13,.16,.09),o={ph:t+e,sway:0},l=Math.PI/2;s.add("ball",t,7*i,e,[5.2*i,5.6*i,11*i],r,o),s.add("ball",t,6.2*i,e+.5*i,[4.6*i,4.4*i,9.4*i],a,o);for(let[c,h]of[[-1.6,-3.2],[1.6,-3.2],[-1.6,3.4],[1.6,3.4]])s.add("cyl",t+c*i,0,e+h*i,[1.9*i,6.4*i,1.9*i],r,o);s.add("cyl",t,8*i,e+3.6*i,[1.7*i,11.5*i,1.7*i],r,{...o,tilt:-.55,yaw:l,sway:.06}),s.add("ball",t,17.4*i,e+10.4*i,[1.9*i,1.7*i,3.6*i],r,{...o,sway:.06}),s.add("ball",t+.55*i,17.9*i,e+11.6*i,[.35*i,.35*i,.35*i],z(.9,.8,.3),{...o,glow:.4,sway:.06}),s.add("ball",t-.55*i,17.9*i,e+11.6*i,[.35*i,.35*i,.35*i],z(.9,.8,.3),{...o,glow:.4,sway:.06}),s.add("cone",t,6.6*i,e-4.6*i,[2.8*i,14*i,2.8*i],r,{...o,tilt:1.42,yaw:l});for(let c=0;c<5;c++)s.add("pyr",t,9.1*i-Math.abs(c-2)*.4*i,e+(c-2)*2.2*i,[.9*i,1.3*i,.9*i],z(.35,.16,.06),o)}function ud(s,t,e,i,n){let r=z(.035,.085,.13),a={bob:1.2,ph:t+i};s.add("ball",t,e,i,[7*n,6*n,22*n],r,a),s.add("ball",t,e-.9*n,i+2*n,[6*n,5*n,17*n],z(.16,.24,.27),a),s.add("ball",t,e+.4*n,i-11*n,[2.4*n,2.2*n,9*n],r,a);for(let o of[-1,1])s.add("ball",t+o*2.4*n,e+.5*n,i-15*n,[5*n,.6*n,2.4*n],r,a),s.add("ball",t+o*4.4*n,e-1.6*n,i+4*n,[5*n,.6*n,2.2*n],r,a)}var Dt=(s,t)=>{for(let e=0;e<s;e++)t(e%2?1:-1,e/s,e)},fd={coast(s){let t=new ue(101),e=640,i=new li;Dt(46,(n,r)=>hd(i,t,n*t.range(9.5,13),r*e+t.range(-3,3),t.range(8,13))),Dt(30,(n,r)=>{if(n>0)hd(i,t,t.range(18,60),r*e,t.range(8,15));else{let a=t.range(6,22);i.add("dome",-t.range(55,150),-.5,r*e,[a*1.5,a*t.range(.3,.9),a],Wt(t,z(.13,.07,.1)))}});for(let n=0;n<7;n++){let r=t.range(30,60);i.add("dome",t.range(95,150),-1,n*92,[r,r*t.range(.35,.6),r*1.4],Wt(t,z(.12,.085,.075)))}for(let n=0;n<6;n++){let r=t.range(34,52),a=n*106+40,o=t.range(9,14),l=t.range(12,26);i.add("box",r,0,a,[o,l,o],z(.36,.22,.2));for(let c=2.4;c<l;c+=3)i.add("box",r,c,a,[o*1.06,.8,o*1.06],z(.9,.46,.16),{glow:.25})}for(let n=0;n<6;n++){let r=-t.range(26,70),a=n*107+20,o={bob:.25};i.add("ball",r,.3,a,[2.4,1.6,7],z(.5,.45,.42),o),i.add("rod",r,.5,a,[.15,8,.15],z(.4,.3,.2),o),i.add("pyr",r,1.8,a+1.2,[.2,6,4.4],z(.85,.65,.5),o)}Dt(32,(n,r,a)=>{a%4<2&&(i.add("rod",n*8,0,r*e,[.12,2.2,.12],z(.4,.3,.25)),i.add("cone",n*8,1.9,r*e,[2.6,.9,2.6],a%8<4?z(.75,.32,.08):z(.06,.42,.5)))}),i.build(s,e)},reef(s){let t=new ue(103),e=600,i=new li,n=[z(.62,.2,.1),z(.55,.38,.08),z(.1,.42,.34),z(.2,.22,.52)];Dt(150,(r,a)=>{let o=r*t.range(8.6,34),l=a*e+t.range(-4,4),c=t.pick(n),h=t.range(1,4.6),d=t.int(0,3);if(d===0)for(let u=0;u<5;u++)i.add("cone",o,0,l,[h*.22,h*t.range(.7,1.2),h*.22],Wt(t,c),{tilt:t.range(-.7,.7),yaw:t.next()*6});else if(d===1)i.add("dome",o,0,l,[h,h*.55,h],Wt(t,c));else if(d===2)i.add("cyl",o,0,l,[h*.2,h*.6,h*.2],Wt(t,c)),i.add("ball",o,h*.65,l,[h*1.2,h*.25,h*1.2],Wt(t,c));else for(let u=0;u<3;u++)i.add("cyl",o+u*.5,0,l+u%2*.6,[.5,h*t.range(.5,1),.5],Wt(t,c))}),Dt(70,(r,a)=>{let o=r*t.range(9.5,46),l=t.range(6,19);for(let c=0;c<2;c++)i.add("cone",o+c*.8,0,a*e+c,[.6,l*(1-c*.2),.25],Wt(t,z(.05,.22,.1)),{sway:2.2})}),Dt(44,(r,a)=>{let o=t.range(6,20);i.add("dome",r*t.range(34,110),-1,a*e,[o,o*t.range(.6,1.8),o],Wt(t,z(.06,.12,.15)))}),Dt(26,(r,a)=>{let o=r*t.range(8,34),l=t.range(7,20),c=a*e,h=t.range(1.4,3.6),d=t.chance(.5)?z(.3,.75,.85):z(.75,.55,.85),u=o+c;i.add("dome",o,l,c,[h,h*.7,h],d,{glow:.35,bob:1.4,ph:u});for(let f=0;f<5;f++)i.add("cone",o+Math.cos(f*1.26)*h*.28,l+.05,c+Math.sin(f*1.26)*h*.28,[.16,h*1.4,.16],d,{tilt:Math.PI,glow:.2,bob:1.4,ph:u})});for(let r=0;r<8;r++){let a=(r%2?1:-1)*t.range(10,24),o=t.range(5,13),l=r*75,c=t.pick([z(.9,.55,.1),z(.75,.8,.85)]);for(let h=0;h<12;h++)i.add("gem",a+t.range(-4,4),o+t.range(-1.6,1.6),l+t.range(-5,5),[.22,.5,1.1],c,{bob:.8})}for(let r=0;r<2;r++)i.add("arch",0,-1,r*300+90,[38,36,30],z(.085,.15,.16));ud(i,-34,24,220,1.5),ud(i,46,30,500,1.9),i.build(s,e)},dune(s){let t=new ue(107),e=640,i=new li,n=z(.42,.24,.11);for(let[r,a,o]of[[-78,60,70],[92,190,92],[-110,330,110],[70,470,60],[-64,560,44]])i.add("pyr",r,-1,a,[o,o*.64,o],z(.4,.22,.1)),i.add("pyr",r,o*.5-1,a,[o*.222,o*.145,o*.222],z(.85,.6,.2),{glow:.2});Dt(56,(r,a,o)=>{let l=r*t.range(10.5,15),c=a*e,h=t.chance(.35)?t.range(2,5):9;i.add("box",l,0,c,[2.2,.8,2.2],Wt(t,n)),i.add("rod",l,.8,c,[1.5,h,1.5],Wt(t,n,.1)),h===9&&(i.add("box",l,9.8,c,[2.3,.9,2.3],Wt(t,n)),o%4<2&&i.add("box",l,10.7,c+e/56,[2,1.1,e/28+2],Wt(t,n)))}),Dt(14,(r,a)=>{let o=r*t.range(18,26),l=a*e+12;i.add("box",o,0,l,[2,15,2],z(.34,.19,.09)),i.add("pyr",o,15,l,[2,2.2,2],z(.9,.62,.2),{glow:.3})}),Dt(40,(r,a)=>{let o=t.range(18,50);i.add("dome",r*t.range(40,120),-2,a*e,[o,t.range(4,12),o*.8],Wt(t,z(.36,.19,.085),.1),{yaw:t.next()*3})}),Dt(34,(r,a)=>{let o=r*t.range(8.4,30),l=a*e+5,c=t.range(2,4),h=Wt(t,z(.09,.16,.07));i.add("cyl",o,0,l,[.7,c,.7],h);for(let d of[-1,1])i.add("cyl",o,c*.45,l,[.4,1,.4],h,{tilt:d*1.5}),i.add("cyl",o+d*.95,c*.45,l,[.4,c*.4,.4],h)});for(let r of[0,320]){for(let a of[-1,1])i.add("box",a*14,0,r,[6,19,7],z(.38,.21,.1)),i.add("box",a*14,19,r,[7,1.6,8],n),i.add("box",a*14,4,r+3.6,[2.4,9,.5],z(.95,.55,.15),{glow:.25});i.add("box",0,17,r,[24,4,5],z(.38,.21,.1)),i.add("ball",0,23,r,[4,4,1],z(1,.65,.2),{glow:.5})}i.build(s,e)},frost(s){let t=new ue(109),e=640,i=new li,n=z(.46,.55,.66),r=z(1,.62,.22);Dt(110,(a,o)=>Sv(i,t,a*(t.chance(.5)?t.range(10.5,22):t.range(24,75)),o*e+t.range(-3,3),t.range(7,19))),Dt(60,(a,o)=>{let l=t.range(3,20);i.add("dome",a*(6.6+l/2+t.range(0,60)),-.4,o*e,[l,l*t.range(.12,.3),l*1.2],Wt(t,n,.1))}),Dt(34,(a,o)=>{let l=a*t.range(8.5,14),c=t.range(2,6);for(let h=0;h<3;h++)i.add("cone",l+h*.6,0,o*e+4,[c*.22,c*(1-h*.28),c*.22],z(.22,.48,.66),{tilt:(h-1)*.3,glow:.15})});for(let a=0;a<10;a++){let o=a%2?1:-1,l=o*t.range(19,30),c=a*64+20;i.add("box",l,0,c,[7,4,8],z(.16,.085,.05)),i.add("pyr",l,4,c,[9.6,4.4,10.6],z(.6,.68,.78)),i.add("box",l+2,6,c,[1,3,1],z(.2,.14,.12));for(let h of[-2,2])i.add("box",l-o*3.55,1.3,c+h,[.2,1.4,1.4],r,{glow:.8}),i.add("box",l+h,1.3,c+4.05,[1.3,1.4,.2],r,{glow:.8})}Dt(40,(a,o)=>{i.add("rod",a*7.6,0,o*e,[.16,2.4,.16],z(.12,.08,.06)),i.add("ball",a*7.6,2.5,o*e,[.5,.5,.5],z(1,.7,.3),{glow:.9})});for(let a=0;a<5;a++)i.add("cone",(a%2?1:-1)*t.range(80,130),-3,a*128,[80,t.range(45,75),80],z(.2,.26,.36));i.build(s,e)},candy(s){let t=new ue(113),e=600,i=new li,n=[z(.1,.5,.3),z(.68,.46,.08),z(.1,.34,.62),z(.62,.22,.1),z(.5,.5,.52)],r=z(.75,.75,.7);Dt(60,(a,o)=>{let l=a*t.range(9,26),c=o*e,h=t.range(4,12),d=t.range(2.4,5.4),u=h+d*.4;i.add("rod",l,0,c,[.3,h,.3],r),i.add("ball",l,u,c,[d,d,d*.34],t.pick(n)),i.add("ring",l,u,c,[d*.72,d*.72,d*.95],r),i.add("ball",l,u,c,[d*.24,d*.24,d*.42],r)}),Dt(40,(a,o,l)=>{let c=a*8.6,h=o*e+6,d=4.4,u=l%4<2?n[3]:n[0];i.add("rod",c,0,h,[.5,d,.5],u,{stripe:5}),i.add("arch",c+a*.85,d,h,[2.02,2.3,1.6],u,{stripe:3})}),Dt(70,(a,o)=>{let l=t.range(2,7);i.add("dome",a*t.range(13,60),0,o*e+3,[l,l*.85,l],Wt(t,t.pick(n),.15))}),Dt(22,(a,o)=>{let l=a*t.range(24,46),c=o*e,h=t.range(7,13);i.add("ring",l,h*.46,c,[h,h,h*1.1],z(.48,.27,.11)),i.add("ring",l,h*.46,c+.3,[h*1.01,h*1.01,h*.95],t.pick(n))}),Dt(16,(a,o)=>{let l=a*t.range(42,85),c=o*e,h=t.range(12,22);i.add("cone",l,h*1.5,c,[h,h*1.5,h],z(.46,.27,.11),{tilt:Math.PI}),i.add("ball",l,h*1.6,c,[h*1.1,h,h*1.1],z(.62,.6,.5)),i.add("ball",l,h*2.15,c,[h*.85,h*.8,h*.85],t.pick(n)),i.add("ball",l,h*2.65,c,[h*.2,h*.2,h*.2],z(.7,.12,.08))});for(let a of[80,380])i.add("arch",0,0,a,[30,34,20],n[3],{stripe:4});i.build(s,e)},haunt(s){let t=new ue(127),e=640,i=new li,n=z(.03,.034,.045),r=z(.022,.024,.036),a=z(1,.62,.12);Dt(64,(o,l)=>wv(i,t,o*t.range(10,34),l*e+t.range(-3,3),t.range(8,17))),Dt(90,(o,l)=>{let c=o*t.range(7.6,20),h=l*e+2,d=t.range(1,2.2),u=Wt(t,z(.11,.13,.13)),f=t.range(-.18,.18);t.chance(.6)?i.add("box",c,0,h,[1.2,d,.35],u,{tilt:f}):(i.add("box",c,0,h,[.35,d*1.4,.3],u,{tilt:f}),i.add("box",c-Math.sin(f)*d,d*.85,h,[1.3,.35,.3],u,{tilt:f}))}),Dt(40,(o,l)=>{let c=o*t.range(7.8,16),h=l*e+7,d=t.range(.9,1.9);i.add("ball",c,d*.4,h,[d,d*.8,d],z(.7,.24,.03),{glow:.2}),i.add("cyl",c,d*.72,h,[d*.16,d*.3,d*.16],z(.06,.12,.04));for(let u of[-.2,.2])i.add("gem",c+u*d,d*.48,h+d*.45,[d*.2,d*.2,d*.16],a,{glow:1});i.add("box",c,d*.18,h+d*.43,[d*.5,d*.1,d*.12],a,{glow:1})});for(let[o,l,c]of[[-46,110,1],[50,300,1.25],[-58,470,1.4],[42,600,.9]]){i.add("box",o,0,l,[22*c,15*c,14*c],n),i.add("pyr",o,15*c,l,[25*c,9*c,17*c],r);for(let h of[-1,1]){let d=o+h*12*c;i.add("box",d,0,l,[6*c,23*c,6*c],n),i.add("pyr",d,23*c,l,[7.4*c,12*c,7.4*c],r);for(let u=0;u<3;u++)i.add("box",d,(4+u*6.5)*c,l+3.05*c,[1.5*c,2.8*c,.2],a,{glow:.55})}for(let h=0;h<8;h++)t.chance(.7)&&i.add("box",o+(h%4-1.5)*4.4*c,(3+(h>>2)*6)*c,l+7.05*c,[1.8*c,3*c,.2],a,{glow:.5})}Dt(20,(o,l)=>{let c=o*t.range(9,24),h=t.range(3.5,8.5),d=l*e+12,u=t.range(1.6,2.8),f=z(.5,.7,.62),g={bob:1.1,glow:.2,ph:c+d};i.add("ball",c,h,d,[u,u,u],f,g),i.add("rod",c,h-u*.85,d,[u*.98,u*.85,u*.98],f,g);for(let x=0;x<4;x++){let p=x/4*Math.PI*2+.4;i.add("cone",c+Math.cos(p)*u*.3,h-u*.85,d+Math.sin(p)*u*.3,[u*.42,u*.38,u*.42],f,{...g,tilt:Math.PI})}for(let x of[-.2,.2])i.add("ball",c+x*u,h+u*.08,d+u*.44,[u*.17,u*.26,u*.12],z(.01,.01,.02),{bob:1.1,ph:c+d});i.add("ball",c,h-u*.22,d+u*.45,[u*.14,u*.18,u*.1],z(.01,.01,.02),{bob:1.1,ph:c+d})});for(let o of[-1,1]){for(let l=0;l<e;l+=5)i.add("rod",o*6.9,0,l,[.1,1.5,.1],n),i.add("cone",o*6.9,1.5,l,[.24,.4,.24],n);for(let l=0;l<e;l+=40)i.add("box",o*6.9,1.1,l,[.08,.08,40],n)}i.build(s,e)},caldera(s){let t=new ue(131),e=600,i=new li,n=z(.075,.055,.058),r=z(1,.3,.03),a=z(.05,.034,.036);Dt(120,(o,l)=>{let c=o*t.range(9,20),h=l*e+t.range(-2,2),d=t.range(2,11);for(let u=0;u<3;u++)i.add("hex",c+o*u*1.6,0,h+u%2*1.5,[1.9,d*t.range(.6,1.3),1.9],Wt(t,n,.35))}),Dt(46,(o,l)=>{let c=t.range(14,44),h=t.range(8,18);i.add("cone",o*t.range(26,62),-1,l*e,[h,c,h],Wt(t,z(.06,.042,.045),.3),{tilt:t.range(-.15,.15),yaw:t.next()*6})});for(let[o,l,c]of[[-105,80,90],[120,250,110],[-120,430,105]])i.add("cone",o,-2,l,[c,c*.6,c],a),i.add("cone",o,c*.4,l,[c*.33,c*.205,c*.33],r,{glow:.4});Dt(26,(o,l)=>{let c=o*t.range(12,30),h=l*e,d=t.range(8,20);i.add("box",c,0,h,[5,d,3],Wt(t,n)),i.add("box",c,0,h+1.4,[1.4,d*.98,.5],r,{glow:.75}),i.add("dome",c,-.1,h+2.5,[5,.5,5],r,{glow:.6})}),Dt(50,(o,l)=>{let c=t.range(.8,3.2);i.add("gem",o*t.range(8,30),c*.2,l*e+5,[c,c*1.2,c],Wt(t,n,.3),{yaw:t.next()*6,tilt:t.next()})});for(let o of[50,250,450])for(let l of[-1,1])i.add("cone",l*13,-1,o,[7,26,7],n,{tilt:l*.32}),i.add("cone",l*15,-1,o+8,[5,17,5],n,{tilt:l*.3});i.build(s,e)},canopy(s){let t=new ue(137),e=640,i=new li,n=z(.2,.19,.13);Dt(60,(r,a)=>Ev(i,t,r*t.range(15,46),a*e+t.range(-3,3),t.range(14,30))),Dt(110,(r,a)=>{let o=r*t.range(8.4,15),l=a*e,c=t.range(1.4,2.6),h=t.next()*6;for(let d=0;d<5;d++)i.add("frond",o,.2,l,[c,c*1.1,c],Wt(t,z(.055,.19,.045),.35),{yaw:h+d*1.26,sway:.2})}),Dt(44,(r,a)=>{let o=r*t.range(9.5,26),l=a*e+6,c=t.range(1.4,6.5);i.add("cyl",o,0,l,[c*.2,c,c*.2],z(.42,.4,.28)),i.add("dome",o,c*.9,l,[c*1.05,c*.45,c*1.05],t.pick([z(.6,.32,.06),z(.12,.5,.44),z(.55,.16,.07)]),{glow:.12})});for(let[r,a,o]of[[-50,130,1],[58,330,1.3],[-62,520,1.5]]){for(let l=0;l<6;l++)i.add("box",r,l*4*o,a,[(34-l*5)*o,4*o,(34-l*5)*o],Wt(t,n,.12));i.add("box",r,24*o,a,[7*o,5*o,7*o],n),i.add("box",r,25*o,a+3.55*o,[2*o,3.4*o,.2],z(.9,.75,.2),{glow:.6});for(let l=0;l<12;l++)i.add("box",r,l*2*o,a+(18.4-l*1.28)*o,[5*o,2*o,1.3*o],z(.27,.25,.17))}for(let r of[20,340]){for(let a of[-1,1])i.add("box",a*10.5,0,r,[3.4,11,3.4],n),i.add("box",a*10.5,5.5,r+1.75,[1.4,2.4,.2],z(.15,.8,.6),{glow:.4});i.add("box",0,11,r,[26,2.6,4],n),i.add("box",0,13.6,r,[12,2,3.4],n);for(let a=0;a<9;a++){let o=2+a%3*.6;i.add("rod",(a-4)*2.6,11-o,r+1.6,[.12,o,.12],z(.05,.14,.035))}}Vc(i,-27,240,1.15,-1),Vc(i,31,440,1.35,1),Vc(i,25,70,.75,1),i.build(s,e)},cloud(s){let t=new ue(139),e=640,i=new li,n=z(.13,.15,.21),r=z(.16,.42,.14),a=z(.3,.24,.22);Dt(70,(o,l)=>{let c=t.range(4,12);i.add("ball",o*t.range(9,40),t.range(-2.5,.5),l*e+t.range(-4,4),[c*1.6,c*.5,c],Wt(t,n,.08))}),Dt(18,(o,l,c)=>{let h=o*t.range(26,70),d=t.range(10,30),u=l*e,f=t.range(8,18),g={bob:1.4,ph:h+u};i.add("cone",h,d-f*1.3,u,[f,f*1.3,f],Wt(t,a),{...g,tilt:Math.PI}),i.add("dome",h,d-.2,u,[f*1.04,f*.12,f*1.04],r,g);for(let x=0;x<3;x++){let p=t.next()*6,m=t.range(0,f*.3);i.add("cyl",h+Math.cos(p)*m,d,u+Math.sin(p)*m,[.5,f*.35,.5],z(.2,.12,.07),g),i.add("ball",h+Math.cos(p)*m,d+f*.4,u+Math.sin(p)*m,[f*.3,f*.24,f*.3],Wt(t,z(.12,.36,.1),.2),g)}c%3===0&&(i.add("box",h,d,u,[f*.3,f*.25,f*.3],z(.75,.7,.62),g),i.add("pyr",h,d+f*.25,u,[f*.42,f*.2,f*.42],z(.55,.16,.1),g))}),Dt(14,(o,l)=>{let c=o*t.range(16,44),h=t.range(12,26),d=l*e+20,u=t.range(4,6),f=t.pick([z(.8,.2,.12),z(.95,.6,.1),z(.15,.45,.8),z(.6,.2,.6)]),g={bob:1.6,ph:c*3+d};i.add("ball",c,h,d,[u,u*1.15,u],f,{...g,stripe:6}),i.add("cone",c,h-u*.95,d,[u*.5,u*.4,u*.5],f,{...g,tilt:Math.PI}),i.add("box",c,h-u*1.45,d,[1,.9,1],z(.35,.22,.12),g)});for(let o=0;o<9;o++){let l=t.range(40,90);i.add("ball",(o%2?1:-1)*t.range(90,160),t.range(-8,4),o*72,[l*1.4,l*.4,l],z(.17,.2,.27))}for(let o of[60,380])i.add("ring",0,12,o,[34,34,18],z(.85,.75,.45),{glow:.15}),i.add("ring",0,12,o,[30,30,10],z(.3,.7,.95),{glow:.35});Dt(30,(o,l)=>{i.add("rod",o*7.8,-1,l*e,[.18,2.8,.18],z(.85,.82,.75)),i.add("ball",o*7.8,1.9,l*e,[.6,.6,.6],z(1,.85,.5),{glow:.8,bob:.2})}),i.build(s,e)},lunar(s){let t=new ue(149),e=640,i=new li,n=z(.18,.18,.2),r=z(.07,.07,.085),a=z(.5,.85,1);Dt(60,(o,l)=>{let c=o*t.range(10,60),h=l*e,d=t.range(4,16);i.add("dome",c,-.1,h,[d,d*.07,d],Wt(t,n,.1)),i.add("dome",c,-.05,h,[d*.78,d*.072,d*.78],r)}),Dt(60,(o,l)=>{let c=t.range(.8,3);i.add("gem",o*t.range(8,30),c*.25,l*e+3,[c,c*.8,c],Wt(t,n,.25),{yaw:t.next()*6,tilt:t.next()})});for(let o=0;o<6;o++){let l=o%2?1:-1,c=l*t.range(20,34),h=o*106+30,d=t.range(8,13);i.add("dome",c,0,h,[d,d*.45,d],z(.55,.58,.62)),i.add("dome",c,0,h,[d*.7,d*.62,d*.7],z(.25,.45,.6),{glow:.35}),i.add("rod",c-l*d*.5,1,h,[1.4,1.4,14],z(.6,.6,.64),{tilt:Math.PI/2});for(let u=0;u<6;u++){let f=u/6*6.28;i.add("box",c+Math.cos(f)*d*.5,1,h+Math.sin(f)*d*.5,[1.2,.6,1.2],a,{glow:.9})}i.add("rod",c+l*6,0,h+8,[.25,9,.25],z(.6,.6,.62)),i.add("dome",c+l*6,9,h+8,[3.5,.8,3.5],z(.8,.8,.82),{tilt:.6,spin:.4})}for(let[o,l]of[[-48,200],[54,520]]){i.add("box",o,0,l,[14,1,14],z(.22,.22,.24)),i.add("rod",o,1,l,[3.4,26,3.4],z(.82,.82,.85)),i.add("cone",o,27,l,[3.4,7,3.4],z(.8,.22,.12));for(let c=0;c<4;c++)i.add("pyr",o+Math.cos(c*1.57)*2.2,1,l+Math.sin(c*1.57)*2.2,[1.4,6,.3],z(.8,.22,.12),{yaw:c*1.57});for(let c=0;c<5;c++)i.add("box",o+4,c*5.5+1,l,[.4,.5,.4],z(1,.2,.15),{glow:1});i.add("box",o+4,0,l,[1.2,28,1.2],z(.35,.35,.38))}Dt(40,(o,l,c)=>{i.add("rod",o*7.6,0,l*e,[.14,1.6,.14],z(.5,.5,.55)),i.add("box",o*7.6,1.6,l*e,[.4,.4,.4],c%4?a:z(1,.3,.2),{glow:1})});for(let o=0;o<6;o++){let l=t.range(60,120);i.add("dome",(o%2?1:-1)*t.range(110,170),-2,o*110,[l,l*t.range(.25,.45),l*1.3],z(.17,.17,.19))}Dt(6,(o,l)=>{let c=o*t.range(14,30),h=l*e+50;i.add("box",c,.8,h,[2.6,1,3.6],z(.75,.74,.7)),i.add("dome",c,1.8,h+.6,[1.6,.6,1.4],z(.3,.55,.7),{glow:.3});for(let d of[-1,1])for(let u of[-1,1])i.add("ring",c+d*1.5,.55,h+u*1.3,[1.1,1.1,.8],z(.15,.15,.16),{yaw:Math.PI/2})}),i.build(s,e)},sakura(s){let t=new ue(151),e=640,i=new li,n=z(.62,.08,.05),r=z(.16,.08,.07),a=[z(.95,.52,.66),z(.85,.4,.58),z(.98,.7,.78)],o=(l,c,h)=>{let d=t.range(-.2,.2);i.add("cyl",l,0,c,[h*.09,h*.75,h*.09],r,{tilt:d});for(let u=0;u<6;u++)i.add("ball",l-Math.sin(d)*h*.7+t.range(-.35,.35)*h,h*t.range(.65,.95),c+t.range(-.3,.3)*h,[h*t.range(.3,.5),h*t.range(.22,.32),h*t.range(.3,.5)],Wt(t,t.pick(a),.1),{sway:.15})};Dt(64,(l,c)=>o(l*t.range(10,40),c*e+t.range(-3,3),t.range(6,11))),Dt(70,(l,c)=>{let h=l*t.range(8.6,30),d=c*e;for(let u=0;u<4;u++)i.add("rod",h+u*.45,0,d+u%2*.4,[.22,t.range(5,11),.22],Wt(t,z(.16,.36,.1)),{sway:.4})});for(let l of[20,180,340,500]){for(let c of[-1,1])i.add("cyl",c*9.5,0,l,[1.1,11,1.1],n),i.add("box",c*9.5,0,l,[1.6,.8,1.6],z(.1,.08,.08));i.add("box",0,8,l,[21,.8,.8],n),i.add("box",0,10.6,l,[25,1,1.4],z(.08,.06,.06)),i.add("box",0,10,l,[23,.7,1.1],n),i.add("box",0,8.8,l+.5,[2.4,1.6,.2],z(.9,.75,.3),{glow:.3})}for(let[l,c,h]of[[-46,110,1],[52,300,1.2],[-58,470,1.4],[44,610,1]]){for(let d=0;d<5;d++){let u=(12-d*1.6)*h,f=d*5.6*h;i.add("box",l,f,c,[u*.7,4*h,u*.7],z(.55,.42,.32)),i.add("pyr",l,f+3.6*h,c,[u*1.25,2.2*h,u*1.25],z(.12,.1,.12)),i.add("box",l,f+1.2*h,c+u*.36,[u*.4,1.4*h,.2],z(1,.7,.35),{glow:.55})}i.add("rod",l,28*h,c,[.3,6*h,.3],z(.7,.55,.2))}Dt(36,(l,c)=>{let h=l*8,d=c*e+9;i.add("box",h,0,d,[.9,.6,.9],z(.4,.4,.42)),i.add("rod",h,.6,d,[.4,1,.4],z(.4,.4,.42)),i.add("box",h,1.6,d,[.8,.7,.8],z(1,.66,.3),{glow:.9}),i.add("pyr",h,2.3,d,[1.3,.6,1.3],z(.35,.35,.38))}),Dt(16,(l,c)=>{let h=l*t.range(14,30),d=t.range(5,9),u=c*e+30;i.add("rod",h,d,u,[.02,3,.02],z(.1,.1,.1)),i.add("ball",h,d-.6,u,[1.1,1.5,1.1],z(1,.42,.2),{glow:.8,bob:.3})});for(let l=0;l<5;l++){let c=t.range(70,110);i.add("cone",(l%2?1:-1)*t.range(100,160),-2,l*128,[c,c*.45,c],z(.3,.16,.24))}i.build(s,e)},rust(s){let t=new ue(157),e=640,i=new li,n=z(.16,.1,.08),r=z(.22,.2,.21),a=z(1,.42,.08),o=z(.85,.6,.05);for(let l=0;l<10;l++){let c=l%2?1:-1,h=c*t.range(30,70),d=l*64+10,u=t.range(30,55);i.add("cyl",h,0,d,[5,u,5],Wt(t,n)),i.add("cyl",h,u,d,[4.4,.8,4.4],a,{glow:.8});for(let f=1;f<4;f++)i.add("rod",h,u*f/4,d,[5.4,.6,5.4],o);i.add("box",h,u+.5,d,[.5,.5,.5],z(1,.15,.1),{glow:1})}Dt(36,(l,c)=>{let h=l*t.range(12,30),d=c*e,u=t.int(1,3);for(let f=0;f<u;f++)i.add("box",h+t.range(-.4,.4),f*2.6,d,[2.4,2.6,6],t.pick([z(.45,.1,.06),z(.08,.2,.35),z(.5,.32,.06),z(.12,.28,.14)]),{stripe:3})}),Dt(60,(l,c)=>{let h=t.range(1,3.5);i.add(t.pick(["gem","box","cyl"]),l*t.range(8.5,22),0,c*e+4,[h,h*.8,h*1.3],Wt(t,t.pick([n,r]),.3),{yaw:t.next()*6,tilt:t.range(-.5,.5)})});for(let[l,c]of[[-26,90],[30,300],[-30,500]]){let h=Math.sign(l);i.add("box",l,0,c,[3,34,3],o,{stripe:2}),i.add("box",l-h*12,34,c,[36,2.4,2.4],o),i.add("box",l+h*6,32,c,[6,4,4],r),i.add("rod",l-h*22,18,c,[.15,16,.15],z(.1,.1,.1)),i.add("box",l-h*22,15,c,[3.5,3,3.5],z(.3,.3,.32),{bob:.6})}for(let l of[40,250,460]){for(let c of[-1,1])i.add("box",c*10,0,l,[1.4,9,1.4],r);i.add("rod",0,9.6,l,[1.6,22,1.6],n,{tilt:Math.PI/2}),i.add("rod",0,8.4,l+2,[1,22,1],z(.3,.32,.2),{tilt:Math.PI/2});for(let c of[-6,0,6])i.add("box",c,8.8,l-1,[.5,.5,.5],a,{glow:1})}Dt(10,(l,c)=>{let h=l*t.range(24,40),d=c*e+32;i.add("box",h,0,d,[12,7,10],n),i.add("box",h-l*6.05,.5,d,[.2,5,6],a,{glow:.9})}),Dt(40,(l,c,h)=>{i.add("rod",l*7.4,0,c*e,[.3,1.4,.3],h%2?o:z(.1,.1,.1))}),i.build(s,e)}};var Tv=new ei(1,1,1),Ko=s=>new Tt(s),Gc={meridian:{sky:0,a:"#19e3ff",b:"#ff2fa8",c:"#7b3cff",fog:"#0a0620"},hexcore:{sky:1,a:"#7d6bff",b:"#18d8ff",c:"#ff2fa8",fog:"#07051c"},prism:{sky:2,a:"#a56bff",b:"#ff46b8",c:"#22dcff",fog:"#0b0824"},blackline:{sky:3,a:"#dfe9ff",b:"#ff2f9a",c:"#8f9cc8",fog:"#06070d"},...dd},gd={};for(let s in Gc){let t=Gc[s];gd[s]={sky:t.sky,tint:be[s].tint,a:Ko(t.a),b:Ko(t.b),c:Ko(t.c),fog:Array.isArray(t.fog)?new Tt().setRGB(...t.fog):Ko(t.fog)}}var Jo=s=>gd[s],vd=`
  uniform float uLoop;
  float scroll(float z){ return mod(z + uDist, uLoop) - uLoop + 40.; }   // recycled once behind the camera
`;function Av(s){let t={value:0},e=new Xe(new ss(900,32,20),new ii({uniforms:{...jt,uSky:t},side:$e,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position = p.xyww; }",fragmentShader:`${Xo} varying vec3 vD; uniform float uSky; ${Yo}
      void main(){ vec3 d = normalize(vD), c = sky(d, uSky, uA, uB, uC, uFog);
        c += (uA*.5+vec3(.3))*exp(-abs(d.y)*22.)*uOD*.4*smoothstep(0.,.3,-d.z); gl_FragColor = vec4(c, 1.); }`}));return e.frustumCulled=!1,e.renderOrder=-100,s.add(e),t}function Rv(s){let t=new Ve(1,1,40,110);t.rotateX(-Math.PI/2);let e={uStyle:{value:0},uPlayer:{value:0},uGloss:{value:1},uPB:{value:-1}};return{mesh:se(s,t,{uniforms:e,transparent:!0,vs:"varying vec3 vW; void main(){ float s = .5 - position.z; s = s*s; vec3 w = vec3(position.x*420., 0., 24. - s*480.); w.x *= mix(.4,1.,s); vW = w; gl_Position = place(w); }",fs:`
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
            else { float pl = max(line(abs(fract(x/6.)-.5)*6.-3.,.06), line(abs(fract(s/9.)-.5)*9.-4.5,.06)); g = vec3(.085,.06,.05)*(.6+.8*n) + vec3(.16,.07,.02)*smoothstep(.6,.9,w) - vec3(.03)*pl; }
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
      }`},{reflect:!1,order:0}),u:e}}function Cv(s,t){let e=new Ve(1,1),i=new Ue(e,{i0:4},t,!1),n=new ue(4);for(let o=0;o<t;o++){let l=n.range(-.25,Math.PI+.25),c=n.range(6.5,26);i.set("i0",o,Math.cos(l)*c,Math.max(.3,Math.sin(l)*c*.7+.6),n.range(0,260),n.next())}i.n=t,i.commit();let r={value:4},a={value:0};return se(s,i.geo,{uniforms:{uLen:r,uAmt:a},...Fi,side:de,vs:`attribute vec4 i0; uniform float uLen; varying vec2 vU; varying float vS;
      void main(){ vU = uv; vS = i0.w; float z = mod(i0.z + uDist*(1.15 + i0.w*.5), 260.) - 240.;
        vec2 side = normalize(vec2(-i0.y + 1.5, i0.x)); vec3 w = vec3(i0.xy + side*position.x*(.025 + .03*i0.w), z + position.y*uLen*(.5 + i0.w));
        gl_Position = place(w); }`,fs:`varying vec2 vU; varying float vS; uniform float uAmt;
      void main(){ float a = smoothstep(0.,.5,vU.y)*smoothstep(1.,.5,vU.y)*smoothstep(200.,60.,vDepth);
        vec3 c = vS < .55 ? uA : (vS < .85 ? vec3(.9,.95,1.) : uB); gl_FragColor = vec4(c*a*uAmt*(.35+uOD*1.1), 1.); }`},{reflect:!1,order:6}),{len:r,amt:a}}function Pv(s,t){let e=new Ue(new Ve(1,1),{i0:4},t,!1),i=new ue(8);for(let a=0;a<t;a++)e.set("i0",a,i.next(),i.next(),i.next(),i.next());e.n=t,e.commit();let n={uTint:{value:new Tt},uAir:{value:new ie},uRing:{value:0}};return{mesh:se(s,e.geo,{uniforms:n,transparent:!0,depthWrite:!1,side:de,vs:`attribute vec4 i0; uniform vec4 uAir; varying vec2 vU; varying float vA;
      void main(){ vU = uv*2.-1.; float z = mod(i0.z*130. + uDist*.85, 130.) - 122., k = .6 + i0.w*.8;
        vec3 w = vec3(mod(i0.x*90. + uTime*uAir.z*k, 90.) - 45. + sin(uTime*1.1 + i0.w*40.)*.6, mod(i0.y*26. - uTime*uAir.y*k, 26.), z);
        w.x += (w.x < 0. ? -6.2 : 6.2)*smoothstep(8.,0.,abs(w.x));           // keep the racing line clear
        vA = smoothstep(122.,70.,-z)*smoothstep(-2.,10.,-z)*smoothstep(0.,2.,w.y)*smoothstep(26.,20.,w.y);
        vec3 e = normalize(cross(vec3(0.,1.,0.), cameraPosition - w)); float sz = max(uAir.x*k, -z*.0022);
        gl_Position = place(w + e*position.x*sz*2. + vec3(0.,position.y*sz*2.,0.)); }`,fs:`varying vec2 vU; varying float vA; uniform vec3 uTint; uniform vec4 uAir; uniform float uRing;
      void main(){ float r = length(vU), a = mix(smoothstep(1.,.2,r), smoothstep(.3,.1,abs(r-.7)) + .15*step(r,.7), uRing); gl_FragColor = vec4(uTint, a*vA*uAir.w*(1.-uOD*.5)); }`},{reflect:!1,order:6}),u:n}}var Iv=`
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
  }`,Lv=vd+`
  attribute vec4 iPos, iInfo; attribute vec3 iSize; varying vec3 vP, vS, vN; varying vec4 vI;
  void main(){ float sz = scroll(iPos.z), thin = iInfo.x > .5 && iInfo.x < 1.5 ? max(0., -sz)*.0034 : 0.;
    vec3 size = max(iSize, vec3(thin)); vI = iInfo; vI.z = min(1., (min(iSize.x, iSize.y) + .02)/max(min(size.x, size.y), .01)); // thin lights keep at least a pixel of width, dimmed to match
    vP = position; vS = size; vN = normal; float a = iPos.w, c = cos(a), s = sin(a);
    vec3 q = position*size; q.xy = mat2(c,s,-s,c)*q.xy;
    gl_Position = place(vec3(iPos.xy, 0.) + vec3(q.xy, q.z + sz)); }`;function Zo(s,t,e){let i=new Ue(Tv,{iPos:4,iSize:3,iInfo:4},e.length,!1);e.forEach((n,r)=>{i.set("iPos",r,n[0],n[1],n[2],n[3]),i.set("iSize",r,n[4],n[5],n[6]),i.set("iInfo",r,n[7],n[8],0,0)}),i.n=e.length,i.commit(),se(s,i.geo,{uniforms:{uLoop:{value:t}},vs:Lv,fs:Iv},{order:1})}var Dv={vs:vd+`attribute vec4 iPos, iInfo; attribute vec3 iSize, bary; varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vB = bary; vSeed = iInfo.y; vH = position.y; float t = iPos.w + uTime*iInfo.z, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
      vec3 q = position*iSize; q.xz = m*q.xz; float k = iInfo.w, ck = cos(k), sk = sin(k); q.xy = mat2(ck,sk,-sk,ck)*q.xy;
      vN = normal; vN.xz = m*vN.xz; gl_Position = place(vec3(iPos.x, iPos.y + sin(uTime*.7 + iInfo.y*30.)*.6, scroll(iPos.z)) + q); }`,fs:`varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vec3 tint = vSeed < .4 ? uA : (vSeed < .75 ? uB : uC); vec3 w = fwidth(vB); vec3 l = smoothstep(vec3(0.), w*1.6 + .012, vB);
      float e = mix(.3, 1. - min(l.x, min(l.y, l.z)), near(40., 130.)); float li = .5 + .5*dot(normalize(vN), normalize(vec3(.5,.7,.6)));
      vec3 c = tint*(.05 + .42*li*li*li) + uC*.07*(1.-li) + mix(tint,vec3(1.),.35)*e*1.2 + tint*smoothstep(.5,0.,abs(vH))*.12*(1.+uBeat*.3);
      c = mix(vec3(dot(c, vec3(.3,.5,.2))), c, .65)*.45; gl_FragColor = vec4(fog(c, 255.), 1.); }`},pd={meridian(s){let t=new ue(11),e=640,i=[];for(let n=0;n<210;n++){let r=n%2?1:-1,a=t.weighted([[0,3],[1,3],[2,2]]),o=t.range(6,13),l=t.range(8,20),c=[t.range(8,26),t.range(22,58),t.range(50,125)][a],h=r*([t.range(17,24),t.range(34,52),t.range(66,120)][a]+o/2),d=n/210*e+t.range(-6,6),u=t.next();i.push([h,c/2,d,0,o,c,l,0,u]),a&&t.chance(.35)&&i.push([h,c+3.5,d,0,.35,7,.35,1,u]),a<2&&t.chance(.4)&&i.push([h-r*(o/2+.5),c*t.range(.4,.75),d,0,.7,c*.3,2.6,2,t.next()])}for(let n=0;n<e;n+=160)for(let[r,a,o,l,c]of[[-10.5,5.5,.16,.45,12],[10.5,5.5,-.16,.45,12],[0,11.6,0,18.4,.45],[0,12.6,0,13,.16]])i.push([r,a,n,o,l,c,.5,1,n%320?.1:.6]);for(let n=0;n<e;n+=16)for(let r of[-1,1])i.push([r*8.2,.9,n,0,.12,1.8,.12,1,n%64?.1:.6]);Zo(s,e,i)},hexcore(s){let t=new ue(23),e=480,i=[],n=15;for(let r=0;r<e;r+=24){let a=r%96===0;for(let o=0;o<6;o++){let l=o*Math.PI/3+Math.PI/2,c=Math.cos(l)*n,h=5.5+Math.sin(l)*n;if(i.push([c,h,r,l+Math.PI/2,n*1.16,a?.34:.16,a?.6:.2,1,a?.6:.1]),o!==3){for(let d=-1;d<=1;d++)if(t.chance(.8)){let u=l+Math.PI/2;i.push([c*1.1+Math.cos(u)*d*5.6,h+Math.sin(l)*1.5+Math.sin(u)*d*5.6,r+12,u,5.2,t.range(.5,2),21,3,t.next()])}}}}for(let r=0;r<e;r+=12)for(let a of[-1,1])i.push([a*8.4,.35,r,0,.3,.7,5,1,r%48?.9:.6]);Zo(s,e,i)},prism(s){let t=new ue(31),e=600,i=190,n=new Ue($i(new Ni(1)),{iPos:4,iSize:3,iInfo:4},i,!1);for(let a=0;a<i;a++){let o=a%2?1:-1,l=t.chance(.3),c=l?t.range(4,10):t.range(.7,2.6),h=c*t.range(1.8,4.2),d=!l&&t.chance(.35);n.set("iPos",a,o*(l?t.range(26,95):t.range(11,40)),d?t.range(9,30):h*t.range(.25,.8),a/i*e,t.next()*6),n.set("iSize",a,c,h,c),n.set("iInfo",a,0,t.next(),d?t.range(-.8,.8):0,t.range(-.35,.35))}n.n=i,n.commit(),se(s,n.geo,{uniforms:{uLoop:{value:e}},...Dv},{order:1});let r=[];for(let a=0;a<e;a+=150)for(let o of[-1,1])r.push([o*6.3,8.2,a,o*.65,.3,19,.3,1,.1],[o*4.6,14,a+3,o*.65,.14,12,.14,1,.6]);for(let a=0;a<e;a+=15)for(let o of[-1,1])r.push([o*7.6,.5,a,.78,.42,.42,.42,1,.9]);Zo(s,e,r)},blackline(s){let t=new ue(47),e=600,i=[];for(let n=0;n<150;n++){let r=n%2?1:-1,a=t.range(10,80),o=t.range(1.2,3);i.push([r*t.range(13,80),a/2-2,n/150*e,t.chance(.2)?r*.3:0,o,a,t.range(8,26),3,t.chance(.07)?.6:.1])}for(let n=0;n<e;n+=50){let r=n%200===0,a=r?12:10,o=r?.6:.1;i.push([-a,7,n,0,.14,14,.14,1,o],[a,7,n,0,.14,14,.14,1,o],[0,14,n,0,a*2,.14,.14,1,o])}Zo(s,e,i)},...fd},jo=class{constructor(t){this.scene=t,this.sky=Av(t),this.floor=Rv(t),this.streaks=Cv(t,160),this.air=Pv(t,420),this.groups={},this.id=null,this.target=Jo("meridian"),this.curveT=0;for(let e in pd){let i=this.groups[e]=new Ii;pd[e](i),i.visible=!1,t.add(i)}}set(t){if(this.id===t)return;this.id&&(this.groups[this.id].visible=!1),this.id=t,this.groups[t].visible=!0,this.target=Jo(t);let e=Gc[t],i=e.air;this.sky.value=e.sky,this.floor.u.uStyle.value=e.sky,e.sun&&(jt.uSun.value.set(...e.sun[0]).normalize(),jt.uSunC.value.setRGB(...e.sun[1]),jt.uAmb.value.setRGB(...e.sun[2])),this.air.mesh.visible=!!i,i&&(this.air.u.uTint.value.setRGB(...i.color),this.air.u.uAir.value.set(i.size,i.fall,i.drift,i.alpha),this.air.u.uRing.value=i.ring||0),this.snap()}snap(){for(let[t,e]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]])jt[t].value.copy(this.target[e])}update(t,{od:e,odPal:i,speed:n,playerX:r,curve:a}){for(let[c,h]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]]){let d=jt[c].value,u=this.target[h],f=1-Math.exp(-t*(e>.5?9:2.5));i&&e>.02?(md.copy(u).lerp(i[h],Math.min(1,e*1.1)),d.lerp(md,f)):d.lerp(u,f)}this.curveT+=t*.12*a;let o=jt.uCurve.value,l=this.curveT;o.x=Se(o.x,(Math.sin(l*2.1)+Math.sin(l*1.27+1))*22e-5*a,2,t),o.y=Se(o.y,(-16e-5+Math.sin(l*1.7)*13e-5)*a,2,t),this.floor.u.uPlayer.value=r,this.streaks.len.value=2+n*9+e*12,this.streaks.amt.value=Math.max(0,n*.8-.15)+e*.7}},md=new Tt;var Nv=2.72,Uv=5.6,Ov=5.3,Fv=2.85,Wc=330,qc=(s="")=>`varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow, uX;
  void main(){ vU = position.xy; vec3 w = vec3(uX, ${Ov.toFixed(2)}, uZ) + (position*vec3(${Nv}, ${Uv}, 1.)${s})*uGrow; vW = w; gl_Position = place(w); }`,Qo=class{constructor(t){let e=()=>({value:new Tt});this.sides=[-1,1].map(n=>{let r={uZ:{value:0},uGrow:{value:0},uOn:{value:0},uX:{value:n*Fv},uK:{value:0},uPA:e(),uPB:e(),uPC:e(),uPF:e(),uTint:e()},a=se(t,new gr(1,48),{uniforms:r,depthWrite:!1,vs:qc(),fs:`varying vec2 vU; varying vec3 vW; uniform float uK, uOn; uniform vec3 uPA, uPB, uPC, uPF, uTint; ${Yo}
          void main(){ float r = length(vU); vec3 d = normalize(vec3(vU.x*.55, vU.y*.42 + .22, -1.)); d.xy += vU*.04*sin(r*9. - uTime*2.)*smoothstep(.35,1.,r);
            vec3 c = sky(normalize(d), uK, uPA, uPB, uPC, uPF)*1.2 + uTint*(pow(r,5.)*.6 + .04);
            gl_FragColor = vec4(c*(.72 + .28*uOn), 1.); }`},{reflect:!1,order:1.5}),o=se(t,new Ui(1,.07,8,72),{uniforms:r,vs:qc(),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float a = atan(vU.y, vU.x), s = smoothstep(.1,.2,abs(fract(a*1.9099 + uTime*.35) - .5)); gl_FragColor = vec4(mix(uTint, vec3(1.), .35)*(.7 + s*.6 + uOn*.7), 1.); }`}),l=se(t,new Ve(2,2),{uniforms:r,...Fi,vs:qc(" + vec3(position.xy*vec2(1.7, 2.2), 0.)"),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float r = length(vU*vec2(1.62,1.54)), a = exp(-abs(r-1.)*5.)*step(1.,r)*smoothstep(1.55,1.1,r); gl_FragColor = vec4(uTint*a*(.22+.3*uOn)*arrive(), 1.); }`},{reflect:!1,order:5});return{u:r,meshes:[a,o,l]}});let i=this.frame={uZ:{value:0},uGrow:{value:0},uX:{value:0},uTint:e(),uTint2:e()};this.sides.push({u:null,meshes:[se(t,new Ui(1,.035,6,96),{uniforms:i,vs:"varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow; void main(){ vU = position.xy; vec3 w = vec3(0., 5., uZ) + position*vec3(9.6, 10.4, 12.)*uGrow; vW = w; gl_Position = place(w); }",fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint, uTint2;
        void main(){ gl_FragColor = vec4(mix(uFog, mix(mix(uTint, uTint2, smoothstep(-.35,.35,vU.x)), vec3(1.), .12)*.95, arrive()), 1.); }`},{reflect:!1})]}),this.show(!1)}show(t){for(let e of this.sides)for(let i of e.meshes)i.visible=t,i.userData.mirror&&(i.userData.mirror.visible=t&&this.reflect!==!1)}update(t,e,i,n){let r=t?t.s-e:1e9,a=r>-2&&r<Wc;if(this.show(a),!a)return;let o=this.frame;o.uZ.value=-r,o.uGrow.value=Math.min(1,(Wc-r)/60),o.uTint.value.set(i(t.worlds[0]).tint),o.uTint2.value.set(i(t.worlds[1]).tint),this.sides.forEach(({u:l},c)=>{if(!l)return;let h=i(t.worlds[c]);l.uZ.value=-r,l.uGrow.value=Math.min(1,(Wc-r)/60),l.uK.value=h.sky,l.uTint.value.set(h.tint),l.uOn.value+=((n===c?1:0)-l.uOn.value)*.18,l.uPA.value.copy(h.a),l.uPB.value.copy(h.b),l.uPC.value.copy(h.c),l.uPF.value.copy(h.fog)})}};var Nr=`
  const vec3 HOT = vec3(1.,.05,.30), JUMPC = vec3(.02,.80,1.), SLIDEC = vec3(.50,.16,1.);
  vec3 charged(vec3 c){ return mix(c, vec3(1.,.96,1.)*max(c.r,max(c.g,c.b)), uOD*.4); } // brittle and white-hot in OVERDRIVE
`,xd=`
  attribute vec4 iPos; attribute vec4 iSize; varying vec3 vP, vS, vN; varying float vKind;
  void main(){ vP = position; vS = iSize.xyz; vN = normal; vKind = iSize.w;
    gl_Position = place(iPos.xyz + vec3(0., iSize.y*.5, -iSize.z*.5) + position*iSize.xyz); }`,Xc={orb:()=>new Gi(.36,1),shard:()=>new Ni(.42).scale(.72,1.25,.72),cube:()=>new ei(.5,.5,.5).rotateX(.615).rotateZ(Math.PI/4),halo:()=>new Ui(.34,.085,4,6),delta:()=>new vr(.5),star:()=>{let s=new Gi(.2,0).attributes.position,t=[];for(let i=0;i<s.count;i+=3){let n=[0,1,2].map(a=>new U().fromBufferAttribute(s,i+a)),r=n[0].clone().add(n[1]).add(n[2]).normalize().multiplyScalar(.52);for(let a=0;a<3;a++)t.push(...n[a],...n[(a+1)%3],...r)}let e=new Me;return e.setAttribute("position",new Zt(t,3)),e}},tl=class{constructor(t){let e=new ei(1,1,1),i={iPos:4,iSize:4};this.solid=new Ue(e,i,120),se(t,this.solid.geo,{vs:xd,fs:Nr+`varying vec3 vP, vS, vN; varying float vKind;
        void main(){
          if(vKind > 5.5){ // pit: a dark gap with a cyan rim and chevrons pointing at the far edge
            vec3 q = clamp(vP, -.5, .5)*vS; vec2 e = vS.xz*.5 - abs(q.xz); float ed = min(e.x, e.y), aa = .04 + vDepth*.002;
            float rim = smoothstep(.34+aa, .06, ed), lip = smoothstep(.05+aa, 0., abs(ed-.34)); // bright edge, then the drop
            float steps = 0.; for(int k=1;k<4;k++){ float o = .34 + float(k)*.32; steps += smoothstep(.04+aa, 0., abs(ed-o))*(.55 - float(k)*.13); } // receding walls fake depth
            float ch = step(.55, fract(q.z*.45 - abs(q.x)*.3 + uTime*1.4))*smoothstep(1.2,1.6,ed);
            vec3 c = vec3(.002,.003,.008) + JUMPC*(rim*2.6 + lip*1.2 + steps*near(20.,90.) + ch*.45*near(30.,110.)) + JUMPC*.35*(1.-near(60.,160.));
            gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); return;
          }
          vec3 p = clamp(vP, -.5, .5)*vS, e3 = vS*.5 - abs(p), n = abs(vN); float y = p.y + vS.y*.5;
          float e = n.x > .5 ? min(e3.y,e3.z) : (n.y > .5 ? min(e3.x,e3.z) : min(e3.x,e3.y));
          float aa = .03 + vDepth*.0012;
          vec3 c = HOT*(n.z > .5 ? .34 : (n.y > .5 ? .55 : .16));
          float edge = smoothstep(.05+aa, .01, e) + exp(-e*5.)*.30;
          if(n.z > .5){
            float nr = near(60., 170.), slit = nr*smoothstep(.10+aa,.03,abs(p.x))*smoothstep(.25,.5,y)*smoothstep(vS.y-.25,vS.y-.5,y);
            c += HOT*slit*(1.9+uBeat*.3) + HOT*(1.-nr)*.22 + HOT*exp(-abs(p.x)*3.2)*.20;
            float tri = abs(fract((y - abs(p.x)*.9)*.9 - uTime*.6)-.5);
            c += HOT*smoothstep(.07,.0,tri)*.32*near(40., 110.);
          } else if(vKind > 1.5 && n.x > .5){
            float bar = smoothstep(.42,.5,abs(fract((p.z - p.y)*.22 + uTime*2.2)-.5));
            c += HOT*mix(.18, bar*.5, near(40.,110.)) + HOT*smoothstep(.08,.0,abs(y-.9))*.9;
          } else c += HOT*.05*step(.5,fract(y*1.4 + p.z*.4));
          if(vKind > .5 && vKind < 1.5) c += vec3(1.)*smoothstep(.06,0.,abs(fract(y*.8-uTime*3.)-.5)*.5)*.35*near(40., 110.);
          c += mix(HOT, vec3(1.), .22)*edge*mix(.7, 1.5, near(60., 200.));
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.);
        }`}),this.field=new Ue(e,i,120),se(t,this.field.geo,{transparent:!0,depthWrite:!1,side:de,vs:xd,fs:Nr+`varying vec3 vP, vS, vN; varying float vKind;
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
        }`},{order:4}),this.ball=new Ue($i(new Gi(1,0)),{iPos:4,iSpin:4},40),se(t,this.ball.geo,{vs:`attribute vec4 iPos, iSpin; attribute vec3 bary; varying vec3 vB, vN; varying float vK;
        void main(){ vB = bary; vK = iSpin.w; float a = iSpin.y, c = cos(a), s = sin(a); mat2 m = mat2(c,s,-s,c);
          vec3 q = position; q.yz = m*q.yz; vN = normal; vN.yz = m*vN.yz; q *= iSpin.x;
          if(iSpin.w > .5){ q.xy += position.xy*.0; } gl_Position = place(iPos.xyz + q); }`,fs:Nr+`varying vec3 vB, vN; varying float vK;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.22,.0,length(vB-.3333));
          vec3 c = HOT*.30 + HOT*(.5+.5*n.y)*(.5+.5*n.y)*.25 + mix(HOT,vec3(1.),.3)*e*2.0 + HOT*core*(1.+uBeat*.3)*1.2*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mover=new Ue($i(new Ni(1)),{iPos:4},24),se(t,this.mover.geo,{vs:`attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
        void main(){ vB = bary; float t = uTime*3.4 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*vec3(1.18,1.36,1.18); q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:Nr+`varying vec3 vB, vN;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.25,.0,length(vB-.3333));
          vec3 c = HOT*.35 + HOT*(.5+.5*n.y)*(.5+.5*n.y)*.28 + mix(HOT,vec3(1.),.25)*e*2.2 + HOT*core*(1.+uBeat*.3)*1.4*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mark=new Ue(new Ve(1,1).rotateX(-Math.PI/2),i,240),se(t,this.mark.geo,{...Fi,vs:`attribute vec4 iPos, iSize; varying vec2 vP, vS; varying vec2 vK;
        void main(){ vP = position.xz*iSize.xz; vS = iSize.xz*.5; vK = vec2(iSize.w, iPos.w); gl_Position = place(vec3(iPos.x,.03,iPos.z) + position*vec3(iSize.x,1.,iSize.z)); }`,fs:Nr+`varying vec2 vP, vS; varying vec2 vK;
        void main(){ vec3 c = vK.x < .5 ? HOT : (vK.x < 1.5 ? JUMPC : (vK.x < 2.5 ? SLIDEC : HOT)); float a;
          if(vK.x > 5.5){ vec2 q = vP/vS; float ch = step(.5, fract(-vP.y*.5 - abs(vP.x)*.55 + uTime*3.)), e = max(abs(q.x), abs(q.y));
            c = mix(vec3(1.,.78,.15), vec3(.4,1.,.5), .5+.5*sin(uTime*6.)); a = (ch*.9 + smoothstep(.8,.98,e)*1.6)*step(e,1.)*vK.y;
            gl_FragColor = vec4(c*a*exp(-vDepth*vDepth/62500.), 1.); return; }
          if(vK.x < 3.){ vec2 q = vP/vS; a = pow(max(0.,1.-dot(q,q)),2.)*.65; }
          else { vec2 e = vS - abs(vP); float ed = min(e.x,e.y); float st = mix(.5, step(.5,fract((vP.x+vP.y*.35)*.8 - uTime*1.2)), near(30., 90.));
            a = (smoothstep(.12,.04,ed)*1.6 + st*.45*smoothstep(0.,.1,ed))*(.85+.15*sin(uTime*7.))*vK.y; }
          gl_FragColor = vec4(charged(c)*a*exp(-vDepth*vDepth/62500.), 1.); }`},{reflect:!1,order:3}),this.core=new Ue($i(Xc.orb()),{iPos:4,iLook:4},260),this.coreMesh=se(t,this.core.geo,this.coreSpec={vs:`attribute vec4 iPos, iLook; attribute vec3 bary; varying vec3 vB, vN; varying vec4 vL;
        void main(){ vB = bary; vL = iLook; float t = uTime*2.6 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*iLook.x; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:`varying vec3 vB, vN; varying vec4 vL;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float nr = near(35., 110.), e = mix(.35, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 tint = vL.y > 1.5 ? vec3(1.,.70,.12) : mix(vec3(.06,.72,1.), vec3(1.,.14,.62), vL.y); tint = mix(tint, vec3(1.,.97,1.), uOD*.6);
          float f = mix(.75, .5+.5*normalize(vN).z, nr); vec3 c = tint*(.12 + f*f*.6) + mix(tint,vec3(1.),.25)*e*.6 + vec3(.12)*pow(max(f,0.),6.)*nr;
          gl_FragColor = vec4(fog(c*mix(.55, 1., near(60., 200.)), 290.), 1.); }`}),this.halo=new Ue(new Ve(1,1),{iPos:4,iLook:4},260),se(t,this.halo.geo,{...Fi,side:de,vs:`attribute vec4 iPos, iLook; varying vec2 vU; varying vec4 vL;
        void main(){ vU = uv*2.-1.; vL = iLook; gl_Position = place(iPos.xyz + vec3(position.xy*iLook.x*(2.1+uBeat*.2), .0)); }`,fs:`varying vec2 vU; varying vec4 vL;
        void main(){ float r = length(vU); float a = exp(-r*r*5.)*.20*near(60., 200.);
          if(vL.y > .5){ float an = atan(vU.y,vU.x)+uTime*1.5; a += smoothstep(.07,.0,abs(r-.72))*step(.3,fract(an*.955))*1.1; }
          vec3 tint = vL.y > 1.5 ? vec3(1.,.72,.15) : mix(vec3(.1,.75,1.), vec3(1.,.2,.8), vL.y); gl_FragColor = vec4(tint*a*smoothstep(1.,.8,r)*exp(-vDepth*vDepth/62500.)*(1.+uOD*.5), 1.); }`},{order:5}),this.y={y0:0,y1:0,k:1}}setOrb(t){let e=$i((Xc[t]||Xc.orb)());for(let i in this.core.geo.attributes)this.core.a[i]||this.core.geo.deleteAttribute(i);for(let i in e.attributes)this.core.geo.setAttribute(i,e.attributes[i]);this.core.geo.setDrawRange(0,e.attributes.position.count)}update(t,e){let{solid:i,field:n,mover:r,mark:a,core:o,halo:l,ball:c}=this,h=this.y;for(let u of[i,n,r,a,o,l,c])u.reset();let d=(u,f,g,x,p,m,_,E,M)=>{let T=u.next();T>=0&&(u.set("iPos",T,f,g,x,p),u.set("iSize",T,m,_,E,M))};for(let u of t.gen.obstacles){if(u.dead)continue;let f=u.s-t.dist;if(f>335)break;let g=u.roll?-f*(1+u.roll):-f,x=Kr(u,f);Zr(u,f,h);let p=u.hw*2,m=h.y1-h.y0;if(u.type==="low"||u.type==="high")d(n,x,h.y0,g,0,p,m,u.len,u.type==="low"?3:4),d(a,x,0,g-u.len/2,1,p*1.1,1,5,u.type==="low"?1:2);else if(u.type==="mover"){let _=r.next();_>=0&&r.set("iPos",_,x,1.42,g-u.len/2,u.id),d(a,x,0,g-u.len/2,1,4.4,1,5,0)}else if(u.type==="roller"){let _=c.next();_>=0&&(c.set("iPos",_,x,1.45,g-u.len/2,0),c.set("iSpin",_,1.65,(t.dist+f*2)*-.6%6.2832,0,0)),d(a,x,0,-f-u.len/2,1,4.2,1,5,0)}else if(u.type==="pendulum"){let _=c.next();_>=0&&(c.set("iPos",_,x,1.6,g-u.len/2,0),c.set("iSpin",_,1.45,e*.6%6.2832,0,1)),d(i,x,3,g-u.len/2+.06,0,.12,9,.12,2),d(a,x,0,g-u.len/2,1,4.2,1,5,0)}else u.type==="laser"?(d(n,x,h.y0,g,0,p,m,u.len,3),d(n,x,.45,g,0,p,.08,.08,3),d(a,x,0,g-u.len/2,1,p*1.1,1,5,1)):u.type==="pit"?(d(i,x,0,g,0,p,.05,u.len,6),d(n,x,0,g,0,p,.42,.12,3),d(n,x,0,g-u.len+.12,0,p,.7,.12,3),d(a,x,0,g-u.len/2,1,p*1.1,1,5,1)):(m>.02&&d(i,x,h.y0,g,0,p,m,u.len,u.type==="popup"||u.type==="drop"?1:u.type==="wall"||u.type==="crusher"?2:0),m>.4&&d(a,x,0,g-u.len/2,1,4.2,1,u.len+4.5,0));if(u.type==="mover"||u.type==="popup"||u.type==="crusher"||u.type==="drop"||u.type==="roller"||u.type==="pendulum"||u.type==="laser"){let _=Math.min(9,t.speed*.14);d(a,u.x,0,g-u.len/2,Math.min(1,Math.max(0,(u.settle1*1.5-f)/(u.settle1*.4))),2,1,_,5)}}for(let u of t.gen.pads){let f=u.s-t.dist;if(f>300)break;f>-4&&d(a,u.x,0,-f+1.6,u.got?.25:1,2.4,1,3.2,6)}for(let u of t.gen.orbs){if(u.got)continue;let f=u.s-t.dist;if(f>300)break;let g=o.next();if(g<0)break;l.next();let x=(u.prism?1.9:1)*Math.min(1,(300-f)/40),p=u.prism?Math.sin(e*3+u.id)*.12:0;o.set("iPos",g,u.px,u.py+p,-f,u.id*.35),o.set("iLook",g,x*(u.strike?1.7:1),u.strike?2:u.prism?1:0,0,0),l.set("iPos",g,u.px,u.py+p,-f,0),l.set("iLook",g,x*(u.strike?1.7:1),u.strike?2:u.prism?1:0,0,0)}for(let u of[i,n,r,a,o,l,c])u.commit()}};var si={ico:(s,t=1)=>new Gi(s,t),oct:s=>new Ni(s),ring:(s,t)=>new Ui(s,t,5,18),box:(s,t,e)=>new ei(s,t,e),cyl:(s,t,e,i=8)=>new nn(s,t,e,i),cone:(s,t,e=6)=>new On(s,t,e)},ri=(s,t,e=[0,0,0],i=0,n=0,r=0,a=0)=>({g:s,o:t,r:e,ax:i,sp:n,look:r,sway:a}),Bv=[{tint:"#ff2f9a",glow:"#ffd2ee",parts:[ri(si.ico(2.6,1),[0,0,0],[0,0,0],2,.4,2),ri(si.ring(5.4,.45),[0,0,0],[0,0,0],1,.7,1),ri(si.ring(7.2,.35),[0,0,0],[0,0,.5],1,-.45,1),...[[-1,1],[1,1],[-1,-1],[1,-1]].map(([s,t])=>ri(si.oct(1.5),[s*9.5,t*3.5,1],[0,0,0],2,1.6,0)),ri(si.box(22,.6,2.4),[0,-.2,1.5],[0,0,0],0,0,0),ri(si.box(.6,12,1.6),[0,0,1.5],[0,0,0],0,0,0)]},{tint:"#ff8a2a",glow:"#ffe3b0",parts:[ri(si.box(13,4.5,9),[0,0,0]),ri(si.box(9,2.6,7),[0,3.4,-.5]),ri(si.cone(5.5,3.5,4),[0,-1.2,5.8],[Math.PI/2,Math.PI/4,0],0,0,0),...[-1,1].map(s=>ri(si.cyl(.9,.9,9),[s*3,3.6,5],[Math.PI/2,0,0],0,0,1)),...[-1,1].map(s=>ri(si.cyl(2.6,2.6,2,10),[s*7.4,-1.6,0],[0,0,Math.PI/2],3,4,0)),ri(si.ico(1.4,1),[0,3.6,3.2],[0,0,0],2,.6,2)]},{tint:"#3dffb0",glow:"#d0fff0",parts:[ri(si.ico(4.2,1),[0,-1,0],[0,0,0],2,.2,0),...[-1,0,1].flatMap((s,t)=>[0,1,2,3].map(e=>ri(si.ico(1.6-e*.15,1),[s*(2.2+e*1.5),2+e*2.1,1+e*.6],[0,0,0],0,0,0,t*10+(e+1)*.22))),...[-1,0,1].map((s,t)=>ri(si.cone(1.4,3.2,5),[s*8.2,10.6,4],[Math.PI/2,0,0],0,0,2,t*10+.88)),...[-1,1].map(s=>ri(si.cone(1.6,5,4),[s*5,-2,-2],[0,0,s*2.2],0,0,1))]}],kv=`
  attribute vec3 bary; uniform vec4 uBoss, uPart; uniform vec3 uOff, uRot; uniform float uSway; varying vec3 vB, vN; varying float vLook;
  mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1,0,0, 0,c,s, 0,-s,c); }
  mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0,-s, 0,1,0, s,0,c); }
  mat3 rz(float a){ float c=cos(a),s=sin(a); return mat3(c,s,0, -s,c,0, 0,0,1); }
  void main(){
    vB = bary; vLook = uPart.w;
    float t = uTime*uPart.y; mat3 sp = uPart.x > 2.5 ? rx(t) : uPart.x > 1.5 ? ry(t) : uPart.x > .5 ? rz(t) : mat3(1.);
    mat3 r = rz(uRot.z)*ry(uRot.y)*rx(uRot.x);
    vec3 off = uOff; if(uSway > 0.){ off.x += sin(uTime*1.7 + uSway*3.)*fract(uSway)*2.2; off.y += cos(uTime*1.3 + uSway*3.)*fract(uSway)*1.2; }
    vec3 q = r*(sp*position) + off; vN = r*(sp*normal);
    float roll = uBoss.w; q.xy = mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*q.xy;
    gl_Position = place(uBoss.xyz + q*2.1);
  }`,zv=`
  uniform vec3 uTint, uGlow; uniform float uHit, uHP; varying vec3 vB, vN; varying float vLook;
  void main(){
    vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), n = .5+.5*normalize(vN).y;
    vec3 c = vec3(.035,.03,.05)*(.6+n) + uTint*e*(.9 + uBeat*.4);
    if(vLook > .5) c = uTint*(1.1 + .5*sin(uTime*6.)) + uGlow*e;
    if(vLook > 1.5) c = mix(uGlow, uTint, .35)*(1.6 + .8*sin(uTime*9.)) * (.4 + .6*uHP);
    c += vec3(1.)*uHit*1.6;
    gl_FragColor = vec4(fog(c, 520.), 1.);
  }`,el=class{constructor(t){this.group=new Ii,t.add(this.group),this.u={uBoss:{value:new ie(0,40,-400,0)},uHit:{value:0},uHP:{value:1},uTint:{value:new Tt},uGlow:{value:new Tt}},this.models=Bv.map(i=>{let n=new Ii;n.visible=!1,this.group.add(n);for(let r of i.parts){let a={...this.u,uPart:{value:new ie(r.ax,r.sp,1,r.look)},uOff:{value:new U(...r.o)},uRot:{value:new U(...r.r)},uSway:{value:r.sway}};se(n,$i(r.g),{vs:kv,fs:zv,uniforms:a},{reflect:!1,order:2})}return{g:n,tint:new Tt(i.tint),glow:new Tt(i.glow)}}),this.kind=-1,this.t=0,this.state="off",this.pos=new U(0,40,-400),this.hit=0,this.beam=0;let e=new ei(1,1,1).translate(0,0,-.5);this.bu={uP0:{value:new U},uP1:{value:new U},uOn:{value:0}},se(this.group,e,{uniforms:this.bu,transparent:!0,depthWrite:!1,blending:_n,vs:"uniform vec3 uP0, uP1; varying float vT; void main(){ vT = -position.z; vec3 p = mix(uP0, uP1, vT); p.xy += position.xy*mix(.5, 2.2, vT); gl_Position = place(p); }",fs:"uniform float uOn; varying float vT; void main(){ gl_FragColor = vec4(vec3(1.,.82,.3)*uOn*(1.2 - vT*.5), 1.); }"},{reflect:!1,order:6})}get z(){return this.pos.z}update(t,e,i){let n=e.boss;if(n&&this.state==="off"&&(this.kind=n.kind,this.state="in",this.t=0,this.pos.set(0,46,-420),this.models.forEach((l,c)=>{l.g.visible=c===n.kind}),this.u.uTint.value.copy(this.models[n.kind].tint),this.u.uGlow.value.copy(this.models[n.kind].glow)),this.state==="off")return null;this.t+=t,n&&this.state==="in"&&n.down&&(this.state="down"),!n&&this.state==="in"&&(this.state="out");let r=Math.sin(this.t*.7)*4+Math.sin(this.t*1.9)*1,a=11+Math.sin(this.t*1.3)*.7;this.state==="in"?(this.pos.x=Se(this.pos.x,r,2,t),this.pos.y=Se(this.pos.y,a,1.6,t),this.pos.z=Se(this.pos.z,-68,1.3,t)):this.state==="out"?(this.pos.y+=t*18,this.pos.z-=t*160,this.pos.z<-600&&this.off()):this.state==="down"&&(this.pos.y-=t*(6+this.t),this.pos.z+=t*30,this.u.uBoss.value.w+=t*1.5,this.pos.y<-14&&this.off()),this.hit=Math.max(0,this.hit-t*5),this.beam=Math.max(0,this.beam-t*4);let o=this.u;return o.uBoss.value.x=this.pos.x,o.uBoss.value.y=this.pos.y,o.uBoss.value.z=this.pos.z,this.state==="in"&&(o.uBoss.value.w=Math.sin(this.t*.9)*.12),o.uHit.value=this.hit,o.uHP.value=n?n.hp/n.max:0,this.bu.uP0.value.set(i.x,i.y+.4,-1),this.bu.uP1.value.copy(this.pos),this.bu.uOn.value=this.beam,this.pos}struck(){this.hit=1,this.beam=1}off(){this.state="off",this.models.forEach(t=>{t.g.visible=!1}),this.u.uBoss.value.w=0,this.bu.uOn.value=0}};function $c(s,t=0,e=t){let i=[],n=[],r=([l,c,h,d,u,f=0])=>[[f,h,l],[f+c*.62,d+(h-d)*.62,l],[f+c,d,l],[f+c*.5,u,l],[f-c*.5,u,l],[f-c,d,l],[f-c*.62,d+(h-d)*.62,l]],a=(l,c,h,d)=>{i.push(...l,...c,...h),n.push(d,d,d)};for(let l=0;l<s.length-1;l++){let c=r(s[l]),h=r(s[l+1]);for(let d=0;d<7;d++){let u=(d+1)%7;a(c[d],h[d],h[u],t),a(c[d],h[u],c[u],t)}}let o=r(s[s.length-1]);for(let l=1;l<6;l++)a(o[0],o[l],o[l+1],e);return{pos:i,glow:n}}function il(s,t,e=0){let i=[],n=[],r=s.map(l=>[l[0],l[1]+t,l[2]]),a=s.map(l=>[l[0],l[1]-t,l[2]]),o=(l,c,h)=>{i.push(...l,...c,...h),n.push(e,e,e)};for(let l=1;l<s.length-1;l++)o(r[0],r[l],r[l+1]),o(a[0],a[l+1],a[l]);for(let l=0;l<s.length;l++){let c=(l+1)%s.length;o(r[l],a[l],a[c]),o(r[l],a[c],r[c])}return{pos:i,glow:n}}function Hv(){let s=[$c([[-1.95,.02,.2,.18,.16],[-1.2,.17,.34,.22,.12],[-.3,.3,.5,.28,.08],[.6,.32,.48,.28,.1],[1.05,.2,.38,.28,.16]],0,1),$c([[-.95,.02,.38,.36,.34],[-.45,.13,.57,.46,.4],[.15,.13,.6,.48,.4],[.7,.03,.5,.46,.4]],.55)];for(let e of[-1,1])s.push(il([[e*.26,.27,-.75],[e*.95,.2,.45],[e*1.02,.2,.95],[e*.3,.27,.8]],.025),il([[e*.93,.2,.2],[e*1.06,.2,.5],[e*1.08,.2,1.25],[e*.98,.2,1.1]],.05,1),il([[e*.17,.27,-1.35],[e*.4,.23,-.95],[e*.2,.27,-.85]],.02,1),$c([[-.25,.04,.34,.28,.22,e*.5],[.15,.15,.42,.28,.14,e*.5],[.95,.15,.4,.28,.16,e*.5],[1.15,.11,.36,.28,.2,e*.5]],0,1),(()=>{let i=il([[0,0,.35],[0,0,1.1],[.46,0,1.3],[.46,0,1.02]],.018);for(let n=0;n<i.pos.length;n+=3){let[r,a]=[i.pos[n],i.pos[n+1]];i.pos[n]=e*(.46+r*.45+a),i.pos[n+1]=.38+r*.9}return i})());let t=new Me;return t.setAttribute("position",new Zt(s.flatMap(e=>e.pos),3)),t.setAttribute("glow",new Zt(s.flatMap(e=>e.glow),1)),$i(t)}var _d={ion:{style:0,off:[-.5,.5],width:.16,len:1},helix:{style:1,off:[0,0],width:.13,len:1.2,helix:.62},ribbon:{style:2,off:[0],width:1,len:1.1},spectrum:{style:3,off:[-.95,-.32,.32,.95],width:.13,len:1.25},pulse:{style:4,off:[-1,1],width:.3,len:1.1},comet:{style:5,off:[-.5,0,.5],width:.42,len:1.5},prismatic:{style:6,off:[0],width:.85,len:1.4}},ln=44,nl=class{constructor(t){this.group={x:0,y:0,roll:0,pitch:0,yaw:0,squash:1},this.m={value:new ve},this.heat={value:0},this.vis={value:1},this.shield={value:0};let e="uniform mat4 uM; vec3 ship(vec3 p){ return (uM*vec4(p,1.)).xyz; }";this.meshes=[];let i=se(t,Hv(),{uniforms:{uM:this.m,uHeat:this.heat,uVis:this.vis,uShield:this.shield},side:de,vs:e+`attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
        void main(){ vL = position; vB = bary; vG = glow; vN = mat3(uM)*normal; vW = ship(position); gl_Position = place(vW); }`,fs:`varying vec3 vB, vN, vW, vL; varying float vG; uniform float uHeat, uVis, uShield;
        void main(){ if(uVis < .5) discard;
          vec3 n = normalize(vN), v = normalize(cameraPosition - vW); if(dot(n,v) < 0.) n = -n;
          float key = max(0.,dot(n,normalize(vec3(-.6,.7,.35)))), fill = max(0.,dot(n,normalize(vec3(.8,.35,.2)))), rim = pow(clamp(1.-dot(n,v),0.,1.),3.);
          vec3 spec = vec3(pow(max(0.,dot(reflect(-v,n),normalize(vec3(0.,.55,-1.)))),18.));
          vec3 c = vec3(.007,.008,.016) + vec3(.6,.75,1.)*(.03+key*.10) + uB*fill*.026 + vec3(.75,.85,1.)*pow(key,6.)*.07 + mix(uA,vec3(1.),.2)*rim*.20 + spec*.20;
          // painted livery: a lit spine and wing chevrons
          float live = smoothstep(.016,.006,abs(abs(vL.x) - .34 - max(0.,vL.z+.2)*.34))*step(-.5,vL.z)*step(vL.z,.72)*step(vL.y,.33)*step(0.,vN.y);
          c += uB*live*1.3 + uA*smoothstep(.02,.004,abs(vL.x))*step(.42,vL.y)*step(.2,vL.z)*.9;
          vec3 hot = mix(uA, vec3(1.), .35 + uOD*.5);
          c = mix(c, hot*(.95+uBeat*.5+uOD*1.4), smoothstep(.7,1.,vG));
          if(vG > .3 && vG < .8) c = vec3(.01,.015,.04) + uB*rim*.6 + spec*.5 + uB*.05;
          c += mix(uA,vec3(1.),.5)*rim*(uOD*.9 + uShield*.8) + vec3(1.,.1,.3)*uHeat*(.35+rim);
          gl_FragColor = vec4(uMirror < 0. ? c*.42 : c, 1.); }`},{order:3}),n=[],r=[];for(let[f,g]of[[-.5,.17],[.5,.17],[0,.2]])for(let x of[0,1]){let p=x?[[f-g,.28],[f+g,.28]]:[[f,.28-g],[f,.28+g]],m=1.08,_=[[...p[0],m,0,0],[...p[1],m,1,0],[...p[1],m+1,1,1],[...p[0],m+1,0,1]];for(let E of[0,1,2,0,2,3])n.push(_[E][0],_[E][1],_[E][2]),r.push(_[E][3],_[E][4])}let a=new Me;a.setAttribute("position",new Zt(n,3)),a.setAttribute("uv",new Zt(r,2)),this.flame={value:1};let o=se(t,a,{uniforms:{uM:this.m,uLen:this.flame,uVis:this.vis},...Fi,side:de,vs:e+"uniform float uLen; varying vec2 vU; void main(){ vU = uv; vec3 p = position; p.z = 1.08 + (p.z-1.08)*uLen; gl_Position = place(ship(p)); }",fs:`varying vec2 vU; uniform float uVis; void main(){ if(uVis < .5) discard; float r = abs(vU.x-.5)*2., t = vU.y;
        float n = noise(vec2(vU.x*4., t*5. - uTime*26.)); float a = smoothstep(1.-t*.75,0.,r)*pow(max(0.,1.-t),1.4)*(.65+.7*n);
        gl_FragColor = vec4(mix(uA, vec3(1.), smoothstep(.55,1.2,a)*.7 + uOD*.3)*a*(.6+uOD*.7), 1.); }`},{order:6});this.meshes.push(i,o),this.hist=[],this.trailMeshes=[];let l=4,c=this.tg=new Me,h=l*(ln+1)*2,d=[];c.setAttribute("position",new Qe(new Float32Array(h*3),3).setUsage(Rr));let u=new Float32Array(h*3);for(let f=0;f<l;f++)for(let g=0;g<=ln;g++)for(let x=0;x<2;x++){let p=(f*(ln+1)+g)*2+x;u.set([x*2-1,g/ln,f],p*3),g<ln&&!x&&d.push(p,p+1,p+2,p+1,p+3,p+2)}c.setAttribute("tuv",new Qe(u,3)),c.setIndex(d),this.tStyle={value:0},this.trail=se(t,c,{uniforms:{uStyle:this.tStyle,uVis:this.vis},...Fi,side:de,vs:"attribute vec3 tuv; varying vec3 vT; void main(){ vT = tuv; gl_Position = place(position); }",fs:`varying vec3 vT; uniform float uStyle, uVis;
        void main(){ if(uVis < .5) discard; float r = abs(vT.x), t = vT.y, a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t); vec3 c = uA;
          if(uStyle < .5) a *= exp(-r*r*3.);
          else if(uStyle < 1.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : uB; }
          else if(uStyle < 2.5){ a *= .16 + smoothstep(.12,.0,abs(r-.93))*.9 + .3*step(.7,fract(t*16.-uTime*5.)); c = mix(uA,uB,t); }
          else if(uStyle < 3.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : (vT.z < 1.5 ? uC*1.3 : (vT.z < 2.5 ? uB : vec3(.9,.95,1.))); }
          else if(uStyle < 4.5){ a *= step(.42,fract(t*9. - uTime*3.5 + r*.22))*smoothstep(1.,.75,r)*1.1; c = mix(uB,vec3(1.),.15); }
          else { a *= exp(-r*r*4.)*(.35+.9*noise(vec2(vT.x*3.+vT.z*7., t*13.-uTime*16.))); c = mix(vec3(1.),uA,smoothstep(0.,.35,t)); c = mix(c,uB,smoothstep(.3,1.,t)); }
          if(uStyle > 5.5){ a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t)*(.5+.5*smoothstep(1.,.7,r)); c = .55+.45*cos(6.283*(vT.x*.42+t*.8-uTime*.5+vec3(0.,.67,.33))); }
          c = mix(c, vec3(1.), uOD*.35); gl_FragColor = vec4(c*a*(.30+uOD*.45), 1.); }`},{order:5}),this.setTrail("ion")}setTrail(t){this.t=_d[t]||_d.ion,this.tStyle.value=this.t.style,this.tg.setDrawRange(0,this.t.off.length*ln*6)}reset(){this.hist.length=0}update(t,e,{time:i,visible:n,hover:r=1}){let a=e.p,o=this.group,l=a.slide>0;o.x=a.x,o.y=Se(o.y,a.y+(l?.02:.3+Math.sin(i*5)*.035*r),a.ground?22:60,t),o.roll=Se(o.roll,Math.max(-.95,Math.min(.95,-a.vx*.032)),16,t),o.yaw=Se(o.yaw,Math.max(-.4,Math.min(.4,-a.vx*.012)),14,t),o.pitch=Se(o.pitch,a.ground?l?-.05:0:Math.max(-.4,Math.min(.45,a.vy*.026)),14,t),o.squash=Se(o.squash,l?.6:1,24,t),this.m.value.compose(Vv.set(o.x,o.y,0),Gv.setFromEuler(Wv.set(o.pitch,o.yaw,o.roll)),qv.set(l?1.2:1.12,o.squash*1.12,1.08));let c=e.invuln>0&&e.alive&&Math.sin(i*48)<-.2&&!e.mode.zen;for(this.vis.value=n&&!c?1:0,this.heat.value=Se(this.heat.value,e.invuln>0?1:0,8,t),this.shield.value=Se(this.shield.value,e.grace>0?1.2*(.5+.5*Math.sin(i*30)):e.shield?.12:0,12,t),this.flame.value=.8+jt.uSpeed.value*1.3+e.odBlend*1.8+Math.sin(i*70)*.08,this.trail.visible=n,this.trail.userData.mirror.visible=n,this.hist.unshift({t:i,x:o.x,y:o.y+.28,r:o.roll});this.hist.length>2&&this.hist[this.hist.length-2].t<i-1.1;)this.hist.pop();let h=this.tg.attributes.position,d=h.array,u=this.t,f=.5*u.len,g=17+e.odBlend*6,x=0,p=0;for(let m=0;m<=ln;m++){let _=m/ln*f,E=i-_;for(;x<this.hist.length-2&&this.hist[x+1].t>E;)x++;let M=this.hist[x],T=this.hist[x+1]||M,w=M.t>T.t?Math.min(1,Math.max(0,(M.t-E)/(M.t-T.t))):0,v=M.x+(T.x-M.x)*w,S=M.y+(T.y-M.y)*w,L=M.r+(T.r-M.r)*w,R=1.15+_*g,D=Math.cos(L),O=Math.sin(L);for(let G=0;G<u.off.length;G++){p=(G*(ln+1)+m)*6;let C=u.off[G],V=0,X=u.width*(u.style===2?1-m/ln*.5:1);if(u.helix){let q=E*17+G*Math.PI;C=Math.cos(q)*u.helix,V=Math.sin(q)*u.helix*.5}d[p]=v+(C-X)*D-V*O,d[p+1]=Math.max(.06,S+(C-X)*O+V*D),d[p+2]=R,d[p+3]=v+(C+X)*D-V*O,d[p+4]=Math.max(.06,S+(C+X)*O+V*D),d[p+5]=R}}h.needsUpdate=!0}},Vv=new U,Gv=new Li,Wv=new en,qv=new U;var Ys=3e3,ye={spark:0,shard:1,ring:2,pixel:3,glow:4},sl=class{constructor(t){this.inst=new Ue(new Ve(1,1),{p0:4,p1:4,p2:4,p3:4},Ys),this.inst.n=Ys,this.inst.commit(),this.head=0,this.lo=Ys,this.hi=-1,this.density=1,se(t,this.inst.geo,{...Fi,side:de,vs:`attribute vec4 p0, p1, p2, p3; varying vec2 vU; varying vec4 vC; varying float vSh, vT;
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
          gl_FragColor = vec4(vC.rgb*vC.a*a*(uMirror < 0. ? .4 : 1.), 1.); }`},{order:7})}emit(t,e,i,n,r,a,o,l,c,h,d=0,u=.25,f=0){let g=this.head,x=this.inst;this.head=(g+1)%Ys,x.set("p0",g,t,e,i,jt.uTime.value),x.set("p1",g,n,r,a,o),x.set("p2",g,l.r*c,l.g*c,l.b*c,h),x.set("p3",g,u,jt.uDist.value,f,d),this.lo=Math.min(this.lo,g),this.hi=Math.max(this.hi,g)}burst(t,e){t=Math.round(t*this.density);let{x:i,y:n,z:r=0,w:a=0,h:o=0,d:l=0,speed:c=8,up:h=0,back:d=0,life:u=.6,colors:f,gain:g=1.6,size:x=.4,shape:p=0,scroll:m=.25,gravity:_=0}=e;for(let E=0;E<t;E++){let M=Math.random()*6.283,T=Math.acos(Math.random()*2-1),w=c*(.35+Math.random()*.9);this.emit(i+(Math.random()-.5)*a,n+(Math.random()-.5)*o,r-Math.random()*l,Math.sin(T)*Math.cos(M)*w,Math.cos(T)*w+h,Math.sin(T)*Math.sin(M)*w+d,u*(.5+Math.random()*.8),f[Math.random()*f.length|0],g*(.6+Math.random()*.7),x*(.5+Math.random()),p,m,_)}}flush(){if(!(this.hi<0)){for(let t in this.inst.a){let e=this.inst.a[t];e.clearUpdateRanges(),e.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),e.needsUpdate=!0}this.lo=Ys,this.hi=-1}}clear(){this.inst.a.p1.array.fill(0),this.lo=0,this.hi=Ys-1}};var Or={low:{name:"LOW",pr:.75,samples:1,msaa:0,reflect:!1,particles:.4},medium:{name:"MEDIUM",pr:1,samples:4,msaa:2,reflect:!0,particles:.75},high:{name:"HIGH",pr:1.5,samples:8,msaa:4,reflect:!0,particles:1},ultra:{name:"ULTRA",pr:2,samples:12,msaa:4,reflect:!0,particles:1.5}},di=s=>new Tt(s),Ur=(s,t,e,i)=>({a:di(s),b:di(t),c:di(e),fog:di(i)}),yd={hyperlight:{style:0,pal:Ur("#8df2ff","#19c8ff","#3b6bff","#061233"),tint:di("#2fd0ff")},singularity:{style:1,pal:Ur("#b98cff","#7a35ff","#ff4fd0","#10042c"),tint:di("#8a3dff")},fracture:{style:2,pal:Ur("#ff6cc0","#ff2f9a","#b34dff","#1c0418"),tint:di("#ff2f8a")},whiteout:{style:3,pal:Ur("#ffffff","#ffd2ec","#b9c0e0","#15161f"),tint:di("#cfd6ff")},solar:{style:0,pal:Ur("#ffd58a","#ff9a2e","#ff5a2a","#2a0d02"),tint:di("#ff9a3a")}},Xv={sparks:ye.spark,shards:ye.shard,rings:ye.ring,pixels:ye.pixel},Mi=di("#2fe4ff"),Ge=di("#ff2f8e"),Sn=di("#9a5cff"),qt=di("#ffffff"),bd=new Tt(1,.72,.15),Yc={block:[Ge,Ge,qt],popup:[Ge,qt],wall:[Ge,Sn],mover:[Ge,qt,Sn],low:[Mi,qt],high:[Sn,qt],pit:[Mi,qt],crusher:[Ge,Sn,qt],drop:[Ge,qt],roller:[Ge,qt,Sn],pendulum:[Ge,qt],laser:[Mi,qt]},rl=class{constructor(t){this.r=new Go({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.r.outputColorSpace=ts,this.scene=new es,this.cam=new oi(72,16/9,.1,1200),this.env=new jo(this.scene),this.portals=new Qo(this.scene),this.ents=new tl(this.scene),this.boss=new el(this.scene),this.ship=new nl(this.scene),this.parts=new sl(this.scene),this.post=new $o(this.r),this.fx={trauma:0,flash:0,flashC:qt,shock:0,shockR:9,punch:0,hurt:0,kick:0,chroma:0},this.opt={blur:.25,shake:.5,flash:.6,bloom:.45,fov:66},this.camT=0,this.garage=0,this.offset=0,this.orbit=0,this.look=new U(0,1.2,-14),this.time=0,this.scale=1,this.dead=!1,this.fxShape=0,this.x=0,this.y=0,this.setOD("hyperlight")}setOD(t){this.odStyle=yd[t]||yd.hyperlight,this.post.u.uStyle.value=this.odStyle.style,this.post.u.uTint.value.copy(this.odStyle.tint)}equip(t){this.env.set(t.env),this.ship.setTrail(t.trail),this.ents.setOrb(t.orb),this.fxShape=Xv[t.fx]??0,this.setOD(t.od)}configure(t){let e=this.q=Or[t.quality]||Or.high;Object.assign(this.opt,{blur:t.blur,shake:t.shake,flash:t.flash,bloom:t.bloom,fov:t.fov}),this.post.configure({samples:t.blur>.01?e.samples:1,msaa:e.msaa,bloom:t.bloom>.01}),this.parts.density=e.particles,this.env.floor.u.uGloss.value=e.reflect?1:0,this.reflect=this.portals.reflect=e.reflect;for(let i of zc)i.visible=e.reflect;this.resize()}resize(){let t=window.innerWidth||1280,e=window.innerHeight||720;this.r.setPixelRatio(1);let i=window.devicePixelRatio||1,n=this.q.pr,r=(n>1.5?Math.min(2,i*1.25):n>1?Math.min(i,n):n)*this.scale;this.r.setSize(t*r,e*r,!1),this.post.resize(t*r,e*r),this.cam.aspect=t/e,this.w=t,this.h=e}setScale(t){this.scale=t,this.resize()}shake(t){this.fx.trauma=Math.min(1,this.fx.trauma+t)}flash(t,e){this.fx.flashC=t,this.fx.flash=Math.max(this.fx.flash,e)}shock(t=1){this.fx.shock=t,this.fx.shockR=0}reset(){this.dead=!1,this.ship.reset(),this.boss.off(),this.parts.clear(),Object.assign(this.fx,{hurt:0,trauma:0,chroma:0}),this.env.floor.u.uPB.value=-1}on(t,e){let i=e.p,n=this.parts,r=i.y+.5,a=this.fx,o=this.fxShape;switch(t.type){case"orb":{let l=t.prism?[Ge,qt,Sn]:[Mi,qt];n.burst(t.prism?46:9,{x:t.o.px,y:t.o.py,z:-.6,speed:t.prism?11:6,back:-6,life:t.prism?.7:.4,colors:l,size:(t.prism?.45:.3)*(o===ye.ring?.7:1),gain:1.7,shape:o,scroll:.12}),n.emit(t.o.px,t.o.py,-.7,0,0,0,.26,l[0],1.1,t.prism?1.1:.5,ye.ring,.05),t.prism&&(this.flash(Ge,.1),a.punch+=.35,this.shake(.12));break}case"near":{let l=i.x+t.side*.95;n.burst(26,{x:l,y:t.side?.9:r+(t.o.type==="high"?.5:-.3),z:.2,h:t.side?1.6:.2,w:t.side?.1:1.6,speed:5,back:16,up:2,life:.5,colors:Yc[t.o.type],size:.42,gain:2.2,shape:ye.spark,scroll:.35,gravity:-9}),a.kick=-t.side*.6,a.punch+=.4,a.chroma=Math.max(a.chroma,.6),this.shake(.2),this.flash(qt,.07);break}case"perfect":this.flash(Mi,.14),a.punch+=.5,n.burst(50,{x:i.x,y:r,speed:12,life:.7,colors:[Mi,qt,Sn],size:.4,shape:o,scroll:.05}),n.emit(i.x,r,0,0,0,-8,.6,qt,1,2.4,ye.ring,0);break;case"mult":t.up&&(a.punch+=.3,n.emit(i.x,r,0,0,0,-4,.45,Sn,1.3,1.6,ye.ring,0));break;case"ready":n.emit(i.x,r,0,0,0,0,.6,Mi,1.2,2,ye.ring,0),this.flash(Mi,.08);break;case"overdrive":this.flash(qt,.75),this.shock(1.5),a.punch+=2.4,a.chroma=2.2,this.shake(.85),n.burst(170,{x:i.x,y:r,speed:26,life:.9,colors:[qt,this.odStyle.pal.a,this.odStyle.pal.b],size:.6,gain:2.4,shape:o,scroll:.1});for(let l=0;l<4;l++)n.emit(i.x,r,-l*4,0,0,-20-l*14,.8,l%2?qt:this.odStyle.pal.a,1.3,3+l,ye.ring,0);break;case"odend":this.shock(.6),a.punch-=1.2,a.chroma=.8;break;case"smash":{let l=t.o,c=Math.min(l.hw*2,6);n.burst(34,{x:t.x,y:(l.y0+Math.min(l.y1,3))/2,z:-1,w:c,h:Math.min(3,l.y1-l.y0),speed:13,back:-18,up:4,life:.85,colors:Yc[l.type],size:.75,gain:1.7,shape:ye.shard,scroll:.45,gravity:-20}),n.burst(16,{x:i.x,y:r,z:-1.4,speed:20,back:6,life:.4,colors:[qt,this.odStyle.pal.a],size:.5,gain:2.4,scroll:.3}),n.emit(i.x,r,-1.5,0,0,0,.35,qt,1.3,1.9,ye.ring,.1),this.shake(.3),a.chroma=Math.max(a.chroma,.9),this.flash(qt,.09),a.punch+=.25;break}case"hit":case"ghost":{let l=t.type==="ghost",c=t.o;n.burst(l?20:60,{x:t.x,y:1.2,z:-.8,w:Math.min(4,c.hw*2),h:1.8,speed:l?5:15,back:l?0:-8,up:2,life:.8,colors:Yc[c.type],size:l?.4:.6,gain:l?1:2,shape:ye.shard,scroll:.3,gravity:l?0:-16}),l||(this.shake(.8),a.hurt=1,a.chroma=2.4,this.flash(Ge,.35),a.punch-=1.4,this.shock(.8));break}case"scrape":n.burst(18,{x:t.x,y:.7,z:-.4,h:.5,speed:4,back:18,up:3,life:.4,colors:[Ge,qt],size:.35,gain:2.2,scroll:.3,gravity:-14}),this.shake(.15);break;case"death":this.dead=!0,this.shake(1),a.hurt=1,a.chroma=3,this.flash(qt,.8),this.shock(1.8),a.punch-=2,n.burst(150,{x:i.x,y:r,speed:17,back:-4,up:3,life:1.6,colors:[qt,Mi,Ge],size:.75,gain:2,shape:ye.shard,scroll:.2,gravity:-9}),n.burst(120,{x:i.x,y:r,speed:28,life:1.1,colors:[qt,Mi,jt.uA.value.clone()],size:.6,gain:2.6,scroll:.1});for(let l=0;l<3;l++)n.emit(i.x,r,0,0,0,0,.9+l*.3,l?Ge:qt,1.4,3+l*2,ye.ring,0);n.emit(i.x,r,0,0,0,0,.5,qt,3,9,ye.glow,0);break;case"portal":{let l=di(be[t.world].tint);this.env.set(t.world),this.flash(l.clone().multiplyScalar(.7),.8),this.shock(1.4),a.punch+=2.2,a.chroma=1.4,this.shake(.4);for(let c=0;c<5;c++)n.emit(i.x,r+.6,-c*5,0,0,-16-c*12,.8,c%2?qt:l,1.1,3+c,ye.ring,0);n.burst(120,{x:i.x,y:r,speed:22,life:.9,colors:[qt,l],size:.5,gain:1.8,shape:o,scroll:.1});break}case"best":this.flash(qt,.3),a.punch+=.8,n.burst(110,{x:i.x,y:r+1,z:-3,w:8,speed:15,up:6,life:1.3,colors:[qt,Mi,Ge,Sn],size:.5,shape:ye.shard,scroll:.05,gravity:-14});break;case"shield":n.emit(i.x,r,0,0,0,0,.6,Mi,1.2,1.8,ye.ring,0);break;case"land":n.burst(8,{x:i.x,y:.1,z:.2,w:1.4,speed:4,back:8,life:.3,colors:[jt.uA.value.clone()],size:.3,scroll:.3}),this.shake(.05);break;case"jump":n.emit(i.x,.15,.4,0,0,0,.3,Mi,.7,1.1,ye.ring,.3);break;case"bossIn":this.shake(.25),this.flash(Ge,.12);break;case"strike":{this.boss.struck();let l=this.boss.pos;n.burst(30,{x:l.x,y:l.y,z:l.z,w:3,h:3,speed:14,life:.6,colors:[bd,qt],size:1.2,gain:2,scroll:0}),this.shake(.08);break}case"bossDown":{let l=this.boss.pos;for(let c=0;c<3;c++)n.burst(80,{x:l.x,y:l.y,z:l.z,w:10,h:6,d:6,speed:26,life:1.4,colors:[bd,qt,Ge],size:1.6,gain:2.4,scroll:0,gravity:9});this.flash(qt,.5),this.shock(1),this.shake(.6);break}}}update(t,e,i,{mode:n,beat:r,intensity:a}){let o=this.fx,l=this.opt,c=i.p,h=i.odBlend,d=this.cam;this.time+=t,jt.uTime.value=this.time,jt.uDist.value=i.dist,jt.uBeat.value=r;let u=Math.min(1,Math.max(0,(Yn(i.speed)-330)/820));jt.uSpeed.value=Se(jt.uSpeed.value,u,6,e);let f=i.od>0&&i.od<1.2?.82+.18*Math.sin(this.time*15):1;jt.uOD.value=h*f,this.env.update(e,{od:h,odPal:this.odStyle.pal,speed:jt.uSpeed.value,playerX:c.x,curve:n==="garage"?.2:1}),this.ents.update(i,this.time),this.portals.update(n==="game"?i.portal:null,i.dist,Jo,i.portalSide),this.ship.update(t,i,{time:this.time,visible:!this.dead}),this.bossPos=this.boss.update(t,i,c),!this.dead&&t>0&&(c.slide>0&&Math.random()<t*70&&this.parts.burst(2,{x:c.x,y:.1,z:.9,w:1.1,speed:2.5,back:12,up:4,life:.35,colors:[qt,jt.uA.value.clone()],size:.3,gain:2,scroll:.3,gravity:-18}),h>.4&&Math.random()<t*90&&this.parts.burst(2,{x:c.x,y:c.y+.5,z:1.2,w:1.8,h:.5,speed:3,back:18,life:.5,colors:[this.odStyle.pal.a,qt],size:.4,gain:2,shape:this.fxShape===ye.ring?0:this.fxShape,scroll:.2})),this.parts.flush();for(let[L,R]of[["trauma",1.5],["flash",5.5],["hurt",1.8],["chroma",3.2]])o[L]=L==="trauma"?Math.max(0,o[L]-R*e):o[L]*Math.exp(-R*e);o.punch*=Math.exp(-4.5*e),o.kick*=Math.exp(-6*e),o.shockR+=e*1.7,o.shock*=Math.exp(-2.6*e);let g=n==="game";this.camT=Se(this.camT,g?1:0,g?5.5:3,e),this.garage=Se(this.garage,n==="garage"?1:0,4,e),this.x=Se(this.x,c.x,11,e),this.y=Se(this.y,c.y,7,e),this.orbit+=e*(n==="garage"?.32:.1);let x=this.camT,p=this.garage,m=this.dead?-1.4:0,_=p>.01?-.55+Math.sin(this.orbit)*1.1*p-.1:-.62+Math.sin(this.orbit)*.1,E=5.6-p*1.7;Md.set(c.x*.6+Math.sin(_)*E,1.35+p*.45+Math.sin(this.orbit*1.3)*.12,Math.cos(_)*E),wd.set(c.x*.6,.75-p*.25,-1.5+p*1.4),Sd.set(this.x*.78,5.3+this.y*.25-(c.slide>0?.35:0)-h*.35,7.6+m+h*.5),Ed.set(this.x*.6,.55+this.y*.15,-14),d.position.lerpVectors(Md,Sd,x),this.look.lerpVectors(wd,Ed,x);let M=o.trauma*o.trauma*l.shake,T=this.time*31,w=(jt.uSpeed.value*.012+h*.03)*l.shake*x;d.position.x+=(Math.sin(T*1.1)+Math.sin(T*2.3))*(.22*M+w*.4),d.position.y+=(Math.sin(T*1.7+2)+Math.sin(T*2.9))*(.2*M+w*.4),d.position.y=Math.max(.4,d.position.y),d.lookAt(this.look),d.rotateZ((-c.vx*.0024+o.kick*.035*l.shake)*x+Math.sin(T*1.3)*.035*M);let v=Math.min(1,this.w/this.h/1.6);d.fov=46+(l.fov-46)*x+x*(jt.uSpeed.value*9+h*12-o.punch*4.5*(o.punch>0?1:.6))+(1-v)*14,d.fov=Math.max(30,Math.min(128,d.fov)),this.offset=(1-x)*(this.w>900?.17+p*.06:.05),this.offset>.002?d.setViewOffset(this.w,this.h,-this.w*this.offset,0,this.w,this.h):d.view&&d.clearViewOffset(),d.updateProjectionMatrix(),d.updateMatrixWorld();let S=this.post.u;Kc.set(jt.uCurve.value.x*14400,1.2+jt.uCurve.value.y*14400,-120).project(d),S.uCenter.value.set(Kc.x*.5+.5,Kc.y*.5+.5),S.uTime.value=this.time,S.uOD.value=h,S.uBloom.value=l.bloom*(.62+h*.3+r*.05),S.uBlur.value=l.blur*x*(jt.uSpeed.value*.16+h*.2+Math.max(0,o.punch)*.06),S.uChroma.value=(4e-4+jt.uSpeed.value*6e-4+h*.003+o.chroma*.011)*(h>.2&&this.odStyle.style===2?1.8:1),S.uFlash.value.set(o.flashC.r,o.flashC.g,o.flashC.b,Math.min(.85,o.flash*l.flash)),S.uHurt.value=o.hurt*(.3+.7*l.flash),S.uShock.value.set(this.scr(0),this.scr(1),o.shockR,o.shock),S.uSat.value=Se(S.uSat.value,this.dead?.25:this.env.air.mesh.visible?1.25:1,3,e)}scr(t){return t?Zc.y*.5+.5:(Zc.set(this.ship.group.x,this.ship.group.y+.3,0).project(this.cam),Zc.x*.5+.5)}render(){this.post.render(this.scene,this.cam)}warm(){this.r.compile(this.scene,this.cam);let t=this.ents;for(let i of[t.solid,t.field,t.mover,t.mark,t.core,t.halo,t.ball])i.geo.instanceCount||(i.geo.instanceCount=1);for(let i of this.boss.models)i.g.visible=!0;let e=this.env.id;this.portals.show(!0);for(let i in be)this.env.set(i),this.render();this.portals.show(!1),this.env.set(e),this.boss.off()}},Md=new U,Sd=new U,wd=new U,Ed=new U,Kc=new U,Zc=new U;var fi=Math.PI*2,ci=()=>Math.random()*2-1;function we(s,t,e,i=1){let n=s.sampleRate,r=Math.floor(n*t),a=s.createBuffer(i,r,n);for(let o=0;o<i;o++){let l=a.getChannelData(o),c=e(n,o),h=0;for(let u=0;u<r;u++)l[u]=c(u/n,u),h=Math.max(h,Math.abs(l[u]));let d=Math.min(r,200);for(let u=0;u<d;u++)l[r-1-u]*=u/d;if(h>0)for(let u=0;u<r;u++)l[u]/=h}return a}function Yi(s){let t=0,e=0;return(i,n,r)=>{let a=2*Math.sin(Math.PI*Math.min(n,s/6.5)/s);t+=a*e;let o=i-t-r*e;return e+=a*o,{l:t,b:e,h:o}}}function Td(s){let t={};t.kick=we(s,.42,()=>{let r=0;return a=>{let o=46+190*Math.exp(-a*42)+60*Math.exp(-a*12);return r+=fi*o/s.sampleRate,Math.tanh((Math.sin(r)*Math.exp(-a*7.5)+ci()*Math.exp(-a*420)*.5)*2.6)}}),t.softkick=we(s,.4,()=>{let r=0;return a=>(r+=fi*(44+80*Math.exp(-a*30))/s.sampleRate,Math.sin(r)*Math.exp(-a*9))}),t.clap=we(s,.36,r=>{let a=Yi(r);return o=>{let l=0;for(let h of[0,.011,.023])o>=h&&(l=Math.max(l,Math.exp(-(o-h)*130)));l=Math.max(l,o>.032?Math.exp(-(o-.032)*17)*.75:0);let c=a(ci(),1500,.55);return Math.tanh((c.b+c.h*.25)*l*2.4)}},2),t.snare=we(s,.28,r=>{let a=Yi(r),o=0;return l=>(o+=fi*(185+120*Math.exp(-l*50))/r,Math.tanh(Math.sin(o)*Math.exp(-l*24)*.9+a(ci(),3800,.8).h*Math.exp(-l*19)*.8))});let e=(r,a)=>{let o=Yi(r),l=[3120,4170,5320,6410,7730,8890];return c=>{let h=0;for(let d of l)h+=Math.sign(Math.sin(fi*d*c));return o(h*.12+ci()*.75,7200,.7).h*Math.exp(-c*a)}};t.hat=we(s,.09,r=>e(r,62)),t.openhat=we(s,.3,r=>e(r,13)),t.crash=we(s,1.9,r=>e(r,2.3),2),t.bell=we(s,.42,r=>{let a=Yi(r),o=Yi(r);return l=>{let c=Math.sign(Math.sin(fi*554.4*l))+Math.sign(Math.sin(fi*831.6*1.003*l))*.8,h=a(c,1650,.5),d=o(c,900,.8);return Math.tanh((h.b*.9+d.b*.55)*(Math.exp(-l*40)*1.1+Math.exp(-l*9)*.75)*1.7)}}),t.impact=we(s,1.7,r=>{let a=Yi(r),o=0;return l=>(o+=fi*(28+95*Math.exp(-l*7))/r,Math.tanh(Math.sin(o)*Math.exp(-l*2.4)*2.2+a(ci(),300+5200*Math.exp(-l*9),.9).l*Math.exp(-l*5)*1.6))},2),t.crunch=we(s,.5,r=>{let a=Yi(r),o=0;return(l,c)=>(c%Math.floor(3+l*70)===0&&(o=ci()),Math.tanh(a(o,900+4200*Math.exp(-l*14),.7).l*Math.exp(-l*9)*3.2))},2),t.glass=we(s,.55,r=>{let a=Yi(r),o=Array.from({length:11},()=>[1900+Math.random()*6200,Math.random()*.07,14+Math.random()*26]);return l=>{let c=0;for(let[h,d,u]of o)l>d&&(c+=Math.sin(fi*h*(l-d))*Math.exp(-(l-d)*u)*.22);return c+a(ci(),4600,.9).h*Math.exp(-l*34)*.55}},2),t.whoosh=we(s,.42,r=>{let a=Yi(r);return o=>{let l=o/.42,c=Math.sin(Math.PI*Math.pow(l,.55))**2;return a(ci(),380+3400*Math.sin(Math.PI*Math.pow(l,.6)),.42).b*c}}),t.riser=we(s,1.1,r=>{let a=Yi(r);return o=>a(ci(),300+7e3*(o/1.1)**2,.35).b*(o/1.1)**2},2),t.tom=we(s,.36,()=>{let r=0;return a=>(r+=fi*(118+95*Math.exp(-a*26))/s.sampleRate,Math.tanh(Math.sin(r)*Math.exp(-a*12)*1.5+ci()*Math.exp(-a*260)*.5))}),t.rim=we(s,.09,()=>r=>(Math.sin(fi*1720*r)+Math.sin(fi*2310*r)*.6)*Math.exp(-r*85)+ci()*Math.exp(-r*500)*.4);let i=r=>()=>{let a=0;return(o,l)=>(l%r===0&&(a=ci()>0?1:-1),a)};t.chipnoise=we(s,.2,()=>{let r=i(5)();return(a,o)=>r(a,o)*Math.exp(-a*20)}),t.chiphat=we(s,.05,()=>{let r=i(2)();return(a,o)=>r(a,o)*Math.exp(-a*75)}),t.marimba=we(s,.8,()=>r=>Math.sin(fi*440*r)*Math.exp(-r*7)+Math.sin(fi*1760*r)*Math.exp(-r*26)*.4+Math.sin(fi*4350*r)*Math.exp(-r*70)*.16);let n=(r,a,o,l)=>{let c=Math.round(r/a),h=new Float32Array(c),d=0;for(let f=0;f<c;f++)d+=(ci()-d)*l,h[f]=d;let u=0;return()=>{let f=h[u],g=h[(u+1)%c];return h[u]=(f+g)*.5*o,u=(u+1)%c,f}};return t.oud=we(s,1.1,r=>{let a=n(r,220,.994,.55),o=n(r,220.9,.994,.45);return l=>Math.tanh((a()+o())*1.5)*Math.exp(-l*1.6)}),t.chug=we(s,.3,r=>{let a=n(r,82.41,.975,.8),o=n(r,123.6,.975,.8),l=n(r,164.8,.97,.7),c=Yi(r);return h=>c(Math.tanh((a()+o()+l()*.7)*9),2700,.9).l*Math.exp(-h*7)}),t.noise=we(s,2,()=>()=>ci()),t}function Ad(s,t=1.9){let e=Math.floor(s.sampleRate*t),i=s.createBuffer(2,e,s.sampleRate);for(let n=0;n<2;n++){let r=i.getChannelData(n),a=0;for(let o=0;o<e;o++){let l=o/e;a+=(ci()-a)*(.75-.55*l),r[o]=a*(1-l)**2.6*(o<600?o/600:1)}}return i}function Jc(s,t){let e=s.createWaveShaper(),i=new Float32Array(1025);for(let n=0;n<1025;n++){let r=n/512-1;i[n]=Math.tanh(r*t+.08*r*r*t)}return e.curve=i,e.oversample="2x",e}var Hn=s=>440*2**((s-69)/12);var us="9...9...9...9...",wn="....9.......9...",Rd={coast:{name:"GOLDEN HOUR LOOP",key:33,bpm:122,lead:2.1,gain:1,scale:[0,3,5,7,10],drums:{k:us,s:wn,h:"5.7.5.7.5.7.5.75",o:"..6...6...6...6.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,null,0,0,12,null,0,null,0,null,0,0,12,null,0,10,0,null,0,0,12,null,0,null,0,null,0,0,12,null,7,10],hookVoice:"supersaw",hooks:{A:[12,null,null,null,null,null,10,null,7,null,null,null,3,null,5,null,7,null,null,null,null,null,5,null,3,null,null,null,2,null,3,null],B:[15,null,null,14,null,null,12,null,null,null,10,null,12,null,null,null,7,null,null,10,null,null,12,null,null,null,14,null,10,null,null,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:.9,arpVoice:"pluck",arp:[0,1,2,3,2,1,0,2]},reef:{name:"BLUE HOUR ROLLERS",key:29,bpm:172,push:.4,lead:.95,gain:1,scale:[0,3,5,7,10],drums:{k:"9.........8.....",s:wn,h:"7.5.6.5.7.5.6.57",p:".......3.2.....3",od:{k:"9.....7...8....."}},snare:"snare",perc:"rim",bassVoice:"reese",bassLen:5,bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,3,null,0,null,null,null,null,null,0,null,null,null,-5,null,null,null,-2,null],hookVoice:"keys",hooks:{A:[14,null,null,null,12,null,null,10,null,null,7,null,null,null,null,null,10,null,null,null,7,null,null,5,null,null,3,null,null,null,null,null],B:[7,null,null,10,null,null,14,null,null,null,null,null,15,null,14,null,10,null,null,7,null,null,12,null,null,null,null,null,null,null,10,null]},chords:[[0,"m9"],[-4,"M9"],[-2,"M"],[-5,"m9"]],pad:1.2,arpVoice:"soft",arp:[2,0,3,1]},dune:{name:"SERPENT ROAD",key:30,bpm:144,lead:1.75,gain:1,scale:[0,1,4,5,7],drums:{k:"9.....7...8.....",s:"........9.......",h:"7.5.7.5.7.5575.5",p:"8..55.6.8.5.6.55",od:{k:"9..9..7...8..9.."}},snare:"clap",perc:"tom",bassVoice:"808",bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,null,null,0,null,null,null,null,null,1,null,null,null,0,null,null,null,4,null],hookVoice:"oud",hooks:{A:[12,null,13,12,null,null,10,null,8,null,7,null,5,4,null,null,5,null,7,null,8,7,5,null,4,null,1,null,0,null,null,null],B:[0,null,4,null,5,null,7,null,8,7,8,null,10,null,8,null,7,null,null,8,7,5,4,null,5,4,1,null,0,null,null,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[0,"5"]],pad:.7,arpVoice:"oud",arp:[0,1,2,1]},frost:{name:"NORTHERN ENGINE",key:30,bpm:138,lead:2.4,gain:1,scale:[0,3,5,7,10],drums:{k:us,s:wn,h:"3.5.3.5.3.5.3.5.",o:"..8...8...8...8."},snare:"clap",bassVoice:"saw",bass:[null,null,0,0,null,null,0,0,null,null,0,0,null,null,0,12,null,null,0,0,null,null,0,0,null,null,0,0,null,null,12,0],hookVoice:"supersaw",hooks:{A:[7,null,null,7,null,null,10,null,null,12,null,null,10,null,7,null,8,null,null,8,null,null,7,null,null,5,null,null,3,null,5,null],B:[12,null,null,12,null,null,14,null,null,15,null,null,14,null,12,null,10,null,null,10,null,null,12,null,null,7,null,null,8,null,10,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:1.1,arpVoice:"pluck",arp:[0,2,3,1,2,3,0,3]},candy:{name:"LEVEL SUGAR",key:36,bpm:156,lead:2.7,gain:.9,scale:[0,2,4,7,9],drums:{k:"9...9...9...9.7.",s:wn,h:"6.4.6.4.6.4.6.44",od:{k:"9.9.9.9.9.9.9.9."}},snare:"chipnoise",hat:"chiphat",bassVoice:"pulse",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,7,0,null,12,null,0,null,12,null,0,null,12,null,7,null,12,null],hookVoice:"chip",hooks:{A:[12,null,16,null,19,null,16,null,21,null,19,null,16,14,12,null,14,null,17,null,21,null,17,null,19,null,17,16,14,null,null,null],B:[24,null,23,null,19,null,16,null,21,null,null,19,null,null,16,null,17,null,21,null,24,null,21,null,23,null,21,19,17,null,14,null]},chords:[[0,"M"],[-5,"M"],[-3,"m"],[5,"M"]],arpVoice:"chip",arp:[0,1,2,3],arpMin:0},haunt:{name:"MIDNIGHT MANSION",key:31,bpm:124,swing:.34,lead:1.8,gain:1,scale:[0,3,5,7,11],drums:{k:us,s:"....8.......8..4",h:"7.457.457.457.45",p:"..5...5...5...5.",od:{s:"....9..5....9.55"}},snare:"snare",perc:"rim",bassVoice:"upright",bass:[0,null,null,null,7,null,null,null,3,null,null,null,7,null,null,null,0,null,null,null,7,null,null,6,5,null,null,null,7,null,10,null],hookVoice:"brass",hooks:{A:[7,null,null,6,7,null,3,null,null,null,0,null,2,3,null,null,5,null,null,4,5,null,2,null,null,null,-1,null,0,null,null,null],B:[12,null,11,12,null,null,7,null,8,null,7,8,null,null,3,null,5,null,3,5,null,null,2,null,3,null,2,-1,0,null,null,null]},chords:[[0,"m"],[5,"m"],[-5,"7"],[0,"m"]],compVoice:"organ",comp:"..7...7...7..57.",arpVoice:"organ",arp:[3,2,1,2],arpMin:.6},caldera:{name:"MOLTEN THRONE",key:28,bpm:160,lead:1.9,gain:.72,scale:[0,3,5,7,10],drums:{k:"9.7.9.779.7.9.77",s:wn,h:"8...8...8...8...",o:"....3.......3...",od:{k:"9797979797979797"}},snare:"snare",bassVoice:"pick",bass:[0,null,0,0,null,0,null,0,0,null,0,null,0,0,null,0,0,null,0,0,null,0,null,0,0,null,0,null,3,null,1,null],hookVoice:"guitar",hooks:{A:[12,null,null,null,15,null,14,null,12,null,null,null,7,null,null,null,8,null,null,null,10,null,8,null,7,null,null,null,3,null,1,null],B:[0,7,12,7,15,7,12,7,0,7,12,7,14,7,12,7,1,8,13,8,15,8,13,8,3,10,15,10,17,15,14,10]},chords:[[0,"5"],[0,"5"],[-4,"5"],[1,"5"]],compVoice:"chug",comp:"9.69.6.69.6.96.6",arpVoice:null},canopy:{name:"ROOTS OF THE SUN",key:33,bpm:126,lead:1.6,gain:1,scale:[0,3,5,7,10],drums:{k:us,s:"............7...",h:"4564456445644564",p:"8..6..7...6.7.5.",o:"..5...5...5...5.",od:{s:wn}},snare:"clap",perc:"tom",perc2:["rim","7..7...7..7.7..."],bassVoice:"round",bass:[0,null,null,0,null,null,0,null,null,null,7,null,null,10,null,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,3,null,null],hookVoice:"marimba",hooks:{A:[12,null,null,10,null,7,null,null,10,null,12,null,null,7,null,null,12,null,null,10,null,14,null,null,12,null,10,null,7,null,5,null],B:[0,null,7,null,12,7,null,10,null,7,null,5,7,null,3,null,0,null,7,null,12,7,null,15,null,14,null,12,10,null,7,null]},chords:[[0,"m"],[0,"m"],[5,"M"],[3,"M"]],pad:.7,arpVoice:"marimba",arp:[0,2,1,3,2]},cloud:{name:"SKY HIGH DRIFT",key:33,bpm:156,lead:2.2,gain:.95,scale:[0,3,5,7,10],drums:{k:us,s:wn,h:"..7...7...7...7.",o:"..5...5...5...5.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,10,12],hookVoice:"supersaw",hooks:{A:[12,null,12,null,14,null,15,null,null,null,14,null,12,null,10,null,12,null,null,null,7,null,null,null,10,null,12,null,14,null,15,null],B:[19,null,17,null,15,null,14,null,15,null,17,null,19,null,null,null,22,null,19,null,17,null,15,null,14,null,12,null,14,null,null,null]},chords:[[0,"m"],[-4,"M"],[-2,"M"],[3,"M"]],pad:.8,arpVoice:"pluck",arp:[0,1,2,3,2,1,2,3]},lunar:{name:"LOW ORBIT BOOGIE",key:29,bpm:118,lead:1.9,gain:1,scale:[0,3,5,7,10],drums:{k:us,s:wn,h:"5.7.5.7.5.7.5.7.",o:"..8...8...8...8.",p:"...5.....5..5...",od:{k:"9...9...9...9.9."}},snare:"clap",perc:"rim",bassVoice:"round",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,10,0,null,12,null,0,null,12,null,3,null,15,null,5,null,17,null],hookVoice:"keys",hooks:{A:[12,null,null,10,12,null,15,null,null,null,12,null,10,null,7,null,10,null,null,7,null,5,null,3,null,null,5,null,7,null,null,null],B:[15,null,15,null,17,null,15,null,12,null,null,null,10,null,12,null,15,null,15,null,19,null,17,null,15,null,12,null,10,null,null,null]},chords:[[0,"m9"],[5,"M9"],[3,"M9"],[-2,"M"]],compVoice:"stab",comp:"..7..7....7..7..",arpVoice:"soft",arp:[0,2,1,3],arpMin:.3},sakura:{name:"PETAL FREEWAY",key:34,bpm:112,lead:1.8,gain:1,scale:[0,2,4,7,9],drums:{k:"9.....7.9.......",s:wn,h:"6.5.6.5.6.5.6.56",o:"..............6.",od:{k:"9.....7.9.7....."}},snare:"snare",bassVoice:"round",bass:[0,null,null,0,null,null,7,null,12,null,null,7,null,null,5,null,0,null,null,0,null,null,7,null,9,null,null,7,null,5,4,null],hookVoice:"keys",hooks:{A:[16,null,null,14,null,null,12,null,14,null,16,null,19,null,null,null,21,null,null,19,null,null,16,null,14,null,12,null,14,null,null,null],B:[12,null,14,null,16,null,null,19,null,null,16,null,14,null,12,null,9,null,12,null,14,null,null,16,null,null,14,null,12,null,null,null]},chords:[[0,"M9"],[-3,"m9"],[5,"M9"],[7,"7"]],pad:.9,arpVoice:"pluck",arp:[0,2,1,3,2,1],arpMin:.25},rust:{name:"IRON LUNG",key:28,bpm:136,push:.3,lead:1.5,gain:.9,scale:[0,1,3,7,10],drums:{k:"9.....9.9.....7.",s:"....9..5....9...",h:"7.5.7.5.7.5.7.57",p:"...6.......6..6.",od:{k:"9..9..9.9..9..7.",s:"....9..5.5..9.55"}},snare:"snare",perc:"tom",bassVoice:"reese",bassLen:3,bass:[0,null,null,0,null,null,0,null,null,null,1,null,null,null,3,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,null,-5,null],hookVoice:"stab",hooks:{A:[12,null,null,12,null,null,13,null,null,null,12,null,10,null,null,null,7,null,null,7,null,null,8,null,null,null,7,null,3,null,null,null],B:[0,null,12,null,0,null,13,null,0,null,15,null,13,null,12,null,0,null,12,null,0,null,10,null,0,null,8,null,7,null,3,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[-2,"5"]],compVoice:"chug",comp:"9..9..9...9..9..",arpVoice:null},hexcore:{name:"REACTOR HYMN",key:28,bpm:140,lead:1.35,gain:1,scale:[0,3,5,7,10],drums:{k:us,s:"....6.......6...",h:"4.4.4.4.4.4.4.44",o:"..9...9...9...9.",p:"...5..5....5..5."},snare:"clap",perc:"rim",bassVoice:"rumble",bass:[null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,1,0],hookVoice:"acid",hooks:{A:[0,null,0,12,null,0,3,null,0,0,null,12,0,null,1,null,0,null,0,12,null,0,3,null,0,7,null,12,10,null,1,null],B:[12,0,null,0,15,null,0,12,null,0,0,null,13,null,0,null,12,0,null,0,15,null,0,18,null,12,0,null,13,null,1,0]},chords:[[0,"m"],[0,"m"],[1,"M"],[0,"m"]],pad:.5,arpVoice:null,compVoice:"stab",comp:"...6..6.....6..."}};var F=null,al={meridian:{name:"DEAD STAR DRIFT",key:30,bpm:144,riffs:{A:[0,F,F,0,F,F,3,F,0,F,-2,F,0,F,F,7,0,F,F,0,F,F,5,F,3,F,2,F,-2,F,F,F],B:[7,F,7,F,F,5,F,3,F,F,5,F,3,F,2,F,0,F,0,F,F,3,F,2,F,F,-2,F,0,F,F,F],C:[12,F,F,10,F,F,7,F,8,F,7,F,5,F,3,F,5,F,F,3,F,F,2,F,3,F,2,F,0,F,-2,F]},chords:{A:[0,0,-4,-2],B:[0,3,-4,-2],C:[-4,-2,0,0]}},prism:{name:"AURORA SLIP",key:33,bpm:140,riffs:{A:[7,F,F,3,F,F,5,F,F,7,F,F,10,F,7,F,5,F,F,3,F,F,0,F,F,2,F,F,3,F,F,F],B:[0,F,F,7,F,F,12,F,F,10,F,F,7,F,5,F,3,F,F,7,F,F,10,F,F,7,F,F,5,F,2,F],C:[15,F,14,F,12,F,F,7,F,F,10,F,12,F,F,F,14,F,12,F,10,F,F,5,F,F,7,F,3,F,F,F]},chords:{A:[0,-4,3,-2],B:[-4,-2,0,3],C:[5,0,-4,-2]}},blackline:{name:"ZERO LIGHT",key:29,bpm:152,riffs:{A:[0,F,F,F,0,F,0,F,F,F,6,F,5,F,F,F,0,F,F,F,0,F,0,F,F,F,3,F,-1,F,F,F],B:[12,F,0,F,11,F,0,F,7,F,0,F,6,F,5,F,12,F,0,F,11,F,0,F,7,F,0,F,3,F,2,F],C:[0,3,F,0,F,5,F,0,F,6,F,5,F,3,F,F,0,3,F,0,F,7,F,0,F,6,F,5,F,3,2,F]},chords:{A:[0,0,0,-1],B:[0,0,-4,-5],C:[5,5,0,-1]}},...Rd},Cd=[0,3,5,7,10],$v={m:[0,3,7,12],M:[0,4,7,12],5:[0,7,12,19],7:[0,4,7,10],m9:[0,3,10,14],M9:[0,4,11,14]},Pd=Object.fromEntries(Object.entries(al).map(([s,t])=>[s,t.name])),Yv="AABACCBADUCCBACA",Kv="AABACCBADUBBCCAB",ds=4,Zv={A:"x...x...x...x...",B:"x...x..x..x.x...",C:"x..x..x...x.x..x"},Jv=(s,t)=>s.map(e=>{if(e===null)return null;let i=Math.floor(e/12),n=(e%12+12)%12,r=t.findIndex(a=>a>=n);return r<0&&(r=t.length),r+1<t.length?i*12+t[r+1]:(i+1)*12+t[(r+1)%t.length]}),jv={A:[0,3,6,10,14],B:[0,2,6,8,11,14],C:[0,3,6,8,10,13]},ol=class{constructor(t,e,i,n){Object.assign(this,{ctx:t,S:e,intensity:0,od:0,style:"menu",on:!1,beats:[],step:0,nextT:0,tempo:144,speed:0}),this.song=al.meridian;let r=(u,f)=>{let g=t.createGain();return g.gain.value=u,g.connect(f),g};this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=900,this.filter.Q.value=.6,this.out=r(1,i),this.trim=r(1,this.out),this.filter.connect(this.trim),this.duck=r(1,this.filter),this.L={drums:r(.9,this.filter),perc:r(0,this.filter),bass:r(.6,this.duck),bell:r(0,this.duck),pad:r(.2,this.duck),arp:r(0,this.duck),lead:r(0,this.duck)},this.rev=r(.5,n);for(let u of["bell","pad","lead","arp"])this.L[u].connect(this.rev);this.clap=r(.22,n),this.L.perc.connect(this.clap),this.sub=t.createOscillator(),this.sub.type="sine",this.sub.frequency.value=46,this.saw=t.createOscillator(),this.saw.type="sawtooth",this.saw.frequency.value=46;let a=r(.22,this.bassEnv=r(0,this.drive=Jc(t,3.4)));this.sub.connect(this.bassEnv),this.saw.connect(a),this.bassLP=t.createBiquadFilter(),this.bassLP.type="lowpass",this.bassLP.frequency.value=420,this.drive.connect(this.bassLP),this.bassLP.connect(this.L.bass),this.sub.start(),this.saw.start();let o=Jc(t,7),l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=3600,this.amp=t.createGain(),this.amp.connect(o),o.connect(l),l.connect(r(.3,this.L.bell));let c=new Float32Array(24),h=new Float32Array(24);for(let u=1;u<24;u++)c[u]=2/(u*Math.PI)*Math.sin(u*Math.PI*.25);this.thin=t.createPeriodicWave(h,c);let d=new Float32Array(9);for(let[u,f]of[[1,1],[2,.7],[3,.45],[4,.35],[6,.2],[8,.16]])d[u]=f;this.organ=t.createPeriodicWave(new Float32Array(9),d)}setSong(t){this.song=al[t]||al.meridian}secOf(t,e){return this.boss?Math.floor(t/ds)%2?"B":"C":e[Math.floor(t/ds)%e.length]}hookC(t){return t._c||=[...Jv(t.hooks.A.slice(0,16),t.scale||Cd),...t.hooks.B.slice(16)]}get key(){return this.song.key}get scale(){return this.song.scale||Cd}travel(t){let e=this.ctx.currentTime;this.setSong(t),this.step=0,this.nextT=e+.06,this.beats.length=0,this.arrived=!0,this.bassEnv.gain.cancelScheduledValues(e),this.bassEnv.gain.setTargetAtTime(0,e,.02)}start(t,{restart:e=!0}={}){let i=this.ctx.currentTime;this.style=t,(e||!this.on)&&(this.step=0,this.nextT=i+.04,this.beats.length=0,this.arrived=!1),this.on=!0,this.out.gain.cancelScheduledValues(i),this.out.gain.setTargetAtTime(1,i,.02),this.mix(.05)}stop(t=.5){let e=this.ctx.currentTime;this.on=!1,this.filter.frequency.cancelScheduledValues(e),this.filter.frequency.setTargetAtTime(90,e,t*.35),this.out.gain.setTargetAtTime(0,e+t*.5,t*.3),this.bassEnv.gain.cancelScheduledValues(e),this.bassEnv.gain.setTargetAtTime(0,e,.08),this.sub.frequency.setTargetAtTime(20,e,.2)}muffle(t){this.muffled=t,this.mix(.08)}set(t,e,i){this.intensity=t,this.od=e,this.speed=i}mix(t=.25){let e=this.ctx.currentTime,i=this.intensity,n=this.od,r=this.L,a=(h,d)=>h.gain.setTargetAtTime(d,e,t),o=this.style,l=(h,d)=>Math.min(1,Math.max(0,(i-h)/(d-h))),c=18e3;o==="menu"?(a(r.drums,.45),a(r.perc,.5),a(r.bass,.22),a(r.bell,.42),a(r.pad,.3),a(r.arp,.1),a(r.lead,0),c=2100):o==="zen"?(a(r.drums,.4),a(r.perc,.26),a(r.bass,.2),a(r.bell,.16),a(r.pad,.75),a(r.arp,.62),a(r.lead,n*.22),c=3800+n*9e3):this.song.drums?(a(r.drums,.62),a(r.perc,.72+.2*l(0,.5)),a(r.bass,.34+n*.04),a(r.bell,.6+.1*l(0,.5)),a(r.pad,.34+.12*l(.2,.8)),a(r.arp,.3+.3*l(.1,.6)),a(r.lead,.25*l(.5,1)+n*.4),c=11e3+7e3*Math.max(l(0,.4),n)):(a(r.drums,.58+.1*l(0,.4)),a(r.perc,.55+.55*l(.03,.4)+n*.1),a(r.bass,.25+.08*l(.1,.8)+n*.04),a(r.bell,.46+.3*l(0,.35)),a(r.pad,.16+.34*l(.25,.8)+n*.14),a(r.arp,.5*l(.25,.6)+n*.16),a(r.lead,.42*l(.65,1)+n*.5),c=5200+12e3*Math.max(l(0,.3),n)),this.trim.gain.setTargetAtTime(this.song.gain||1,e,.03),this.muffled&&(c=420),a(this.rev,this.muffled?.04:.5),a(this.clap,this.muffled?.02:.22),this.filter.frequency.setTargetAtTime(c,e,t),this.bassLP.frequency.setTargetAtTime(380+500*i+900*n,e,t)}tick(t=.14){if(!this.on)return;let e=this.ctx.currentTime;for(this.nextT<e-.3&&(this.nextT=e+.02),e-(this.lastMix||0)>.1&&(this.lastMix=e,this.mix());this.nextT<e+t;)this.tempo=this.style==="zen"?this.song.drums?this.song.bpm*.86:118:this.song.bpm+(this.style==="menu"?-8:(this.speed*20+this.od*5)*(this.song.push??1)+(this.boss?6:0)),this.song.drums?this.playGenre(this.step,this.nextT):this.play(this.step,this.nextT),this.step++,this.nextT+=15/this.tempo}one(t,e,i,n,{rate:r=1,pan:a=0}={}){let o=this.ctx.createBufferSource(),l=this.ctx.createGain();if(o.buffer=t,o.playbackRate.value=r,l.gain.value=i,o.connect(l),a){let c=this.ctx.createStereoPanner();c.pan.value=a,l.connect(c),c.connect(n)}else l.connect(n);o.start(e)}tone(t,e,i,n,r,a,{cut:o=3e3,q:l=1,det:c=0,att:h=.004,sweep:d=1}={}){let u=this.ctx,f=u.createOscillator(),g=u.createGain(),x=u.createBiquadFilter();typeof t=="string"?f.type=t:f.setPeriodicWave(t),f.frequency.value=Hn(e),f.detune.value=c,x.type="lowpass",x.Q.value=l,x.frequency.setValueAtTime(o*d,i),x.frequency.exponentialRampToValueAtTime(Math.max(80,o),i+n*.6),g.gain.setValueAtTime(0,i),g.gain.linearRampToValueAtTime(r,i+h),g.gain.setTargetAtTime(0,i+n*.55,n*.2),f.connect(x),x.connect(g),g.connect(a),f.start(i),f.stop(i+n*1.6)}play(t,e){let{S:i,L:n,song:r}=this,a=this.intensity,o=this.od>.5||this.boss,l=this.style==="menu",c=this.style==="zen",h=t%16,d=Math.floor(t/16),u=l||c?"A":this.secOf(d,Yv),f=d%ds,g=15/this.tempo,x=u==="D",p=u==="U",m=x||p?"A":u;if(p){this.build(t,e,f,h,g);return}let _=r.riffs[m],E=r.chords[m][d%4],M=r.key,T=f===ds-1&&h>=8&&!l&&!c&&!o&&!x,w=d%4===3;if(x||c?h%8===0:o?h%4===0||h===14&&d%2:Zv[m][h]==="x"&&!T){this.one(c||l||x?i.softkick:i.kick,e,c?.8:.95,n.drums);let R=this.duck.gain;R.cancelScheduledValues(e),R.setValueAtTime(c?.75:.34,e),R.linearRampToValueAtTime(1,e+g*3.1),this.beats.push(e)}f===0&&h===0&&(d>0||this.arrived)&&!c&&this.one(i.crash,e,l?.15:.34,n.drums),(h===4||h===12)&&!x&&this.one(i.clap,e,c?.3:.85,n.perc),T&&this.one(i.snare,e,.3+(h-8)*.07,n.perc,{rate:1+(h-8)*.035}),d%8===7&&h===0&&!l&&!c&&this.one(i.riser,e,.2,n.drums,{rate:1.1*this.tempo/240});let S=h%2?g*.08:0;if((x?h%2===0:h%2===0||a>.25&&(h*7+d)%5<2||o)&&this.one(i.hat,e+S,(h%4===2?.34:.18)*(.85+Math.random()*.3),n.perc,{pan:h%4===1?-.3:.18,rate:.96+Math.random()*.08}),h%4===2&&(a>.15||l)&&this.one(i.openhat,e,c?.08:.22,n.perc,{rate:1.05}),a>.5&&w&&h>=12&&this.one(i.hat,e+g/2,.2,n.perc,{rate:1.1,pan:.35}),!T&&(c||x?h===0||h===10&&!x:jv[m].includes(h)||o&&h%4===2)){let R=h===14&&d%2?12:h===10&&a>.3&&d%4===1?7:0,D=M+E+R,O=Hn(D),G=this.bassEnv.gain,C=g*(c?7:2.6);for(let V of[this.sub,this.saw])V.frequency.cancelScheduledValues(e),V.frequency.setTargetAtTime(O,e,h===0?.004:.018);G.cancelScheduledValues(e),G.setTargetAtTime(c?.5:.92,e,.004),G.setTargetAtTime(0,e+C*.6,C*.3)}let L=_[t%32];if(L!==F&&!(l&&d%4===3&&h>8)){let R=2**((M+24+L+12-73)/12);if(n.bell.gain.value>.01&&(this.one(i.bell,e,.62,n.bell,{rate:R,pan:-.06}),this.one(i.bell,e+g*3,.13,n.bell,{rate:R,pan:.5}),a>.45&&f>=ds/2&&this.one(i.bell,e,.2,n.bell,{rate:R*2,pan:.2})),o||a>.7&&!c)for(let D of[-13,0,12])this.tone("sawtooth",M+36+L,e,g*2.4,.15,n.lead,{det:D,cut:2600+a*2500,sweep:2.2,q:3})}if(h===0){let R=[0,5,-5].includes(E)?3:4,D=g*15;for(let[O,G]of[0,R,7,12].entries())for(let C of[-9,8])this.tone("sawtooth",M+24+E+G,e,D,x?.19:.085,n.pad,{det:C+O,cut:c?1300:900+a*900,att:D*.2,q:1.5})}if(a>.28||c||o||l){let R=[0,5,-5].includes(E)?3:4,D=[0,7,12,R+12,7,12,R,19][(t*3+d%2*2)%8];(c?h%2===0:(h*5+d)%8!==3)&&this.tone(c?"triangle":"square",M+36+E+D+(c?12:0),e+S,g*(c?3:1.2),c?.34:.13,n.arp,{cut:900+2600*a+(c?900:0),sweep:2,q:4})}}voice(t,e,i,n,r,a){let o=15/this.tempo,l=n*o,c=this.intensity,h=(d,u,f)=>this.one(this.S[d],i,r*f,a,{rate:2**((e-u)/12)});switch(t){case"supersaw":for(let d of[-16,-6,7,15])this.tone("sawtooth",e,i,l*1.1,r*.2,a,{det:d,cut:2600+c*3500,sweep:1.5,q:.8,att:.01});break;case"pluck":this.tone("sawtooth",e,i,o*1.5,r*.42,a,{cut:700+c*900,sweep:4.5,q:3});break;case"soft":this.tone("triangle",e,i,o*3,r*.5,a,{cut:2600});break;case"keys":this.tone("sine",e,i,o*5,r*.62,a,{cut:6e3}),this.tone("triangle",e+12,i,o*2,r*.2,a,{cut:5e3}),this.tone("sine",e+24,i,o,r*.12,a,{cut:9e3});break;case"chip":this.tone(this.thin,e,i,Math.min(l,o*1.5),r*.5,a,{cut:9e3,q:.3,att:.001});break;case"brass":for(let d of[-8,7])this.tone("sawtooth",e,i,l*.9,r*.36,a,{det:d,cut:1900,sweep:.5,q:1.4,att:.022});this.tone("square",e,i,l*.8,r*.1,a,{cut:1400,att:.02});break;case"organ":this.tone(this.organ,e,i,Math.min(l,o*2),r*.34,a,{cut:4200,q:.4});break;case"stab":for(let d of[-10,9])this.tone("sawtooth",e,i,o*1.4,r*.24,a,{det:d,cut:900,sweep:3,q:3});break;case"acid":this.tone("sawtooth",e,i,o*1.7,r*.42,a,{cut:260+c*700+420*(1+Math.sin(this.step*.11)),sweep:4.2,q:13});break;case"guitar":for(let d of[-5,4])this.tone("sawtooth",e,i,l*1.2,r*.5,this.amp,{det:d,cut:5200,q:.5});break;case"chug":h("chug",40,.5);break;case"oud":h("oud",57,.75);break;case"marimba":h("marimba",69,.85);break}}bassNote(t,e,i,n,r){let a=15/this.tempo,o=this.L.bass,l=n*a;if(t==="808"){let c=Hn(e),h=this.bassEnv.gain;for(let d of[this.sub,this.saw])d.frequency.cancelScheduledValues(i),d.frequency.setTargetAtTime(c,i,.012);h.cancelScheduledValues(i),h.setTargetAtTime(r,i,.004),h.setTargetAtTime(0,i+a*2.4,a*1.4);return}if(t==="saw")this.tone("sawtooth",e,i,a*1.1,r*.95,o,{cut:420+this.intensity*500,sweep:3,q:2}),this.tone("sine",e,i,a*1.2,r*.8,o);else if(t==="reese"){for(let c of[-18,17])this.tone("sawtooth",e+12,i,l,r*.5,o,{det:c,cut:360+this.intensity*300,q:1});this.tone("sine",e,i,l,r*1.1,o)}else t==="pulse"?this.tone("triangle",e,i,a*1.6,r*1.5,o,{cut:5e3}):t==="upright"?(this.tone("triangle",e,i,a*3.2,r*1.3,o,{cut:700,sweep:2.5}),this.tone("sine",e,i,a*3,r*.8,o)):t==="pick"?(this.tone("sawtooth",e,i,a*1.1,r*.9,o,{cut:900,sweep:2}),this.tone("sine",e,i,a*1.2,r*.6,o)):t==="round"?(this.tone("sine",e,i,a*2.6,r*1.5,o,{cut:900}),this.tone("triangle",e+12,i,a*1.2,r*.35,o,{cut:800})):t==="rumble"&&(this.tone("sine",e,i,a,r*1.2,o,{cut:300}),this.tone("sawtooth",e,i,a*.9,r*.4,o,{cut:240,q:2}))}playGenre(t,e){let{S:i,L:n,song:r}=this,a=this.intensity,o=this.od>.5||this.boss,l=this.style==="menu",c=this.style==="zen",h=t%16,d=Math.floor(t/16),u=15/this.tempo,f=e+(h%2?u*(r.swing||0):0),g=r.key,x=l||c?"A":this.secOf(d,Kv),p=x==="D";if(x==="U"){this.build(t,e,d%ds,h,u,r);return}let m=o&&r.drums.od?{...r.drums,...r.drums.od}:r.drums,_=C=>C&&C[h]!=="."?+C[h]/9:0,E=(C,V)=>{let X=1;for(;X<8&&C[(V+X)%32]===null;)X++;return X},M=d%4===3&&h>=12&&!l&&!c,T=p?0:_(m.k);if(T&&!(c&&h%8)&&(this.one(c||l?i.softkick:i.kick,f,.95*T,n.drums),h%4===0&&this.beats.push(f),T>.8)){let C=this.duck.gain;C.cancelScheduledValues(f),C.setValueAtTime(c?.8:.45,f),C.linearRampToValueAtTime(1,f+u*2.8)}h===0&&d%8===0&&(d||this.arrived)&&!c&&this.one(i.crash,f,l?.12:.32,n.drums);let w=p?0:_(m.s);M&&!p&&(w=Math.max(w,.4+(h-12)*.12)),w&&this.one(i[r.snare],f,w*(c?.35:.85),n.perc),(w=_(m.h)*(p?h%4===2?.7:0:1))&&this.one(i[r.hat||"hat"],f,w*.42*(.88+Math.random()*.24),n.perc,{pan:h%4===1?-.3:.2,rate:.96+Math.random()*.08}),(w=_(m.o))&&!p&&this.one(i.openhat,f,w*.3,n.perc,{rate:1.05}),(w=_(m.p))&&r.perc&&!p&&this.one(i[r.perc],f,w*.62,n.perc,{rate:[1,1.34,.89,1.12][(h*5+d)%4],pan:Math.sin(h*2.1)*.5}),r.perc2&&!p&&(w=_(r.perc2[1]))&&this.one(i[r.perc2[0]],f,w*.36,n.perc,{pan:.35});let[v,S]=r.chords[x==="C"?(d+2)%4:d%4],L=$v[S],R=t%32,D=x==="B"?r.hooks.B:x==="C"?this.hookC(r):r.hooks.A,O=p?h===0?0:null:r.bass[R];if(O!==null&&!(c&&h%4)&&this.bassNote(r.bassVoice,g+v+O,f,r.bassLen||E(r.bass,R),.6),h===0&&(r.pad||c||p))for(let[C,V]of L.entries())for(let X of[-9,8])this.tone("sawtooth",g+24+v+V,f,u*15,.14*(r.pad||.8)*(p?1.6:1),n.pad,{det:X+C,cut:1e3+a*1200,att:u*2.5,q:.9});if(r.comp&&!p&&(w=_(r.comp))&&!(c&&h%4))if(r.compVoice==="chug")this.voice("chug",g+12+v,f,1,w*(l?.5:1),n.pad);else for(let C of L.slice(0,3))this.voice(r.compVoice,g+24+v+C,f,1,w*.62,n.pad);let G=D[R];if(G!==null){let C=g+24+G+(r.key<33?12:0)+(p?12:0),V=E(D,R);if(p){this.voice("soft",C,f,V,.5*r.lead,n.bell),this.voice("soft",C,f+u*6,V,.16*r.lead,n.bell);return}if(this.voice(r.hookVoice,C,f,V,.62*r.lead,n.bell),r.hookVoice!=="guitar"&&this.voice(r.hookVoice,C,f+u*3,Math.min(V,2),.13*r.lead,n.bell),o||a>.7)for(let X of[-12,11])this.tone("sawtooth",C+12,f,u*Math.min(V,3),.11,n.lead,{det:X,cut:2600+a*2500,sweep:2,q:2})}if(r.arpVoice&&(a>(r.arpMin??.08)||c||l)&&!(c&&h%2)){let C=L[r.arp[t%r.arp.length]];this.voice(r.arpVoice,g+36+v+C,f,1,h%4===0?.85:.62,n.arp)}}build(t,e,i,n,r,a=null){let{S:o,L:l}=this,c=this.song.key,h=a?a.chords[0][0]:this.song.chords.A[0];if(i===ds-1&&n>=14)return;i===0&&n===0&&this.one(o.riser,e,.3,l.drums,{rate:.95*this.tempo/240}),n%(i<2?4:2)===0&&(this.one(o.kick,e,.8,l.drums),this.beats.push(e));let d=[4,2,1,1][i],u=i*16+n;if(n%d===0&&this.one(o[a?.snare||"snare"],e,.22+u/64*.6,l.perc,{rate:1+u/64*.25}),n%2===0&&this.tone("sawtooth",c+12+h,e,r*1.2,.2+i*.05,l.bass,{cut:300+u*30,q:3}),n===0)for(let f of[0,7,12])this.tone("sawtooth",c+24+h+f,e,r*15,.06,l.pad,{cut:600+i*900,att:r*6,q:2})}pulse(){let t=this.ctx.currentTime;for(;this.beats.length>1&&this.beats[1]<=t;)this.beats.shift();let e=this.beats[0];return e!==void 0&&e<=t?Math.exp(-(t-e)*7.5):0}};var fs=s=>1+(Math.random()*2-1)*s,Id={whoosh:["chipnoise",1.6,.55],glass:["chiphat",.8,.8],crunch:["chipnoise",.7,.9],riser:["chipnoise",2.2,.35],crash:["chipnoise",.5,.5],bell:["chiphat",1.4,.7]},Fr=class{constructor(t=null){this.vol={master:.8,music:.75,sfx:.85},t&&this.build(t)}init(){if(!this.ctx)try{this.build(new AudioContext({latencyHint:"interactive"}))}catch{return}this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume()}get ready(){return!!this.ctx}build(t){this.ctx=t,this.S=Td(t);let e=(a,o)=>{let l=t.createGain();return l.gain.value=a,l.connect(o),l},i=t.createDynamicsCompressor();i.threshold.value=-8,i.ratio.value=12,i.knee.value=6,i.attack.value=.002,i.release.value=.14,i.connect(t.destination),this.master=e(this.vol.master,i),this.musicBus=e(1,this.master),this.sfxBus=e(1,this.master);let n=t.createConvolver();n.buffer=Ad(t),n.connect(e(.5,this.master)),this.send=n,this.musicSend=e(1,n),this.sfxSend=e(.35,n),this.sfxBus.connect(this.sfxSend),this.music=new ol(t,this.S,this.musicBus,this.musicSend),this.eng=e(0,this.sfxBus),this.engF=t.createBiquadFilter(),this.engF.type="lowpass",this.engF.frequency.value=240,this.engF.connect(this.eng),this.engO=[0,7].map(a=>{let o=t.createOscillator();return o.type="sawtooth",o.detune.value=a*2,o.frequency.value=48,o.connect(this.engF),o.start(),o}),this.wind=e(0,this.sfxBus),this.windF=t.createBiquadFilter(),this.windF.type="bandpass",this.windF.Q.value=.7,this.windF.frequency.value=700,this.windF.connect(this.wind);let r=t.createBufferSource();r.buffer=this.S.noise,r.loop=!0,r.connect(this.windF),r.start(),this.last={},this.setVolumes(this.vol)}setVolumes(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master**1.5,e,.03);for(let i of[this.musicBus,this.musicSend])i.gain.setTargetAtTime(this.vol.music**1.5*.8,e,.03);this.sfxBus.gain.setTargetAtTime(this.vol.sfx**1.5,e,.03)}suspend(t){this.paused=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}hit(t,e,{rate:i=1,pan:n=0,when:r=0,cut:a=0}={}){if(!this.ctx)return;let o=this.ctx,l=o.createBufferSource(),c=o.createGain(),h=o.createStereoPanner();if(this.retro&&Id[t]){let[d,u,f]=Id[t];t=d,i*=u,e*=f}if(l.buffer=this.S[t],l.playbackRate.value=i,c.gain.value=e,h.pan.value=n,a){let d=o.createBiquadFilter();d.type="lowpass",d.frequency.value=a,l.connect(d),d.connect(c)}else l.connect(c);c.connect(h),h.connect(this.sfxBus),l.start(o.currentTime+r)}note(t,e,i,{type:n="sine",when:r=0,pan:a=0,to:o=null,det:l=0}={}){if(!this.ctx)return;e*=2,this.retro&&(n=n==="sawtooth"?"square":n==="sine"?"triangle":n,l=0,n==="square"&&(e*=.45));let c=this.ctx,h=c.currentTime+r,d=c.createOscillator(),u=c.createGain(),f=c.createStereoPanner();if(d.type=n,d.detune.value=l,d.frequency.setValueAtTime(Hn(t),h),o!==null&&this.retro){let g=Math.max(2,Math.round(i*30));for(let x=1;x<=g;x++)d.frequency.setValueAtTime(Hn(t+(o-t)*x/g),h+i*x/g)}else o!==null&&d.frequency.exponentialRampToValueAtTime(Hn(o),h+i);u.gain.setValueAtTime(0,h),u.gain.linearRampToValueAtTime(e,h+.004),u.gain.exponentialRampToValueAtTime(6e-4,h+i),f.pan.value=a,d.connect(u),u.connect(f),f.connect(this.sfxBus),d.start(h),d.stop(h+i+.02)}limit(t,e){let i=performance.now();return i-(this.last[t]||0)<e?!0:(this.last[t]=i,!1)}get penta(){return this.music?.scale||[0,3,5,7,10]}get root(){return(this.music?.key||30)+48}duckMusic(t,e,i=.25){let n=this.music.out.gain,r=this.ctx.currentTime;n.cancelScheduledValues(r),n.setTargetAtTime(t,r,.015),n.setTargetAtTime(1,r+e,i)}orb(t,e,i){if(e){[0,7,12,19,24].forEach((o,l)=>this.note(this.root+o,.15,.5,{type:"triangle",when:l*.045,pan:i*.5})),this.hit("glass",.16,{rate:1.3});return}if(this.limit("orb",34))return;let n=t-1,r=n<15?n:10+[0,2,1,3,4,2][n%6],a=this.penta[r%5]+12*Math.floor(r/5);this.note(this.root+a,.2,.22,{pan:i}),this.note(this.root+a+12,.07,.11,{type:"triangle",pan:i}),this.note(this.root+a+24,.02,.05,{type:"square",pan:i})}near(t,e){this.hit("whoosh",.62,{rate:1.15*fs(.08)+t*.05,pan:e*.75}),this.note(this.root+12+this.penta[Math.min(4,t-1)],.13,.28,{type:"triangle",when:.03,pan:e*.3}),this.note(this.root+(t>1?24:19)+(t>1?this.penta[Math.min(4,t-1)]:0),.09,.32,{type:"triangle",when:.085,pan:e*.3})}mult(t,e){if(!t){this.note(this.root-5,.1,.3,{type:"triangle",to:this.root-12});return}let i=this.penta;[0,i[1],i[3],i[4],12,12+i[1],12+i[3]].slice(0,2+Math.min(5,e-1)).forEach((r,a)=>{this.note(this.root+r,.1,.45,{type:"sawtooth",when:a*.035,det:-6}),this.note(this.root+r,.1,.45,{type:"triangle",when:a*.035})}),this.hit("clap",.25,{rate:1.2})}overdrive(){this.hit("impact",1.15),this.hit("crash",.4,{rate:.8}),this.note(62,.24,1,{type:"sine",to:24});for(let[t,e]of[0,7,12,19,24].entries())for(let i of[-14,12])this.note(this.root-12+e,.075,1.1,{type:"sawtooth",det:i,when:t*.012,pan:i/20});this.duckMusic(.12,.16,.05)}odend(){this.note(this.root+12,.14,.6,{type:"sawtooth",to:this.root-24}),this.hit("whoosh",.5,{rate:.55})}ready_(){[0,7,12].forEach((t,e)=>this.note(this.root+12+t,.15,.4,{type:"square",when:e*.07})),this.hit("riser",.28,{rate:2})}smash(t,e){this.limit("smash",40)||(this.hit("crunch",.75,{rate:fs(.12),pan:e}),this.hit("glass",.4,{rate:fs(.2),pan:e}),this.note(this.root-24+this.penta[t%5],.22,.2,{type:"triangle"}))}warn(t,e){if(!this.limit("warn",110))if(t==="mover")this.note(this.root+18,.12,.07,{type:"square",pan:e}),this.note(this.root+24,.12,.07,{type:"square",pan:e,when:.09});else if(t==="popup")for(let i of[0,.07,.14])this.note(this.root-11,.15,.05,{type:"square",pan:e,when:i});else this.note(this.root,.1,.24,{type:"sawtooth",to:this.root+13,pan:e})}jump(){this.hit("whoosh",.24,{rate:1.9*fs(.06)}),this.note(this.root-12,.09,.16,{type:"triangle",to:this.root})}pad(){this.hit("whoosh",.5,{rate:1.6}),[0,7,12].forEach((t,e)=>this.note(this.root+12+t,.09,.14,{type:"square",when:e*.035}))}bossIn(){this.hit("impact",1);for(let t=0;t<4;t++)this.note(this.root+(t%2?6:0),.12,.3,{type:"square",when:t*.32,to:this.root+(t%2?0:6)});this.note(this.root-24,.2,1.4,{type:"sawtooth",to:this.root-12})}strike(){this.hit("crunch",.8,{rate:1.3}),this.hit("impact",.6,{rate:1.4}),this.note(this.root+24,.12,.25,{type:"square",to:this.root+12})}bossDown(){this.hit("impact",1.3,{rate:.6}),this.hit("crash",.7,{rate:.6}),this.hit("crunch",1,{rate:.5,when:.1}),this.best()}land(){this.hit("softkick",.35,{rate:1.5})}slide(){this.hit("whoosh",.34,{rate:.95*fs(.06),cut:2600})}lane(t){this.limit("lane",60)||this.hit("whoosh",.13,{rate:2.3*fs(.08),pan:t*.35})}scrape(t){this.hit("crunch",.3,{rate:1.7*fs(.1),pan:t})}collide(){this.hit("impact",.85,{rate:1.25}),this.hit("crunch",.85,{rate:.75}),this.hit("glass",.4,{rate:.7}),this.duckMusic(.2,.35,.3)}death(){this.hit("impact",1.3,{rate:.8}),this.hit("crunch",1,{rate:.5}),this.hit("glass",.6,{rate:.5,when:.05}),this.note(50,.2,1.4,{type:"sawtooth",to:22}),this.music.stop(.9)}ghost(){this.note(this.root-12,.07,.4,{type:"sine",to:this.root-17})}shield(){[0,5,12].forEach((t,e)=>this.note(this.root+t,.1,.4,{when:e*.06,type:"triangle"}))}perfect(){let t=this.penta;[12,12+t[1],12+t[3],24,24+t[1]].forEach((e,i)=>this.note(this.root+e,.1,.5,{type:"triangle",when:i*.05,pan:(i-2)*.25})),this.hit("crash",.14,{rate:1.5})}approach(){this.hit("riser",.5,{rate:1.15}),this.note(this.root-12,.05,.9,{type:"sawtooth",to:this.root+7})}portal(){this.hit("impact",.9),this.hit("whoosh",.8,{rate:.6}),this.hit("glass",.2,{rate:1.5}),this.note(80,.1,.5,{to:36})}sector(){this.hit("impact",.6,{rate:1.1}),this.hit("riser",.3,{rate:1.6}),[0,12,19].forEach(t=>this.note(this.root+t,.09,.9,{type:"sawtooth"}))}best(){[0,7,12,16,19,24,28,31].forEach((t,e)=>this.note(this.root+t,.11,.8,{type:"triangle",when:e*.06,pan:Math.sin(e)*.5})),this.hit("crash",.35)}tick(t){this.note(this.root+(t?12:24),.12,.12,{type:"square"})}unlock(){[0,4,7,12,16].forEach((t,e)=>this.note(this.root+12+t,.09,.6,{type:"triangle",when:e*.07}))}hover(){this.limit("hover",35)||this.note(this.root+12,.035,.05,{type:"triangle"})}click(){this.hit("bell",.16,{rate:1.5}),this.hit("softkick",.3,{rate:1.8})}back(){this.hit("bell",.12,{rate:1})}launch(){this.hit("impact",.8),this.hit("whoosh",.7,{rate:.7}),this.hit("crash",.3)}update({running:t,speed:e,od:i,intensity:n}){if(!this.ctx)return;this.music.set(n,i,e),this.music.tick();let r=this.ctx.currentTime,a=t?1:0;this.eng.gain.setTargetAtTime(a*(.05+i*.03),r,.1),this.engF.frequency.setTargetAtTime(170+e*340+i*600,r,.1);for(let o of this.engO)o.frequency.setTargetAtTime(40+e*42+i*26,r,.1);this.wind.gain.setTargetAtTime(a*(.012+e*.05+i*.05),r,.12),this.windF.frequency.setTargetAtTime(500+e*1500+i*1400,r,.12)}};var zt=s=>Math.floor(s).toLocaleString("en-US"),Ld=20,ll=class{constructor(t){t.innerHTML=`
      <div class="h-tl"><div class="lab">SCORE</div><div class="h-score" data-h="score">0</div>
        <div class="h-best"><i data-h="bestbar"></i></div><div class="h-bestt" data-h="best"></div></div>
      <div class="h-tr"><div class="lab" data-h="sector">WORLD 1</div><div class="h-dist"><b data-h="dist">0</b><span>M</span></div></div>
      <div class="h-time" data-h="time"></div>
      <div class="h-bl"><div class="h-speed"><b data-h="speed">0</b><span>KM/H</span></div><div class="h-sbar"><i data-h="sbar"></i></div></div>
      <div class="h-br" data-h="cbox"><div class="h-mult" data-h="mult">x1</div><div class="h-combo"><b data-h="combo">0</b> COMBO</div>
        <div class="h-cbar"><i data-h="cbar"></i></div><div class="h-nbar"><i data-h="nbar"></i></div></div>
      <div class="h-od" data-h="od"><div class="h-odl"><span data-h="odl">OVERDRIVE</span><span class="h-shield" data-h="shield"></span></div>
        <div class="h-segs">${"<i></i>".repeat(Ld)}</div></div>
      <div class="h-gate" data-h="gate"><div></div><div></div></div><div class="h-hint" data-h="hint"></div><div class="h-banner" data-h="banner"></div><div class="h-bossbar" data-h="bossbar"><b data-h="bossname"></b><i><s data-h="bosshp"></s></i></div><div class="h-pops" data-h="pops"></div><div class="h-toasts" data-h="toasts"></div><div class="h-frame"></div>`,this.root=t,this.e={},this.c={},t.querySelectorAll("[data-h]").forEach(e=>{this.e[e.dataset.h]=e}),this.segs=[...t.querySelectorAll(".h-segs i")],this.shown=0}txt(t,e){this.c[t]!==e&&(this.c[t]=e,this.e[t].textContent=e)}bar(t,e){e=Math.round(Math.max(0,Math.min(1,e))*400)/400,this.c["b"+t]!==e&&(this.c["b"+t]=e,this.e[t].style.transform=`scaleX(${e})`)}cls(t,e,i){let n=e+(t.dataset.h||"root");this.c[n]!==i&&(this.c[n]=i,t.classList.toggle(e,i))}reset(t,e){this.best=e,this.shown=0,this.e.pops.innerHTML="",this.e.banner.className="h-banner",this.e.banner.innerHTML="",this.hint(null),this.gate(null),this.e.time.style.display=t.mode.limit?"":"none",this.txt("best",e?`BEST ${zt(e)}`:"SET A RECORD"),this.cls(this.root,"zen",!!t.mode.zen),this.cls(this.root,"record",!1)}update(t,e){this.shown+=(t.score-this.shown)*(1-Math.exp(-e*14)),t.score-this.shown<2&&(this.shown=t.score);{let c=String(Math.floor(this.shown)),h=Math.max(0,8-c.length);this.c.score!==c&&(this.c.score=c,this.e.score.innerHTML=`<i>${"0".repeat(h)}</i>${c}`)}this.bar("bestbar",this.best?t.score/this.best:1);{let c=t.boss;if(this.cls(this.e.bossbar,"on",!!c&&!c.down),c){this.txt("bossname",`${c.name}   ${c.hp} HITS LEFT`);let h=`${c.hp/c.max*100}%`;this.c.bw!==h&&(this.c.bw=h,this.e.bosshp.style.width=h)}}this.txt("dist",zt(t.dist)),this.txt("sector",t.mode.length?`${be[t.world].name}  ${Math.min(99,Math.floor(t.dist/t.mode.length*100))}%`:be[t.world].name),this.txt("speed",String(Math.round(Yn(t.speed)/3)*3)),this.bar("sbar",(Yn(t.speed)-250)/1100),this.txt("mult",`x${t.multTotal}`),this.txt("combo",String(t.combo));let i=t.mult,n=qn[i-1],r=qn[i];this.bar("nbar",r?(t.combo-n)/(r-n):1),this.bar("cbar",t.od>0?1:t.combo?t.comboT/Zs:0),this.cls(this.e.cbox,"off",t.combo===0),this.cls(this.e.cbox,"low",t.combo>0&&t.od<=0&&t.comboT<1.3),this.c.tier!==i&&(this.c.tier=i,this.e.cbox.style.setProperty("--t",(i-1)/7));let a=t.od>0,o=a?t.od/Ai.time:t.energy/100,l=Math.ceil(o*Ld-.001);this.c.seg!==l&&(this.c.seg=l,this.segs.forEach((c,h)=>c.classList.toggle("on",h<l))),this.cls(this.root,"od",a),this.cls(this.e.od,"ready",!a&&t.energy>=100),this.cls(this.e.od,"ending",a&&t.od<1.5),this.txt("odl",a?`OVERDRIVE ${t.od.toFixed(1)}`:t.energy>=100?"PRESS E":"OVERDRIVE"),this.txt("shield",t.mode.shield?t.shield?"SHIELD UP":t.mode.regen?`SHIELD ${Math.floor(t.shieldT/t.mode.regen*100)}%`:"SHIELD LOST":""),this.cls(this.e.shield,"down",!!t.mode.shield&&!t.shield),t.mode.limit&&(this.txt("time",t.timeLeft.toFixed(t.timeLeft<10?1:0)),this.cls(this.e.time,"low",t.timeLeft<10))}bump(t){let e=this.e[t];e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}pop(t,e,i,n,r=""){let a=this.e.pops;for(;a.childElementCount>5;)a.firstChild.remove();let o=document.createElement("div");o.className=`pop ${r}`,o.style.left=`${i}px`,o.style.top=`${n}px`,o.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,o.addEventListener("animationend",()=>o.remove()),a.append(o)}gate(t,e){let i=this.e.gate,n=t?t[0].id+t[1].id:"";this.c.gate!==n&&(this.c.gate=n,t&&t.forEach((r,a)=>{i.children[a].style.setProperty("--c",r.tint),i.children[a].innerHTML=`<b>${r.name}</b><span>${r.genre}</span>`}),i.classList.toggle("show",!!t)),t&&this.c.gside!==e&&(this.c.gside=e,i.children[0].classList.toggle("on",e===0),i.children[1].classList.toggle("on",e===1))}struck(){let t=this.e.bossbar;t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit")}bannerOn(){return performance.now()<this.bannerT}banner(t,e,i="",n=""){this.bannerT=performance.now()+1050;let r=this.e.banner;r.style.setProperty("--c",n||"#fff"),r.className="h-banner",r.offsetWidth,r.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,r.className=`h-banner show ${i}`}toast(t,e){let i=document.createElement("div");i.className="toast",i.innerHTML=`<b>${t}</b><span>${e}</span>`,i.addEventListener("animationend",()=>i.remove());let n=this.e.toasts;for(;n.childElementCount>2;)n.firstChild.remove();n.append(i)}hint(t){let e=t?t.key+t.text:"";this.c.hint!==e&&(this.c.hint=e,this.e.hint.innerHTML=t?`${t.key.split(" ").map(i=>`<kbd>${i}</kbd>`).join("")}<span>${t.text}</span>`:"",this.e.hint.classList.toggle("show",!!t))}};var Qv=[...pl,"levels"],tx={O:"M19 7H53V60L41 73H7V20Z",V:"M5 0L30 71L55 0",E:"M56 7H7V73H56M9 40H46",R:"M7 80V7H42L53 18V35L44 45H9M33 45L54 80",D:"M7 7H39L53 21V59L39 73H7Z",I:"M7 0V80"};function ex(){let s=0,t="";return[..."OVERDRIVE"].forEach((e,i)=>{let n=e==="I"?14:60;t+=`<path d="${tx[e]}" transform="translate(${s} 0)" stroke="url(#${i<4?"lg1":"lg2"})"/>`,s+=n+13}),`<svg class="logo" viewBox="-70 -6 690 92" role="img" aria-label="OVERDRIVE"><defs>
    <linearGradient id="lg1" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#7defff"/></linearGradient>
    <linearGradient id="lg2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset="0" stop-color="#ff8fcf"/><stop offset=".5" stop-color="#ff2f9a"/><stop offset="1" stop-color="#8a3dff"/></linearGradient>
    <mask id="cut" maskUnits="userSpaceOnUse" x="-80" y="-10" width="760" height="110"><rect x="-80" y="-10" width="760" height="110" fill="#fff"/><g fill="#000"><rect class="slit" x="-80" y="52" width="760" height="3.4"/><rect x="-80" y="61" width="760" height="2.2"/></g></mask></defs>
    <g transform="skewX(-14)" mask="url(#cut)"><g fill="none" stroke-width="14" stroke-linejoin="miter">${t}</g></g>
    <g transform="skewX(-14)" class="dash"><rect x="-52" y="18" width="46" height="5" fill="#19e3ff"/><rect x="-30" y="32" width="26" height="5" fill="#fff"/><rect x="-62" y="67" width="54" height="5" fill="#ff2f9a"/></g></svg>`}var ix=[["GRAPHICS",[["quality","Quality","pick",Object.keys(Or).map(s=>[s,Or[s].name])],["dynamic","Adaptive resolution","bool"],["bloom","Bloom",0,1],["blur","Motion blur",0,1],["fov","Field of view",55,95],["fullscreen","Fullscreen","bool"],["fps","Show frame rate","bool"]]],["COMFORT",[["shake","Camera shake",0,1],["flash","Screen flashes",0,1]]],["RETRO",[["crt","CRT scanlines","bool"],["retro","Chiptune sound effects","bool"]]],["AUDIO",[["master","Master",0,1],["music","Music",0,1],["sfx","Effects",0,1]]],["CONTROLS",[["mouse","Mouse steering","bool"],["sens","Mouse sensitivity",.4,2],["rumble","Controller vibration","bool"]]]],nx=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,sx=s=>s>=3600?`${(s/3600).toFixed(1)} h`:`${Math.floor(s/60)} min`,cl=class{constructor(t,e){this.root=t,this.api=e,this.screen=null,this.cat="env",this.stab="records",t.addEventListener("click",i=>{let n=i.target.closest("[data-act]");n&&this.act(n.dataset.act,n.dataset.v,n)}),t.addEventListener("mouseover",i=>{let n=i.target.closest(".nav");n&&n!==this.sel&&this.select(n)}),t.addEventListener("input",i=>{i.target.dataset.set&&this.slider(i.target)})}get d(){return this.api.save.data}show(t,e){this.screen=t,this.data=e,this.root.dataset.screen=t||"",this.root.innerHTML=t?`<div class="screen s-${t}">${this[t](e)}</div>`:"",this.sel=null;let i=this.root.querySelector(".nav.first")||this.root.querySelector(".nav");i&&(this.select(i,!0),i.scrollIntoView({block:"nearest"}))}refresh(t){let e=this.sel?.dataset,i=this.root.querySelector(".scroll")?.scrollTop;this.show(this.screen,this.data),this.root.firstChild?.classList.add("still");let n=this.root.querySelector(".scroll");if(n&&i&&(n.scrollTop=i),e&&t!==!1){let r=[...this.root.querySelectorAll(".nav")].find(a=>a.dataset.act===e.act&&a.dataset.v===e.v&&a.dataset.set===e.set);r&&this.select(r,!0)}}select(t,e){this.sel&&this.sel.classList.remove("sel"),this.sel=t,t.classList.add("sel"),e||this.api.audio.hover()}key(t){if(!this.screen)return!1;let e={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]}[t];if(e&&this.sel){if(e[0]&&this.sel.matches("input")){let l=this.sel;return l.value=+l.value+e[0]*(l.max-l.min)*.05,this.slider(l),!0}let i=this.sel.getBoundingClientRect(),n=i.x+i.width/2,r=i.y+i.height/2,a=null,o=1e9;for(let l of this.root.querySelectorAll(".nav")){if(l===this.sel)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-n,d=c.y+c.height/2-r,u=h*e[0]+d*e[1],f=Math.abs(h*e[1])+Math.abs(d*e[0]);u>4&&u+f*(e[0]?4:.6)<o&&(!e[0]||f<40)&&(o=u+f*(e[0]?4:.6),a=l)}return a&&(this.select(a),a.scrollIntoView({block:"nearest"})),!0}return(t==="Enter"||t==="Space"||t==="NumpadEnter")&&this.sel?(this.screen==="over"&&performance.now()-this.shownAt<200||this.sel.matches("input")||this.sel.click(),!0):!1}act(t,e,i){let n=this.api,r=n.audio;if(t!=="play"&&t!=="resume"&&t!=="restart"&&(t==="back"||t==="menu"?r.back():r.click()),t==="mode"){if(this.d.mode===e){n.play();return}this.d.mode=e,n.save.write(),this.refresh()}else if(t==="cat")this.cat=e,n.prog.markSeen(e),n.save.write(),this.refresh(),n.preview(e);else if(t==="equip")n.prog.has(this.cat,e)?(this.d.equipped[this.cat]=e,n.save.write(),n.equip(this.cat),this.refresh()):(i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny"));else if(t==="diff")this.d.levelDiff=e,n.save.write(),this.refresh();else if(t==="deny"||t==="buy"&&!n.buy(e))i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny");else if(t!=="buy")if(t==="stab")this.stab=e,this.refresh();else if(t==="toggle")this.d.settings[e]=!this.d.settings[e],n.settings(e),this.refresh();else if(t==="pick"){let[a,o]=e.split(":");this.d.settings[a]=o,n.settings(a),this.refresh()}else t==="wipe"?i.dataset.arm?(n.save.reset(),n.equip(),this.refresh()):(i.dataset.arm=1,i.textContent="PRESS AGAIN TO ERASE EVERYTHING"):n[t]?.(e)}slider(t){let e=t.dataset.set;this.d.settings[e]=+t.value,t.style.setProperty("--p",(t.value-t.min)/(t.max-t.min)),t.nextElementSibling.textContent=this.val(e,+t.value),this.api.settings(e)}val(t,e){return t==="fov"?`${Math.round(e)}\xB0`:`${Math.round(e*100)}%`}menu(){let{prog:t}=this.api,e=this.d.mode,i=t.bestFor(e),n=this.api.dailyInfo(),r=t.newCount,a=t.next({...this.d.totals,dist:0,score:0,time:0,near:0,perfect:0,overdrives:0,orbs:0,cleanDist:0,mode:""}),o=e==="levels",l=o?"Twelve fixed courses, one per world. Easy, Medium or Hard, three stars each.":e==="daily"?`Today: <em>${n.name}</em>. ${n.desc}.`:Zi[e].tag,c={classic:"CLASSIC",time:"TIME ATTACK",zen:"ZEN",daily:"DAILY",levels:"LEVELS"};return`<div class="col"><div class="brand">${ex()}</div>
      <button class="nav first play" data-act="play"><b>PLAY</b><span>${o?"LEVELS":Zi[e].name}</span></button>
      <div class="modes">${Qv.map(h=>`<button class="nav mode ${h===e?"on":""}" data-act="mode" data-v="${h}">${c[h]}</button>`).join("")}</div>
      <div class="mtag">${l}<br><span>${o?`${t.levelsDone()} of ${Ie.length} finished, ${t.starCount()} of ${Ie.length*9} stars`:i.score?`${e==="daily"?"Best today":"Your best"} <b>${zt(i.score)}</b> at ${zt(i.dist)} m`:"No score yet. Set the first one."}</span></div>
      <nav class="links"><button class="nav" data-act="garage">GARAGE${r?`<i>${r} NEW</i>`:""}</button><button class="nav" data-act="upgrades">UPGRADES<i class="fx">${zt(this.d.flux||0)} FLUX</i></button><button class="nav" data-act="stats">STATISTICS</button><button class="nav" data-act="settingsOpen">SETTINGS</button><button class="nav" data-act="quit">QUIT</button></nav></div>
      <div class="keys"><span><kbd>A</kbd><kbd>D</kbd> move</span><span><kbd>SPACE</kbd> jump</span><span><kbd>SHIFT</kbd> or <kbd>S</kbd> slide</span><span><kbd>E</kbd> OVERDRIVE</span><span>Controllers work too</span></div>
      ${a?`<div class="target"><div class="lab">NEXT TARGET</div><b>${a.a.name}</b><span>${a.a.desc}${this.reward(a.a)}</span></div>`:""}`}reward(t){return t.reward?`<em>Unlocks ${Ri[t.reward[0]].items[t.reward[1]][0]} ${Ri[t.reward[0]].name.toLowerCase()}</em>`:""}garage(){let{prog:t}=this.api,e=this.cat,i=this.d.equipped[e];return`<div class="col wide"><h1>GARAGE</h1>
      <div class="tabs">${Object.entries(Ri).map(([n,r])=>{let a=Object.keys(r.items).some(o=>t.isNew(n,o));return`<button class="nav tab ${n===e?"on":""}" data-act="cat" data-v="${n}">${r.name}${a?"<i></i>":""}</button>`}).join("")}</div>
      <div class="items ${e==="env"?"many":""}">${Object.entries(Ri[e].items).map(([n,[r,a]])=>{let o=t.has(e,n),l=js(e,n);return`<button class="nav item ${n===i?"on first":""} ${o?"":"locked"}" data-act="equip" data-v="${n}"><b>${r}</b><span>${o?a:l?`Locked: ${l.desc.toLowerCase()}`:"Locked: reach it through a portal"}</span><u>${n===i?"EQUIPPED":o?"EQUIP":"LOCKED"}</u></button>`}).join("")}</div>
      ${e==="env"?`<p class="note">Runs start here; portals take you onward. Now playing: ${Pd[i]} (${be[i].genre.toLowerCase()})</p>`:""}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}stats(){let t=this.d.totals,e=this.stab==="records",i=Kn.filter(a=>this.d.ach[a.id]).length,n=(a,o)=>`<div><dt>${a}</dt><dd>${o}</dd></div>`,r=e?`<table><thead><tr><th>MODE</th><th>SCORE</th><th>DISTANCE</th><th>COMBO</th><th>TOP SPEED</th></tr></thead><tbody>${pl.map(a=>{let o=this.d.best[a];return`<tr><th>${Zi[a].name}</th>${o?`<td>${zt(o.score)}</td><td>${zt(o.dist)} m</td><td>${zt(o.combo)}</td><td>${zt(o.speed)} km/h</td>`:'<td colspan="4" class="dim">Not raced yet</td>'}</tr>`}).join("")}</tbody></table>
      <dl>${n("Runs",zt(t.runs))}${n("Time raced",sx(t.time))}${n("Distance",`${(t.dist/1e3).toFixed(1)} km`)}${n("Energy collected",zt(t.orbs))}${n("Prisms",zt(t.prisms))}${n("Near misses",zt(t.near))}${n("Perfect sequences",zt(t.perfect))}${n("OVERDRIVES",zt(t.overdrives))}${n("Hazards smashed",zt(t.smashes))}${n("Best smash chain",zt(t.bestSmash))}${n("Highest combo",zt(t.maxCombo))}${n("Daily courses",zt(Object.keys(this.d.daily).length))}</dl>`:`<div class="ach">${Kn.map(a=>`<div class="${this.d.ach[a.id]?"got":""}"><b>${a.name}</b><span>${a.desc}${this.reward(a)}</span></div>`).join("")}</div>`;return`<div class="col xwide"><h1>STATISTICS</h1><div class="tabs"><button class="nav tab ${e?"on first":""}" data-act="stab" data-v="records">RECORDS</button><button class="nav tab ${e?"":"on first"}" data-act="stab" data-v="ach">ACHIEVEMENTS ${i}/${Kn.length}</button></div>
      <div class="scroll">${r}</div><button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}settings(){let t=this.d.settings;return`<div class="col xwide"><h1>SETTINGS</h1><div class="scroll sets">${ix.map(([e,i])=>`<section><h2>${e}</h2>${i.map(([n,r,a,o])=>`<div class="set"><label>${r}</label>${a==="bool"?`<button class="nav tog ${t[n]?"on":""}" data-act="toggle" data-v="${n}" role="switch" aria-checked="${!!t[n]}">${t[n]?"ON":"OFF"}</button>`:a==="pick"?`<div class="picks">${o.map(([l,c])=>`<button class="nav pick ${t[n]===l?"on":""}" data-act="pick" data-v="${n}:${l}">${c}</button>`).join("")}</div>`:`<input class="nav" type="range" tabindex="-1" aria-label="${r}" data-set="${n}" min="${a}" max="${o}" step="0.01" value="${t[n]}" style="--p:${(t[n]-a)/(o-a)}"><output>${this.val(n,t[n])}</output>`}</div>`).join("")}</section>`).join("")}
      <section><h2>DATA</h2><div class="set"><label>Scores, unlocks and statistics</label><button class="nav pick" data-act="wipe">ERASE PROGRESS</button></div></section></div>
      <button class="nav back first" data-act="back">BACK<kbd>ESC</kbd></button></div>`}pause(){return`<div class="center"><h1>PAUSED</h1><button class="nav first big" data-act="resume">RESUME</button><button class="nav big" data-act="restart">RESTART<kbd>R</kbd></button><button class="nav big" data-act="settingsOpen">SETTINGS</button>${this.data?.zen?'<button class="nav big" data-act="finish">FINISH RUN</button>':""}<button class="nav big" data-act="menu">MAIN MENU</button></div>`}levels(){let{prog:t}=this.api,e=this.d.levelDiff||"medium",i=Ie.map((r,a)=>({...r,i:a,open:t.levelOpen(a),r:this.d.levels[a]?.[e]})),n=this.lastLevel??Math.max(0,...i.filter(r=>r.open).map(r=>r.i));return`<div class="col xwide"><h1>LEVELS</h1>
      <div class="tabs">${$n.map(r=>`<button class="nav tab ${r===e?"on":""}" data-act="diff" data-v="${r}">${Xn[r].name}</button>`).join("")}<span class="startot">${t.starCount()} / ${Ie.length*9} <s>&#9733;</s></span></div>
      <p class="note">${Xn[e].tag} Stars: finish, collect 70% of the energy, take no hits.</p>
      <div class="scroll lvscroll">${[0,12].map(r=>`<h2 class="circ">CIRCUIT ${r?"II":"I"}</h2><div class="levels">${i.slice(r,r+12).map(a=>{let o=be[a.world],l=a.r?.stars||[0,0,0];return`<button class="nav lvl ${a.open?"":"locked"} ${a.i===n?"first":""}" data-act="${a.open?"playLevel":"deny"}" data-v="${a.i}" style="--c:${o.tint}"><em>${a.i+1}</em><b>${a.name}</b><span>${a.open?`${o.name}  /  ${o.genre}`:"Finish the previous level"}</span><i>${l.map(c=>`<s class="${c?"on":""}">&#9733;</s>`).join("")}</i><u>${a.r?.score?zt(a.r.score):`${zt(a.len)} m`}</u></button>`}).join("")}</div>`).join("")}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}upgrades(){let t=this.d,e=t.flux||0;return`<div class="col wide"><h1>UPGRADES</h1><div class="flux">FLUX <b>${zt(e)}</b></div>
      <div class="items ups">${fh.map((i,n)=>{let r=t.up[i.id]|0,a=r>=5,o=zr[r];return`<button class="nav item ${n?"":"first"} ${a?"on":e<o?"locked":""}" data-act="buy" data-v="${i.id}"><b>${i.name}</b><span>${a?i.show(r):`${i.show(r)}  >  ${i.show(r+1)}`}</span><i>${[0,1,2,3,4].map(l=>`<s class="${l<r?"on":""}"></s>`).join("")}</i><u>${a?"MAX":`${zt(o)} FLUX`}</u></button>`}).join("")}</div>
      <p class="note">Every run earns FLUX; new level stars earn a bonus. Upgrades apply everywhere except the Daily Challenge, which stays the same for everyone.</p>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}over({run:t,res:e,unlocked:i,next:n,cause:r,flux:a=0,level:o=null}){let l=(x,p)=>`<div><dt>${x}</dt><dd>${p}</dd></div>`,c=e.previous-t.score,h=o?.got[0],d=o&&!h?`<div class="miss">${zt(t.dist)} of ${zt(Ie[o.i].len)} m</div>`:e.isBest?'<div class="pb">NEW PERSONAL BEST</div>':`<div class="miss">${c>0?`${zt(c)} short of your best`:"Matched your best"}</div>`,u=o?`LEVEL ${o.i+1} ${Ie[o.i].name}  /  ${Xn[o.diff].name}`:Zi[t.mode].name,f=o?`<div class="stars">${["FINISH","70% ENERGY","NO HITS"].map((x,p)=>`<div class="${o.got[p]?"on":""}" style="--i:${p}"><s>&#9733;</s><span>${x}</span></div>`).join("")}</div>`:"",g=o?`${o.next!==null?`<button class="nav first play" data-act="nextLevel"><b>NEXT LEVEL</b><span>${Ie[o.next].name}</span></button><div class="row"><button class="nav" data-act="restart">RETRY</button>`:'<button class="nav first play" data-act="restart"><b>RETRY</b><span>R</span></button><div class="row">'}<button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="menu">MAIN MENU</button></div>`:'<button class="nav first play" data-act="restart"><b>RACE AGAIN</b><span>SPACE</span></button><div class="row"><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="upgrades">UPGRADES</button><button class="nav" data-act="menu">MAIN MENU</button></div>';return`<div class="center over ${e.isBest?"isbest":""}"><div class="lab">${r} / ${u}</div><div class="final" data-n="${t.score}">0</div>${d}
      <dl>${l("Distance",`${zt(t.dist)} m`)}${l("Max speed",`${zt(t.maxSpeed)} km/h`)}${l("Highest combo",zt(t.maxCombo))}${l("Near misses",t.near)}${l("Perfects",t.perfect)}${l("Time",nx(t.time))}</dl>
      ${f}<div class="fluxwin">+${zt(a)} FLUX</div>
      ${o?"":`<div class="route">${t.route.slice(-6).map(x=>`<span style="--c:${be[x].tint}">${be[x].name}</span>`).join("")}</div>`}
      ${i.length?`<div class="earned"><div class="lab">REWARDS EARNED</div>${i.map((x,p)=>`<div style="--i:${p}"><b>${x.name}</b><span>${x.desc}${this.reward(x)}</span></div>`).join("")}</div>`:""}
      ${n&&!o?`<div class="nexts"><span>Next: <b>${n.a.name}</b> ${n.a.desc}</span><i><u style="width:${Math.round(n.pct*100)}%"></u></i></div>`:""}
      ${g}</div>`}animateOver(){this.shownAt=performance.now();let t=this.root.querySelector(".final"),e=+t.dataset.n,i=performance.now(),n=()=>{if(!t.isConnected)return;let r=Math.min(1,(performance.now()-i)/380),a=1-(1-r)**4;t.textContent=zt(e*a),r<1&&requestAnimationFrame(n)};n(),setTimeout(()=>{t.isConnected&&(t.textContent=zt(e))},450)}bye(){return'<div class="center"><h1>SEE YOU OUT THERE</h1><p>Your progress is saved. You can close this window.</p><button class="nav first big" data-act="menu">BACK TO MENU</button></div>'}};var cn=s=>document.getElementById(s),rx={...Zi.zen,id:"attract",v0:70,vMax:70,gapScale:1.2},Dd=["menu","garage","stats","settings","bye","levels","upgrades"],hl={rush:["ORB RUSH","Grab every orb"],surge:["SURGE","Double score. Stay clean"],boost:["BOOST LANE","Hit every pad"]},jc=class{constructor(){this.save=new Hr,this.prog=new jr(this.save),this.audio=new Fr,this.input=new Gr,this.view=new rl(cn("view")),this.hud=new ll(cn("hud")),this.ui=new cl(cn("ui"),{save:this.save,prog:this.prog,audio:this.audio,dailyInfo:()=>this.daily(),play:()=>this.play(),restart:()=>this.restart(),playLevel:t=>this.playLevel(+t),nextLevel:()=>this.playLevel(this.result.level.next,this.level.diff),levelsOpen:()=>{this.state==="over"&&this.attract(),this.go("levels")},upgrades:()=>this.go("upgrades"),buy:t=>this.buy(t),resume:()=>this.resume(),menu:()=>this.menu(),finish:()=>{this.ui.show(null),this.sim.alive=!1,this.finish("RUN COMPLETE")},garage:()=>{this.state==="over"&&this.attract(),this.go("garage")},stats:()=>this.go("stats"),settingsOpen:()=>{this.back=this.state,this.state="settings",this.ui.show("settings")},goBack:()=>this.goBack(),back:()=>this.goBack(),quit:()=>this.quit(),settings:t=>this.applySettings(t),equip:t=>{this.equip(),this.preview(t)},preview:t=>this.preview(t)}),this.state="menu",this.slowmo=1,this.slowT=0,this.frames=[],this.scaleUps=0,this.good=0,this.input.onKey=(t,e)=>this.key(t,e),this.input.onOverdrive=()=>this.trigger(),this.input.onMouseToggle=()=>{let t=this.save.data.settings;t.mouse=!t.mouse,this.applySettings("mouse"),this.hud.banner(t.mouse?"MOUSE STEERING":"KEYBOARD STEERING",t.mouse?"Click jumps, right-click slides":"")},addEventListener("resize",()=>this.view.resize()),addEventListener("pointerdown",()=>this.gesture(),!0),addEventListener("keydown",()=>this.gesture(),!0),addEventListener("blur",()=>this.pause()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.pause(),this.audio.suspend(document.hidden)}),document.addEventListener("fullscreenchange",()=>{!!document.fullscreenElement?navigator.keyboard?.lock?.(["Escape"]).catch(()=>{}):this.wantFS&&(this.wantFS=!1,this.save.data.settings.fullscreen=!1,this.save.write(),this.state==="settings"&&this.ui.refresh())}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.save.data.settings.mouse&&this.pause()}),this.applySettings(),this.equip(),this.attract(),this.ui.show("menu"),this.view.warm(),this.audio.init(),this.last=performance.now(),requestAnimationFrame(t=>this.loop(t)),requestAnimationFrame(()=>cn("boot").classList.add("off"))}gesture(){let t=!this.audio.ready||this.audio.ctx.state!=="running";this.audio.init(),t&&this.audio.ready&&!this.audio.music.on&&this.startMenuMusic(),this.gestured||(this.gestured=!0,this.setFullscreen(this.save.data.settings.fullscreen))}setFullscreen(t){t&&!document.fullscreenElement?document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{this.wantFS=!0}).catch(()=>{}):!t&&document.fullscreenElement&&(this.wantFS=!1,document.exitFullscreen())}applySettings(t){let e=this.save.data.settings;(!t||["quality","blur","bloom","shake","flash","fov"].includes(t))&&(t==="quality"&&(this.view.scale=1,this.scaleUps=0),this.view.configure(e)),(!t||["master","music","sfx"].includes(t))&&this.audio.setVolumes({master:e.master,music:e.music,sfx:e.sfx}),t==="fullscreen"&&this.setFullscreen(e.fullscreen),t==="dynamic"&&!e.dynamic&&this.view.setScale(1),this.view.post.u.uCRT.value=e.crt===!1?0:1,this.audio.retro=e.retro!==!1,this.input.mouseOn=e.mouse,this.input.sens=e.sens,this.input.rumbleOn=e.rumble!==!1,cn("fps").style.display=e.fps?"block":"none",t&&(clearTimeout(this.saveT),this.saveT=setTimeout(()=>this.save.write(),200))}equip(){let t=this.save.data.equipped;for(let e in t)(!Ri[e].items[t[e]]||!this.prog.has(e,t[e]))&&(t[e]=Object.keys(Ri[e].items)[0]);this.view.equip(t),this.audio.ready&&this.audio.music.song&&Dd.includes(this.state)&&this.startMenuMusic(!1)}startMenuMusic(t=!0){if(!this.audio.ready)return;let e=this.audio.music;e.setSong(this.save.data.equipped.env),e.muffle(!1),e.start("menu",{restart:t})}daily(){let t=ps(),e=gh(`OVERDRIVE-${t}`),i=ml[e%ml.length];return{key:t,seed:e,...i,mod:i}}attract(){this.sim=new Js({...rx},Math.random()*1e9|0),this.sim.dist=30,this.sim.boost=0,this.bot=new xs,this.view.reset(),this.view.env.set(this.save.data.equipped.env),this.input.attach(null),this.hudOn(!1),this.slowT=0}go(t){this.state=t,this.ui.show(t),document.body.classList.remove("racing")}menu(){let t=this.state;this.attract(),this.go("menu"),(!["garage","stats","settings","bye"].includes(t)||!this.audio.music?.on)&&this.startMenuMusic()}goBack(){if(this.state==="settings"&&this.back==="pause"){this.state="pause",this.ui.show("pause",{zen:this.sim.mode.zen});return}this.go("menu"),this.audio.ready&&!this.audio.music.on&&this.startMenuMusic()}hudOn(t){cn("hud").classList.toggle("show",t)}play(){let t=this.save.data,e=t.mode;if(e==="levels"){this.level=null,this.go("levels");return}let i={...Zi[e]},n=Math.random()*2**31|0;if(this.level=null,e==="daily"){let r=this.daily();r.mod.apply(i),n=r.seed}else gl(i,t.up);this.run(i,n,t.equipped.env)}playLevel(t,e=this.save.data.levelDiff){this.level={i:t,diff:e},this.ui.lastLevel=t,this.run(gl(hh(t,e),this.save.data.up),dh(t),Ie[t].world)}restart(){this.level?this.playLevel(this.level.i,this.level.diff):this.play()}run(t,e,i){let n=this.save.data,r=t.id,a=this.level;this.sim=new Js(t,e,i),this.audio.music&&(this.audio.music.boss=!1),this.bot=null,this.state="play",this.ui.show(null),document.body.classList.add("racing");let o=a?this.prog.levelBest(a.i,a.diff):this.prog.bestFor(r);if(this.best=o.score,this.beaten=!1,this.earned=[],this.checkT=0,this.tickN=11,this.slowT=0,this.lastHint=null,this.env=i,n.envs.includes(i)||n.envs.push(i),this.gateNear=0,this.view.reset(),this.view.env.set(this.env),this.view.env.floor.u.uPB.value=o.dist>60?o.dist:-1,this.hud.reset(this.sim,o.score),this.hud.update(this.sim,1),this.hudOn(!0),this.input.attach(this.sim),n.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}if(this.view.fx.punch=1.6,this.view.flash(this.view.env.target.a,.25),this.view.shake(.35),this.audio.ready){let l=this.audio.music;l.setSong(this.env),l.muffle(!1),l.start(t.zen?"zen":"game"),this.audio.launch()}a?this.hud.banner(Ie[a.i].name,`LEVEL ${a.i+1}  ${Xn[a.diff].name}  ${Ie[a.i].intro}`):r==="daily"?this.hud.banner(this.daily().name,this.daily().desc):this.hud.banner(t.name,o.score?`Beat ${zt(o.score)}`:"")}pause(){this.state==="play"&&(this.state="pause",this.input.clear(),this.input.sim=null,this.ui.show("pause",{zen:this.sim.mode.zen}),document.body.classList.remove("racing"),document.exitPointerLock?.(),this.audio.ready&&this.audio.music.muffle(!0))}resume(){if(this.state==="pause"){if(this.state="play",this.ui.show(null),this.input.attach(this.sim),document.body.classList.add("racing"),this.slow(.6,.35),this.save.data.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}this.audio.ready&&this.audio.music.muffle(!1)}}slow(t,e){this.slowmo=t,this.slowT=this.slowDur=e}trigger(){this.state==="play"&&!this.sim.overdrive()&&this.sim.od<=0&&this.hud.bump("odl")}finish(t){let e=this.prog.snapshot(this.sim,this.env,!0),i=this.prog.check(e);this.earned.push(...i);let n=this.level?this.prog.commitLevel(e,this.level,this.sim):null,r=n?{isBest:n.isBest,previous:n.previous}:this.prog.commit(e);n&&this.earned.push(...this.prog.check(e));let a=ph(e)+(n?n.bonus:0);this.save.data.flux+=a,this.save.write(),this.result={run:e,res:r,unlocked:this.earned,next:this.prog.next(e),cause:t,flux:a,level:n},this.input.attach(null),this.state="dying",this.dyingT=this.sim.over||t==="RUN COMPLETE"?.3:.5,document.exitPointerLock?.()}showOver(){if(this.state="over",this.hudOn(!1),document.body.classList.remove("racing"),this.ui.show("over",this.result),this.ui.animateOver(),this.audio.ready){let t=this.audio.music;t.start("menu"),t.muffle(!1),this.result.res.isBest?this.audio.best():this.result.unlocked.length&&this.audio.unlock()}}buy(t){let e=this.save.data,i=e.up[t]|0,n=zr[i];return i>=5||e.flux<n?(this.audio.back(),!1):(e.flux-=n,e.up[t]=i+1,this.save.write(),this.audio.unlock(),this.ui.refresh(),!0)}quit(){this.save.write(),this.go("bye"),this.audio.music?.stop(.4),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),setTimeout(()=>window.close(),250)}preview(t){if(this.state!=="garage")return;let e=this.sim.p,i=this.view;if(t==="od"&&(this.sim.energy=100,this.sim.od=0,this.sim.overdrive(),this.sim.od=2.4),t==="fx")for(let n=0;n<3;n++)setTimeout(()=>i.on({type:"orb",prism:!0,o:{px:e.x+(n-1)*1.1,py:1.2}},this.sim),n*130)}key(t){let e=this.state;return t==="F11"?!0:t==="Escape"?(e==="play"?this.pause():e==="pause"?this.resume():e==="over"?this.level?this.ui.act("levelsOpen"):this.menu():["garage","stats","settings","bye","levels","upgrades"].includes(e)&&(this.audio.back(),this.goBack()),!0):t==="KeyR"&&["over","dying","pause"].includes(e)?(this.restart(),!0):e==="play"?!1:e==="dying"?!0:this.ui.key(t)}events(){let t=this.sim,e=this.state==="play",i=this.audio,n=this.hud,r=this.view;for(let a of t.events){if(!e&&a.type==="portal")continue;if(!e&&this.bot){["orb","smash","overdrive","odend","jump","land"].includes(a.type)&&(a.type==="overdrive"&&i.overdrive?.call(i.ready?i:{hit(){},note(){},duckMusic(){}}),r.on(a,t));continue}r.on(a,t);let o=innerWidth*Math.max(.12,Math.min(.88,r.scr(0))),l=innerHeight*(1-r.scr(1))-innerHeight*.13,c=Math.max(-.8,Math.min(.8,t.p.x/6));if(i.ready)switch(a.type){case"orb":i.orb(a.streak,a.prism,c);break;case"near":i.near(a.streak,a.side);break;case"mult":i.mult(a.up,a.mult);break;case"overdrive":i.overdrive();break;case"odend":i.odend();break;case"ready":i.ready_();break;case"smash":i.smash(a.n,c);break;case"warn":i.warn(a.o.type==="mover"||a.o.type==="crusher"?"mover":a.o.type==="popup"||a.o.type==="drop"?"popup":"shift",Math.max(-.9,Math.min(.9,a.x/5)));break;case"jump":i.jump();break;case"land":i.land();break;case"slide":i.slide();break;case"lane":i.lane(a.dir);break;case"scrape":i.scrape(a.side*-.7);break;case"hit":i.collide();break;case"ghost":i.ghost();break;case"death":i.death();break;case"shield":i.shield();break;case"perfect":i.perfect();break;case"event":i.sector();break;case"eventEnd":a.ok&&i.unlock();break;case"pad":i.pad();break;case"bossIn":i.bossIn(),i.music.boss=!0;break;case"finish":i.music.boss=!1;break;case"strike":i.strike();break;case"bossDown":i.bossDown(),i.music.boss=!1;break;case"bossEscape":i.odend(),i.music.boss=!1;break;case"portal":i.portal(),i.music.travel(a.world);break}switch(a.type){case"orb":a.prism&&n.pop("PRISM",`+${zt(a.pts)}`,o,l,"prism");break;case"near":n.pop(a.streak>1?`NEAR MISS x${a.streak}`:"NEAR MISS",`+${zt(a.pts)}`,o+a.side*innerWidth*.06,l,"near");break;case"mult":a.up&&n.bump("mult");break;case"perfect":n.pop("PERFECT",`+${zt(a.pts)}`,innerWidth/2,innerHeight*(n.bannerOn()?.44:.3),"perfect");break;case"bossIn":n.banner("WARNING",`${a.boss.name} APPROACHING`,"boss","#ff3b5c");break;case"strike":n.struck();break;case"bossDown":n.banner(`${a.boss.name} DOWN`,`+${zt(a.pts)}`,"event","#ffd45c");break;case"bossEscape":n.banner("IT GOT AWAY",`${a.boss.max-a.boss.hp} of ${a.boss.max} hits`,"");break;case"event":n.banner(hl[a.name][0],hl[a.name][1],"event","#ffd45c");break;case"eventEnd":n.banner(a.ok?`${hl[a.name][0]} CLEAR`:`${hl[a.name][0]} OVER`,a.ok?`+${zt(a.pts)}  ${a.got} of ${a.of}`:`${a.got} of ${a.of}`,a.ok?"event":"",a.ok?"#ffd45c":"");break;case"pad":n.bump("mult");break;case"overdrive":n.banner("OVERDRIVE","","od");break;case"odend":a.smashed>3&&n.banner(`${a.smashed} SMASHED`,"OVERDRIVE complete","good");break;case"smash":a.pts&&n.pop(`SMASH ${a.n}`,`+${zt(a.pts)}`,o+(Math.random()-.5)*160,l-20,"smash small");break;case"hit":n.pop(a.penalty?`-${a.penalty} SECONDS`:"SHIELD DOWN",a.lost>5?`${a.lost} combo lost`:"",innerWidth/2,innerHeight*.36,"bad");break;case"portal":this.enterWorld(a);break;case"shield":n.pop("SHIELD RESTORED","",innerWidth/2,innerHeight*.4,"small");break;case"death":this.slow(.4,.3),this.finish("CRASHED");break;case"timeup":i.ready&&(i.music.stop(.6),i.sector()),this.finish("TIME UP"),this.coast();break;case"finish":i.ready&&(i.perfect(),i.portal()),n.banner("FINISH","","world",be[t.world].tint),this.finish("LEVEL COMPLETE"),this.coast();break}switch(a.type){case"hit":this.input.rumble(.7,220);break;case"death":this.input.rumble(1,450);break;case"overdrive":this.input.rumble(.45,350);break;case"near":this.input.rumble(.18,70);break;case"pad":this.input.rumble(.3,90);break;case"strike":this.input.rumble(.5,120);break;case"bossDown":this.input.rumble(1,600);break;case"portal":case"finish":this.input.rumble(.4,220);break;case"scrape":this.input.rumble(.14,60);break}}t.events.length=0}enterWorld(t){let e=be[t.world],i=this.save.data,n=!i.envs.includes(e.id);this.env=e.id,this.hud.banner(e.name,`${e.genre}  +${zt(t.pts)}`,"world",e.tint),this.hud.gate(null),n&&(i.envs.push(e.id),this.save.write(),this.prog.viaPortal("env",e.id)&&this.hud.toast("NEW WORLD",`${e.name} unlocked as a start`))}gate(){let t=this.sim,e=t.portal.s-t.dist,i=e<t.speed*3;if(t.portal.finish){this.hud.gate(null);return}this.hud.gate(i?t.portal.worlds.map(n=>be[n]):null,t.portalSide),e<t.speed*1.1&&this.gateNear!==t.sector&&(this.gateNear=t.sector,this.audio.ready&&this.audio.approach())}coast(){let t=this.sim;t.over=!1,t.mode={...t.mode,zen:!0,limit:0},t.grace=1e9,t.od=0,this.bot=new xs}hints(){if(this.save.data.totals.runs>=3)return;let t=this.sim,e=t.gen.path.find(r=>r.end>t.dist),i=e?(e.s+e.end)/2-t.dist:1e9,n=null;t.energy>=100&&t.od<=0?n={key:"E",text:"OVERDRIVE"}:e&&t.od<=0&&i<t.speed*.95&&(e.action===mi&&t.p.ground&&i>t.speed*.12?n={key:"SPACE",text:"JUMP"}:e.action===Rn&&t.p.slide<=0?n={key:"SHIFT",text:"SLIDE"}:!e.action&&e.lane!==t.p.lane&&t.gen.obstacles.some(r=>Math.abs(r.s-e.s)<1&&Math.abs(r.x-t.p.x)<r.hw)&&(n=e.lane<t.p.lane?{key:"A",text:"LEFT"}:{key:"D",text:"RIGHT"})),this.hud.hint(n)}loop(t){requestAnimationFrame(i=>this.loop(i));let e=Math.min(.05,Math.max(5e-4,(t-this.last)/1e3));this.perf(t-this.last),this.last=t,this.frame(e)}frame(t){this.input.poll(t);let e=this.sim,i=this.state,n=1;if(this.slowT>0){this.slowT-=t;let d=Math.max(0,this.slowT/this.slowDur);n=this.slowmo+(1-this.slowmo)*(1-Math.min(1,d*1.6))**2}let r=i==="pause"||i==="settings"&&this.back==="pause"?0:t*n;r>0&&(this.bot?this.bot.update(e):i==="play"&&this.input.update(t),e.alive?e.update(r):(e.speed*=Math.exp(-r*1.6),e.dist+=e.speed*r,e.gen.ensure(e.dist+340),e.gen.prune(e.dist-16)),Dd.includes(i)&&e.od<=0&&e.dist>6e4&&this.attract()),this.events(),this.state==="play"&&this.live(t),this.state==="dying"&&(this.dyingT-=t)<=0&&this.showOver();let a=this.state==="play",o=Math.min(1,Math.max(0,(e.speed-40)/75)),l=a?Math.min(1,e.dist/5200+(e.mult-1)*.055+.04):.1;this.audio.update({running:a||this.state==="dying",speed:a?o:.1,od:e.odBlend,intensity:l});let c=this.audio.ready&&this.audio.music.on?this.audio.music.pulse():0,h=["play","pause","dying","over"].includes(this.state)||this.state==="settings"&&this.back==="pause"?"game":this.state==="garage"?"garage":"menu";this.view.update(r,t,e,{mode:h,beat:c,intensity:l}),this.view.render()}live(t){let e=this.sim;if(this.hud.update(e,t),this.hints(),this.gate(),!this.beaten&&this.best>0&&e.score>this.best&&(this.beaten=!0,this.hud.cls(cn("hud"),"record",!0),this.hud.txt("best","NEW RECORD"),this.hud.banner("NEW RECORD",`Old best ${zt(this.best)}`,"rec"),this.view.on({type:"best"},e),this.audio.ready&&this.audio.best()),e.mode.limit){let i=Math.ceil(e.timeLeft);i<=10&&i<this.tickN&&(this.tickN=i,this.audio.ready&&i&&this.audio.tick(i>3))}if((this.checkT+=t)>.4){this.checkT=0;for(let i of this.prog.check(this.prog.snapshot(e,this.env)))this.earned.push(i),this.hud.toast(i.name,i.reward?`Unlocked ${Ri[i.reward[0]].items[i.reward[1]][0]}`:i.desc),this.audio.ready&&this.audio.unlock()}}perf(t){if(document.hidden||t>250){this.frames.length=0;return}if(this.frames.push(t),this.frames.length<90)return;let e=this.frames.reduce((r,a)=>r+a)/this.frames.length;this.frames.length=0;let i=this.save.data.settings,n=this.view;i.fps&&(cn("fps").textContent=`${Math.round(1e3/e)} FPS  ${Math.round(n.scale*100)}%`),i.dynamic&&(e>19.5&&n.scale>.5?(n.setScale(Math.max(.5,n.scale*.85)),this.good=0):e<17.2&&n.scale<1&&++this.good>8&&this.scaleUps<2&&(this.scaleUps++,this.good=0,n.setScale(Math.min(1,n.scale/.85))))}};try{let s=new jc;location.search.includes("debug")&&(window.game=s,window.Bot=xs,window.AudioRig=Fr)}catch(s){console.error(s),cn("fail").style.display="grid",cn("boot").remove()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
