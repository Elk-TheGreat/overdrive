(()=>{var Ae=s=>(s-2)*2.2;var se={halfW:.5,halfLen:.7,height:1,slideHeight:.5,jumpHeight:2.4,jumpTime:.62,slideTime:.58,laneSharpness:27,mouseSharpness:32,jumpBuffer:.2,edgeGrace:.34};se.gravity=8*se.jumpHeight/se.jumpTime**2;se.jumpVel=4*se.jumpHeight/se.jumpTime;var bl=340,gi={metre:2,orb:50,prism:600,near:250,smash:200,perfect:1500,portal:1e3,discover:2500,pad:300,event:3e3,strike:800,boss:25e3},In={orb:1.5,prism:15,near:6,perfect:12,dodge:.6},Yn=[0,12,30,60,105,170,260,380],er=4,Di={time:6,maxTime:11,speed:1.42,orbExtend:.05,smashExtend:.14,grace:1.3,orbValue:3},tn={classic:{id:"classic",name:"CLASSIC",tag:"Endless. Faster every second.",v0:44,vMax:108,vLen:4600,diffOffset:0,diffLen:4600,startEnergy:50,shield:1,regen:16,lethal:!0},time:{id:"time",name:"TIME ATTACK",tag:"75 seconds. Every hit costs five.",v0:56,vMax:108,vLen:4200,diffOffset:500,diffLen:4600,startEnergy:60,shield:0,regen:0,lethal:!1,limit:75,hitPenalty:5},zen:{id:"zen",name:"ZEN",tag:"Nothing can stop you. Just flow.",v0:46,vMax:60,vLen:6e3,diffOffset:0,diffLen:3e4,gapScale:1.45,zen:!0,startEnergy:40,shield:0,regen:0,lethal:!1},daily:{id:"daily",name:"DAILY CHALLENGE",tag:"One course a day, the same for everyone.",v0:50,vMax:108,vLen:4300,diffOffset:350,diffLen:4400,startEnergy:50,shield:1,regen:0,lethal:!0}},Ml=["classic","time","zen","daily"],Sl=[{id:"surge",name:"SURGE",desc:"Everything runs 10% faster",apply:s=>{s.v0*=1.1,s.vMax*=1.08}},{id:"reactor",name:"REACTOR",desc:"Energy charges twice as fast",apply:s=>{s.energyMul=2}},{id:"swarm",name:"SWARM",desc:"Starts deep in the difficulty curve",apply:s=>{s.diffOffset=1600}},{id:"glass",name:"GLASS",desc:"No shield. Near misses pay double",apply:s=>{s.shield=0,s.nearMul=2}},{id:"static",name:"STATIC",desc:"Moving hazards from the first second",apply:s=>{s.early=!0,s.diffOffset=900}}],Zn={easy:{id:"easy",name:"EASY",tag:"Slower, roomier, three shields that recharge.",speed:.86,gap:1.22,diff:-500,shield:3,regen:9},medium:{id:"medium",name:"MEDIUM",tag:"The course as designed. One shield.",speed:1,gap:1,diff:0,shield:1,regen:16},hard:{id:"hard",name:"HARD",tag:"Faster and denser. No shield.",speed:1.12,gap:.92,diff:1300,shield:0,regen:0}},Kn=["easy","medium","hard"],Me=(s,t,e,i,n,r,a=null)=>({name:s,world:t,len:e,at:i,phrases:n,intro:r,boss:a}),Ue=[Me("FIRST LIGHT","meridian",1300,0,["scatter","hurdles","ducks"],"Go around magenta, jump cyan, slide under violet"),Me("LOW TIDE","coast",1500,150,["scatter","hurdles","ducks","pits","weave"],"New: pits. Jump the cyan-rimmed gaps"),Me("UNDERTOW","reef",1700,300,["scatter","weave","movers","corridor","pits"],"Movers drift, then lock into their lane"),Me("SANDSTORM","dune",1900,500,["scatter","popups","needle","pits","hurdles"],"Pop-ups rise from the road. Read the floor"),Me("WHITEOUT","frost",2100,700,["weave","shifters","slalom","drops","ducks"],"New: drops. Blocks fall from the sky"),Me("SUGAR CRASH","candy",2600,900,["mixed","crushers","scatter","hurdles","popups"],"Boss: the Warden. Grab the gold cores to strike",0),Me("NIGHT SHIFT","haunt",2500,1100,["drops","squeeze","popups","corridor","shifters"],"The road closes in. Keep calm"),Me("MELTDOWN","caldera",2700,1400,["pits","crushers","needle","movers","mixed"],"Everything moves. Trust the telegraphs"),Me("OVERGROWN","canopy",2900,1700,["slalom","drops","weave","corridor","crushers","pits"],"Long weaves through the jungle"),Me("CORE BREACH","hexcore",3100,2e3,["movers","shifters","needle","squeeze","crushers","popups"],"Tight gaps at speed"),Me("REFRACTION","prism",3400,2400,["mixed","slalom","drops","pits","shifters","gauntlet"],"Every hazard, mixed"),Me("THE LINE","blackline",3800,2900,["gauntlet","needle","crushers","drops","pits","squeeze","movers"],"Boss: the Juggernaut. The end of circuit one",1),Me("SKY HIGH","cloud",3e3,1800,["weave","pits","drops","slalom","hurdles","lasers"],"New: laser sweeps. Jump the cyan beams"),Me("LOW GRAVITY","lunar",3200,2e3,["hurdles","pits","shifters","needle","lasers","rollers"],"New: rollers rush in at double speed"),Me("PETAL STORM","sakura",3300,2200,["slalom","ducks","popups","corridor","pendulums","drops"],"New: wrecking balls swing, then hang still. Boss: the Manta",3),Me("SCRAP HEAP","rust",3400,2400,["crushers","squeeze","rollers","drops","pendulums","pits"],"The yard closes in from both sides"),Me("NEON RERUN","meridian",3500,2600,["needle","scatter","movers","shifters","gauntlet"],"Back where it started. Faster"),Me("RIPTIDE","coast",3500,2700,["weave","pits","crushers","slalom","popups","hurdles","rollers"],"Boss: the Hydra rises from the surf",2),Me("ABYSS","reef",3600,2800,["movers","squeeze","corridor","drops","needle"],"Deep water, tight walls"),Me("MIRAGE","dune",3600,2900,["popups","shifters","pits","lasers","crushers","rollers"],"Nothing stays where it was"),Me("AVALANCHE","frost",3700,3e3,["drops","slalom","ducks","needle","pendulums","gauntlet"],"The sky keeps falling. Boss: the Serpent",5),Me("DEAD OF NIGHT","haunt",3800,3100,["squeeze","shifters","popups","corridor","movers","drops"],"Read every telegraph"),Me("ERUPTION","caldera",4e3,3300,["gauntlet","crushers","pits","rollers","lasers","drops"],"Everything at once, at full heat"),Me("LIGHTSPEED","blackline",4400,3600,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters","lasers","pendulums"],"Boss: the Colossus. The last run",4)];function Mh(s,t){let e=Ue[s],i=Zn[t];return{id:"level",name:`LEVEL ${s+1}`,level:s,diff:t,length:e.len,phrases:e.phrases,boss:e.boss,v0:(44+s*1.6)*i.speed,vMax:(68+s*3.4)*i.speed,vLen:2600,diffOffset:Math.max(0,e.at+i.diff),diffLen:4600,gapScale:i.gap,startEnergy:40,shield:i.shield,regen:i.regen,lethal:!0}}var Sh=.7,wh=s=>7700+s*131,Pn=[{name:"IGNITION",adds:"Warp tunnel, hex gates and an energy aura"},{name:"ARC",adds:"Lightning crackles around your craft; every smash adds extra combo"},{name:"SHOCKWAVE",adds:"Launching OVERDRIVE blasts away every hazard in the next 45 m"},{name:"HELIX",adds:"Twin light spirals coil through the tunnel; energy is worth double"},{name:"SUPERNOVA",adds:"The tunnel burns in every colour, gates spin; smashes score double"},{name:"HYPERNOVA",adds:"Space twists around you; OVERDRIVE ends in a nova that clears 80 m"}],$r=[250,600,1200,2400,4500],Eh=[{id:"shield",name:"SHIELD CAPACITOR",desc:"Your shield recharges faster",show:s=>`${(16*(1-.08*s)).toFixed(1)} s recharge (Classic)`},{id:"magnet",name:"ORB MAGNET",desc:"Collect energy from further away",show:s=>`+${s*12}% pickup range`},{id:"core",name:"OVERDRIVE CORE",desc:"Every level makes OVERDRIVE longer and wilder",show:s=>`LV${s+1} ${Pn[s].name}, ${(6+s*.5).toFixed(1)} s`,next:s=>Pn[s+1]?.adds},{id:"charge",name:"PRE-CHARGE",desc:"Start every run with more energy",show:s=>`${Math.min(100,50+s*8)}% start (Classic)`},{id:"keeper",name:"COMBO KEEPER",desc:"Your combo waits longer before fading",show:s=>`${(4+s*.35).toFixed(2)} s window`}];function wl(s,t={}){let e=i=>Math.max(0,Math.min(5,t[i]|0));return s.regen&&(s.regen*=1-.08*e("shield")),s.magnet=1+.12*e("magnet"),s.odTime=Di.time+.5*e("core"),s.odTier=e("core"),s.odMax=Di.maxTime+.8*e("core"),s.startEnergy=Math.min(100,s.startEnergy+8*e("charge")),s.comboTime=er+.35*e("keeper"),s}var Th=s=>Math.floor((s.score/2500+s.dist/45)*(s.mode==="zen"?.5:1)),_s=(s=new Date)=>s.toISOString().slice(0,10),ys=(s,t)=>s.v0+(s.vMax-s.v0)*(1-Math.exp(-t/s.vLen)),Ah=(s,t)=>1-Math.exp(-(t+s.diffOffset)/s.diffLen),Jn=s=>s*9;function Rh(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var pe=class{constructor(t){this.a=t>>>0}next(){let t=this.a+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}weighted(t){let e=this.next()*t.reduce((i,n)=>i+n[1],0);for(let[i,n]of t)if((e-=n)<=0)return i;return t[t.length-1][0]}};var Ch="overdrive.save.v1",El=()=>({settings:{quality:"high",dynamic:!0,bloom:.45,blur:0,shake:.5,flash:.6,fov:66,look:3,crt:!0,retro:!0,fps:!1,fullscreen:location.hash==="#app",master:.8,music:.75,sfx:.85,mouse:!1,sens:1,rumble:!0},equipped:{paint:"stock",env:"meridian",trail:"ion",fx:"sparks",orb:"orb",od:"hyperlight"},mode:"classic",best:{},daily:{},ach:{},seen:[],envs:[],flux:0,up:{},levels:{},levelDiff:"medium",totals:{runs:0,time:0,dist:0,orbs:0,prisms:0,near:0,perfect:0,smashes:0,overdrives:0,hits:0,score:0,maxCombo:0,maxMult:1,maxSpeed:0,bestSmash:0,bestNearStreak:0}}),Yr=class{constructor(){this.ok=!0;let t=El(),e=null;try{e=JSON.parse(localStorage.getItem(Ch))}catch{}if(this.data=t,e&&typeof e=="object")for(let i in t)e[i]===void 0||e[i]===null||(t[i]=Array.isArray(t[i])?Array.isArray(e[i])?e[i]:t[i]:typeof t[i]=="object"?{...t[i],...e[i]}:e[i]);this.migrate(e)}migrate(t){if(t?.settings&&t.settings.look!==3){let e=El().settings;for(let i of t.settings.look===2?["blur","look","crt","retro"]:["bloom","blur","shake","flash","fov","look","crt","retro"])this.data.settings[i]=e[i];this.write()}}write(){try{localStorage.setItem(Ch,JSON.stringify(this.data)),this.ok=!0}catch{this.ok=!1}}reset(){let t=this.data.settings;this.data=El(),this.data.settings=t,this.write()}};var Tl=["KeyA","ArrowLeft"],Al=["KeyD","ArrowRight"],Kd=["Space","KeyW","ArrowUp"],Zr=["ShiftLeft","ShiftRight","KeyS","ArrowDown","ControlLeft"];var Kr=class{constructor(){this.held=new Set,this.dir=0,this.rep=0,this.sim=null,this.mouseOn=!1,this.sens=1,this.mx=0,this.onKey=()=>{},this.onOverdrive=()=>{},this.onMouseToggle=()=>{},addEventListener("keydown",t=>this.down(t)),addEventListener("keyup",t=>this.up(t.code)),addEventListener("blur",()=>this.clear()),addEventListener("contextmenu",t=>t.preventDefault()),addEventListener("mousemove",t=>{document.pointerLockElement?this.mx=Math.max(-1,Math.min(1,this.mx+t.movementX/innerWidth*3.2*this.sens)):this.mx=Math.max(-1,Math.min(1,(t.clientX/innerWidth*2-1)*1.7*this.sens)),this.sim&&this.mouseOn&&this.sim.setMouse(this.mx)}),addEventListener("mousedown",t=>{!this.sim||!this.mouseOn||(t.button===0?this.sim.jump():t.button===2?this.sim.slide():this.onOverdrive())}),addEventListener("mouseup",t=>{t.button===2&&this.sim&&this.sim.slideEnd()})}attach(t){this.sim=t,this.clear(),t&&this.mouseOn&&(this.mx=t.p.x/4.4)}clear(){this.held.clear(),this.dir=0,this.sim&&this.sim.slideEnd()}down(t){let e=t.code,i=this.sim;(/^(Arrow|Space|Tab|F1$|F3|Slash|Quote)/.test(e)||i&&e!=="F11"&&e!=="F12"&&!t.altKey)&&t.preventDefault(),!t.repeat&&(this.held.add(e),!this.onKey(e,t)&&i&&(Tl.includes(e)?this.steer(-1):Al.includes(e)?this.steer(1):Kd.includes(e)?i.jump():Zr.includes(e)?i.slide():e==="KeyE"||e==="Enter"?this.onOverdrive():e==="KeyM"&&this.onMouseToggle()))}steer(t){this.dir=t,this.rep=.15,this.sim.move(t)}up(t){if(this.held.delete(t),!this.sim)return;Zr.includes(t)&&!Zr.some(n=>this.held.has(n))&&this.sim.slideEnd();let e=Tl.some(n=>this.held.has(n)),i=Al.some(n=>this.held.has(n));this.dir<0&&!e?(this.dir=i?1:0,this.rep=.15):this.dir>0&&!i&&(this.dir=e?-1:0,this.rep=.15)}poll(t){let e=[...navigator.getGamepads?.()||[]].find(h=>h&&h.connected)||null;if(this.pad=e,!e){this.padWas=null;return}let i=h=>!!e.buttons[h]?.pressed,n=e.axes[0]||0,r=e.axes[1]||0,a={L:i(14)||n<-.5,R:i(15)||n>.5,U:i(12)||r<-.6,D:i(13)||r>.6,A:i(0),B:i(1),O:i(2)||i(3)||i(5)||i(7),S:i(6),ST:i(9)||i(8)},o=this.padWas||a;this.padWas=a;let l=h=>a[h]&&!o[h];l("ST")&&this.onKey("Escape",{});let c=this.sim;if(c){let h=a.L?-1:a.R?1:0;h!==this.padDir&&(this.padDir=h,h?this.steer(h):Tl.concat(Al).some(f=>this.held.has(f))||(this.dir=0)),(l("A")||l("U"))&&c.jump();let u=a.B||a.S||a.D,d=o.B||o.S||o.D;u&&!d?c.slide():!u&&d&&!Zr.some(f=>this.held.has(f))&&c.slideEnd(),l("O")&&this.onOverdrive()}else{this.padDir=0;let h=a.U?"ArrowUp":a.D?"ArrowDown":a.L?"ArrowLeft":a.R?"ArrowRight":null;h!==this.padNav?(this.padNav=h,this.navT=.38,h&&this.onKey(h,{})):h&&(this.navT-=t)<=0&&(this.navT=.11,this.onKey(h,{})),l("A")&&this.onKey("Enter",{}),l("B")&&this.onKey("Escape",{})}}rumble(t,e){this.rumbleOn&&this.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:e,strongMagnitude:Math.min(1,t),weakMagnitude:Math.min(1,t*1.4)})?.catch?.(()=>{})}update(t){this.sim&&this.dir&&(this.rep-=t)<=0&&(this.rep=.085,this.sim.move(this.dir))}};var ei=(s,t,e,i,n)=>({id:s,name:t,desc:e,genre:i,tint:n}),Te=Object.fromEntries([ei("meridian","MERIDIAN","A midnight city under a dead star","PHONK","#19e3ff"),ei("coast","SOL COAST","Palms, surf and a sun that never sets","SYNTHWAVE","#ffa24a"),ei("reef","CORAL DEEP","The road runs along the sea bed","DRUM & BASS","#2fd6c8"),ei("dune","RED SANDS","Pyramids and ruins under two suns","DESERT TRAP","#e8b25c"),ei("frost","FROSTLINE","Snowbound pines beneath the peaks","TRANCE","#a9dcff"),ei("candy","SUGAR RUSH","Lollipops, gumdrops, no brakes","CHIPTUNE","#8dffb0"),ei("haunt","GRAVE SHIFT","Something is awake in the manor","ELECTRO SWING","#9be36a"),ei("caldera","CALDERA","Straight through the volcano","METAL","#ff7a2a"),ei("canopy","LOST CANOPY","Temples, giants and green light","TRIBAL HOUSE","#b6e04a"),ei("cloud","CLOUDREACH","Islands adrift above the clouds","EUROBEAT","#7fd8ff"),ei("lunar","TRANQUILITY","A moon base under a full Earth","SPACE DISCO","#c9d4ff"),ei("sakura","PETAL PASS","Shrines and blossom at dusk","CITY POP","#ff9ec8"),ei("rust","RUSTWORKS","Furnaces, cranes and scrap","BREAKBEAT","#ff9a3c"),ei("hexcore","HEXCORE","Inside the reactor shaft","TECHNO","#7d6bff"),ei("prism","PRISM VOID","Crystal shards, endless aurora","MELODIC PHONK","#b98cff"),ei("blackline","BLACKLINE","White light. Nothing else","DARK PHONK","#e6edff")].map(s=>[s.id,s])),Jd=Object.keys(Te),Rl={secs:45,before:60,after:.75},Jr=[];{let s=0,t=0;for(let e=1;e<=300;e++){for(;t<e*Rl.secs;)s+=ys(tn.classic,s)*.05,t+=.05;Jr.push(Math.round(s))}}var bs=s=>Jr[Math.min(s,Jr.length)-1],Cl=s=>{let t=s>>1,e=t?bs(t):0,i=bs(t+1);return e+(i-e)*(s%2?.68:.34)};function Ph(s,t,e){let i=Math.max(45,e*Rl.after),n=1;for(;n<Jr.length&&bs(n)+i<=s;)n++;let r=bs(n);return s+t>r-Rl.before&&s<r+i?r+i:s}var jr=class{constructor(t){this.rng=new pe((t^1592611294)>>>0),this.last=[]}draw(t,e=[t]){let i=Jd.map(n=>[n,this.rng.next()+(e.includes(n)?10:0)+(this.last.includes(n)?5:0)]);return this.last=i.filter(([n])=>n!==t).sort((n,r)=>n[1]-r[1]).slice(0,2).map(([n])=>n),this.last}};var en=0,_i=1,Ln=2,Ih={L:_i,J:_i,G:_i,Z:_i,H:Ln,K:Ln},Ms=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s));function nr(s,t){return s.slideIn?t<=s.settle0?s.x:s.x+s.slideIn*Ms((t-s.settle0)/(s.settle1-s.settle0)):!s.amp||t<=s.settle0?s.x:s.x+s.amp*Math.sin((t-s.settle0)*s.freq)*Ms((t-s.settle0)/(s.settle1-s.settle0))}function ea(s,t,e){if(s.type==="popup"){let i=1-Ms((t-s.settle0)/(s.settle1-s.settle0));e.y0=s.y0,e.y1=s.y1*i-.05,e.k=i}else if(s.shift){let i=Ms((t-s.settle0)/(s.settle1-s.settle0));e.y0=s.y0+s.shift*i,e.y1=s.y1+s.shift*i,e.k=1-i}else e.y0=s.y0,e.y1=s.y1,e.k=1;return e}var Pl={B:{type:"block",y0:0,y1:3.4,len:1.6},L:{type:"low",y0:0,y1:.95,len:.6},H:{type:"high",y0:.75,y1:3.6,len:.7},M:{type:"mover",y0:0,y1:2.6,len:1.8},P:{type:"popup",y0:0,y1:3.4,len:1.6},J:{type:"low",y0:0,y1:.95,len:.6,shift:2.6},K:{type:"high",y0:.75,y1:3.6,len:.7,shift:-.75},G:{type:"pit",y0:-3,y1:.2,len:6},C:{type:"crusher",y0:0,y1:3,len:1.5},D:{type:"drop",y0:0,y1:3.4,len:1.6,shift:12},R:{type:"roller",y0:0,y1:2.6,len:2.4,roll:1},W:{type:"pendulum",y0:.15,y1:3,len:2.2},Z:{type:"laser",y0:0,y1:.9,len:.4}},jd="LHJKGZ",Qd=[["scatter",0,3,1],["hurdles",0,2,1],["ducks",250,2,1],["weave",700,2,2.2],["needle",800,1.5,2],["corridor",1e3,1.4,1.6],["movers",1200,1.5,2.4],["mixed",1300,1.5,3],["slalom",1700,1,2.4],["popups",1900,1,2.2],["squeeze",2200,.8,1.5],["shifters",2400,.8,2],["gauntlet",3e3,.5,4],["pits",900,1.2,1.8],["crushers",1500,1,2],["drops",1700,1,2],["lasers",1e3,1.2,1.8],["rollers",1300,1,2],["pendulums",1600,1,2]],tf=["movers","popups","shifters","crushers","drops","rollers","pendulums"],ir=[{name:"THE WARDEN",attacks:["drops","lasers","drops","needle"]},{name:"THE JUGGERNAUT",attacks:["rollers","crushers","rollers","scatter"]},{name:"THE HYDRA",attacks:["pendulums","popups","movers","pendulums"]},{name:"THE MANTA",attacks:["lasers","shifters","drops","lasers"]},{name:"THE COLOSSUS",attacks:["crushers","pendulums","popups","crushers"]},{name:"THE SERPENT",attacks:["rollers","movers","lasers","weave"]}],ef=["gauntlet","squeeze","slalom","needle","popups"],ii={magnet:{name:"MAGNET",desc:"Every orb flies to you",time:9,tint:"#38d8ff"},double:{name:"DOUBLE SCORE",desc:"Everything pays twice",time:9,tint:"#ffc93a"},warp:{name:"TIME WARP",desc:"The world slows down",time:6,tint:"#b26bff"},barrier:{name:"BARRIER",desc:"Shrugs off the next hit",time:0,tint:"#46ff9c"},charge:{name:"OVERCHARGE",desc:"OVERDRIVE ready now",time:0,tint:"#ff5fd2"}},sr=Object.keys(ii),Qr=class{constructor(t,e){this.mode=t,this.rng=new pe(e),this.prng=new pe((e^5370206)+977),this.pows=[],this.powGap=2,this.bossN=this.prng.int(0,ir.length-1),this.obstacles=[],this.orbs=[],this.rows=[],this.path=[],this.phrases=[],this.pads=[],this.ev=0,this.lastEvent="",this.bossDone=!1,this.nextId=1,this.prev={s:0,end:20,lane:2,action:en},this.lastPhrase="",this.phrase=null,this.opening()}get d(){return Ah(this.mode,this.prev.end)}get v(){return ys(this.mode,this.prev.end)}ensure(t){for(;this.prev.end<t;)this.nextPhrase()}opening(){this.begin("opening"),this.reward(.9,2),this.row("LLLLL",2,{orbs:!0}),this.row("B.BBB",1,{orbs:!0}),this.row("BBB.B",3,{orbs:!0}),this.end()}begin(t,e=null){this.phrase={id:this.nextId++,name:t,event:e,s:this.prev.end,orbs:0,got:0,pads:0,padGot:0,hit:!1,end:1/0},this.phrases.push(this.phrase)}end(){this.phrase.end=this.prev.end+6,this.phrase=null,this.reward(this.mode.zen?2.2:1.35-.55*this.d,this.clampLane(this.rng.int(0,4),2))}nextPhrase(){let t=this.mode;if(t.boss!=null&&!this.bossDone&&this.prev.end>=t.length*.28){this.bossDone=!0,this.fight(t.boss);return}for(;Cl(this.ev)<this.prev.end-this.v*3;)this.ev++;if(this.prev.end+this.v>=Cl(this.ev)){let o=this.ev++;!t.zen&&!t.length&&o%6===2?this.fight(this.bossN++%ir.length):this.event();return}let e=this.rng,i=this.d,n=this.prev.end+this.mode.diffOffset,r=Qd.filter(([o,l])=>o!==this.lastPhrase&&(this.mode.phrases?this.mode.phrases.includes(o):n>=l||this.mode.early&&tf.includes(o))&&!(this.mode.zen&&ef.includes(o))).map(([o,,l,c])=>[o,l+(c-l)*i]),a=e.weighted(r);this.lastPhrase=a,this.begin(a),this[a](Math.round(4+4*i*e.range(.7,1.1))),this.end()}clampLane(t,e){let i=this.prev.lane;return Math.max(0,Math.min(4,Math.max(i-e,Math.min(i+e,t))))}step(t=2,e=0){let i=this.prev.lane,n=[];for(let r=0;r<5;r++){let a=Math.abs(r-i);a<=t&&a>=e&&n.push([r,a===0?.6:a===1?2:1.5])}return this.rng.weighted(n)}need(t,e){let i=Math.abs(t-this.prev.lane),n=this.prev.action,r=.2+.125*i;return e!==en&&(r=Math.max(r,.42+.05*i)),n===_i&&e!==en&&(r=Math.max(r,.74)),n===Ln&&e===_i&&(r=Math.max(r,.56)),r}gap(t,e,i=1,n=2){let r=(1.02-.56*this.d)*i*(this.mode.gapScale||1),a=this.prev.end+Math.max(r,this.need(t,e))*this.v;return Ph(a,n,this.v)-this.prev.end}newRow(t){return{id:this.nextId++,s:t,end:t,phrase:this.phrase,n:0,passed:!1,near:!1,hit:!1}}row(t,e,i={}){let n=this.rng,r=this.v,a=Ih[t[e]]||en,o=this.prev.end+this.gap(e,a,i.scale),l=this.newRow(o);for(let c=0;c<5;c++){let h=t[c];if(h===".")continue;let u=c;if(jd.includes(h))for(;u+1<5&&t[u+1]===h;)u++;let d=this.add(Pl[h],o,(Ae(c)+Ae(u))/2,(u-c+1)*2.2/2-.12,l);h==="M"?(d.amp=n.range(2.6,4.6)*(n.chance(.5)?1:-1),d.freq=Math.PI*2/(r*n.range(1.1,1.5)),d.settle0=r*.42,d.settle1=r*1):h==="P"?(d.settle0=r*.78,d.settle1=r*1.3):h==="C"?(d.slideIn=(Math.sign(d.x-Ae(e))||1)*9,d.settle0=r*.55,d.settle1=r*1.25):h==="D"?(d.settle0=r*.62,d.settle1=r*1.3):h==="R"?(d.settle0=0,d.settle1=r*1.5):h==="W"?(d.amp=n.range(3,5)*(n.chance(.5)?1:-1),d.freq=Math.PI*2/(r*n.range(1.4,1.8)),d.settle0=r*.48,d.settle1=r*1.1):h==="Z"?(d.slideIn=(Math.sign(d.x)||(n.chance(.5)?1:-1))*11,d.settle0=r*.6,d.settle1=r*1.2):(h==="J"||h==="K")&&(d.settle0=r*.72,d.settle1=r*1.15),c=u}return this.commit(l,e,a,i)}add(t,e,i,n,r){let a={id:this.nextId++,...t,s:e,x:i,hw:n,row:r,danger:-9,dead:!1,passed:!1,warned:!1};return this.obstacles.push(a),r.n++,r.end=Math.max(r.end,e+a.len),a}commit(t,e,i,n={}){this.rows.push(t);let r={s:t.s,end:t.end,lane:e,action:i},a=n.orbs?1:this.mode.zen?.95:.62;return this.rng.chance(a)&&this.trail(this.prev,r),this.prev=r,this.path.push(r),r}trail(t,e,i=1){let n=this.v,r=e.s-t.end,a=Math.max(3.2,n*.072)/i,o=Ae(t.lane),l=Ae(e.lane),c=Math.min(r*.6,n*.42),h=n*se.jumpTime*.5,u=(f,p)=>{let x=(p-(f.s+f.end)/2)/h;return f.action===_i?Math.max(0,1-x*x)*se.jumpHeight:0},d=e.s+(e.action===_i?h*.4:-1);for(let f=t.end+2;f<d;f+=a){let p=o+(l-o)*Ms((f-t.end-1)/c),x=e.action===Ln&&e.s-f<n*.14?.45:.7;this.orb(f,p,x+Math.max(u(t,f),u(e,f)))}}orb(t,e,i,n=!1,r=!1){(!this.mode.length||t<this.mode.length)&&(this.orbTotal=(this.orbTotal||0)+1),this.orbs.push({id:this.nextId++,s:t,x:e,y:i,prism:n,strike:r,phrase:n?null:this.phrase,got:!1,px:e,py:i,pull:0}),this.phrase&&!n&&this.phrase.orbs++}reward(t,e){let i=this.rng,n=this.v,r=this.prev,a=Math.max(t,.5)*n,o=r.end+4,l=Math.floor(a/Math.max(3.2,n*.072)),c=Ae(r.lane),h=Ae(e),u=i.chance(.35)&&!r.action?1.1:0;for(let f=0;f<l;f++){let p=f/l,x=(o+p*a-(r.s+r.end)/2)/(n*se.jumpTime*.5),m=r.action===_i?Math.max(0,1-x*x)*se.jumpHeight:0;this.orb(o+p*a,c+(h-c)*Ms(p*1.3)+Math.sin(p*9)*u*p*(1-p)*4,.7+m)}if(r.s>0&&i.chance(.5)){let f=e<=2?e+i.int(1,2):e-i.int(1,2);this.orb(o+a*.6,Ae(f),i.chance(.5)?2.3:.9,!0)}if(r.s>0&&!this.mode.noPowers&&--this.powGap<=0&&this.prng.chance(.45)){let f=sr.filter(x=>!(this.mode.zen&&x==="barrier")&&x!==this.lastPow),p=this.lastPow=this.prng.pick(f);this.powGap=2+this.prng.int(0,2),this.pows.push({id:this.nextId++,s:o+a*.82,x:Ae(e),y:1.05,kind:p,got:!1})}let d={s:o+a,end:o+a,lane:e,action:en};this.prev=d,this.path.push(d)}event(){let t=(this.mode.zen?["rush","boost"]:["rush","surge","boost"]).filter(i=>i!==this.lastEvent),e=this.lastEvent=this.rng.pick(t);this.begin(e,e),this[e](),this.end()}hop(t,e,i=1,n=!1){let r=this.prev.end+Math.max(this.need(t,en)*this.v,.5*e*this.v),a={s:r,end:r,lane:t,action:en};this.trail(this.prev,a,i),n&&(this.pads.push({id:this.nextId++,s:r,x:Ae(t),got:!1,phrase:this.phrase}),this.phrase.pads++),this.prev=a,this.path.push(a)}fight(t){this.begin("boss","boss");let e=ir[t],i=this.phrase;i.boss={kind:t,strikes:0},this.reward(2.4,this.prev.lane);for(let n=0;n<3;n++){for(let r=0;r<1+n+(n&&!this.mode.length?1:0);r++)this[e.attacks[(r+n)%e.attacks.length]](2);for(let r=0;r<4;r++)this.hop(this.step(1,r?1:0),.7),this.orb(this.prev.end,Ae(this.prev.lane),.95,!1,!0),i.boss.strikes++}i.boss.hp=Math.ceil(i.boss.strikes*.7),this.end()}rollers(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.8),i,"R");if(this.d>.4)for(let r=0;r<5;r++)r!==i&&n[r]==="."&&this.rng.chance(.3)&&(n[r]="B");this.row(n,i,{scale:1.05})}}pendulums(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.4),i,"W");this.row(n,i,{scale:1.15})}}lasers(t){for(let e=0;e<t;e++){let i=this.step(1);e%2&&this.d>.2?this.row(this.cells(this.density(),i),i):this.row(this.fillWith(this.cells(Math.floor(this.d*2.5),i),"Z"),i,{scale:1.05})}}rush(){let t=9+Math.round(this.d*4),e=this.prev.lane<2?1:-1;for(let i=0;i<t;i++)(this.prev.lane+e<0||this.prev.lane+e>=5)&&(e=-e,this.orb(this.prev.end+this.v*.2,Ae(this.prev.lane),1.6,!0)),this.hop(this.prev.lane+e,.62,2)}boost(){let t=7+Math.round(this.d*3);for(let e=0;e<t;e++)this.hop(this.step(1,1),.72,1,!0)}surge(){let t=2+Math.round(this.d*2),e=(this.mode.phrases||["needle","mixed","scatter"]).filter(i=>!["corridor","squeeze","gauntlet","slalom"].includes(i));for(let i=0;i<3;i++)this[this.rng.pick(e)](t)}cells(t,e,i="B"){let n=Array(5).fill("."),r=[0,1,2,3,4].filter(a=>a!==e);for(let a=0;a<t&&r.length;a++)n[r.splice(this.rng.int(0,r.length-1),1)[0]]=i;return n}fillWith(t,e){return t.map(i=>i==="."?e:i)}density(){return Math.min(4,1+Math.floor(this.d*3.2+this.rng.next()*1.4))}scatter(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(this.density(),i);i!==this.prev.lane&&this.rng.chance(.7)&&(n[this.prev.lane]="B"),this.row(n,i)}}bars(t,e){for(let i=0;i<t;i++){let n=this.step(1);i%2&&this.d>.12?this.row(this.cells(this.density(),n),n):this.row(this.fillWith(this.cells(Math.floor(this.d*3),n),e),n)}}hurdles(t){this.bars(t,"L")}ducks(t){this.bars(t,"H")}weave(t){let e=this.rng.chance(.5);for(let i=0;i<t;i++,e=!e){let n=this.step(this.d>.5?1:0);this.row(this.fillWith(this.cells(this.d>.4?2:0,n),e?"L":"H"),n)}}needle(t){for(let e=0;e<t;e++){let i=this.step(2,1);this.row(this.cells(4,i),i)}}slalom(t){let e=this.prev.lane<2?1:this.prev.lane>2?-1:this.rng.pick([1,-1]);for(let i=0;i<t+2;i++){(this.prev.lane+e<0||this.prev.lane+e>=5)&&(e=-e);let n=this.prev.lane+e;this.row(this.cells(4,n),n,{scale:i?.66:1,orbs:!0})}}mixed(t){for(let e=0;e<t;e++){let i=this.step(2),n=[];for(let r=0;r<5;r++)n.push(this.rng.weighted(r===i?[[".",1.2],["L",1.5],["H",1.5]]:[["B",2.4+this.d*2],["L",1],["H",1],[".",1.2-this.d]]));n.every(r=>r===".")&&(n[(i+1)%5]="B"),this.row(n,i)}}movers(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.8),i,"M");if(this.d>.45)for(let r=0;r<5;r++)r!==i&&n[r]==="."&&this.rng.chance(.4)&&(n[r]="B");this.d>.5&&this.rng.chance(.35)&&(n[i]=this.rng.pick(["L","H"])),this.row(n,i,{scale:1.1})}}popups(t){for(let e=0;e<t;e++){let i=this.step(2,1),n=this.cells(2+Math.floor(this.d*2),i,"P");n[this.prev.lane]="P",this.row(n,i)}}shifters(t){for(let e=0;e<t;e++){let i=this.step(1);this.row(this.fillWith(this.cells(Math.floor(this.d*2.4),i),this.rng.pick(["J","K"])),i,{scale:1.1})}}corridor(t){for(let e=0;e<Math.ceil(t/3);e++){let i=this.step(2,1),n=this.v,r=n*this.rng.range(.9,1.3),a=this.prev.end+this.gap(i,en,1.1,r),o=this.newRow(a),l={type:"wall",y0:0,y1:2.6,len:r};for(let u=0;u<5;u++)u!==i&&this.add(Math.abs(u-i)===1?l:Pl.B,a,Ae(u),.98,o);o.end=a+2,this.commit(o,i,en,{orbs:!0});let c=this.rng.pick(["L","H"]),h=this.newRow(a+r*.55);this.add(Pl[c],h.s,Ae(i),.98,h),this.commit(h,i,Ih[c],{orbs:!0}),this.prev={...this.prev,end:a+r},this.path.push({s:a+r,end:a+r,lane:i,action:en})}}squeeze(t){for(let e=0;e<Math.ceil(t/3);e++){let i=this.clampLane(this.rng.int(1,3),2),n=Array(5).fill("."),r=[0,4,1,3,2].filter(a=>a!==i);for(let a=0;a<3;a++)n[r[a]]="B",a===2&&(n[r[3]]="B"),this.row([...n],i,{scale:.62,orbs:!0});this.row(this.rng.pick(["LLLLL","HHHHH"]),i)}}gauntlet(t){for(let e=0;e<t+1;e++)this[this.rng.pick(["needle","mixed","movers","popups","shifters","weave","pits","crushers","drops","lasers","rollers","pendulums"])](1)}pits(t){for(let e=0;e<t;e++){let i=this.step(1),n=this.cells(Math.max(0,this.density()-1),i);if(this.d>.25&&this.rng.chance(.3))this.row("GGGGG",i);else{n[i]="G";for(let r of[i-1,i+1])n[r]==="."&&this.rng.chance(.25+this.d*.4)&&(n[r]="G");this.row(n,i)}}}crushers(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(2+Math.floor(this.d*1.6),i,"C");this.row(n,i,{scale:1.12})}}drops(t){for(let e=0;e<t;e++){let i=this.step(2,1),n=this.cells(1+Math.floor(this.d*2.4),i,"D");n[this.prev.lane]="D",this.row(n,i,{scale:1.08})}}prune(t){let e=(i,n)=>{let r=0;for(;r<i.length&&n(i[r]);)r++;r&&i.splice(0,r)};this.obstacles.length&&this.obstacles[0].s<t&&(this.obstacles=this.obstacles.filter(i=>i.s+i.len>t)),this.orbs.length&&(this.orbs[0].s<t||this.orbs[0].got)&&(this.orbs=this.orbs.filter(i=>i.s>t&&!i.got)),e(this.pads,i=>i.s<t),e(this.pows,i=>i.s<t),e(this.rows,i=>i.passed),e(this.path,i=>i.end<t),e(this.phrases,i=>i.done)}};var nf=1/120,Il={y0:0,y1:0,k:1},ia=(s,t,e)=>Math.max(t,Math.min(e,s)),Ll=s=>ia(Math.round(s/2.2+4/2),0,4),rr=class{constructor(t,e,i="meridian"){this.mode=t,this.world=i,this.visited=[i],this.deck=new jr(e),this.lastDir=1,this.gen=new Qr(t,e),this.events=[],this.boss=null,this.time=0,this.dist=0,this.boost=.35,this.speed=t.v0*1.35,this.timeLeft=t.limit||0,this.p={x:0,y:0,vx:0,vy:0,lane:2,ground:!0,slide:0,slideHeld:!1,jumpBuf:0,mouse:null,h:se.height},this.score=0,this.combo=0,this.mult=1,this.comboT=0,this.energy=t.startEnergy,this.ready=!1,this.od=0,this.odUsed=0,this.odSmash=0,this.odBlend=0,this.grace=0,this.shield=t.shield,this.shieldT=0,this.invuln=0,this.slow=0,this.pw={magnet:0,double:0,warp:0},this.bubble=!1,this.warpBlend=0,this.orbStreak=0,this.orbT=0,this.alive=!0,this.over=!1,this.finished=!1,this.sector=1,this.lastHit=0,this.odTime=t.odTime||Di.time,this.odMax=t.odMax||Di.maxTime,this.comboTime=t.comboTime||er,this.magnet=t.magnet||1,this.odTier=t.odTier||0,t.length?this.portal={s:t.length,worlds:[i,i],finish:!0}:this.nextPortal(),this.stats={orbs:0,prisms:0,bosses:0,events:0,powers:0,near:0,dodges:0,perfect:0,smashes:0,bestSmash:0,overdrives:0,hits:0,maxCombo:0,maxMult:1,worlds:1,maxSpeed:0,jumps:0,slides:0,nearStreak:0,bestNearStreak:0,cleanDist:0},this.gen.ensure(bl)}emit(t,e={}){e.type=t,this.events.push(e)}get invincible(){return this.od>0||this.grace>0}get multTotal(){return this.mult*(this.od>0?2:1)*(this.surge?2:1)*(this.pw.double>0?2:1)}move(t){let e=this.p,i=ia(e.lane+t,0,4);e.mouse=null,this.lastDir=t,i!==e.lane&&(e.lane=i,this.emit("lane",{dir:t}))}setMouse(t){this.p.mouse=ia(t,-1,1)*Ae(4)}jump(){this.p.jumpBuf=se.jumpBuffer}slide(){let t=this.p;t.slideHeld=!0,t.ground||(t.vy=Math.min(t.vy,-26)),t.slide<=0&&(this.stats.slides++,this.emit("slide")),t.slide=se.slideTime,t.jumpBuf=0}slideEnd(){this.p.slideHeld=!1}overdrive(){return!this.alive||this.over||this.energy<100||this.od>0?!1:(this.od=this.odTime,this.odUsed=this.odTime,this.odSmash=0,this.energy=0,this.ready=!1,this.grace=0,this.stats.overdrives++,this.comboT=this.comboTime,this.emit("overdrive",{tier:this.odTier}),this.odTier>=2&&this.blast(45),!0)}update(t){if(!this.alive||this.over)return;let e=Math.max(1,Math.ceil(t/nf));for(let i=0;i<e&&this.alive&&!this.over;i++)this.step(t/e);this.gen.ensure(this.dist+bl),this.gen.prune(this.dist-16)}step(t){let e=this.mode,i=this.p,n=this.stats;this.time+=t,this.odBlend+=((this.od>0?1:0)-this.odBlend)*(1-Math.exp(-t*(this.od>0?9:2.6))),this.boost*=Math.exp(-t*1.4),this.slow*=Math.exp(-t*2.4),this.warpBlend+=((this.pw.warp>0?1:0)-this.warpBlend)*(1-Math.exp(-t*3));for(let c in this.pw)this.pw[c]>0&&(this.pw[c]-=t)<=0&&(this.pw[c]=0,this.emit("powerEnd",{kind:c}));this.speed=ys(e,this.dist)*(1+(Di.speed-1)*this.odBlend+this.boost)*(1-this.slow)*(1-.3*this.warpBlend);let r=this.speed*t;if(this.dist+=r,n.maxSpeed=Math.max(n.maxSpeed,Jn(this.speed)),n.cleanDist=Math.max(n.cleanDist,this.dist-this.lastHit),this.score+=r*gi.metre*this.multTotal,e.limit&&(this.timeLeft-=t)<=0){this.timeLeft=0,this.over=!0,n.bestSmash=Math.max(n.bestSmash,this.odSmash),this.emit("timeup");return}this.od>0&&(this.od-=t)<=0&&(this.od=0,this.grace=Di.grace,n.bestSmash=Math.max(n.bestSmash,this.odSmash),this.emit("odend",{smashed:this.odSmash,tier:this.odTier}),this.odTier>=5&&(this.grace=Math.max(this.grace,.6),this.blast(80,!0))),this.grace=Math.max(0,this.grace-t),this.invuln=Math.max(0,this.invuln-t),e.regen&&this.shield<e.shield&&(this.shieldT+=t)>=e.regen&&(this.shield=e.shield,this.shieldT=0,this.emit("shield")),(this.orbT-=t)<=0&&(this.orbStreak=0),this.combo>0&&this.od<=0&&(this.comboT-=t)<=0&&this.fadeCombo();let a=i.mouse!==null,o=a?i.mouse:Ae(i.lane),l=i.x;if(i.x+=(o-i.x)*(1-Math.exp(-t*(a?se.mouseSharpness:se.laneSharpness))),a&&(i.lane=Ll(i.x)),this.dist>=this.portal.s)if(!this.portal.finish)this.enterPortal();else{this.over=this.finished=!0,this.portal.s=1e12,this.emit("finish");return}i.slide>0&&(i.slide-=t,i.slideHeld&&(i.slide=Math.max(i.slide,.05))),i.jumpBuf>0&&(i.jumpBuf-=t,i.ground&&(i.vy=se.jumpVel,i.ground=!1,i.slide=0,i.slideHeld=!1,i.jumpBuf=0,n.jumps++,this.emit("jump"))),i.ground||(i.vy-=se.gravity*t,i.y+=i.vy*t,i.y<=0&&(i.y=0,i.ground=!0,this.emit("land",{v:-i.vy}),i.vy=0)),i.h=i.slide>0?se.slideHeight:se.height,this.collide(l),this.alive&&(i.vx=(i.x-l)/t,this.collect(t),this.passRows())}nextPortal(){this.portal={s:bs(this.sector),worlds:this.deck.draw(this.world,this.visited),near:!1}}get portalSide(){return this.p.x<-.3?0:this.p.x>.3?1:this.lastDir<0?0:1}enterPortal(){let t=this.portalSide,e=!this.visited.includes(this.portal.worlds[t]);this.world=this.portal.worlds[t],this.sector++,e&&(this.visited.push(this.world),this.stats.worlds=this.visited.length),this.emit("portal",{world:this.world,side:t,fresh:e,n:this.sector,pts:this.addScore(e?gi.discover:gi.portal)}),this.addCombo(3,!0),this.nextPortal()}collide(t){let e=this.p,i=this.speed;for(let n of this.gen.obstacles){let r=n.s-this.dist;if(r>i*2)break;if(!n.warned&&n.settle1&&r<n.settle1&&(n.warned=!0,this.emit("warn",{o:n,x:n.x})),n.dead||n.passed)continue;if(r+n.len<=-se.halfLen){n.passed=!0,this.passObstacle(n);continue}if(r>i*.45)continue;let a=nr(n,Math.max(0,r)),o=n.hw+se.halfW;if(ea(n,Math.max(0,r),Il),Math.abs(e.x-a)<o&&e.y<Il.y1-.08&&e.y+e.h>Il.y0+.04){if(r>=se.halfLen){n.danger=this.time;continue}if(!(n.type==="pit"&&this.invincible)){if(this.invincible){this.smash(n,a);continue}if(n.type!=="wall"&&o-Math.abs(e.x-a)<se.edgeGrace){let c=Math.sign(t-a)||Math.sign(e.x-a)||1;e.x=a+c*(o+.01),e.mouse===null&&Math.abs(Ae(e.lane)-a)<o&&(e.lane=Ll(e.x+c*2.2*.45)),this.time-n.scraped<.25||(n.scraped=this.time,this.emit("scrape",{x:e.x-c*.5,side:c,edge:!0}));continue}if(n.type==="wall"&&Math.abs(t-a)>=o-.02&&r<-se.halfLen){let c=Math.sign(t-a)||1;e.x=a+c*o,e.mouse===null&&(e.lane=Ll(e.x)),this.time-n.scraped<.25||(n.scraped=this.time,this.emit("scrape",{x:e.x-c*.5,side:c}));continue}if(this.invuln>0){n.dead=!0,n.row.hit=!0,this.emit("ghost",{o:n,x:a});continue}if(this.hit(n,a),!this.alive)return}}}}passObstacle(t){if(t.row.near||t.row.hit||this.invincible)return;let e=this.p,i=this.time-t.danger,n=Math.abs(e.x-t.x)-t.hw-se.halfW,r=n<0;if(i<(r?.17:.24)||!r&&n<.28&&t.type!=="wall"){let a=this.stats;t.row.near=!0,a.near++,a.nearStreak++,a.bestNearStreak=Math.max(a.bestNearStreak,a.nearStreak);let o=this.addScore(gi.near*(this.mode.nearMul||1)*(1+Math.min(a.nearStreak-1,4)*.25));this.addEnergy(In.near),this.addCombo(3,!0),this.emit("near",{pts:o,streak:a.nearStreak,side:r?0:Math.sign(t.x-e.x)||1,o:t})}}passRows(){for(let t of this.gen.rows){if(t.end>this.dist-se.halfLen-.5)break;t.passed||(t.passed=!0,!t.hit&&(this.stats.dodges++,t.near||(this.stats.nearStreak=0),this.addCombo(1,!1),this.addEnergy(In.dodge),this.emit("dodge")))}this.surge=!1;for(let t of this.gen.phrases){if(t.s-this.speed*(t.boss?2.6:1.9)>this.dist)break;t.event&&(t.told||(t.told=!0,t.boss?(this.boss={...t.boss,max:t.boss.hp,name:ir[t.boss.kind].name,down:!1,ph:t},this.emit("bossIn",{boss:this.boss})):this.emit("event",{name:t.event})),t.event==="surge"&&this.dist>=t.s&&this.dist<t.end&&(this.surge=!0))}for(let t of this.gen.phrases){if(t.end>this.dist)break;if(!t.done){if(t.done=!0,t.boss){this.boss&&!this.boss.down&&this.emit("bossEscape",{boss:this.boss}),this.boss=null;continue}if(t.event){let e=t.event==="rush"?t.got>=t.orbs*.85:t.event==="boost"?t.padGot>=t.pads-1:!t.hit;e&&(this.stats.events=(this.stats.events||0)+1),this.emit("eventEnd",{name:t.event,ok:e,pts:e?this.addScore(gi.event):0,got:t.event==="boost"?t.padGot:t.got,of:t.event==="boost"?t.pads:t.orbs}),e&&(this.addEnergy(In.perfect),this.addCombo(5,!0));continue}if(!t.hit&&t.orbs>=6&&t.got>=t.orbs*.85){this.stats.perfect++;let e=this.addScore(gi.perfect);this.addEnergy(In.perfect),this.addCombo(5,!0),this.emit("perfect",{pts:e})}}}}collect(t){let e=this.p,i=this.od>0,n=e.y+e.h*.6;for(let r of this.gen.orbs){let a=r.s-this.dist;if(a>46)break;if(r.got||a<-2.5)continue;if(i||r.pull>0||this.pw.magnet>0&&a<34){r.pull=Math.min(1,r.pull+t*4);let l=1-Math.exp(-t*26*r.pull*(1-ia(a/46,0,1)));r.px+=(e.x-r.px)*l,r.py+=(n-r.py)*l}let o=this.magnet;Math.abs(a)<1.3*o&&Math.abs(r.px-e.x)<(r.prism?1.3:1.15)*o&&Math.abs(r.py-n)<1.25*o&&this.take(r,i)}for(let r of this.gen.pows){let a=r.s-this.dist;if(a>3)break;r.got||a<-2||Math.abs(a)<1.5&&Math.abs(r.x-e.x)<1.5&&Math.abs(r.y-n)<1.8&&this.power(r)}for(let r of this.gen.pads){let a=r.s-this.dist;if(a>3)break;r.got||a<-2||Math.abs(a)<1.6&&Math.abs(r.x-e.x)<1.35&&e.y<1.6&&(r.got=!0,r.phrase&&r.phrase.padGot++,this.boost=Math.min(.42,this.boost+.2),this.addEnergy(In.prism*.4),this.addCombo(2,!0),this.emit("pad",{pts:this.addScore(gi.pad),x:r.x}))}}power(t){t.got=!0,this.stats.powers++;let e=t.kind,i=ii[e];i.time&&(this.pw[e]=i.time),e==="barrier"&&(this.bubble=!0),e==="charge"&&(this.od>0?this.extend(2.5):(this.energy=99.9,this.addEnergy(1))),this.addCombo(3,!0),this.emit("power",{kind:e,x:t.x,pts:this.addScore(gi.pad*2)})}take(t,e){t.got=!0,t.phrase&&t.phrase.got++,this.orbStreak++,this.orbT=.9,this.stats.orbs++,t.prism&&this.stats.prisms++,t.strike&&this.strike(e);let i=this.addScore((t.prism?gi.prism:gi.orb)*(e?Di.orbValue*(this.odTier>=3?2:1):1));e?this.extend(t.prism?.8:Di.orbExtend):this.addEnergy(t.prism?In.prism:In.orb),this.addCombo(t.prism?5:1,!0),this.emit("orb",{o:t,pts:i,streak:this.orbStreak,prism:t.prism,hot:e})}strike(t){let e=this.boss;!e||e.down||(e.hp=Math.max(0,e.hp-(t?2:1)),this.addScore(gi.strike),this.emit("strike",{boss:e}),e.hp<=0&&(e.down=!0,this.stats.bosses=(this.stats.bosses||0)+1,(this.stats.bossKinds||=[]).push(e.kind),this.addEnergy(40),this.addCombo(10,!0),this.emit("bossDown",{boss:e,pts:this.addScore(gi.boss)})))}extend(t){let e=Math.min(t,this.odMax-this.odUsed,this.odTime-this.od);e>0&&(this.od+=e,this.odUsed+=e)}blast(t,e=!1){let i=0;for(let n of this.gen.obstacles){let r=n.s-this.dist;if(r>t)break;n.dead||n.passed||n.type==="pit"||r+n.len<-1||(this.smash(n,nr(n,Math.max(0,r)),!0),i++)}this.emit("blast",{range:t,n:i,nova:e})}smash(t,e,i=!1){let n=this.od>0||i;t.dead=!0,t.row.near=!0;let r=0;n&&(this.stats.smashes++,this.odSmash++,r=this.addScore(gi.smash*(this.odTier>=4?2:1)),this.od>0&&this.extend(Di.smashExtend),this.addCombo(this.odTier>=1?2:1,!0)),this.emit("smash",{o:t,x:e,pts:r,n:this.odSmash,blast:i})}hit(t,e){let i=this.mode;if(t.dead=!0,t.row.hit=!0,t.row.phrase&&(t.row.phrase.hit=!0),this.stats.nearStreak=0,i.zen){this.invuln=.5,this.slow=.18,this.emit("ghost",{o:t,x:e,zen:!0});return}if(this.bubble){this.bubble=!1,this.invuln=1.2,this.emit("bubble",{o:t,x:e});return}this.stats.hits++,this.lastHit=this.dist;let n=this.combo;if(this.setCombo(0),i.lethal&&this.shield<=0){this.alive=!1,this.stats.bestSmash=Math.max(this.stats.bestSmash,this.odSmash),this.emit("death",{o:t,x:e,lost:n});return}i.lethal&&(this.shield--,this.shieldT=0),i.hitPenalty&&(this.timeLeft=Math.max(.01,this.timeLeft-i.hitPenalty)),this.invuln=1.6,this.slow=.5,this.emit("hit",{o:t,x:e,lost:n,penalty:i.hitPenalty})}addScore(t){let e=Math.round(t*this.multTotal);return this.score+=e,e}addEnergy(t){this.od>0||(this.energy=Math.min(100,this.energy+t*(this.mode.energyMul||1)),this.energy>=100&&!this.ready&&(this.ready=!0,this.emit("ready")))}addCombo(t,e){e&&(this.comboT=this.comboTime),this.setCombo(this.combo+t)}setCombo(t){let e=this.mult,i=0;for(;i+1<Yn.length&&t>=Yn[i+1];)i++;this.combo=t,this.mult=i+1,this.stats.maxCombo=Math.max(this.stats.maxCombo,t),this.stats.maxMult=Math.max(this.stats.maxMult,this.mult),this.mult!==e&&this.emit("mult",{up:this.mult>e,mult:this.mult})}fadeCombo(){this.comboT=1.3,this.setCombo(this.mult>1?Yn[this.mult-1]-1:0),this.emit("fade")}};var Ss=class{constructor({useOD:t=!1,err:e=0,rand:i=Math.random}={}){Object.assign(this,{useOD:t,err:e,rand:i,done:null,seen:null,miss:!1})}update(t){let e=t.dist,i=t.speed;this.useOD&&t.energy>=100&&t.overdrive();let n=t.gen.path.find(o=>o.end+se.halfLen+.1>e);if(!n||(this.seen!==n&&(this.seen=n,this.miss=this.rand()<this.err),this.miss)||(n.lane!==t.p.lane&&t.move(Math.sign(n.lane-t.p.lane)),this.done===n))return;let r=(n.s+n.end)/2-e,a=Math.abs(t.p.x-Ae(n.lane))<1.6;n.action===_i&&r<i*se.jumpTime*.5&&a&&(t.jump(),this.done=n),n.action===Ln&&r<i*.2+.5&&(t.slide(),t.slideEnd(),this.done=n)}};var re=(s,t,e,i,n,r=null)=>({id:s,name:t,desc:e,goal:i,value:n,reward:r}),jn=[re("ignition","IGNITION","Activate OVERDRIVE",1,s=>s.overdrives,["trail","helix"]),re("warm","WARMED UP","Reach a x3 multiplier",3,s=>s.maxMult,["orb","shard"]),re("close","TOO CLOSE","5 near misses in one run",5,s=>s.near,["fx","shards"]),re("escape","ESCAPE VELOCITY","Travel 1,500 m in one run",1500,s=>s.dist,["env","hexcore"]),re("clean","CLEAN LINE","4 perfect sequences in one run",4,s=>s.perfect,["orb","halo"]),re("wreck","WRECKING LIGHT","Smash 12 hazards in one OVERDRIVE",12,s=>s.bestSmash,["od","fracture"]),re("overclock","OVERCLOCKED","Reach a x6 multiplier",6,s=>s.maxMult,["trail","ribbon"]),re("horizon","EVENT HORIZON","Travel 4,000 m in one run",4e3,s=>s.dist,["env","prism"]),re("razor","RAZOR","15 near misses in one run",15,s=>s.near,["trail","pulse"]),re("wish","DEATH WISH","4 near misses back to back",4,s=>s.bestNearStreak,["fx","rings"]),re("chain","CHAIN REACTION","4 OVERDRIVES in one run",4,s=>s.overdrives,["od","singularity"]),re("untouched","UNTOUCHED","3,000 m without taking a hit",3e3,s=>s.mode==="zen"?0:s.cleanDist,["trail","spectrum"]),re("seven","SEVEN FIGURES","Score 1,000,000 in Classic",1e6,s=>s.mode==="classic"?s.score:0,["env","blackline"]),re("clock","AGAINST THE CLOCK","Score 750,000 in Time Attack",75e4,s=>s.mode==="time"?s.score:0,["fx","pixels"]),re("flow","FLOW STATE","Collect 300 orbs in one Zen run",300,s=>s.mode==="zen"?s.orbs:0,["orb","cube"]),re("driver","DAILY DRIVER","Finish a Daily Challenge run",1,s=>s.mode==="daily"&&s.finished?1:0,["orb","delta"]),re("again","ONE MORE TIME","Beat your own Daily best on the same day",1,s=>s.mode==="daily"&&s.finished&&s.prevDaily>0&&s.score>s.prevDaily?1:0,["trail","comet"]),re("terminal","TERMINAL VELOCITY","Travel 8,000 m in one run",8e3,s=>s.dist,["od","whiteout"]),re("barrier","SOUND BARRIER","Hit 1,235 km/h",1235,s=>s.maxSpeed,["paint","chrome"]),re("cold","COLD RUN","Travel 2,500 m without OVERDRIVE",2500,s=>s.overdrives||s.mode==="zen"?0:s.dist,["paint","frost"]),re("redline","REDLINE","Reach the maximum x8 multiplier",8,s=>s.maxMult,["paint","inferno"]),re("jumper","WORLD HOPPER","Visit 4 worlds in one run",4,s=>s.worlds,["trail","prismatic"]),re("voyager","VOYAGER","Visit 8 worlds in one run",8,s=>s.worlds,["orb","star"]),re("campaign","CAMPAIGN",`Finish all ${Ue.length} levels`,Ue.length,(s,t)=>Ue.filter((e,i)=>Kn.some(n=>t.levels[i]?.[n]?.stars?.[0])).length,["paint","gold"]),re("ace","ACE","Earn all three stars on a Hard level",1,(s,t)=>Object.values(t.levels).some(e=>e.hard?.stars?.every(Boolean))?1:0,["paint","carbon"]),re("tourist","GRAND TOUR",`Race in all ${Object.keys(Te).length} worlds`,Object.keys(Te).length,(s,t)=>t.envs.length,["od","solar"]),re("slayer","GIANT SLAYER","Bring down a boss",1,s=>s.bosses||0,["paint","tiger"]),re("titan","TITAN FALL","Bring down two bosses in one run",2,s=>s.bosses||0,["paint","royal"]),re("showtime","SHOWTIME","Clear 6 events in one run",6,s=>s.events||0,["paint","sunset"]),re("powertrip","POWER TRIP","Collect 6 power-ups in one run",6,s=>s.powers||0,["paint","circuit"]),re("hunter","MONSTER HUNTER","Bring down all six bosses",6,(s,t)=>new Set([...t.bossKinds||[],...s.bossKinds||[]]).size,["paint","holo"])],fn={stock:["STOCK","Dark hull, lit in your world's colours","#10131c","#19e3ff","#ff2f9a",-1],crimson:["CRIMSON","Race red with white stripes","#d1122f","#ffffff","#2a0309",1],cobalt:["COBALT","Deep blue, ice-blue stripes","#1c4fe6","#4ff3ff","#070d26",1],volt:["VOLT","Hazard yellow, hot pink lines","#ffd21a","#ff2a7a","#1a1404",1],toxic:["TOXIC","Acid green and violet","#4dff3a","#b000ff","#06160a",1],pearl:["PEARL","Gloss white, magenta trim","#eef1f8","#ff3fa8","#9aa3b8",0],ember:["EMBER","Burnt orange over gunmetal","#ff6a14","#ffe08a","#22252c",1],chrome:["CHROME","Polished mirror finish","#cfd8e6","#19e3ff","#2b3240",4],frost:["FROST","Glacier fade, nose to tail","#e9fbff","#7fe6ff","#2a7dff",2],inferno:["INFERNO","Yellow-hot nose, red-hot tail","#ffd23a","#ffffff","#ff1a1a",2],gold:["GOLD","Solid gold, no compromise","#ffb81f","#ffffff","#5a3a00",4],carbon:["CARBON","Woven carbon, red pinstripe","#16181d","#ff2a2a","#0a0b0e",7],tiger:["TIGER","Orange and black stripes","#ff7a12","#ffe36a","#0d0806",5],royal:["ROYAL","Purple with gold trim","#6a1cff","#ffc93a","#1a0640",1],sunset:["SUNSET","Pink to orange fade","#ff3fa8","#fff1a8","#ff9a1a",2],circuit:["CIRCUIT","Black, with live circuitry","#0b0d13","#2bff9a","#0b0d13",6],holo:["HOLO","Shifts through every colour","#ffffff","#ffffff","#ffffff",3]},yi={paint:{name:"PAINT",items:Object.fromEntries(Object.entries(fn).map(([s,t])=>[s,[t[0],t[1]]]))},env:{name:"WORLD",items:Object.fromEntries(Object.values(Te).map(s=>[s.id,[s.name,s.desc]]))},trail:{name:"TRAIL",items:{ion:["ION","Twin engine wash"],helix:["HELIX","Two strands, one path"],ribbon:["RIBBON","A wide sheet of light"],pulse:["PULSE","Chevrons off each wingtip"],spectrum:["SPECTRUM","Four-line light staff"],comet:["COMET","Burning triple plume"],prismatic:["PRISMATIC","Every colour at once"]}},fx:{name:"IMPACT FX",items:{sparks:["SPARKS","Hot streaks"],shards:["SHARDS","Broken glass"],rings:["RINGS","Sonic ripples"],pixels:["PIXELS","Voxel scatter"]}},orb:{name:"ENERGY",items:{orb:["ORB","Standard issue"],shard:["SHARD","Cut crystal"],halo:["HALO","Hex rings"],cube:["CUBE","Perfect solids"],delta:["DELTA","Tetrahedra"],star:["STAR","Spiked sparks"]}},od:{name:"OVERDRIVE",items:{hyperlight:["HYPERLIGHT","Everything turns to light"],fracture:["FRACTURE","Reality splinters at the edges"],singularity:["SINGULARITY","Space bends around you"],whiteout:["WHITEOUT","Colour itself burns away"],solar:["SOLAR","Ride the flare"]}}},Lh={};for(let s of jn)s.reward&&(Lh[s.reward.join(":")]=s);var ar=(s,t)=>Lh[`${s}:${t}`]||null,na=class{constructor(t){this.save=t}get d(){return this.save.data}viaPortal(t,e){return t==="env"&&e!=="meridian"&&!ar(t,e)}has(t,e){if(this.viaPortal(t,e))return this.d.envs.includes(e);let i=ar(t,e);return!i||!!this.d.ach[i.id]}isNew(t,e){return(!!ar(t,e)||this.viaPortal(t,e))&&this.has(t,e)&&!this.d.seen.includes(`${t}:${e}`)}get newCount(){let t=0;for(let e in yi)for(let i in yi[e].items)this.isNew(e,i)&&t++;return t}markSeen(t){for(let e in yi[t].items)this.isNew(t,e)&&this.d.seen.push(`${t}:${e}`)}snapshot(t,e,i=!1){let n=t.stats,r=this.d.daily[_s()];return{...n,bestSmash:Math.max(n.bestSmash,t.odSmash),score:Math.floor(t.score),dist:t.dist,time:t.time,mode:t.mode.id,env:e,route:t.visited,finished:i,prevDaily:r?r.score:0}}check(t){let e=[];for(let i of jn)!this.d.ach[i.id]&&i.value(t,this.d)>=i.goal&&(this.d.ach[i.id]=new Date().toISOString(),e.push(i));return e.length&&this.save.write(),e}next(t){let e=null;for(let i of jn){if(this.d.ach[i.id])continue;let n=Math.min(1,i.value(t,this.d)/i.goal);(!e||n>e.pct)&&(e={a:i,pct:n,value:Math.min(i.goal,i.value(t,this.d))})}return e}commit(t){let e=this.d,i=e.totals,n=e.best[t.mode]||{score:0,dist:0,time:0,combo:0,speed:0};i.runs++,i.time+=t.time;for(let o of["dist","orbs","prisms","near","perfect","smashes","overdrives","hits","score"])i[o]+=t[o];for(let o of["maxCombo","maxMult","maxSpeed","bestSmash","bestNearStreak"])i[o]=Math.max(i[o],t[o]);let r=t.score>n.score,a=n.score;if(t.mode==="daily"){let o=_s(),l=e.daily[o]||{score:0,dist:0,runs:0};a=l.score,r=t.score>l.score,e.daily[o]={score:Math.max(l.score,t.score),dist:Math.max(l.dist,t.dist),runs:l.runs+1};let c=Object.keys(e.daily).sort();for(;c.length>60;)delete e.daily[c.shift()]}return t.mode==="level"?(this.save.write(),{isBest:!1,previous:0}):(e.best[t.mode]={score:Math.max(n.score,t.score),dist:Math.max(n.dist,t.dist),time:Math.max(n.time,t.time),combo:Math.max(n.combo,t.maxCombo),speed:Math.max(n.speed,t.maxSpeed)},this.save.write(),{isBest:r,previous:a})}commitLevel(t,{i:e,diff:i},n){this.commit(t);let r=this.d.levels[e]||={},a=r[i]||{stars:[!1,!1,!1],score:0},o=n.finished,l=[o,o&&n.stats.orbs>=n.gen.orbTotal*Sh,o&&n.stats.hits===0],c=a.stars.map((u,d)=>u||l[d]),h=c.filter(Boolean).length-a.stars.filter(Boolean).length;return r[i]={stars:c,score:o?Math.max(a.score,t.score):a.score},this.save.write(),{i:e,diff:i,got:l,stars:c,isBest:o&&t.score>a.score,previous:a.score,bonus:h*150*(1+Kn.indexOf(i)),next:o&&e+1<Ue.length?e+1:null}}levelBest(t,e){return{score:this.d.levels[t]?.[e]?.score||0,dist:0}}levelOpen(t){return t===0||Kn.some(e=>this.d.levels[t-1]?.[e]?.stars?.[0])}levelsDone(){return Ue.filter((t,e)=>Kn.some(i=>this.d.levels[e]?.[i]?.stars?.[0])).length}starCount(){let t=0;for(let e in this.d.levels)for(let i in this.d.levels[e])t+=this.d.levels[e][i].stars.filter(Boolean).length;return t}bestFor(t){return t==="daily"?this.d.daily[_s()]||{score:0,dist:0,runs:0}:this.d.best[t]||{score:0,dist:0}}};var tu=0,ac=1,eu=2;var Rr=1,iu=2,qs=3,zi=0,ke=1,he=2,hs=0,Xs=1,Mn=2,oc=3,lc=4,nu=5;var us=100,su=101,ru=102,au=103,ou=104,lu=200,cu=201,hu=202,uu=203,cc=204,hc=205,du=206,fu=207,pu=208,mu=209,gu=210,vu=211,xu=212,_u=213,yu=214,Ta=0,Aa=1,Ra=2,Bs=3,Ca=4,Pa=5,Ia=6,La=7,uc=0,bu=1,Mu=2,on=0,dc=1,fc=2,pc=3,mc=4,gc=5,vc=6,xc=7;var _c=300,ds=301,$s=302,ro=303,ao=304,Da=1e3,sn=1001,Na=1002,$e=1003,Su=1004;var Cr=1005;var Ye=1006,oo=1007;var Sn=1008;var Ti=1009,yc=1010,bc=1011,Ys=1012,lo=1013,Yi=1014,Zi=1015,Ai=1016,co=1017,ho=1018,fs=1020,Mc=35902,Sc=35899,wc=1021,Ec=1022,Ki=1023,yn=1026,wn=1027,Tc=1028,uo=1029,Vn=1030,fo=1031;var po=1033,Pr=33776,Ir=33777,Lr=33778,Dr=33779,mo=35840,go=35841,vo=35842,xo=35843,_o=36196,yo=37492,bo=37496,Mo=37488,So=37489,Nr=37490,wo=37491,Eo=37808,To=37809,Ao=37810,Ro=37811,Co=37812,Po=37813,Io=37814,Lo=37815,Do=37816,No=37817,Oo=37818,Uo=37819,Fo=37820,Bo=37821,ko=36492,zo=36494,Ho=36495,Go=36283,Vo=36284,Or=36285,Wo=36286;var dr=2300,Oa=2301,wa=2302,tc=2303,ec=2400,ic=2401,nc=2402;var wu=3200;var Ac=0,Eu=1,En="",Si="srgb",ns="srgb-linear",fr="linear",oe="srgb";var Ea=7680;var Tu=519,Au=512,Ru=513,Cu=514,Rc=515,Pu=516,Iu=517,Cc=518,Pc=519,Lu=35044,ps=35048;var Ic="300 es",Oi=2e3,pr=2001;function sf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function rf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Du(){let s=mr("canvas");return s.style.display="block",s}var Dh={},ks=null;function Lc(...s){let t="THREE."+s.shift();ks?ks("log",t,...s):console.log(t,...s)}function Nu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function It(...s){s=Nu(s);let t="THREE."+s.shift();if(ks)ks("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Lt(...s){s=Nu(s);let t="THREE."+s.shift();if(ks)ks("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ur(...s){let t=s.join(" ");t in Dh||(Dh[t]=!0,It(...s))}function Ou(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Uu={[Ta]:Ta,[Ra]:Ia,[Ca]:Ca,[Bs]:Pa,[Aa]:Aa,[Ia]:Ra,[La]:La,[Pa]:Bs},rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,Ua=180/Math.PI;function Ur(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[s&255]+ni[s>>8&255]+ni[s>>16&255]+ni[s>>24&255]+"-"+ni[t&255]+ni[t>>8&255]+"-"+ni[t>>16&15|64]+ni[t>>24&255]+"-"+ni[e&63|128]+ni[e>>8&255]+"-"+ni[e>>16&255]+ni[e>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function jt(s,t,e){return Math.max(t,Math.min(e,s))}function af(s,t){return(s%t+t)%t}function Nl(s,t,e){return(1-e)*s+e*t}function Fu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Dc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function of(s,t){if(t.constructor===Float32Array)return s;let e=Dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function lf(s,t){if(t.constructor===Float32Array)return s;let e=Dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),E=Math.sin(_);g=Math.sin(g*_)/E,o=Math.sin(o*_)/E,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ol.copy(this).projectOnVector(t),this.sub(Ol)}reflect(t){return this.sub(Ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new U,Nh=new Fi,Nt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],_=n[1],E=n[4],M=n[7],T=n[2],w=n[5],v=n[8];return r[0]=a*x+o*_+l*T,r[3]=a*m+o*E+l*w,r[6]=a*g+o*M+l*v,r[1]=c*x+h*_+u*T,r[4]=c*m+h*E+u*w,r[7]=c*g+h*M+u*v,r[2]=d*x+f*_+p*T,r[5]=d*m+f*E+p*w,r[8]=d*g+f*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new Nt,Oh=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uh=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cf(){let s={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(n.r=_n(n.r),n.g=_n(n.g),n.b=_n(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(n.r=Fs(n.r),n.g=Fs(n.g),n.b=Fs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===En?fr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ns]:{primaries:t,whitePoint:i,transfer:fr,toXYZ:Oh,fromXYZ:Uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:Oh,fromXYZ:Uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),s}var Jt=cf();function _n(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ws,Fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ws===void 0&&(ws=mr("canvas")),ws.width=t.width,ws.height=t.height;let n=ws.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ws}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=_n(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_n(e[i]/255)*255):e[i]=_n(e[i]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hf=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Fl(n[a].image)):r.push(Fl(n[a]))}else r=Fl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Fl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var uf=0,Bl=new U,vi=class s extends rn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=sn,n=sn,r=Ye,a=Sn,o=Ki,l=Ti,c=s.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Ur(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Da:t.x=t.x-Math.floor(t.x);break;case sn:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Da:t.y=t.y-Math.floor(t.y);break;case sn:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=_c;vi.DEFAULT_ANISOTROPY=1;var ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(f+1)/2,T=(g+1)/2,w=(h+d)/4,v=(u+x)/4,S=(p+m)/4;return E>M&&E>T?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=w/i,r=v/i):M>T?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=w/n,r=S/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=v/r,n=S/r),this.set(i,n,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends rn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new vi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Ba{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},gr=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(df,t,ff)}lookAt(t,e,i){let n=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Dn.crossVectors(i,bi),Dn.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Dn.crossVectors(i,bi)),Dn.normalize(),sa.crossVectors(bi,Dn),n[0]=Dn.x,n[4]=sa.x,n[8]=bi.x,n[1]=Dn.y,n[5]=sa.y,n[9]=bi.y,n[2]=Dn.z,n[6]=sa.z,n[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],E=i[7],M=i[11],T=i[15],w=n[0],v=n[4],S=n[8],L=n[12],R=n[1],I=n[5],N=n[9],V=n[13],C=n[2],G=n[6],W=n[10],q=n[14],nt=n[3],Y=n[7],tt=n[11],et=n[15];return r[0]=a*w+o*R+l*C+c*nt,r[4]=a*v+o*I+l*G+c*Y,r[8]=a*S+o*N+l*W+c*tt,r[12]=a*L+o*V+l*q+c*et,r[1]=h*w+u*R+d*C+f*nt,r[5]=h*v+u*I+d*G+f*Y,r[9]=h*S+u*N+d*W+f*tt,r[13]=h*L+u*V+d*q+f*et,r[2]=p*w+x*R+m*C+g*nt,r[6]=p*v+x*I+m*G+g*Y,r[10]=p*S+x*N+m*W+g*tt,r[14]=p*L+x*V+m*q+g*et,r[3]=_*w+E*R+M*C+T*nt,r[7]=_*v+E*I+M*G+T*Y,r[11]=_*S+E*N+M*W+T*tt,r[15]=_*L+E*V+M*q+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*f-c*d,E=o*f-c*u,M=o*d-l*u,T=a*f-c*h,w=a*d-l*h,v=a*u-o*h;return e*(x*_-m*E+g*M)-i*(p*_-m*T+g*w)+n*(p*E-x*T+g*v)-r*(p*M-x*w+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-i*a,E=e*l-n*a,M=e*c-r*a,T=i*l-n*o,w=i*c-r*o,v=n*c-r*l,S=h*x-u*p,L=h*m-d*p,R=h*g-f*p,I=u*m-d*x,N=u*g-f*x,V=d*g-f*m,C=_*V-E*N+M*I+T*R-w*L+v*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/C;return t[0]=(o*V-l*N+c*I)*G,t[1]=(n*N-i*V-r*I)*G,t[2]=(x*v-m*w+g*T)*G,t[3]=(d*w-u*v-f*T)*G,t[4]=(l*R-a*V-c*L)*G,t[5]=(e*V-n*R+r*L)*G,t[6]=(m*M-p*v-g*E)*G,t[7]=(h*v-d*M+f*E)*G,t[8]=(a*N-o*R+c*S)*G,t[9]=(i*R-e*N-r*S)*G,t[10]=(p*w-x*M+g*_)*G,t[11]=(u*M-h*w-f*_)*G,t[12]=(o*L-a*I-l*S)*G,t[13]=(e*I-i*L+n*S)*G,t[14]=(x*E-p*T-m*_)*G,t[15]=(h*T-u*E+d*_)*G,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,_=l*c,E=l*h,M=l*u,T=i.x,w=i.y,v=i.z;return n[0]=(1-(x+g))*T,n[1]=(f+M)*T,n[2]=(p-E)*T,n[3]=0,n[4]=(f-M)*w,n[5]=(1-(d+g))*w,n[6]=(m+_)*w,n[7]=0,n[8]=(p+E)*v,n[9]=(m-_)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Es.set(n[0],n[1],n[2]).length(),o=Es.set(n[4],n[5],n[6]).length(),l=Es.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Vi.copy(this);let c=1/a,h=1/o,u=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,e.setFromRotationMatrix(Vi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Oi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Oi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===pr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Oi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Oi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===pr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Es=new U,Vi=new Se,df=new U(0,0,0),ff=new U(1,1,1),Dn=new U,sa=new U,bi=new U,Fh=new Se,Bh=new Fi,an=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pf=0,kh=new U,Ts=new Fi,pn=new Se,ra=new U,or=new U,mf=new U,gf=new Fi,zh=new U(1,0,0),Hh=new U(0,1,0),Gh=new U(0,0,1),Vh={type:"added"},vf={type:"removed"},As={type:"childadded",child:null},kl={type:"childremoved",child:null},Bi=class s extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new an,i=new Fi,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Se},normalMatrix:{value:new Nt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(zh,t)}rotateY(t){return this.rotateOnAxis(Hh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zh,t)}translateY(t){return this.translateOnAxis(Hh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ra.copy(t):ra.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(or,ra,this.up):pn.lookAt(ra,or,this.up),this.quaternion.setFromRotationMatrix(pn),n&&(pn.extractRotation(n.matrixWorld),Ts.setFromRotationMatrix(pn),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vh),As.child=t,this.dispatchEvent(As),As.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vf),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vh),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bi.DEFAULT_UP=new U(0,1,0);Bi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=class extends Bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},xf={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ui;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},aa={h:0,s:0,l:0};function zl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var _t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Jt.workingColorSpace){if(t=af(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=zl(a,r,t+1/3),this.g=zl(a,r,t),this.b=zl(a,r,t-1/3)}return Jt.colorSpaceToWorking(this,n),this}setStyle(t,e=Si){function i(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Si){let i=Bu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_n(t.r),this.g=_n(t.g),this.b=_n(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Si){return Jt.workingToColorSpace(si.copy(this),t),Math.round(jt(si.r*255,0,255))*65536+Math.round(jt(si.g*255,0,255))*256+Math.round(jt(si.b*255,0,255))}getHexString(t=Si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(si.copy(this),e);let i=si.r,n=si.g,r=si.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(si.copy(this),e),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=Si){Jt.workingToColorSpace(si.copy(this),t);let e=si.r,i=si.g,n=si.b;return t!==Si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(aa);let i=Nl(Nn.h,aa.h,e),n=Nl(Nn.s,aa.s,e),r=Nl(Nn.l,aa.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new _t;_t.NAMES=Bu;var ss=class extends Bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wi=new U,mn=new U,Hl=new U,gn=new U,Rs=new U,Cs=new U,Wh=new U,Gl=new U,Vl=new U,Wl=new U,ql=new ae,Xl=new ae,$l=new ae,Bn=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Wi.subVectors(t,e),n.cross(Wi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Wi.subVectors(n,e),mn.subVectors(i,e),Hl.subVectors(t,e);let a=Wi.dot(Wi),o=Wi.dot(mn),l=Wi.dot(Hl),c=mn.dot(mn),h=mn.dot(Hl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gn.x),l.addScaledVector(a,gn.y),l.addScaledVector(o,gn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return ql.setScalar(0),Xl.setScalar(0),$l.setScalar(0),ql.fromBufferAttribute(t,e),Xl.fromBufferAttribute(t,i),$l.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ql,r.x),a.addScaledVector(Xl,r.y),a.addScaledVector($l,r.z),a}static isFrontFacing(t,e,i,n){return Wi.subVectors(i,e),mn.subVectors(t,e),Wi.cross(mn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Wi.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Rs.subVectors(n,i),Cs.subVectors(r,i),Gl.subVectors(t,i);let l=Rs.dot(Gl),c=Cs.dot(Gl);if(l<=0&&c<=0)return e.copy(i);Vl.subVectors(t,n);let h=Rs.dot(Vl),u=Cs.dot(Vl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Rs,a);Wl.subVectors(t,r);let f=Rs.dot(Wl),p=Cs.dot(Wl);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Cs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Wh.subVectors(r,n),o=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(Wh,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lr),la.subVectors(this.max,lr),Ps.subVectors(t.a,lr),Is.subVectors(t.b,lr),Ls.subVectors(t.c,lr),On.subVectors(Is,Ps),Un.subVectors(Ls,Is),Qn.subVectors(Ps,Ls);let e=[0,-On.z,On.y,0,-Un.z,Un.y,0,-Qn.z,Qn.y,On.z,0,-On.x,Un.z,0,-Un.x,Qn.z,0,-Qn.x,-On.y,On.x,0,-Un.y,Un.x,0,-Qn.y,Qn.x,0];return!Yl(e,Ps,Is,Ls,la)||(e=[1,0,0,0,1,0,0,0,1],!Yl(e,Ps,Is,Ls,la))?!1:(ca.crossVectors(On,Un),e=[ca.x,ca.y,ca.z],Yl(e,Ps,Is,Ls,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vn=[new U,new U,new U,new U,new U,new U,new U,new U],qi=new U,oa=new kn,Ps=new U,Is=new U,Ls=new U,On=new U,Un=new U,Qn=new U,lr=new U,la=new U,ca=new U,ts=new U;function Yl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ts.fromArray(s,r);let o=n.x*Math.abs(ts.x)+n.y*Math.abs(ts.y)+n.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=i.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var De=new U,ha=new Ut,_f=0,Re=class extends rn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lu,this.updateRanges=[],this.gpuType=Zi,this.version=0,this._normalizationScale=t!==void 0?Dc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):of(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lf(t,this.array)}};var xr=class extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _r=class extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}},yf=new kn,cr=new U,Zl=new U,Gs=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):yf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(cr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(Zl)),this.expandByPoint(cr.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bf=0,Ni=new Se,Kl=new Bi,Ds=new U,Mi=new kn,hr=new kn,Xe=new U,ve=class s extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sf(t)?_r:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Nt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,i){return Ni.makeTranslation(t,e,i),this.applyMatrix4(Ni),this}scale(t,e,i){return Ni.makeScale(t,e,i),this.applyMatrix4(Ni),this}lookAt(t){return Kl.lookAt(t),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(Mi.min,hr.min),Mi.expandByPoint(Xe),Xe.addVectors(Mi.max,hr.max),Mi.expandByPoint(Xe)):(Mi.expandByPoint(hr.min),Mi.expandByPoint(hr.max))}Mi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),Xe.add(Ds)),n=Math.max(n,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Re(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new U,l[L]=new U;let h=new U,u=new U,d=new U,f=new Ut,p=new Ut,x=new Ut,m=new U,g=new U;function _(L,R,I){c[L]=c[R]=c[I]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),o[L].add(m),o[R].add(m),o[I].add(m),l[L].add(g),l[R].add(g),l[I].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,R=E.length;L<R;++L){let I=E[L],N=I.start,V=I.count;for(let C=N,G=N+V;C<G;C+=3)_(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let M=new U,T=new U,w=new U,v=new U;function S(L){w.fromBufferAttribute(n,L),v.copy(w);let R=o[L];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(v,R);let N=T.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,N)}for(let L=0,R=i.count;L<R;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Re(d,h,u)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jl=new U,Mf=new U,Sf=new Nt,Xi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Jl.subVectors(i,e).cross(Mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Jl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Sf.getNormalMatrix(t),n=this.coplanarPoint(Jl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wf=0,rs=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=Xs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=hc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xn=new U,jl=new U,ua=new U,da=new U,za=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){jl.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),da.copy(this.origin).sub(jl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ua),o=da.dot(this.direction),l=-da.dot(ua),c=da.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(jl).addScaledVector(ua,d),f}intersectSphere(t,e){if(t.radius<0)return null;xn.subVectors(t.center,this.origin);let i=xn.dot(this.direction),n=xn.dot(xn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,E=i.z-a.z,M=Math.abs(l),T=Math.abs(c),w=Math.abs(h),v,S,L,R,I,N,V,C,G,W,q,nt;if(M>=T&&M>=w?(L=l,N=u,G=p,nt=g,l>=0?(v=c,S=h,R=d,I=f,V=x,C=m,W=_,q=E):(v=h,S=c,R=f,I=d,V=m,C=x,W=E,q=_)):T>=w?(L=c,N=d,G=x,nt=_,c>=0?(v=h,S=l,R=f,I=u,V=m,C=p,W=E,q=g):(v=l,S=h,R=u,I=f,V=p,C=m,W=g,q=E)):(L=h,N=f,G=m,nt=E,h>=0?(v=l,S=c,R=u,I=d,V=p,C=x,W=g,q=_):(v=c,S=l,R=d,I=u,V=x,C=p,W=_,q=g)),L===0)return null;let Y=v/L,tt=S/L,et=1/L,wt=R-Y*N,Bt=I-tt*N,J=V-Y*G,gt=C-tt*G,bt=W-Y*nt,Rt=q-tt*nt,vt=bt*gt-Rt*J,zt=wt*Rt-Bt*bt,Ie=J*Bt-gt*wt;if(n){if(vt<0||zt<0||Ie<0)return null}else if((vt<0||zt<0||Ie<0)&&(vt>0||zt>0||Ie>0))return null;let Pt=vt+zt+Ie;if(Pt===0)return null;let le=et*(vt*N+zt*G+Ie*nt);return(Pt>0?le<0:le>0)?null:this.at(le/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ha=class extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qh=new Se,es=new za,fa=new Gs,Xh=new U,pa=new U,ma=new U,ga=new U,Ql=new U,va=new U,$h=new U,xa=new U,je=class extends Bi{constructor(t=new ve,e=new Ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ql.fromBufferAttribute(u,t),a?va.addScaledVector(Ql,h):va.addScaledVector(Ql.sub(e),h))}e.add(va)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(fa.containsPoint(es.origin)===!1&&(es.intersectSphere(fa,Xh)===null||es.origin.distanceToSquared(Xh)>(t.far-t.near)**2))&&(qh.copy(r).invert(),es.copy(t.ray).applyMatrix4(qh),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=E;M<T;M+=3){let w=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);n=_a(this,g,t,i,c,h,u,w,v,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);n=_a(this,a,t,i,c,h,u,_,E,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=E;M<T;M+=3){let w=M,v=M+1,S=M+2;n=_a(this,g,t,i,c,h,u,w,v,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,E=m+1,M=m+2;n=_a(this,a,t,i,c,h,u,_,E,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Ef(s,t,e,i,n,r,a,o){let l;if(t.side===ke?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===zi,o),l===null)return null;xa.copy(o),xa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(xa);return c<e.near||c>e.far?null:{distance:c,point:xa.clone(),object:s}}function _a(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,pa),s.getVertexPosition(l,ma),s.getVertexPosition(c,ga);let h=Ef(s,t,e,i,pa,ma,ga,$h);if(h){let u=new U;Bn.getBarycoord($h,pa,ma,ga,u),n&&(h.uv=Bn.getInterpolatedAttribute(n,o,l,c,u,new Ut)),r&&(h.uv1=Bn.getInterpolatedAttribute(r,o,l,c,u,new Ut)),a&&(h.normal=Bn.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Bn.getNormal(pa,ma,ga,d.normal),h.face=d,h.barycoord=u}return h}var Ga=class extends vi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=$e,h=$e,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends Re{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var is=new Gs,Tf=new Ut(.5,.5),ya=new U,as=class{constructor(t=new Xi,e=new Xi,i=new Xi,n=new Xi,r=new Xi,a=new Xi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],E=r[13],M=r[14],T=r[15];if(n[0].setComponents(c-a,f-h,g-p,T-_).normalize(),n[1].setComponents(c+a,f+h,g+p,T+_).normalize(),n[2].setComponents(c+o,f+u,g+x,T+E).normalize(),n[3].setComponents(c-o,f-u,g-x,T-E).normalize(),i)n[4].setComponents(l,d,m,M).normalize(),n[5].setComponents(c-l,f-d,g-m,T-M).normalize();else if(n[4].setComponents(c-l,f-d,g-m,T-M).normalize(),e===Oi)n[5].setComponents(c+l,f+d,g+m,T+M).normalize();else if(e===pr)n[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=Tf.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ya.x=n.normal.x>0?t.max.x:t.min.x,ya.y=n.normal.y>0?t.max.y:t.min.y,ya.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yh=new Se,Va=class s{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Yh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new as),i[n].setFromProjectionMatrix(Yh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new as),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var yr=class extends vi{constructor(t=[],e=ds,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var bn=class extends vi{constructor(t,e,i=Yi,n,r,a,o=$e,l=$e,c,h=yn,u=1){if(h!==yn&&h!==wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},br=class extends bn{constructor(t,e=Yi,i=ds,n,r,a=$e,o=$e,l,c=yn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends vi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ai=class s extends ve{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function p(x,m,g,_,E,M,T,w,v,S,L){let R=M/v,I=T/S,N=M/2,V=T/2,C=w/2,G=v+1,W=S+1,q=0,nt=0,Y=new U;for(let tt=0;tt<W;tt++){let et=tt*I-V;for(let wt=0;wt<G;wt++){let Bt=wt*R-N;Y[x]=Bt*_,Y[m]=et*E,Y[g]=C,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(wt/v),u.push(1-tt/S),q+=1}}for(let tt=0;tt<S;tt++)for(let et=0;et<v;et++){let wt=d+et+G*tt,Bt=d+et+G*(tt+1),J=d+(et+1)+G*(tt+1),gt=d+(et+1)+G*tt;l.push(wt,Bt,gt),l.push(Bt,J,gt),nt+=6}o.addGroup(f,nt,L),f+=nt,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sr=class s extends ve{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ki=class s extends ve{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=i/2,g=0;_(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function _(){let M=new U,T=new U,w=0,v=(e-t)/i;for(let S=0;S<=r;S++){let L=[],R=S/r,I=R*(e-t)+t;for(let N=0;N<=n;N++){let V=N/n,C=V*l+o,G=Math.sin(C),W=Math.cos(C);T.x=I*G,T.y=-R*i+m,T.z=I*W,u.push(T.x,T.y,T.z),M.set(G,v,W).normalize(),d.push(M.x,M.y,M.z),f.push(V,1-R),L.push(p++)}x.push(L)}for(let S=0;S<n;S++)for(let L=0;L<r;L++){let R=x[L][S],I=x[L+1][S],N=x[L+1][S+1],V=x[L][S+1];(t>0||L!==0)&&(h.push(R,I,V),w+=3),(e>0||L!==r-1)&&(h.push(I,N,V),w+=3)}c.addGroup(g,w,0),g+=w}function E(M){let T=p,w=new Ut,v=new U,S=0,L=M===!0?t:e,R=M===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let I=p;for(let N=0;N<=n;N++){let C=N/n*l+o,G=Math.cos(C),W=Math.sin(C);v.x=L*W,v.y=m*R,v.z=L*G,u.push(v.x,v.y,v.z),d.push(0,R,0),w.x=G*.5+.5,w.y=W*.5*R+.5,f.push(w.x,w.y),p++}for(let N=0;N<n;N++){let V=T+N,C=I+N;M===!0?h.push(C,C+1,V):h.push(C+1,C,V),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$i=class s extends ki{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},os=class s extends ve{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let E=new U,M=new U,T=new U;for(let w=0;w<e.length;w+=3)f(e[w+0],E),f(e[w+1],M),f(e[w+2],T),l(E,M,T,_)}function l(_,E,M,T){let w=T+1,v=[];for(let S=0;S<=w;S++){v[S]=[];let L=_.clone().lerp(M,S/w),R=E.clone().lerp(M,S/w),I=w-S;for(let N=0;N<=I;N++)N===0&&S===w?v[S][N]=L:v[S][N]=L.clone().lerp(R,N/I)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){let R=Math.floor(L/2);L%2===0?(d(v[S][R+1]),d(v[S+1][R]),d(v[S][R])):(d(v[S][R+1]),d(v[S+1][R+1]),d(v[S+1][R]))}}function c(_){let E=new U;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(_),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let _=new U;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let M=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(M,1-T)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let E=a[_+0],M=a[_+2],T=a[_+4],w=Math.max(E,M,T),v=Math.min(E,M,T);w>.9&&v<.1&&(E<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,E){let M=_*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function p(){let _=new U,E=new U,M=new U,T=new U,w=new Ut,v=new Ut,S=new Ut;for(let L=0,R=0;L<r.length;L+=9,R+=6){_.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),w.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),T.copy(_).add(E).add(M).divideScalar(3);let I=m(T);x(w,R+0,_,I),x(v,R+2,E,I),x(S,R+4,M,I)}}function x(_,E,M,T){T<0&&_.x===1&&(a[E]=_.x-1),M.x===0&&M.z===0&&(a[E]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},wr=class s extends os{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var wi=class s extends os{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var di=class s extends os{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Be=class s extends ve{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let E=0;E<c;E++){let M=E*u-r;p.push(M,-_,0),x.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let E=_+c*g,M=_+c*(g+1),T=_+1+c*(g+1),w=_+1+c*g;f.push(E,M,w),f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ls=class s extends ve{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],E=g/i,M=a+E*o,T=t*Math.cos(M),w=Math.sqrt(t*t-T*T),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let L=S/e,R=n+L*r;u.x=-w*Math.cos(R),u.y=T,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(L+v,1-E),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let E=h[g][_+1],M=h[g][_],T=h[g+1][_],w=h[g+1][_+1];(g!==0||a>0)&&f.push(E,M,w),(g!==i-1||l<Math.PI)&&f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Er=class s extends os{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},oi=class s extends ve{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new U,f=new U,p=new U;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=n;g++){let _=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,_=(n+1)*(x-1)+m-1,E=(n+1)*(x-1)+m,M=(n+1)*x+m;l.push(g,_,M),l.push(_,E,M)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ms(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Zh(n))n.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Zh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ci(s){let t={};for(let e=0;e<s.length;e++){let i=ms(s[e]);for(let n in i)t[n]=i[n]}return t}function Zh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Af(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Nc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var ku={clone:ms,merge:ci},Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Af(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new _t().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ut().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ae().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Nt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Se().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wa=class extends li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qa=class extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xa=class extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ba(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var zn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends zn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ec,endingEnd:ec}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case ic:r=t,o=2*e-i;break;case nc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:a=t,l=2*i-e;break;case nc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,E=(-1-f)*m+(1.5+f)*x+.5*p,M=f*m-f*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+_*a[c+T]+E*a[l+T]+M*a[u+T];return r}},Ya=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Za=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ka=class extends zn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,_=u[g],E=u[g+1],M=t*d+p*2,T=h[M],w=h[M+1],v=If(i,e,_,T,n);r[p]=zu(v,x,E,w,m)}return r}};function zu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Pf(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function If(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=zu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Pf(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ei=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ba(t.settings)&&(i.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break;case tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return It("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ba(this.settings)&&(Kh(this.settings.inTangents,t),Kh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ba(this.settings)&&(Jh(this.settings.inTangents,t),Jh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Lt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&rf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===wa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ba(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Kh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Jh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=Oa;var Hn=class extends Ei{constructor(t,e,i){super(t,e,i)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=dr;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};Ja.prototype.ValueTypeName="color";var ja=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};ja.prototype.ValueTypeName="number";var Qa=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Fi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Tr=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Ei{constructor(t,e,i){super(t,e,i)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=dr;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};to.prototype.ValueTypeName="vector";var eo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hu=new eo,io=class{constructor(t){this.manager=t!==void 0?t:Hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=new U,Sa=new Fi,nn=new U,cs=class extends Bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ma,Sa,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ma,Sa,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fn=new U,jh=new Ut,Qh=new Ut,ui=class extends cs{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,jh,Qh),e.subVectors(Qh,jh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var no=class extends cs{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ar=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Os=-90,Us=1,Ws=class extends Bi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ui(Os,Us,t,e);n.layers=this.layers,this.add(n);let r=new ui(Os,Us,t,e);r.layers=this.layers,this.add(r);let a=new ui(Os,Us,t,e);a.layers=this.layers,this.add(a);let o=new ui(Os,Us,t,e);o.layers=this.layers,this.add(o);let l=new ui(Os,Us,t,e);l.layers=this.layers,this.add(l);let c=new ui(Os,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},so=class extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Oc="\\[\\]\\.:\\/",Lf=new RegExp("["+Oc+"]","g"),Uc="[^"+Oc+"]",Df="[^"+Oc.replace("\\.","")+"]",Nf=/((?:WC+[\/:])*)/.source.replace("WC",Uc),Of=/(WCOD+)?/.source.replace("WCOD",Df),Uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),Ff=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),Bf=new RegExp("^"+Nf+Of+Uf+Ff+"$"),kf=["material","materials","bones","map"],sc=class{constructor(t,e,i){let n=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lf,"")}static parseTrackName(t){let e=Bf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);kf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=sc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $x=new Float32Array(1);var rc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Fc(s,t,e,i){let n=zf(i);switch(e){case wc:return s*t;case Tc:return s*t/n.components*n.byteLength;case uo:return s*t/n.components*n.byteLength;case Vn:return s*t*2/n.components*n.byteLength;case fo:return s*t*2/n.components*n.byteLength;case Ec:return s*t*3/n.components*n.byteLength;case Ki:return s*t*4/n.components*n.byteLength;case po:return s*t*4/n.components*n.byteLength;case Pr:case Ir:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case go:case xo:return Math.max(s,16)*Math.max(t,8)/4;case mo:case vo:return Math.max(s,8)*Math.max(t,8)/2;case _o:case yo:case Mo:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bo:case Nr:case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ko:case zo:case Ho:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Go:case Vo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Or:case Wo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zf(s){switch(s){case Ti:case yc:return{byteLength:1,components:1};case Ys:case bc:case Ai:return{byteLength:2,components:1};case co:case ho:return{byteLength:2,components:4};case Yi:case lo:case Zi:return{byteLength:4,components:1};case Mc:case Sc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cd(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Yf(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kf=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ep=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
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
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,cp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xp=`#define PI 3.141592653589793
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
} // validated`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qp=`PhysicalMaterial material;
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
#endif`,Xp=`uniform sampler2D dfgLUT;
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
}`,$p=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,r0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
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
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,U0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`uniform float backgroundBlurriness;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`#include <common>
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
}`,em=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,nm=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,fm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,vm=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,bm=`#define TOON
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
}`,Mm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Zf,alphahash_pars_fragment:Kf,alphamap_fragment:Jf,alphamap_pars_fragment:jf,alphatest_fragment:Qf,alphatest_pars_fragment:tp,aomap_fragment:ep,aomap_pars_fragment:ip,batching_pars_vertex:np,batching_vertex:sp,begin_vertex:rp,beginnormal_vertex:ap,bsdfs:op,iridescence_fragment:lp,bumpmap_pars_fragment:cp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:dp,clipping_planes_vertex:fp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:vp,common:xp,defaultnormal_vertex:_p,displacementmap_pars_vertex:yp,displacementmap_vertex:bp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Sp,colorspace_fragment:wp,colorspace_pars_fragment:Ep,envmap_fragment:Tp,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Rp,envmap_pars_vertex:Cp,envmap_physical_pars_fragment:zp,envmap_vertex:Pp,fog_vertex:Ip,fog_pars_vertex:Lp,fog_fragment:Dp,fog_pars_fragment:Np,gradientmap_pars_fragment:Op,lightmap_pars_fragment:Up,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Bp,lights_pars_begin:kp,lights_toon_fragment:Hp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Wp,lights_physical_fragment:qp,lights_physical_pars_fragment:Xp,lights_fragment_begin:$p,lights_fragment_maps:Yp,lights_fragment_end:Zp,lightprobes_pars_fragment:Kp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:Qp,logdepthbuf_vertex:t0,map_fragment:e0,map_pars_fragment:i0,map_particle_fragment:n0,map_particle_pars_fragment:s0,metalnessmap_fragment:r0,metalnessmap_pars_fragment:a0,morphinstance_vertex:o0,morphcolor_vertex:l0,morphnormal_vertex:c0,morphtarget_pars_vertex:h0,morphtarget_vertex:u0,normal_fragment_begin:d0,normal_fragment_maps:f0,normal_pars_fragment:p0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:y0,iridescence_pars_fragment:b0,opaque_fragment:M0,packing:S0,premultiplied_alpha_fragment:w0,project_vertex:E0,dithering_fragment:T0,dithering_pars_fragment:A0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:I0,shadowmap_vertex:L0,shadowmask_pars_fragment:D0,skinbase_vertex:N0,skinning_pars_vertex:O0,skinning_vertex:U0,skinnormal_vertex:F0,specularmap_fragment:B0,specularmap_pars_fragment:k0,tonemapping_fragment:z0,tonemapping_pars_fragment:H0,transmission_fragment:G0,transmission_pars_fragment:V0,uv_pars_fragment:W0,uv_pars_vertex:q0,uv_vertex:X0,worldpos_vertex:$0,background_vert:Y0,background_frag:Z0,backgroundCube_vert:K0,backgroundCube_frag:J0,cube_vert:j0,cube_frag:Q0,depth_vert:tm,depth_frag:em,distance_vert:im,distance_frag:nm,equirect_vert:sm,equirect_frag:rm,linedashed_vert:am,linedashed_frag:om,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:dm,meshmatcap_frag:fm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:vm,meshphysical_vert:xm,meshphysical_frag:_m,meshtoon_vert:ym,meshtoon_frag:bm,points_vert:Mm,points_frag:Sm,shadow_vert:wm,shadow_frag:Em,sprite_vert:Tm,sprite_frag:Am},mt={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},cn={basic:{uniforms:ci([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:ci([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:ci([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:ci([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:ci([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new _t(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:ci([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:ci([mt.points,mt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:ci([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:ci([mt.common,mt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:ci([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:ci([mt.sprite,mt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:ci([mt.common,mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:ci([mt.lights,mt.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};cn.physical={uniforms:ci([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var qo={r:0,b:0,g:0},Rm=new Se,hd=new Nt;hd.set(-1,0,0,0,1,0,0,0,1);function Cm(s,t,e,i,n,r){let a=new _t(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let M=_.backgroundBlurriness>0;E=t.get(E,M)}return E}function p(_){let E=!1,M=f(_);M===null?m(a,o):M&&M.isColor&&(m(M,1),E=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(_,E){let M=f(E);M&&M.isCubeTexture?(c===void 0&&(c=new je(new ai(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:ms(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hd),c.material.toneMapped=Jt.getTransfer(M.colorSpace)!==oe,(h!==M||u!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new je(new Be(2,2),new li({name:"BackgroundMaterial",uniforms:ms(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(M.colorSpace)!==oe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,E){_.getRGB(qo,Nc(s)),e.buffers.color.setClear(qo.r,qo.g,qo.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,E=1){a.set(_),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:x,dispose:g}}function Pm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(I,N,V,C,G){let W=!1,q=u(I,C,V,N);r!==q&&(r=q,c(r.object)),W=f(I,C,V,G),W&&p(I,C,V,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(I,N,V,C),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,N,V,C){let G=C.wireframe===!0,W=i[N.id];W===void 0&&(W={},i[N.id]=W);let q=I.isInstancedMesh===!0?I.id:0,nt=W[q];nt===void 0&&(nt={},W[q]=nt);let Y=nt[V.id];Y===void 0&&(Y={},nt[V.id]=Y);let tt=Y[G];return tt===void 0&&(tt=d(l()),Y[G]=tt),tt}function d(I){let N=[],V=[],C=[];for(let G=0;G<e;G++)N[G]=0,V[G]=0,C[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:C,object:I,attributes:{},index:null}}function f(I,N,V,C){let G=r.attributes,W=N.attributes,q=0,nt=V.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let et=G[Y],wt=W[Y];if(wt===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(wt=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(wt=I.instanceColor)),et===void 0||et.attribute!==wt||wt&&et.data!==wt.data)return!0;q++}return r.attributesNum!==q||r.index!==C}function p(I,N,V,C){let G={},W=N.attributes,q=0,nt=V.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let et=W[Y];et===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));let wt={};wt.attribute=et,et&&et.data&&(wt.data=et.data),G[Y]=wt,q++}r.attributes=G,r.attributesNum=q,r.index=C}function x(){let I=r.newAttributes;for(let N=0,V=I.length;N<V;N++)I[N]=0}function m(I){g(I,0)}function g(I,N){let V=r.newAttributes,C=r.enabledAttributes,G=r.attributeDivisors;V[I]=1,C[I]===0&&(s.enableVertexAttribArray(I),C[I]=1),G[I]!==N&&(s.vertexAttribDivisor(I,N),G[I]=N)}function _(){let I=r.newAttributes,N=r.enabledAttributes;for(let V=0,C=N.length;V<C;V++)N[V]!==I[V]&&(s.disableVertexAttribArray(V),N[V]=0)}function E(I,N,V,C,G,W,q){q===!0?s.vertexAttribIPointer(I,N,V,G,W):s.vertexAttribPointer(I,N,V,C,G,W)}function M(I,N,V,C){x();let G=C.attributes,W=V.getAttributes(),q=N.defaultAttributeValues;for(let nt in W){let Y=W[nt];if(Y.location>=0){let tt=G[nt];if(tt===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){let et=tt.normalized,wt=tt.itemSize,Bt=t.get(tt);if(Bt===void 0)continue;let J=Bt.buffer,gt=Bt.type,bt=Bt.bytesPerElement,Rt=gt===s.INT||gt===s.UNSIGNED_INT||tt.gpuType===lo;if(tt.isInterleavedBufferAttribute){let vt=tt.data,zt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Ie=tt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Pt=0;Pt<Y.locationSize;Pt++)g(Y.location+Pt,vt.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Pt=0;Pt<Y.locationSize;Pt++)m(Y.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Pt=0;Pt<Y.locationSize;Pt++)E(Y.location+Pt,wt/Y.locationSize,gt,et,zt*bt,(Ie+wt/Y.locationSize*Pt)*bt,Rt)}else{if(tt.isInstancedBufferAttribute){for(let vt=0;vt<Y.locationSize;vt++)g(Y.location+vt,tt.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<Y.locationSize;vt++)m(Y.location+vt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let vt=0;vt<Y.locationSize;vt++)E(Y.location+vt,wt/Y.locationSize,gt,et,wt*bt,wt/Y.locationSize*vt*bt,Rt)}}else if(q!==void 0){let et=q[nt];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(Y.location,et);break;case 3:s.vertexAttrib3fv(Y.location,et);break;case 4:s.vertexAttrib4fv(Y.location,et);break;default:s.vertexAttrib1fv(Y.location,et)}}}}_()}function T(){L();for(let I in i){let N=i[I];for(let V in N){let C=N[V];for(let G in C){let W=C[G];for(let q in W)h(W[q].object),delete W[q];delete C[G]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let N=i[I.id];for(let V in N){let C=N[V];for(let G in C){let W=C[G];for(let q in W)h(W[q].object),delete W[q];delete C[G]}}delete i[I.id]}function v(I){for(let N in i){let V=i[N];for(let C in V){let G=V[C];if(G[I.id]===void 0)continue;let W=G[I.id];for(let q in W)h(W[q].object),delete W[q];delete G[I.id]}}}function S(I){for(let N in i){let V=i[N],C=I.isInstancedMesh===!0?I.id:0,G=V[C];if(G!==void 0){for(let W in G){let q=G[W];for(let nt in q)h(q[nt].object),delete q[nt];delete G[W]}delete V[C],Object.keys(V).length===0&&delete i[N]}}}function L(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Im(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Lm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==Ki&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ti&&v!==Zi&&!S&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:w}}function Dm(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Xi,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,E=_*4,M=g.clippingState||null;l.value=M,M=h(p,d,E,f);for(let T=0;T!==E;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,M=f;E!==x;++E,M+=4)a.copy(u[E]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var kr=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new yr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ai(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ke,blending:hs});r.uniforms.tEquirect.value=e;let a=new je(n,r),o=e.minFilter;return e.minFilter===Sn&&(e.minFilter=Ye),new Ws(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Gu=256,Nm=3,Om=20,ud=256,dd=16,Um=3,Fm=new U,Bm=new _t,$o=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new je(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Fm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Bm));let m=new Ws(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gu,Fu(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===$s?this._setSize(t.image.length===0?Gu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Vu(t,!1,!1),i=Math.log2(t)-Nm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ds||t.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=km(),this._integrationMaterial=zm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Um)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ud*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hm());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Vu(s,t,e){return new kr(s,{minFilter:Sn,generateMipmaps:t,type:Ai,colorSpace:ns,depthBuffer:e})}function zr(s,t,e){return new li({name:s,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:ke,blending:hs,depthTest:!1,depthWrite:!1})}function km(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ud}u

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
	`)}function zm(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function Hm(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Om}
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
	`)}function Wu(){return zr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qu(){return zr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gm(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ro||f===ao)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new kr(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ro||f===ao,x=f===ds||f===$s;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new $o(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new $o(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===ro?d.mapping=ds:f===ao&&(d.mapping=$s),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Vm(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ur("WebGLRenderer: "+i+" extension not supported."),n}}}function Wm(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,E=m.count>=65535?_r:xr,M=new E(Math.ceil(_/3)*6,1),T=M.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,L=0;S<_;S+=3){let R=v[S+0],I=v[S+1],N=v[S+2];T[L++]=R,T[L++]=I,T[L++]=I,T[L++]=N,T[L++]=N,T[L++]=R}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){let L=v+0,R=v+1,I=v+2;T[S++]=L,T[S++]=R,T[S++]=R,T[S++]=I,T[S++]=I,T[S++]=L}}M.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,M)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function qm(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function $m(s,t,e){let i=new WeakMap,n=new ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let M=o.attributes.position.count*E,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*T*4*u),v=new gr(w,M,T,u);v.type=Zi,v.needsUpdate=!0;let S=E*4;for(let R=0;R<u;R++){let I=m[R],N=g[R],V=_[R],C=M*T*4*R;for(let G=0;G<I.count;G++){let W=G*S;f===!0&&(n.fromBufferAttribute(I,G),w[C+W+0]=n.x,w[C+W+1]=n.y,w[C+W+2]=n.z,w[C+W+3]=0),p===!0&&(n.fromBufferAttribute(N,G),w[C+W+4]=n.x,w[C+W+5]=n.y,w[C+W+6]=n.z,w[C+W+7]=0),x===!0&&(n.fromBufferAttribute(V,G),w[C+W+8]=n.x,w[C+W+9]=n.y,w[C+W+10]=n.z,w[C+W+11]=V.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new Ut(M,T)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Ym(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Zm={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[mc]:"ACES_FILMIC_TONE_MAPPING",[vc]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function Km(s,t,e,i,n,r){let a=new ri(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ve;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(h,u),f=new no(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,E=[],M=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let v=0;v<E.length;v++){let S=E[v];S.setSize&&S.setSize(T,w)}},this.setEffects=function(T){E=T,M=E.length>0&&E[0].isRenderPass===!0;let w=a.width,v=a.height;E.length>0&&o===null&&(o=new ri(w,v,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new ri(w,v,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&E.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new bn(w,v),r===!0&&(c.format=wn,c.type=fs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<E.length;L++){let R=E[L];R.setSize&&R.setSize(w,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===on&&E.length===0)return!1;if(_=w,w!==null){let v=w.width,S=w.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=on,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=g,m=!0;let v=a,S=o;for(let L=0;L<E.length;L++){let R=E[L];R.enabled!==!1&&(R.render(T,S,v,w),R.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},Jt.getTransfer(p)===oe&&(u.defines.SRGB_TRANSFER="");let L=Zm[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(_),T.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var fd=new vi,pd=new bn(1,1),md=new br(1),gd=new gr,vd=new ka,xd=new yr,Xu=[],$u=[],Yu=new Float32Array(16),Zu=new Float32Array(9),Ku=new Float32Array(4);function Ks(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Xu[n];if(r===void 0&&(r=new Float32Array(n),Xu[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Zo(s,t){let e=$u[t];e===void 0&&(e=new Int32Array(t),$u[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Jm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function jm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function Qm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function eg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Ku.set(i),s.uniformMatrix2fv(this.addr,!1,Ku),He(e,i)}}function ig(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Zu.set(i),s.uniformMatrix3fv(this.addr,!1,Zu),He(e,i)}}function ng(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Yu.set(i),s.uniformMatrix4fv(this.addr,!1,Yu),He(e,i)}}function sg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function lg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function Ko(s){return s.version===0&&(s.compareFunction=Pc,s.needsUpdate=!0),s}function dg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ko(pd):r=fd,e.setTexture2D(t||r,n)}function fg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||vd,n)}function pg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ko(md):r=xd,e.setTextureCube(t||r,n)}function mg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||gd,n)}function gg(s){switch(s){case 5126:return Jm;case 35664:return jm;case 35665:return Qm;case 35666:return tg;case 35674:return eg;case 35675:return ig;case 35676:return ng;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function vg(s,t){s.uniform1fv(this.addr,t)}function xg(s,t){let e=Ks(t,this.size,2);s.uniform2fv(this.addr,e)}function _g(s,t){let e=Ks(t,this.size,3);s.uniform3fv(this.addr,e)}function yg(s,t){let e=Ks(t,this.size,4);s.uniform4fv(this.addr,e)}function bg(s,t){let e=Ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Mg(s,t){let e=Ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Sg(s,t){let e=Ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function wg(s,t){s.uniform1iv(this.addr,t)}function Eg(s,t){s.uniform2iv(this.addr,t)}function Tg(s,t){s.uniform3iv(this.addr,t)}function Ag(s,t){s.uniform4iv(this.addr,t)}function Rg(s,t){s.uniform1uiv(this.addr,t)}function Cg(s,t){s.uniform2uiv(this.addr,t)}function Pg(s,t){s.uniform3uiv(this.addr,t)}function Ig(s,t){s.uniform4uiv(this.addr,t)}function Lg(s,t,e){let i=this.cache,n=t.length,r=Zo(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ko(pd):a=fd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Dg(s,t,e){let i=this.cache,n=t.length,r=Zo(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||vd,r[a])}function Ng(s,t,e){let i=this.cache,n=t.length,r=Zo(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ko(md):a=xd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Og(s,t,e){let i=this.cache,n=t.length,r=Zo(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||gd,r[a])}function Ug(s){switch(s){case 5126:return vg;case 35664:return xg;case 35665:return _g;case 35666:return yg;case 35674:return bg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return wg;case 35667:case 35671:return Eg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Rg;case 36294:return Cg;case 36295:return Pg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Og}}var zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gg(e.type)}},Hc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ug(e.type)}},Gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function Ju(s,t){s.seq.push(t),s.map[t.id]=t}function Fg(s,t,e){let i=s.name,n=i.length;for(Bc.lastIndex=0;;){let r=Bc.exec(i),a=Bc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Ju(e,c===void 0?new zc(o,s,t):new Hc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Gc(o),Ju(e,u)),e=u}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Fg(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ju(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Bg=37297,kg=0;function zg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Qu=new Nt;function Hg(s){Jt._getMatrix(Qu,Jt.workingColorSpace,s);let t=`mat3( ${Qu.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case fr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function td(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zg(s.getShaderSource(t),o)}else return r}function Gg(s,t){let e=Hg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vg={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[mc]:"ACESFilmic",[vc]:"AgX",[xc]:"Neutral",[gc]:"Custom"};function Wg(s,t){let e=Vg[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xo=new U;function qg(){Jt.getLuminanceCoefficients(Xo);let s=Xo.x.toFixed(4),t=Xo.y.toFixed(4),e=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function $g(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Yg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Br(s){return s!==""}function ed(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function id(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(s){return s.replace(Zg,Kg)}function Kg(s,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vc(e)}var Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(s){return s.replace(Jg,jg)}function jg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function sd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Qg={[Rr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function tv(s){return Qg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ev={[$s]:"ENVMAP_MODE_REFRACTION"};function iv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ev[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nv={[uc]:"ENVMAP_BLENDING_MULTIPLY",[bu]:"ENVMAP_BLENDING_MIX",[Mu]:"ENVMAP_BLENDING_ADD"};function sv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":nv[s.combine]||"ENVMAP_BLENDING_NONE"}function rv(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=tv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iv(e),u=sv(e),d=Xg(e),f=$g(r),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Br).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Br).join(`
`),m.length>0&&(m+=`
`)):(x=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),m=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==on?"#define TONE_MAPPING":"",e.toneMapping!==on?Wt.tonemapping_pars_fragment:"",e.toneMapping!==on?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Gg("linearToOutputTexel",e.outputColorSpace),qg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),a=Vc(a),a=ed(a,e),a=id(a,e),o=Vc(o),o=ed(o,e),o=id(o,e),a=nd(a),o=nd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,E=g+m+o,M=ju(n,n.VERTEX_SHADER,_),T=ju(n,n.FRAGMENT_SHADER,E);n.attachShader(p,M),n.attachShader(p,T),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function w(R){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(M)||"",V=n.getShaderInfoLog(T)||"",C=I.trim(),G=N.trim(),W=V.trim(),q=!0,nt=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,M,T);else{let Y=td(n,M,"vertex"),tt=td(n,T,"fragment");Lt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+Y+`
`+tt)}else C!==""?It("WebGLProgram: Program Info Log:",C):(G===""||W==="")&&(nt=!1);nt&&(R.diagnostics={runnable:q,programLog:C,vertexShader:{log:G,prefix:x},fragmentShader:{log:W,prefix:m}})}n.deleteShader(M),n.deleteShader(T),v=new Zs(n,p),S=Yg(n,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(p,Bg)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var av=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qc(t),e.set(t,i)),i}},qc=class{constructor(t){this.id=av++,this.code=t,this.usedTimes=0}};function ov(s){return s===Vn||s===Nr||s===Or}function lv(s,t,e,i,n,r){let a=new vr,o=new Wc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,L,R,I,N){let V=R.fog,C=I.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=t.get(v.envMap||G,W),nt=d[v.type],Y=i.precision;v.precision!==null&&(Y=i.getMaxPrecision(v.precision),Y!==v.precision&&It("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let tt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,et=tt!==void 0?tt.length:0,wt=0;C.morphAttributes.position!==void 0&&(wt=1),C.morphAttributes.normal!==void 0&&(wt=2),C.morphAttributes.color!==void 0&&(wt=3);let Bt,J,gt,bt;if(nt){let pt=cn[nt];Bt=pt.vertexShader,J=pt.fragmentShader}else{Bt=v.vertexShader,J=v.fragmentShader;let pt=o.getVertexShaderStage(v),ce=o.getFragmentShaderStage(v);o.update(v,pt,ce),gt=pt.id,bt=ce.id}let Rt=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),zt=I.isInstancedMesh===!0,Ie=I.isBatchedMesh===!0,Pt=!!v.map,le=!!v.matcap,de=!!q,Yt=de&&q.isPMREMTexture===!0,Ke=!!v.aoMap,Ne=!!v.lightMap,mi=!!v.bumpMap&&v.wireframe===!1,we=!!v.normalMap,Qi=!!v.displacementMap,Ve=!!v.emissiveMap,Ci=!!v.metalnessMap,Pi=!!v.roughnessMap,Ii=v.anisotropy>0,O=v.clearcoat>0,Li=v.diffuseRoughness>0,ye=v.dispersion>0,be=v.retroreflectivity>0,ft=v.iridescence>0,Oe=v.sheen>0,Ct=v.transmission>0,Ot=Ii&&!!v.anisotropyMap,A=O&&!!v.clearcoatMap,y=O&&!!v.clearcoatNormalMap,k=O&&!!v.clearcoatRoughnessMap,it=Li&&!!v.diffuseRoughnessMap,Q=ft&&!!v.iridescenceMap,at=ft&&!!v.iridescenceThicknessMap,ut=Oe&&!!v.sheenColorMap,Z=Oe&&!!v.sheenRoughnessMap,K=!!v.specularMap,lt=!!v.specularColorMap,P=!!v.specularIntensityMap,j=Ct&&!!v.transmissionMap,$=Ct&&!!v.thicknessMap,ct=!!v.gradientMap,rt=!!v.alphaMap,ot=v.alphaTest>0,Tt=!!v.alphaHash,Vt=!!v.extensions,st=on;v.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(st=s.toneMapping);let At=Yt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Gt={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:Bt,fragmentShader:J,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:Ie,batchingColor:Ie&&I._colorsTexture!==null,instancing:zt,instancingColor:zt&&I.instanceColor!==null,instancingMorph:zt&&I.morphTexture!==null,outputColorSpace:Rt===null?s.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:le,envMap:de,envMapMode:de&&q.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?At.length-1:null,envMapSize:Yt?At[0].width:null,aoMap:Ke,lightMap:Ne,bumpMap:mi,normalMap:we,displacementMap:Qi,emissiveMap:Ve,normalMapObjectSpace:we&&v.normalMapType===Eu,normalMapTangentSpace:we&&v.normalMapType===Ac,packedNormalMap:we&&v.normalMapType===Ac&&ov(v.normalMap.format),metalnessMap:Ci,roughnessMap:Pi,anisotropy:Ii,anisotropyMap:Ot,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:Li,diffuseRoughnessMap:it,dispersion:ye,retroreflection:be,iridescence:ft,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:Oe,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:K,specularColorMap:lt,specularIntensityMap:P,transmission:Ct,transmissionMap:j,thicknessMap:$,gradientMap:ct,opaque:v.transparent===!1&&v.blending===Xs&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:ot,alphaHash:Tt,combine:v.combine,mapUv:Pt&&f(v.map.channel),aoMapUv:Ke&&f(v.aoMap.channel),lightMapUv:Ne&&f(v.lightMap.channel),bumpMapUv:mi&&f(v.bumpMap.channel),normalMapUv:we&&f(v.normalMap.channel),displacementMapUv:Qi&&f(v.displacementMap.channel),emissiveMapUv:Ve&&f(v.emissiveMap.channel),metalnessMapUv:Ci&&f(v.metalnessMap.channel),roughnessMapUv:Pi&&f(v.roughnessMap.channel),anisotropyMapUv:Ot&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(v.sheenRoughnessMap.channel),specularMapUv:K&&f(v.specularMap.channel),specularColorMapUv:lt&&f(v.specularColorMap.channel),specularIntensityMapUv:P&&f(v.specularIntensityMap.channel),transmissionMapUv:j&&f(v.transmissionMap.channel),thicknessMapUv:$&&f(v.thicknessMap.channel),alphaMapUv:rt&&f(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(we||Ii),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Pt||rt),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&we===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:wt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&Jt.getTransfer(v.map.colorSpace)===oe,decodeVideoTextureEmissive:Ve&&v.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(v.emissiveMap.colorSpace)===oe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===he,flipSided:v.side===ke,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)S.push(L),S.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=d[v.type],L;if(S){let R=cn[S];L=ku.clone(R.uniforms)}else L=v.uniforms;return L}function E(v,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new rv(s,S,v,n),c.push(L),h.set(S,L)),L}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function cv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function hv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function rd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ad(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let _=s[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let E=o(d,f,p,x,m,g);p.transmission>0?i.push(E):p.transparent===!0?n.push(E):e.push(E)}function c(d,f,p,x,m,g){let _=o(d,f,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||hv),i.length>1&&i.sort(f||rd),n.length>1&&n.sort(f||rd)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function uv(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new ad,s.set(i,[a])):n>=r.length?(a=new ad,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function dv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new _t};break;case"SpotLight":e={position:new U,direction:new U,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function fv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var pv=0;function mv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function gv(s){let t=new dv,e=fv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let n=new U,r=new Se,a=new Se;function o(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,_=0,E=0,M=0,T=0,w=0,v=0,S=0,L=0,R=0;c.sort(mv);for(let N=0,V=c.length;N<V;N++){let C=c[N],G=C.color,W=C.intensity,q=C.distance,nt=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Vn?nt=C.shadow.map.texture:nt=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=G.r*W,u+=G.g*W,d+=G.b*W;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(C.sh.coefficients[Y],W);R++}else if(C.isSunLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,et=e.get(C);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[p]=et,i.sunShadowMap[p]=nt;let wt=tt.getViewportCount();for(let Bt=0;Bt<wt;Bt++)i.sunShadowMatrix[x+Bt]=tt.getMatrix(Bt),i.sunShadowCascade[x+Bt]=tt._cascadeData[Bt];x+=wt,p++}i.sun[f]=Y,f++}else if(C.isDirectionalLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,et=e.get(C);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=nt,i.directionalShadowMatrix[m]=C.shadow.matrix,T++}i.directional[m]=Y,m++}else if(C.isSpotLight){let Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(G).multiplyScalar(W),Y.distance=q,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,i.spot[_]=Y;let tt=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,tt.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[_]=tt.matrix,C.castShadow){let et=e.get(C);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,i.spotShadow[_]=et,i.spotShadowMap[_]=nt,v++}_++}else if(C.isRectAreaLight){let Y=t.get(C);Y.color.copy(G).multiplyScalar(W),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),i.rectArea[E]=Y,E++}else if(C.isPointLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){let tt=C.shadow,et=e.get(C);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,et.shadowCameraNear=tt.camera.near,et.shadowCameraFar=tt.camera.far,i.pointShadow[g]=et,i.pointShadowMap[g]=nt,i.pointShadowMatrix[g]=C.shadow.matrix,w++}i.point[g]=Y,g++}else if(C.isHemisphereLight){let Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(W),Y.groundColor.copy(C.groundColor).multiplyScalar(W),i.hemi[M]=Y,M++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==E||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==S||I.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=E,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=E,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=S,I.numLightProbes=R,i.version=pv++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){let M=c[_];if(M.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),d++}else if(M.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function od(s){let t=new gv(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new od(s),t.set(n,[o])):r>=a.length?(o=new od(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`,yv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],bv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ld=new Se,Fr=new U,kc=new U;function Mv(s,t,e){let i=new as,n=new Ut,r=new Ut,a=new ae,o=new qa,l=new Xa,c={},h=e.maxTextureSize,u={[zi]:ke,[ke]:zi,[he]:he},d=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:xv,fragmentShader:_v}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let g=this.type;this.render=function(w,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===iu&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let L=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(hs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=g!==this.type;V&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(G=>G.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,G=w.length;C<G;C++){let W=w[C],q=W.shadow;if(q===void 0){It("WebGLShadowMap:",W,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;n.copy(q.mapSize);let nt=q.getFrameExtents();n.multiply(nt),r.copy(q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,q.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,q.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||V===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===qs){if(W.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ri(n.x,n.y,{format:Vn,type:Ai,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),q.map.texture.name=W.name+".shadowMap",q.map.depthTexture=new bn(n.x,n.y,Zi),q.map.depthTexture.name=W.name+".shadowMapDepth",q.map.depthTexture.format=yn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=$e,q.map.depthTexture.magFilter=$e}else W.isPointLight?(q.map=new kr(n.x),q.map.depthTexture=new br(n.x,Yi)):(q.map=new ri(n.x,n.y),q.map.depthTexture=new bn(n.x,n.y,Yi)),q.map.depthTexture.name=W.name+".shadowMap",q.map.depthTexture.format=yn,this.type===Rr?(q.map.depthTexture.compareFunction=Y?Cc:Rc,q.map.depthTexture.minFilter=Ye,q.map.depthTexture.magFilter=Ye):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=$e,q.map.depthTexture.magFilter=$e);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==n.x||q.map.height!==n.y)&&q.map.setSize(n.x,n.y);let tt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();W.isPointLight!==!0&&q.updateMatrices(W,S);let et=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let wt=0;wt<tt;wt++){let Bt=q.getCamera(wt);if(W.isPointLight){let J=q.camera,gt=q.matrix,bt=W.distance||J.far;bt!==J.far&&(J.far=bt,J.updateProjectionMatrix()),Fr.setFromMatrixPosition(W.matrixWorld),J.position.copy(Fr),kc.copy(J.position),kc.add(yv[wt]),J.up.copy(bv[wt]),J.lookAt(kc),J.updateMatrixWorld(),gt.makeTranslation(-Fr.x,-Fr.y,-Fr.z),ld.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),q._frustum.setFromProjectionMatrix(ld,J.coordinateSystem,J.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,wt),s.clear();else{wt===0&&(s.setRenderTarget(q.map),s.clear());let J=q.getViewport(wt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(a)}i=q.getFrustum(wt),M(v,S,Bt,W,et,this.type)}q.isPointLightShadow!==!0&&this.type===qs&&_(q,S),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(L,R,I)};function _(w,v){let S=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ri(n.x,n.y,{format:Vn,type:Ai}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,S,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,S,f,x,null)}function E(w,v,S,L){let R=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=R.uuid,V=v.uuid,C=c[N];C===void 0&&(C={},c[N]=C);let G=C[V];G===void 0&&(G=R.clone(),C[V]=G,v.addEventListener("dispose",T)),R=G}if(R.visible=v.visible,R.wireframe=v.wireframe,L===qs?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=s.properties.get(R);N.light=S}return R}function M(w,v,S,L,R,I){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===qs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let C=t.update(w),G=w.material;if(Array.isArray(G)){let W=C.groups;for(let q=0,nt=W.length;q<nt;q++){let Y=W[q],tt=G[Y.materialIndex];if(tt&&tt.visible){let et=E(w,tt,L,I);w.onBeforeShadow(s,w,v,S,C,et,Y),s.renderBufferDirect(S,null,C,et,w,Y),w.onAfterShadow(s,w,v,S,C,et,Y)}}}else if(G.visible){let W=E(w,G,L,I);w.onBeforeShadow(s,w,v,S,C,W,null),s.renderBufferDirect(S,null,C,W,w,null),w.onAfterShadow(s,w,v,S,C,W,null)}}let V=w.children;for(let C=0,G=V.length;C<G;C++)M(V[C],v,S,L,R,I)}function T(w){w.target.removeEventListener("dispose",T);for(let S in c){let L=c[S],R=w.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Sv(s,t){function e(){let P=!1,j=new ae,$=null,ct=new ae(0,0,0,0);return{setMask:function(rt){$!==rt&&!P&&(s.colorMask(rt,rt,rt,rt),$=rt)},setLocked:function(rt){P=rt},setClear:function(rt,ot,Tt,Vt,st){st===!0&&(rt*=Vt,ot*=Vt,Tt*=Vt),j.set(rt,ot,Tt,Vt),ct.equals(j)===!1&&(s.clearColor(rt,ot,Tt,Vt),ct.copy(j))},reset:function(){P=!1,$=null,ct.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,$=null,ct=null,rt=null;return{setReversed:function(ot){if(j!==ot){let Tt=t.get("EXT_clip_control");ot?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),j=ot;let Vt=rt;rt=null,this.setClear(Vt)}},getReversed:function(){return j},setTest:function(ot){ot?vt(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(ot){$!==ot&&!P&&(s.depthMask(ot),$=ot)},setFunc:function(ot){if(j&&(ot=Uu[ot]),ct!==ot){switch(ot){case Ta:s.depthFunc(s.NEVER);break;case Aa:s.depthFunc(s.ALWAYS);break;case Ra:s.depthFunc(s.LESS);break;case Bs:s.depthFunc(s.LEQUAL);break;case Ca:s.depthFunc(s.EQUAL);break;case Pa:s.depthFunc(s.GEQUAL);break;case Ia:s.depthFunc(s.GREATER);break;case La:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=ot}},setLocked:function(ot){P=ot},setClear:function(ot){rt!==ot&&(rt=ot,j&&(ot=1-ot),s.clearDepth(ot))},reset:function(){P=!1,$=null,ct=null,rt=null,j=!1}}}function n(){let P=!1,j=null,$=null,ct=null,rt=null,ot=null,Tt=null,Vt=null,st=null;return{setTest:function(At){P||(At?vt(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function(At){j!==At&&!P&&(s.stencilMask(At),j=At)},setFunc:function(At,Gt,pt){($!==At||ct!==Gt||rt!==pt)&&(s.stencilFunc(At,Gt,pt),$=At,ct=Gt,rt=pt)},setOp:function(At,Gt,pt){(ot!==At||Tt!==Gt||Vt!==pt)&&(s.stencilOp(At,Gt,pt),ot=At,Tt=Gt,Vt=pt)},setLocked:function(At){P=At},setClear:function(At){st!==At&&(s.clearStencil(At),st=At)},reset:function(){P=!1,j=null,$=null,ct=null,rt=null,ot=null,Tt=null,Vt=null,st=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,E=null,M=null,T=null,w=null,v=null,S=new _t(0,0,0),L=0,R=!1,I=null,N=null,V=null,C=null,G=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=nt>=1):Y.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=nt>=2);let tt=null,et={},wt=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),J=new ae().fromArray(wt),gt=new ae().fromArray(Bt);function bt(P,j,$,ct){let rt=new Uint8Array(4),ot=s.createTexture();s.bindTexture(P,ot),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Tt=0;Tt<$;Tt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(j+Tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return ot}let Rt={};Rt[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),Rt[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Rt[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(s.DEPTH_TEST),a.setFunc(Bs),mi(!1),we(ac),vt(s.CULL_FACE),Ke(hs);function vt(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function zt(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Ie(P,j){return d[P]!==j?(s.bindFramebuffer(P,j),d[P]=j,P===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=j),P===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=j),!0):!1}function Pt(P,j){let $=p,ct=!1;if(P){$=f.get(j),$===void 0&&($=[],f.set(j,$));let rt=P.textures;if($.length!==rt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Tt=rt.length;ot<Tt;ot++)$[ot]=s.COLOR_ATTACHMENT0+ot;$.length=rt.length,ct=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,ct=!0);ct&&s.drawBuffers($)}function le(P){return x!==P?(s.useProgram(P),x=P,!0):!1}let de={[us]:s.FUNC_ADD,[su]:s.FUNC_SUBTRACT,[ru]:s.FUNC_REVERSE_SUBTRACT};de[au]=s.MIN,de[ou]=s.MAX;let Yt={[lu]:s.ZERO,[cu]:s.ONE,[hu]:s.SRC_COLOR,[cc]:s.SRC_ALPHA,[gu]:s.SRC_ALPHA_SATURATE,[pu]:s.DST_COLOR,[du]:s.DST_ALPHA,[uu]:s.ONE_MINUS_SRC_COLOR,[hc]:s.ONE_MINUS_SRC_ALPHA,[mu]:s.ONE_MINUS_DST_COLOR,[fu]:s.ONE_MINUS_DST_ALPHA,[vu]:s.CONSTANT_COLOR,[xu]:s.ONE_MINUS_CONSTANT_COLOR,[_u]:s.CONSTANT_ALPHA,[yu]:s.ONE_MINUS_CONSTANT_ALPHA};function Ke(P,j,$,ct,rt,ot,Tt,Vt,st,At){if(P===hs){m===!0&&(zt(s.BLEND),m=!1);return}if(m===!1&&(vt(s.BLEND),m=!0),P!==nu){if(P!==g||At!==R){if((_!==us||T!==us)&&(s.blendEquation(s.FUNC_ADD),_=us,T=us),At)switch(P){case Xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mn:s.blendFunc(s.ONE,s.ONE);break;case oc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Lt("WebGLState: Invalid blending: ",P);break}else switch(P){case Xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case oc:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",P);break}E=null,M=null,w=null,v=null,S.set(0,0,0),L=0,g=P,R=At}return}rt=rt||j,ot=ot||$,Tt=Tt||ct,(j!==_||rt!==T)&&(s.blendEquationSeparate(de[j],de[rt]),_=j,T=rt),($!==E||ct!==M||ot!==w||Tt!==v)&&(s.blendFuncSeparate(Yt[$],Yt[ct],Yt[ot],Yt[Tt]),E=$,M=ct,w=ot,v=Tt),(Vt.equals(S)===!1||st!==L)&&(s.blendColor(Vt.r,Vt.g,Vt.b,st),S.copy(Vt),L=st),g=P,R=!1}function Ne(P,j){P.side===he?zt(s.CULL_FACE):vt(s.CULL_FACE);let $=P.side===ke;j&&($=!$),mi($),P.blending===Xs&&P.transparent===!1?Ke(hs):Ke(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ct=P.stencilWrite;o.setTest(ct),ct&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ve(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function mi(P){I!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),I=P)}function we(P){P!==tu?(vt(s.CULL_FACE),P!==N&&(P===ac?s.cullFace(s.BACK):P===eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),N=P}function Qi(P){P!==V&&(q&&s.lineWidth(P),V=P)}function Ve(P,j,$){P?(vt(s.POLYGON_OFFSET_FILL),(C!==j||G!==$)&&(C=j,G=$,a.getReversed()&&(j=-j,$=-$),s.polygonOffset(j,$))):zt(s.POLYGON_OFFSET_FILL)}function Ci(P){P?vt(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function Pi(P){P===void 0&&(P=s.TEXTURE0+W-1),tt!==P&&(s.activeTexture(P),tt=P)}function Ii(P,j,$){$===void 0&&(tt===null?$=s.TEXTURE0+W-1:$=tt);let ct=et[$];ct===void 0&&(ct={type:void 0,texture:void 0},et[$]=ct),(ct.type!==P||ct.texture!==j)&&(tt!==$&&(s.activeTexture($),tt=$),s.bindTexture(P,j||Rt[P]),ct.type=P,ct.texture=j)}function O(){let P=et[tt];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Li(){try{s.compressedTexImage2D(...arguments)}catch(P){Lt("WebGLState:",P)}}function ye(){try{s.compressedTexImage3D(...arguments)}catch(P){Lt("WebGLState:",P)}}function be(){try{s.texSubImage2D(...arguments)}catch(P){Lt("WebGLState:",P)}}function ft(){try{s.texSubImage3D(...arguments)}catch(P){Lt("WebGLState:",P)}}function Oe(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Lt("WebGLState:",P)}}function Ct(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Lt("WebGLState:",P)}}function Ot(){try{s.texStorage2D(...arguments)}catch(P){Lt("WebGLState:",P)}}function A(){try{s.texStorage3D(...arguments)}catch(P){Lt("WebGLState:",P)}}function y(){try{s.texImage2D(...arguments)}catch(P){Lt("WebGLState:",P)}}function k(){try{s.texImage3D(...arguments)}catch(P){Lt("WebGLState:",P)}}function it(P){return u[P]!==void 0?u[P]:s.getParameter(P)}function Q(P,j){u[P]!==j&&(s.pixelStorei(P,j),u[P]=j)}function at(P){J.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function ut(P){gt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),gt.copy(P))}function Z(P,j){let $=c.get(j);$===void 0&&($=new WeakMap,c.set(j,$));let ct=$.get(P);ct===void 0&&(ct=s.getUniformBlockIndex(j,P.name),s.uniformBlockBinding(j,ct,ct),$.set(P,ct))}function K(P,j,$){let rt=c.get(j).get(P);l[rt]!==$&&(s.bindBufferBase(s.UNIFORM_BUFFER,rt,$),l[rt]=$)}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,et={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,E=null,M=null,T=null,w=null,v=null,S=new _t(0,0,0),L=0,R=!1,I=null,N=null,V=null,C=null,G=null,J.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:zt,bindFramebuffer:Ie,drawBuffers:Pt,useProgram:le,setBlending:Ke,setMaterial:Ne,setFlipSided:mi,setCullFace:we,setLineWidth:Qi,setPolygonOffset:Ve,setScissorTest:Ci,activeTexture:Pi,bindTexture:Ii,unbindTexture:O,compressedTexImage2D:Li,compressedTexImage3D:ye,texImage2D:y,texImage3D:k,pixelStorei:Q,getParameter:it,updateUBOMapping:Z,uniformBlockBinding:K,texStorage2D:Ot,texStorage3D:A,texSubImage2D:be,texSubImage3D:ft,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ct,scissor:at,viewport:ut,reset:lt}}function wv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return m?new OffscreenCanvas(A,y):mr("canvas")}function _(A,y,k){let it=1,Q=Ot(A);if((Q.width>k||Q.height>k)&&(it=k/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(it*Q.width),ut=Math.floor(it*Q.height);d===void 0&&(d=g(at,ut));let Z=y?g(at,ut):d;return Z.width=at,Z.height=ut,Z.getContext("2d").drawImage(A,0,0,at,ut),It("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ut+")."),Z}else return"data"in A&&It("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.generateMipmaps}function M(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,y,k,it,Q,at=!1){if(A!==null){if(s[A]!==void 0)return s[A];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;it&&(ut=t.get("EXT_texture_norm16"),ut||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===s.RED&&(k===s.FLOAT&&(Z=s.R32F),k===s.HALF_FLOAT&&(Z=s.R16F),k===s.UNSIGNED_BYTE&&(Z=s.R8),k===s.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),k===s.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),y===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.R8UI),k===s.UNSIGNED_SHORT&&(Z=s.R16UI),k===s.UNSIGNED_INT&&(Z=s.R32UI),k===s.BYTE&&(Z=s.R8I),k===s.SHORT&&(Z=s.R16I),k===s.INT&&(Z=s.R32I)),y===s.RG&&(k===s.FLOAT&&(Z=s.RG32F),k===s.HALF_FLOAT&&(Z=s.RG16F),k===s.UNSIGNED_BYTE&&(Z=s.RG8),k===s.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),k===s.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.RG8UI),k===s.UNSIGNED_SHORT&&(Z=s.RG16UI),k===s.UNSIGNED_INT&&(Z=s.RG32UI),k===s.BYTE&&(Z=s.RG8I),k===s.SHORT&&(Z=s.RG16I),k===s.INT&&(Z=s.RG32I)),y===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),k===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),k===s.UNSIGNED_INT&&(Z=s.RGB32UI),k===s.BYTE&&(Z=s.RGB8I),k===s.SHORT&&(Z=s.RGB16I),k===s.INT&&(Z=s.RGB32I)),y===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),k===s.UNSIGNED_INT&&(Z=s.RGBA32UI),k===s.BYTE&&(Z=s.RGBA8I),k===s.SHORT&&(Z=s.RGBA16I),k===s.INT&&(Z=s.RGBA32I)),y===s.RGB&&(k===s.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),k===s.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),y===s.RGBA){let K=at?fr:Jt.getTransfer(Q);k===s.FLOAT&&(Z=s.RGBA32F),k===s.HALF_FLOAT&&(Z=s.RGBA16F),k===s.UNSIGNED_BYTE&&(Z=K===oe?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),k===s.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(A,y){let k;return A?y===null||y===Yi||y===fs?k=s.DEPTH24_STENCIL8:y===Zi?k=s.DEPTH32F_STENCIL8:y===Ys&&(k=s.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Yi||y===fs?k=s.DEPTH_COMPONENT24:y===Zi?k=s.DEPTH_COMPONENT32F:y===Ys&&(k=s.DEPTH_COMPONENT16),k}function S(A,y){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==$e&&A.minFilter!==Ye?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function L(A){let y=new WeakRef(A);i.get(A).__ref=y,p.add(y),x.register(A,y,y)}function R(A){let y=i.get(A).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function I(A){V(A.target)}function N(A){C(A.target)}function V(A){A.removeEventListener("dispose",I),R(A),W(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function C(A){A.removeEventListener("dispose",N),R(A),nt(A)}function G(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?C(y):V(y))}p.clear(),u.clear()}function W(A){let y=i.get(A);if(y.__webglInit===void 0)return;let k=A.source,it=f.get(k);if(it){let Q=it[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&q(A),Object.keys(it).length===0&&f.delete(k)}i.remove(A)}function q(A){let y=i.get(A);s.deleteTexture(y.__webglTexture);let k=A.source,it=f.get(k);delete it[y.__cacheKey],a.memory.textures--}function nt(A){let y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&V(k),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let at=0;at<y.__webglFramebuffer[Q].length;at++)s.deleteFramebuffer(y.__webglFramebuffer[Q][at]);else s.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)s.deleteFramebuffer(y.__webglFramebuffer[Q]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let it=A.textures;for(let Q=0,at=it.length;Q<at;Q++){let ut=i.get(it[Q]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(it[Q])}i.remove(A)}let Y=0;function tt(){Y=0}function et(){return Y}function wt(A){Y=A}function Bt(){let A=Y;return A>=n.maxTextures&&It("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),Y+=1,A}function J(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function gt(A,y){let k=i.get(A);if(A.isVideoTexture&&Oe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let it=A.image;if(it===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(k,A,y);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+y)}function bt(A,y){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Ne(k,A,y);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+y)}function Rt(A,y){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Ne(k,A,y);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+y)}function vt(A,y){let k=i.get(A);if(A.version>0&&k.__version!==A.version){mi(k,A,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+y)}let zt={[Da]:s.REPEAT,[sn]:s.CLAMP_TO_EDGE,[Na]:s.MIRRORED_REPEAT},Ie={[$e]:s.NEAREST,[Su]:s.NEAREST_MIPMAP_NEAREST,[Cr]:s.NEAREST_MIPMAP_LINEAR,[Ye]:s.LINEAR,[oo]:s.LINEAR_MIPMAP_NEAREST,[Sn]:s.LINEAR_MIPMAP_LINEAR},Pt={[Au]:s.NEVER,[Pc]:s.ALWAYS,[Ru]:s.LESS,[Rc]:s.LEQUAL,[Cu]:s.EQUAL,[Cc]:s.GEQUAL,[Pu]:s.GREATER,[Iu]:s.NOTEQUAL};function le(A,y){if(y.type===Zi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Ye||y.magFilter===oo||y.magFilter===Cr||y.magFilter===Sn||y.minFilter===Ye||y.minFilter===oo||y.minFilter===Cr||y.minFilter===Sn)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,zt[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,zt[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,zt[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Ie[y.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Ie[y.minFilter]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===$e||y.minFilter!==Cr&&y.minFilter!==Sn||y.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function de(A,y){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",I),L(y));let it=y.source,Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));let at=J(y);if(at!==A.__cacheKey){Q[at]===void 0&&(Q[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[at].usedTimes++;let ut=Q[A.__cacheKey];ut!==void 0&&(Q[A.__cacheKey].usedTimes--,ut.usedTimes===0&&q(y)),A.__cacheKey=at,A.__webglTexture=Q[at].texture}return k}function Yt(A,y,k){return Math.floor(Math.floor(A/k)/y)}function Ke(A,y,k,it){let at=A.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,k,it,y.data);else{at.sort((P,j)=>P.start-j.start);let ut=0;for(let P=1;P<at.length;P++){let j=at[ut],$=at[P],ct=j.start+j.count,rt=Yt($.start,y.width,4),ot=Yt(j.start,y.width,4);$.start<=ct+1&&rt===ot&&Yt($.start+$.count-1,y.width,4)===rt?j.count=Math.max(j.count,$.start+$.count-j.start):(++ut,at[ut]=$)}at.length=ut+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let P=0,j=at.length;P<j;P++){let $=at[P],ct=Math.floor($.start/4),rt=Math.ceil($.count/4),ot=ct%y.width,Tt=Math.floor(ct/y.width),Vt=rt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(s.TEXTURE_2D,0,ot,Tt,Vt,st,k,it,y.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function Ne(A,y,k){let it=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(it=s.TEXTURE_3D);let Q=de(A,y),at=y.source;e.bindTexture(it,A.__webglTexture,s.TEXTURE0+k);let ut=i.get(at);if(at.version!==ut.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let st=Jt.getPrimaries(Jt.workingColorSpace),At=y.colorSpace===En?null:Jt.getPrimaries(y.colorSpace),Gt=y.colorSpace===En||st===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let K=_(y.image,!1,n.maxTextureSize);K=Ct(y,K);let lt=r.convert(y.format,y.colorSpace),P=r.convert(y.type),j=w(y.internalFormat,lt,P,y.normalized,y.colorSpace,y.isVideoTexture);le(it,y);let $,ct=y.mipmaps,rt=y.isVideoTexture!==!0,ot=ut.__version===void 0||Q===!0,Tt=at.dataReady,Vt=S(y,K);if(y.isDepthTexture)j=v(y.format===wn,y.type),ot&&(rt?e.texStorage2D(s.TEXTURE_2D,1,j,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,j,K.width,K.height,0,lt,P,null));else if(y.isDataTexture)if(ct.length>0){rt&&ot&&e.texStorage2D(s.TEXTURE_2D,Vt,j,ct[0].width,ct[0].height);for(let st=0,At=ct.length;st<At;st++)$=ct[st],rt?Tt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,$.width,$.height,lt,P,$.data):e.texImage2D(s.TEXTURE_2D,st,j,$.width,$.height,0,lt,P,$.data);y.generateMipmaps=!1}else rt?(ot&&e.texStorage2D(s.TEXTURE_2D,Vt,j,K.width,K.height),Tt&&Ke(y,K,lt,P)):e.texImage2D(s.TEXTURE_2D,0,j,K.width,K.height,0,lt,P,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){rt&&ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,j,ct[0].width,ct[0].height,K.depth);for(let st=0,At=ct.length;st<At;st++)if($=ct[st],y.format!==Ki)if(lt!==null)if(rt){if(Tt)if(y.layerUpdates.size>0){let Gt=Fc($.width,$.height,y.format,y.type);for(let pt of y.layerUpdates){let ce=$.data.subarray(pt*Gt/$.data.BYTES_PER_ELEMENT,(pt+1)*Gt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,pt,$.width,$.height,1,lt,ce)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,K.depth,lt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,j,$.width,$.height,K.depth,0,$.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Tt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,K.depth,lt,P,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,j,$.width,$.height,K.depth,0,lt,P,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{rt&&ot&&e.texStorage2D(s.TEXTURE_2D,Vt,j,ct[0].width,ct[0].height);for(let st=0,At=ct.length;st<At;st++)$=ct[st],y.format!==Ki?lt!==null?rt?Tt&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,$.width,$.height,lt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,st,j,$.width,$.height,0,$.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Tt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,$.width,$.height,lt,P,$.data):e.texImage2D(s.TEXTURE_2D,st,j,$.width,$.height,0,lt,P,$.data)}else if(y.isDataArrayTexture)if(rt){if(ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,j,K.width,K.height,K.depth),Tt)if(y.layerUpdates.size>0){let st=Fc(K.width,K.height,y.format,y.type);for(let At of y.layerUpdates){let Gt=K.data.subarray(At*st/K.data.BYTES_PER_ELEMENT,(At+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,At,K.width,K.height,1,lt,P,Gt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,P,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,lt,P,K.data);else if(y.isData3DTexture)rt?(ot&&e.texStorage3D(s.TEXTURE_3D,Vt,j,K.width,K.height,K.depth),Tt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,P,K.data)):e.texImage3D(s.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,lt,P,K.data);else if(y.isFramebufferTexture){if(ot)if(rt)e.texStorage2D(s.TEXTURE_2D,Vt,j,K.width,K.height);else{let st=K.width,At=K.height;for(let Gt=0;Gt<Vt;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,j,st,At,0,lt,P,null),st>>=1,At>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in s){let st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),K.parentNode!==st){st.appendChild(K),u.add(y),st.onpaint=At=>{let Gt=At.changedElements;for(let pt of u)Gt.includes(pt.image)&&(pt.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{let Gt=s.RGBA,pt=s.RGBA,ce=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Gt,pt,ce,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ct.length>0){if(rt&&ot){let st=Ot(ct[0]);e.texStorage2D(s.TEXTURE_2D,Vt,j,st.width,st.height)}for(let st=0,At=ct.length;st<At;st++)$=ct[st],rt?Tt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,lt,P,$):e.texImage2D(s.TEXTURE_2D,st,j,lt,P,$);y.generateMipmaps=!1}else if(rt){if(ot){let st=Ot(K);e.texStorage2D(s.TEXTURE_2D,Vt,j,st.width,st.height)}Tt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,P,K)}else e.texImage2D(s.TEXTURE_2D,0,j,lt,P,K);E(y)&&y.mipmapsAutoUpdate===!0&&M(it),ut.__version=at.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function mi(A,y,k){if(y.image.length!==6)return;let it=de(A,y),Q=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);let at=i.get(Q);if(Q.version!==at.__version||it===!0){e.activeTexture(s.TEXTURE0+k);let ut=Jt.getPrimaries(Jt.workingColorSpace),Z=y.colorSpace===En?null:Jt.getPrimaries(y.colorSpace),K=y.colorSpace===En||ut===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let lt=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,j=[];for(let pt=0;pt<6;pt++)!lt&&!P?j[pt]=_(y.image[pt],!0,n.maxCubemapSize):j[pt]=P?y.image[pt].image:y.image[pt],j[pt]=Ct(y,j[pt]);let $=j[0],ct=r.convert(y.format,y.colorSpace),rt=r.convert(y.type),ot=w(y.internalFormat,ct,rt,y.normalized,y.colorSpace),Tt=y.isVideoTexture!==!0,Vt=at.__version===void 0||it===!0,st=Q.dataReady,At=S(y,$);le(s.TEXTURE_CUBE_MAP,y);let Gt;if(y.isDepthTexture){if(ot=v(y.format===wn,y.type),Vt)if(Tt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ot,$.width,$.height);else for(let pt=0;pt<6;pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,$.width,$.height,0,ct,rt,null)}else if(lt){Tt&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,At,ot,$.width,$.height);for(let pt=0;pt<6;pt++){Gt=j[pt].mipmaps;for(let ce=0;ce<Gt.length;ce++){let We=Gt[ce];y.format!==Ki?ct!==null?Tt?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ce,0,0,We.width,We.height,ct,We.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ce,ot,We.width,We.height,0,We.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ce,0,0,We.width,We.height,ct,rt,We.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ce,ot,We.width,We.height,0,ct,rt,We.data)}}}else{if(Gt=y.mipmaps,Tt&&Vt){Gt.length>0&&At++;let pt=Ot(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,At,ot,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(P){Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,j[pt].width,j[pt].height,ct,rt,j[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,j[pt].width,j[pt].height,0,ct,rt,j[pt].data);for(let ce=0;ce<Gt.length;ce++){let Rn=Gt[ce].image[pt].image;Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ce+1,0,0,Rn.width,Rn.height,ct,rt,Rn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ce+1,ot,Rn.width,Rn.height,0,ct,rt,Rn.data)}}else{Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,ct,rt,j[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,ct,rt,j[pt]);for(let ce=0;ce<Gt.length;ce++){let We=Gt[ce];Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ce+1,0,0,ct,rt,We.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ce+1,ot,ct,rt,We.image[pt])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),at.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function we(A,y,k,it,Q,at){let ut=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),K=w(k.internalFormat,ut,Z,k.normalized,k.colorSpace),lt=i.get(y),P=i.get(k);if(P.__renderTarget=y,!lt.__hasExternalTextures){let j=Math.max(1,y.width>>at),$=Math.max(1,y.height>>at);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,K,j,$,y.depth,0,ut,Z,null):e.texImage2D(Q,at,K,j,$,0,ut,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ft(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,Q,P.__webglTexture,0,be(y)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,Q,P.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Qi(A,y,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){let it=y.depthTexture,Q=it&&it.isDepthTexture?it.type:null,at=v(y.stencilBuffer,Q),ut=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(y),at,y.width,y.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(y),at,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,at,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,A)}else{let it=y.textures;for(let Q=0;Q<it.length;Q++){let at=it[Q],ut=r.convert(at.format,at.colorSpace),Z=r.convert(at.type),K=w(at.internalFormat,ut,Z,at.normalized,at.colorSpace);ft(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(y),K,y.width,y.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(y),K,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,K,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ve(A,y,k){let it=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(y.depthTexture);Q.__renderTarget=y;let at=it?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||at.width!==y.width||at.height!==y.height)&&(at.width=y.width,at.height=y.height,y.depthTexture.needsUpdate=!0),it?vt(y.depthTexture,0):gt(y.depthTexture,0);let ut=Q.__webglTexture,Z=be(y),K=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,lt=y.depthTexture.format===wn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===yn)ft(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,K,ut,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,lt,K,ut,0);else if(y.depthTexture.format===wn)ft(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,K,ut,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,lt,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ci(A){let y=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let it=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),it){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=it}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let it=0;it<6;it++)Ve(y.__webglFramebuffer[it],A,it);else A.texture.mipmaps.length>0?Ve(y.__webglFramebuffer[0],A,0):Ve(y.__webglFramebuffer,A,0);else if(k){y.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[it]),y.__webglDepthbuffer[it]===void 0)y.__webglDepthbuffer[it]=s.createRenderbuffer(),Qi(y.__webglDepthbuffer[it],A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Qi(y.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pi(A,y,k){let it=i.get(A);y!==void 0&&we(it.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Ci(A)}function Ii(A){let y=A.texture,k=i.get(A),it=i.get(y);A.addEventListener("dispose",N),L(A);let Q=A.textures,at=A.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=y.version,a.memory.textures++),at){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let K=0;K<y.mipmaps.length;K++)k.__webglFramebuffer[Z][K]=s.createFramebuffer()}else k.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)k.__webglFramebuffer[Z]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ut)for(let Z=0,K=Q.length;Z<K;Z++){let lt=i.get(Q[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ft(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let K=Q[Z];k.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let lt=r.convert(K.format,K.colorSpace),P=r.convert(K.type),j=w(K.internalFormat,lt,P,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),$=be(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,j,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Qi(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),le(s.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)we(k.__webglFramebuffer[Z][K],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else we(k.__webglFramebuffer[Z],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(y)?M(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,K=Q.length;Z<K;Z++){let lt=Q[Z],P=i.get(lt),j=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,P.__webglTexture),le(j,lt),we(k.__webglFramebuffer,A,lt,s.COLOR_ATTACHMENT0+Z,j,0),E(lt)&&M(j)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),le(Z,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)we(k.__webglFramebuffer[K],A,y,s.COLOR_ATTACHMENT0,Z,K);else we(k.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,Z,0);E(y)?M(Z):y.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ci(A)}function O(A){let y=A.textures;for(let k=0,it=y.length;k<it;k++){let Q=y[k];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let at=T(A),ut=i.get(Q).__webglTexture;e.bindTexture(at,ut),M(at),e.unbindTexture()}}}let Li=[];function ye(A){if(A.samples>0){if(ft(A)===!1){let y=A.textures,k=A.width,it=A.height,Q=s.COLOR_BUFFER_BIT,at=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(A),Z=y.length>1;if(Z)for(let lt=0;lt<y.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<y.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let P=i.get(y[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,k,it,0,0,k,it,Q,s.NEAREST),l===!0&&(Li.length=0,Li.push(s.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Li.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Li))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<y.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let P=i.get(y[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,P,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function be(A){return Math.min(n.maxSamples,A.samples)}function ft(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Oe(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Ct(A,y){let k=A.colorSpace,it=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==ns&&k!==En&&(Jt.getTransfer(k)===oe?(it!==Ki||Q!==Ti)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",k)),y}function Ot(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=tt,this.getTextureUnits=et,this.setTextureUnits=wt,this.setTexture2D=gt,this.setTexture2DArray=bt,this.setTexture3D=Rt,this.setTextureCube=vt,this.rebindTextures=Pi,this.setupRenderTarget=Ii,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Ci,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ft,this.dispose=G}function Ev(s,t){function e(i,n=En){let r,a=Jt.getTransfer(n);if(i===Ti)return s.UNSIGNED_BYTE;if(i===co)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ho)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Mc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Sc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===yc)return s.BYTE;if(i===bc)return s.SHORT;if(i===Ys)return s.UNSIGNED_SHORT;if(i===lo)return s.INT;if(i===Yi)return s.UNSIGNED_INT;if(i===Zi)return s.FLOAT;if(i===Ai)return s.HALF_FLOAT;if(i===wc)return s.ALPHA;if(i===Ec)return s.RGB;if(i===Ki)return s.RGBA;if(i===yn)return s.DEPTH_COMPONENT;if(i===wn)return s.DEPTH_STENCIL;if(i===Tc)return s.RED;if(i===uo)return s.RED_INTEGER;if(i===Vn)return s.RG;if(i===fo)return s.RG_INTEGER;if(i===po)return s.RGBA_INTEGER;if(i===Pr||i===Ir||i===Lr||i===Dr)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mo||i===go||i===vo||i===xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_o||i===yo||i===bo||i===Mo||i===So||i===Nr||i===wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_o||i===yo)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mo)return r.COMPRESSED_R11_EAC;if(i===So)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Nr)return r.COMPRESSED_RG11_EAC;if(i===wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eo||i===To||i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Lo||i===Do||i===No||i===Oo||i===Uo||i===Fo||i===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===To)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ao)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ro)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Co)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Po)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Do)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===No)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ko||i===zo||i===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ko)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Go||i===Vo||i===Or||i===Wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new li({vertexShader:Tv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new Be(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends rn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Xc,g={},_=e.getContextAttributes(),E=null,M=null,T=[],w=[],v=new Ut,S=null,L=null,R=new ui;R.viewport=new ae;let I=new ui;I.viewport=new ae;let N=[R,I],V=new so,C=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let gt=T[J];return gt===void 0&&(gt=new Hs,T[J]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(J){let gt=T[J];return gt===void 0&&(gt=new Hs,T[J]=gt),gt.getGripSpace()},this.getHand=function(J){let gt=T[J];return gt===void 0&&(gt=new Hs,T[J]=gt),gt.getHandSpace()};function W(J){let gt=w.indexOf(J.inputSource);if(gt===-1)return;let bt=T[gt];bt!==void 0&&(bt.update(J.inputSource,J.frame,c||a),bt.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",nt);for(let J=0;J<T.length;J++){let gt=w[J];gt!==null&&(w[J]=null,T[J].disconnect(gt))}C=null,G=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(E),f=null,d=null,u=null,n=null,M=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(E=t.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",q),n.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Rt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=_.stencil?wn:yn,Rt=_.stencil?fs:Yi);let zt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(zt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ri(d.textureWidth,d.textureHeight,{format:Ki,type:Ti,depthTexture:new bn(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,bt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ri(f.framebufferWidth,f.framebufferHeight,{format:Ki,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Bt.setContext(n),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(J){for(let gt=0;gt<J.removed.length;gt++){let bt=J.removed[gt],Rt=w.indexOf(bt);Rt>=0&&(w[Rt]=null,T[Rt].disconnect(bt))}for(let gt=0;gt<J.added.length;gt++){let bt=J.added[gt],Rt=w.indexOf(bt);if(Rt===-1){for(let zt=0;zt<T.length;zt++)if(zt>=w.length){w.push(bt),Rt=zt;break}else if(w[zt]===null){w[zt]=bt,Rt=zt;break}if(Rt===-1)break}let vt=T[Rt];vt&&vt.connect(bt)}}function Y(J,gt){gt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(gt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let gt=J.near,bt=J.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),V.near=I.near=R.near=gt,V.far=I.far=R.far=bt,(C!==V.near||G!==V.far)&&(n.updateRenderState({depthNear:V.near,depthFar:V.far}),C=V.near,G=V.far),V.layers.mask=J.layers.mask|6,R.layers.mask=V.layers.mask&-5,I.layers.mask=V.layers.mask&-3;let Rt=J.parent,vt=V.cameras;Y(V,Rt);for(let zt=0;zt<vt.length;zt++)Y(vt[zt],Rt);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,V,Rt)};function tt(J,gt,bt){bt===null?J.matrix.copy(gt.matrixWorld):(J.matrix.copy(bt.matrixWorld),J.matrix.invert(),J.matrix.multiply(gt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(gt.projectionMatrix),J.projectionMatrixInverse.copy(gt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ua*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(J){return g[J]};let et=null;function wt(J,gt){if(h=gt.getViewerPose(c||a),p=gt,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Rt=!1;bt.length!==V.cameras.length&&(V.cameras.length=0,Rt=!0);for(let Pt=0;Pt<bt.length;Pt++){let le=bt[Pt],de=null;if(f!==null)de=f.getViewport(le);else{let Ke=u.getViewSubImage(d,le);de=Ke.viewport,Pt===0&&(t.setRenderTargetTextures(M,Ke.colorTexture,Ke.depthStencilTexture),t.setRenderTarget(M))}let Yt=N[Pt];Yt===void 0&&(Yt=new ui,Yt.layers.enable(Pt),Yt.viewport=new ae,N[Pt]=Yt),Yt.matrix.fromArray(le.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(le.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(de.x,de.y,de.width,de.height),Pt===0&&(V.matrix.copy(Yt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Rt===!0&&V.cameras.push(Yt)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Pt=u.getDepthInformation(bt[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,n.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Pt=0;Pt<bt.length;Pt++){let le=bt[Pt].camera;if(le){let de=g[le];de||(de=new Mr,g[le]=de);let Yt=u.getCameraImage(le);de.sourceTexture=Yt}}}}for(let bt=0;bt<T.length;bt++){let Rt=w[bt],vt=T[bt];Rt!==null&&vt!==void 0&&vt.update(Rt,gt,c||a)}et&&et(J,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),p=null}let Bt=new cd;Bt.setAnimationLoop(wt),this.setAnimationLoop=function(J){et=J},this.dispose=function(){}}},Rv=new Se,_d=new Nt;_d.set(-1,0,0,0,1,0,0,0,1);function Cv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Nc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,_,E,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ke&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ke&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),E=_.envMap,M=_.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_d),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ke&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Pv(s,t,e,i){let n={},r={};function a(_,E){let M=E.program;i.uniformBlockBinding(_,M,n[_.id])}function o(_,E){let M=n[_.id];M===void 0&&(p(_),M=l(_),n[_.id]=M,_.addEventListener("dispose",m));let T=E.program;i.updateUBOMapping(_,T);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let E=s.createBuffer(),M=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(_){let E=n[_.id],M=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let w=0,v=M.length;w<v;w++){let S=M[w];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)h(S[L],w,L,T);else h(S,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,E,M,T){if(d(_,E,M,T)===!0){let w=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let L=0;L<v.length;L++){let R=v[L],I=x(R,!0);u(R,_.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,_.__data)}}function u(_,E,M){typeof _=="number"||typeof _=="boolean"?E[M]=_:_.isMatrix3?(E[M]=_.elements[0],E[M+1]=_.elements[1],E[M+2]=_.elements[2],E[M+3]=0,E[M+4]=_.elements[3],E[M+5]=_.elements[4],E[M+6]=_.elements[5],E[M+7]=0,E[M+8]=_.elements[6],E[M+9]=_.elements[7],E[M+10]=_.elements[8],E[M+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-M),M):_.toArray(E,M)}function d(_,E,M,T){let w=_.value,v=E+"_"+M;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);let S=T[v],L=!1;for(let R=0;R<w.length;R++)f(w[R],S,R)===!0&&(L=!0);return L}return f(w,T,v)}function f(_,E,M){if(E[M]===void 0)return typeof _=="number"||typeof _=="boolean"?E[M]=_:ArrayBuffer.isView(_)?E[M]=_.slice():E[M]=_.clone(),!0;{let T=E[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let E=_.uniforms,M=0,T=16;for(let v=0,S=E.length;v<S;v++){let L=Array.isArray(E[v])?E[v]:[E[v]];for(let R=0,I=L.length;R<I;R++){let N=L[R],V=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(E[v])||Array.isArray(N.value),G=M;for(let q=0,nt=V.length;q<nt;q++){let Y=V[q],tt=x(Y,C),et=M%T,wt=et%tt.boundary,Bt=et+wt;M+=wt,Bt!==0&&T-Bt<tt.storage&&(M+=T-Bt),q===0&&(G=M),M+=tt.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((M-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let w=M%T;return w>0&&(M+=T-w),_.__size=M,_.__cache={},this}function x(_,E){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):It("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let E=_.target;E.removeEventListener("dispose",m),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function g(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:g}}var Iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ln=null;function Lv(){return ln===null&&(ln=new Ga(Iv,16,16,Vn,Ai),ln.name="DFG_LUT",ln.minFilter=Ye,ln.magFilter=Ye,ln.wrapS=sn,ln.wrapT=sn,ln.generateMipmaps=!1,ln.needsUpdate=!0),ln}var Yo=class{constructor(t={}){let{canvas:e=Du(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ti}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([po,fo,uo]),g=new Set([Ti,Yi,Ys,fs,co,ho]),_=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,w=null,v=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=on,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,V=null,C=null,G=null;this._outputColorSpace=Si;let W=0,q=0,nt=null,Y=-1,tt=null,et=new ae,wt=new ae,Bt=null,J=new _t(0),gt=0,bt=e.width,Rt=e.height,vt=1,zt=null,Ie=null,Pt=new ae(0,0,bt,Rt),le=new ae(0,0,bt,Rt),de=!1,Yt=new as,Ke=new Va,Ne=!1,mi=!1,we=new Se,Qi=new U,Ve=new ae,Ci={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pi=!1;function Ii(){return nt===null?vt:1}let O=i;function Li(b,D){return e.getContext(b,D)}let ye,be,ft,Oe,Ct,Ot,A,y,k,it,Q,at,ut,Z,K,lt,P,j,$,ct,rt,ot,Tt;try{let b={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),O===null){let D="webgl2";if(O=Li(D,b),O===null)throw Li(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(b){throw e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Lt("WebGLRenderer: "+b.message),b}function Vt(){ye=new Vm(O),ye.init(),rt=new Ev(O,ye),be=new Lm(O,ye,t,rt),ft=new Sv(O,ye),be.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),V=O.createFramebuffer(),C=O.createFramebuffer(),G=O.createFramebuffer(),Oe=new Xm(O),Ct=new cv,Ot=new wv(O,ye,ft,Ct,be,rt,Oe),A=new Gm(R),y=new Yf(O),ot=new Pm(O,y),k=new Wm(O,y,Oe,ot),it=new Ym(O,k,y,ot,Oe),j=new $m(O,be,Ot),K=new Dm(Ct),Q=new lv(R,A,ye,be,ot,K),at=new Cv(R,Ct),ut=new uv,Z=new vv(ye),P=new Cm(R,A,ft,it,p,l),lt=new Mv(R,it,be),Tt=new Pv(O,Oe,be,ft),$=new Im(O,ye,Oe),ct=new qm(O,ye,Oe),Oe.programs=Q.programs,R.capabilities=be,R.extensions=ye,R.properties=Ct,R.renderLists=ut,R.shadowMap=lt,R.state=ft,R.info=Oe}x!==Ti&&(L=new Km(x,e.width,e.height,o,n,r));let st=new $c(R,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=ye.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ye.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(b){b!==void 0&&(vt=b,this.setSize(bt,Rt,!1))},this.getSize=function(b){return b.set(bt,Rt)},this.setSize=function(b,D,X=!0){if(st.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=b,Rt=D,e.width=Math.floor(b*vt),e.height=Math.floor(D*vt),X===!0&&(e.style.width=b+"px",e.style.height=D+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(bt*vt,Rt*vt).floor()},this.setDrawingBufferSize=function(b,D,X){bt=b,Rt=D,vt=X,e.width=Math.floor(b*X),e.height=Math.floor(D*X),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(x===Ti){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(et)},this.getViewport=function(b){return b.copy(Pt)},this.setViewport=function(b,D,X,B){b.isVector4?Pt.set(b.x,b.y,b.z,b.w):Pt.set(b,D,X,B),ft.viewport(et.copy(Pt).multiplyScalar(Ii()).round())},this.getScissor=function(b){return b.copy(le)},this.setScissor=function(b,D,X,B){b.isVector4?le.set(b.x,b.y,b.z,b.w):le.set(b,D,X,B),ft.scissor(wt.copy(le).multiplyScalar(Ii()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(b){ft.setScissorTest(de=b)},this.setOpaqueSort=function(b){zt=b},this.setTransparentSort=function(b){Ie=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,X=!0){let B=0;if(b){let H=!1;if(nt!==null){let dt=nt.texture.format;H=m.has(dt)}if(H){let dt=nt.texture.type,yt=g.has(dt),ht=P.getClearColor(),xt=P.getClearAlpha(),Et=ht.r,kt=ht.g,Zt=ht.b;yt?(_[0]=Et,_[1]=kt,_[2]=Zt,_[3]=xt,O.clearBufferuiv(O.COLOR,0,_)):(E[0]=Et,E[1]=kt,E[2]=Zt,E[3]=xt,O.clearBufferiv(O.COLOR,0,E))}else B|=O.COLOR_BUFFER_BIT}D&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),P.dispose(),ut.dispose(),Z.dispose(),Ot.dispose(),Ct.dispose(),A.dispose(),it.dispose(),k.dispose(),ot.dispose(),Tt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",dh),st.removeEventListener("sessionend",fh),qn.stop()};function At(b){b.preventDefault(),Lc("WebGLRenderer: Context Lost."),I=!0}function Gt(){Lc("WebGLRenderer: Context Restored."),I=!1;let b=Oe.autoReset,D=lt.enabled,X=lt.autoUpdate,B=lt.needsUpdate,H=lt.type;Vt(),Oe.autoReset=b,lt.enabled=D,lt.autoUpdate=X,lt.needsUpdate=B,lt.type=H}function pt(b){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ce(b){let D=b.target;D.removeEventListener("dispose",ce),We(D)}function We(b){Rn(b),Ct.remove(b)}function Rn(b){let D=Ct.get(b).programs;D!==void 0&&(D.forEach(function(X){Q.releaseProgram(X)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,X,B,H,dt){D===null&&(D=Ci);let yt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ht=$d(b,D,X,B,H);ft.setMaterial(B,yt);let xt=X.index,Et=1;if(B.wireframe===!0){if(xt=k.getWireframeAttribute(X),xt===void 0)return;Et=2}let kt=X.drawRange,Zt=X.attributes.position,Mt=kt.start*Et,Kt=(kt.start+kt.count)*Et;dt!==null&&(Mt=Math.max(Mt,dt.start*Et),Kt=Math.min(Kt,(dt.start+dt.count)*Et)),xt!==null?(Mt=Math.max(Mt,0),Kt=Math.min(Kt,xt.count)):Zt!=null&&(Mt=Math.max(Mt,0),Kt=Math.min(Kt,Zt.count));let Le=Kt-Mt;if(Le<0||Le===1/0)return;ot.setup(H,B,ht,X,xt);let ge,fe=$;if(xt!==null&&(ge=y.get(xt),fe=ct,fe.setIndex(ge)),H.isMesh)B.wireframe===!0?(ft.setLineWidth(B.wireframeLinewidth*Ii()),fe.setMode(O.LINES)):fe.setMode(O.TRIANGLES);else if(H.isLine){let Qe=B.linewidth;Qe===void 0&&(Qe=1),ft.setLineWidth(Qe*Ii()),H.isLineSegments?fe.setMode(O.LINES):H.isLineLoop?fe.setMode(O.LINE_LOOP):fe.setMode(O.LINE_STRIP)}else H.isPoints?fe.setMode(O.POINTS):H.isSprite&&fe.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))fe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Qe=H._multiDrawStarts,St=H._multiDrawCounts,hi=H._multiDrawCount,ne=xt?y.get(xt).bytesPerElement:1,Xn=Ct.get(B).currentProgram.getUniforms();for(let ti=0;ti<hi;ti++)Xn.setValue(O,"_gl_DrawID",ti),fe.render(Qe[ti]/ne,St[ti])}else if(H.isInstancedMesh)fe.renderInstances(Mt,Le,H.count);else if(X.isInstancedBufferGeometry){let Qe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,St=Math.min(X.instanceCount,Qe);fe.renderInstances(Mt,Le,St)}else fe.render(Mt,Le)};function uh(b,D,X,B){N!==null&&b.isNodeMaterial&&N.setObject(B,b),Ne===!0&&K.setState(b,X,!1),b.transparent===!0&&b.side===he&&b.forceSinglePass===!1?(b.side=ke,b.needsUpdate=!0,tr(b,D,B),b.side=zi,b.needsUpdate=!0,tr(b,D,B),b.side=he):tr(b,D,B)}this.compile=function(b,D,X=null){X===null&&(X=b),N!==null&&N.renderStart(b,D,X),w=Z.get(X),w.init(D),S.push(w),X.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),b!==X&&b.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),mi=this.localClippingEnabled,Ne=K.init(this.clippingPlanes,mi),Ne===!0&&K.setGlobalState(this.clippingPlanes,D),N!==null&&lt.render(w.state.shadowsArray,X,D);let B=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let dt=H.material;if(dt)if(Array.isArray(dt))for(let yt=0;yt<dt.length;yt++){let ht=dt[yt];uh(ht,X,D,H),B.add(ht)}else uh(dt,X,D,H),B.add(dt)}),w=S.pop(),N!==null&&N.renderEnd(),B},this.compileAsync=function(b,D,X=null){let B=this.compile(b,D,X);return new Promise(H=>{function dt(){if(B.forEach(function(yt){let xt=Ct.get(yt).currentProgram;(xt===void 0||xt.isReady())&&B.delete(yt)}),B.size===0){H(b);return}setTimeout(dt,10)}ye.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let _l=null;function qd(b){_l&&_l(b)}function dh(){qn.stop()}function fh(){qn.start()}let qn=new cd;qn.setAnimationLoop(qd),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(b){_l=b,st.setAnimationLoop(b),b===null?qn.stop():qn.start()},st.addEventListener("sessionstart",dh),st.addEventListener("sessionend",fh),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(b,D);let X=st.enabled===!0&&st.isPresenting===!0,B=L!==null&&(nt===null||X)&&L.begin(R,nt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(D),D=st.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,D,nt),w=Z.get(b,S.length),w.init(D),w.state.textureUnits=Ot.getTextureUnits(),S.push(w),we.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ke.setFromArrayCamera(D):Yt.setFromProjectionMatrix(we,Oi,D.reversedDepth),mi=this.localClippingEnabled,Ne=K.init(this.clippingPlanes,mi),T=ut.get(b,v.length),T.init(),v.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let yt=R.xr.getDepthSensingMesh();yt!==null&&yl(yt,D,-1/0,R.sortObjects)}yl(b,D,0,R.sortObjects),T.finish(),N!==null&&N.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(zt,Ie),Pi=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Pi&&P.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&K.beginShadows();let H=w.state.shadowsArray;if(lt.render(H,b,D),Ne===!0&&K.endShadows(),(B&&L.hasRenderPass())===!1){let yt=T.opaque,ht=T.transmissive;if(w.setupLights(),D.isArrayCamera){let xt=D.cameras;if(ht.length>0)for(let Et=0,kt=xt.length;Et<kt;Et++){let Zt=xt[Et];mh(yt,ht,b,Zt)}Pi&&P.render(b);for(let Et=0,kt=xt.length;Et<kt;Et++){let Zt=xt[Et];ph(T,b,Zt,Zt.viewport)}}else ht.length>0&&mh(yt,ht,b,D),Pi&&P.render(b),ph(T,b,D)}nt!==null&&q===0&&(Ot.updateMultisampleRenderTarget(nt),Ot.updateRenderTargetMipmap(nt)),B&&L.end(R),b.isScene===!0&&b.onAfterRender(R,b,D),ot.resetDefaultState(),Y=-1,tt=null,S.pop(),S.length>0?(w=S[S.length-1],Ot.setTextureUnits(w.state.textureUnits),Ne===!0&&K.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,N!==null&&N.renderEnd()};function yl(b,D,X,B){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let yt=D.isArrayCamera?Ke:Yt;if(!b.frustumCulled||b.intersectsFrustum(yt)){B&&Ve.setFromMatrixPosition(b.matrixWorld).applyMatrix4(we);let ht=it.update(b),xt=b.material;xt.visible&&T.push(b,ht,xt,X,Ve.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let yt=D.isArrayCamera?Ke:Yt;if(!b.frustumCulled||b.intersectsFrustum(yt)){let ht=it.update(b),xt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ve.copy(b.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ve.copy(ht.boundingSphere.center)),Ve.applyMatrix4(b.matrixWorld).applyMatrix4(we)),Array.isArray(xt)){let Et=ht.groups;for(let kt=0,Zt=Et.length;kt<Zt;kt++){let Mt=Et[kt],Kt=xt[Mt.materialIndex];Kt&&Kt.visible&&T.push(b,ht,Kt,X,Ve.z,Mt,D)}}else xt.visible&&T.push(b,ht,xt,X,Ve.z,null,D)}}}let dt=b.children;for(let yt=0,ht=dt.length;yt<ht;yt++)yl(dt[yt],D,X,B)}function ph(b,D,X,B){let{opaque:H,transmissive:dt,transparent:yt}=b;w.setupLightsView(X),Ne===!0&&K.setGlobalState(R.clippingPlanes,X),B&&ft.viewport(et.copy(B)),H.length>0&&qr(H,D,X),dt.length>0&&qr(dt,D,X),yt.length>0&&qr(yt,D,X),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function mh(b,D,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Mt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new ri(1,1,{generateMipmaps:!0,type:Mt?Ai:Ti,minFilter:Sn,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let dt=w.state.transmissionRenderTarget[B.id],yt=B.viewport||et;dt.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),xt=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(J),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),Pi&&P.render(X);let kt=R.toneMapping;R.toneMapping=on;let Zt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),Ne===!0&&K.setGlobalState(R.clippingPlanes,B),qr(b,X,B),Ot.updateMultisampleRenderTarget(dt),Ot.updateRenderTargetMipmap(dt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Kt=0,Le=D.length;Kt<Le;Kt++){let ge=D[Kt],{object:fe,geometry:Qe,material:St,group:hi}=ge;if(St.side===he&&fe.layers.test(B.layers)){let ne=St.side;St.side=ke,St.needsUpdate=!0,gh(fe,X,B,Qe,St,hi),St.side=ne,St.needsUpdate=!0,Mt=!0}}Mt===!0&&(Ot.updateMultisampleRenderTarget(dt),Ot.updateRenderTargetMipmap(dt))}R.setRenderTarget(ht,xt,Et),R.setClearColor(J,gt),Zt!==void 0&&(B.viewport=Zt),R.toneMapping=kt}function qr(b,D,X){let B=D.isScene===!0?D.overrideMaterial:null;for(let H=0,dt=b.length;H<dt;H++){let yt=b[H],{object:ht,geometry:xt,group:Et}=yt,kt=yt.material;kt.allowOverride===!0&&B!==null&&(kt=B),ht.layers.test(X.layers)&&gh(ht,D,X,xt,kt,Et)}}function gh(b,D,X,B,H,dt){N!==null&&H.isNodeMaterial&&N.setObject(b,H),b.onBeforeRender(R,D,X,B,H,dt),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(R,D,X,B,b,dt),H.transparent===!0&&H.side===he&&H.forceSinglePass===!1?(H.side=ke,H.needsUpdate=!0,R.renderBufferDirect(X,D,B,H,b,dt),H.side=zi,H.needsUpdate=!0,R.renderBufferDirect(X,D,B,H,b,dt),H.side=he):R.renderBufferDirect(X,D,B,H,b,dt),b.onAfterRender(R,D,X,B,H,dt)}function vh(b){let D=0;for(let X of b)X.texture!==null&&D++;return D}function tr(b,D,X){D.isScene!==!0&&(D=Ci);let B=Ct.get(b),H=w.state.lights,dt=w.state.shadowsArray,yt=H.state.version,ht=Q.getParameters(b,H.state,dt,D,X,w.state.lightProbeGridArray),xt=Q.getProgramCacheKey(ht),Et=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,B.fog=D.fog;let kt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=A.get(b.envMap||B.environment,kt),B.envMapRotation=B.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Et===void 0&&(b.addEventListener("dispose",ce),Et=new Map,B.programs=Et,B.programVariants=new Map);let Zt=Et.get(xt);if(Zt!==void 0){if(B.currentProgram===Zt&&B.lightsStateVersion===yt)return _h(b,ht),Zt}else ht.uniforms=Q.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,X,ht),b.onBeforeCompile(ht,R),Zt=Q.acquireProgram(ht,xt),Et.set(xt,Zt),B.uniforms=ht.uniforms;let Mt=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Mt.clippingPlanes=K.uniform),_h(b,ht),B.needsLights=Zd(b),B.lightsStateVersion=yt,B.needsLights&&(Mt.ambientLightColor.value=H.state.ambient,Mt.lightProbe.value=H.state.probe,Mt.sunLights.value=H.state.sun,Mt.sunLightShadows.value=H.state.sunShadow,Mt.directionalLights.value=H.state.directional,Mt.directionalLightShadows.value=H.state.directionalShadow,Mt.spotLights.value=H.state.spot,Mt.spotLightShadows.value=H.state.spotShadow,Mt.rectAreaLights.value=H.state.rectArea,Mt.ltc_1.value=H.state.rectAreaLTC1,Mt.ltc_2.value=H.state.rectAreaLTC2,Mt.pointLights.value=H.state.point,Mt.pointLightShadows.value=H.state.pointShadow,Mt.hemisphereLights.value=H.state.hemi,Mt.sunShadowMatrix.value=H.state.sunShadowMatrix,Mt.sunShadowCascade.value=H.state.sunShadowCascade,Mt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Mt.spotLightMatrix.value=H.state.spotLightMatrix,Mt.spotLightMap.value=H.state.spotLightMap,Mt.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=vh(w.state.lightProbeGridArray),B.currentProgram=Zt,B.uniformsList=null,Zt}function Xd(b,D,X,B,H){let dt=Ct.get(b),yt=dt.currentProgram.id+","+B+","+H,ht=dt.programVariants.get(yt);return ht===void 0?(ht=tr(b,D,X),dt.programVariants.set(yt,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=B,dt.toneMapping=H),ht}function xh(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Zs.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function _h(b,D){let X=Ct.get(b);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function $d(b,D,X,B,H){D.isScene!==!0&&(D=Ci),Ot.resetTextureUnits();let dt=D.fog,yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?D.environment:null,ht=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Jt.workingColorSpace,xt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Et=A.get(B.envMap||yt,xt),kt=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Zt=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Mt=!!X.morphAttributes.position,Kt=!!X.morphAttributes.normal,Le=!!X.morphAttributes.color,ge=on;B.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ge=R.toneMapping);let fe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qe=fe!==void 0?fe.length:0,St=Ct.get(B),hi=w.state.lights;if(Ne===!0&&(mi===!0||b!==tt)){let Ee=b===tt&&B.id===Y;K.setState(B,b,Ee)}let ne=!1,Xn=!1;B.version===St.__version?St.needsLights&&St.lightsStateVersion!==hi.state.version||H.isBatchedMesh&&St.batching===!1||!H.isBatchedMesh&&St.batching===!0||H.isBatchedMesh&&St.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&St.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&St.instancing===!1||!H.isInstancedMesh&&St.instancing===!0||H.isSkinnedMesh&&St.skinning===!1||!H.isSkinnedMesh&&St.skinning===!0||H.isInstancedMesh&&St.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&St.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&St.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&St.instancingMorph===!1&&H.morphTexture!==null||St.envMap!==Et||B.fog===!0&&St.fog!==dt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==K.numPlanes||St.numIntersection!==K.numIntersection)||St.vertexAlphas!==kt||St.vertexTangents!==Zt||St.morphTargets!==Mt||St.morphNormals!==Kt||St.morphColors!==Le||St.morphTargetsCount!==Qe||St.numLightProbeGrids!==vh(w.state.lightProbeGridArray)?ne=!0:(St.outputColorSpace!==ht||St.toneMapping!==ge)&&(Xn=!0):(ne=!0,St.__version=B.version);let ti=St.currentProgram;(ne===!0||Xn===!0)&&(ti=Xn===!0?Xd(B,D,H,ht,ge):tr(B,D,H),N&&B.isNodeMaterial&&N.onUpdateProgram(B,ti,St));let Xr=!1,Cn=!1,$n=!1,ie=ti.getUniforms(),Je=St.uniforms;if(ft.useProgram(ti.program)&&(Xr=!0,Cn=!0,$n=!0),B.id!==Y&&(Y=B.id,Cn=!0),Xr||tt!==b){ft.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ie.setValue(O,"projectionMatrix",b.projectionMatrix),ie.setValue(O,"viewMatrix",b.matrixWorldInverse);let qe=ie.map.cameraPosition;qe!==void 0&&qe.setValue(O,Qi.setFromMatrixPosition(b.matrixWorld)),be.logarithmicDepthBuffer&&ie.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ie.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),tt!==b&&(tt=b,Cn=!0,$n=!0)}if(St.needsLights&&(hi.state.sunShadowMap.length>0&&ie.setValue(O,"sunShadowMap",hi.state.sunShadowMap,Ot),hi.state.directionalShadowMap.length>0&&ie.setValue(O,"directionalShadowMap",hi.state.directionalShadowMap,Ot),hi.state.spotShadowMap.length>0&&ie.setValue(O,"spotShadowMap",hi.state.spotShadowMap,Ot),hi.state.pointShadowMap.length>0&&ie.setValue(O,"pointShadowMap",hi.state.pointShadowMap,Ot)),H.isSkinnedMesh){ie.setOptional(O,H,"bindMatrix"),ie.setOptional(O,H,"bindMatrixInverse");let Ee=H.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ie.setValue(O,"boneTexture",Ee.boneTexture,Ot))}H.isBatchedMesh&&(ie.setOptional(O,H,"batchingTexture"),ie.setValue(O,"batchingTexture",H._matricesTexture,Ot),ie.setOptional(O,H,"batchingIdTexture"),ie.setValue(O,"batchingIdTexture",H._indirectTexture,Ot),ie.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&ie.setValue(O,"batchingColorTexture",H._colorsTexture,Ot));let Gi=X.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&j.update(H,X,ti),(Cn||St.receiveShadow!==H.receiveShadow)&&(St.receiveShadow=H.receiveShadow,ie.setValue(O,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&D.environment!==null&&(Je.envMapIntensity.value=D.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Lv()),Cn){if(ie.setValue(O,"toneMappingExposure",R.toneMappingExposure),St.needsLights&&Yd(Je,$n),dt&&B.fog===!0&&at.refreshFogUniforms(Je,dt),at.refreshMaterialUniforms(Je,B,vt,Rt,w.state.transmissionRenderTarget[b.id]),St.needsLights&&St.numLightProbeGrids>0){let Ee=M,qe=0;for(let dn of w.state.lightProbeGridArray)dn.texture!==null&&(Ee.textures[qe]=dn.texture,Ee.min[qe]=dn.boundingBox.min,Ee.max[qe]=dn.boundingBox.max,Ee.resolution[qe]=dn.resolution,qe++);for(let dn in Ee)Ee[dn].length=qe;Je.probesSH.value=Ee.textures,Je.probesMin.value=Ee.min,Je.probesMax.value=Ee.max,Je.probesResolution.value=Ee.resolution}Zs.upload(O,xh(St),Je,Ot)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Zs.upload(O,xh(St),Je,Ot),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ie.setValue(O,"center",H.center),ie.setValue(O,"modelViewMatrix",H.modelViewMatrix),ie.setValue(O,"normalMatrix",H.normalMatrix),ie.setValue(O,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let Ee=B.uniformsGroups;for(let qe=0,dn=Ee.length;qe<dn;qe++){let bh=Ee[qe];Tt.update(bh,ti),Tt.bind(bh,ti)}}return ti}function Yd(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Zd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(b,D,X){let B=Ct.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ct.get(b.texture).__webglTexture=D,Ct.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let X=Ct.get(b);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,X=0){nt=b,W=D,q=X;let B=null,H=!1,dt=!1;if(b){let ht=Ct.get(b);if(ht.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(O.FRAMEBUFFER,ht.__webglFramebuffer),et.copy(b.viewport),wt.copy(b.scissor),Bt=b.scissorTest,ft.viewport(et),ft.scissor(wt),ft.setScissorTest(Bt),Y=-1;return}else if(ht.__webglFramebuffer===void 0)Ot.setupRenderTarget(b);else if(ht.__hasExternalTextures)Ot.rebindTextures(b,Ct.get(b.texture).__webglTexture,Ct.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let kt=b.depthTexture;if(ht.__boundDepthTexture!==kt){if(kt!==null&&Ct.has(kt)&&(b.width!==kt.image.width||b.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(b)}}let xt=b.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(dt=!0);let Et=Ct.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Et[D])?B=Et[D][X]:B=Et[D],H=!0):b.samples>0&&Ot.useMultisampledRTT(b)===!1?B=Ct.get(b).__webglMultisampledFramebuffer:Array.isArray(Et)?B=Et[X]:B=Et,et.copy(b.viewport),wt.copy(b.scissor),Bt=b.scissorTest}else et.copy(Pt).multiplyScalar(vt).floor(),wt.copy(le).multiplyScalar(vt).floor(),Bt=de;if(X!==0&&(B=V),ft.bindFramebuffer(O.FRAMEBUFFER,B)&&ft.drawBuffers(b,B),ft.viewport(et),ft.scissor(wt),ft.setScissorTest(Bt),H){let ht=Ct.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,ht.__webglTexture,X)}else if(dt){let ht=D;for(let xt=0;xt<b.textures.length;xt++){let Et=Ct.get(b.textures[xt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+xt,Et.__webglTexture,X,ht)}}else if(b!==null&&X!==0){let ht=Ct.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ht.__webglTexture,X)}Y=-1};function yh(b){let D=Ct.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=be.textureFormatReadable(b.format),D.__typeReadable=be.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,X,B,H,dt,yt,ht=0){if(!(b&&b.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(xt=xt[yt],Array.isArray(xt)&&(xt=xt[0])),xt){ft.bindFramebuffer(O.FRAMEBUFFER,xt);try{let Et=b.textures[ht],kt=Et.format,Zt=Et.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Mt=yh(Et);if(Mt.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-B&&X>=0&&X<=b.height-H&&O.readPixels(D,X,B,H,rt.convert(kt),rt.convert(Zt),dt)}finally{let Et=nt!==null?Ct.get(nt).__webglFramebuffer:null;ft.bindFramebuffer(O.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(b,D,X,B,H,dt,yt,ht=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(xt=xt[yt],Array.isArray(xt)&&(xt=xt[0])),xt)if(D>=0&&D<=b.width-B&&X>=0&&X<=b.height-H){ft.bindFramebuffer(O.FRAMEBUFFER,xt);let Et=b.textures[ht],kt=Et.format,Zt=Et.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Mt=yh(Et);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Kt),O.bufferData(O.PIXEL_PACK_BUFFER,dt.byteLength,O.STREAM_READ),O.readPixels(D,X,B,H,rt.convert(kt),rt.convert(Zt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Le=nt!==null?Ct.get(nt).__webglFramebuffer:null;ft.bindFramebuffer(O.FRAMEBUFFER,Le);let ge=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ou(O,ge,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Kt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,dt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Kt),O.deleteSync(ge),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,X=0){let B=Math.pow(2,-X),H=Math.floor(b.image.width*B),dt=Math.floor(b.image.height*B),yt=D!==null?D.x:0,ht=D!==null?D.y:0;Ot.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,yt,ht,H,dt),ft.unbindTexture()},this.copyTextureToTexture=function(b,D,X=null,B=null,H=0,dt=0){let yt,ht,xt,Et,kt,Zt,Mt,Kt,Le,ge=b.isCompressedTexture?b.mipmaps[dt]:b.image;if(X!==null)yt=X.max.x-X.min.x,ht=X.max.y-X.min.y,xt=X.isBox3?X.max.z-X.min.z:1,Et=X.min.x,kt=X.min.y,Zt=X.isBox3?X.min.z:0;else{let ie=Math.pow(2,-H);yt=Math.floor(ge.width*ie),ht=Math.floor(ge.height*ie),b.isDataArrayTexture?xt=ge.depth:b.isData3DTexture?xt=Math.floor(ge.depth*ie):xt=1,Et=0,kt=0,Zt=0}B!==null?(Mt=B.x,Kt=B.y,Le=B.z):(Mt=0,Kt=0,Le=0);let fe=rt.convert(D.format),Qe=rt.convert(D.type),St;D.isData3DTexture?(Ot.setTexture3D(D,0),St=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ot.setTexture2DArray(D,0),St=O.TEXTURE_2D_ARRAY):(Ot.setTexture2D(D,0),St=O.TEXTURE_2D),ft.activeTexture(O.TEXTURE0),ft.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),ft.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ft.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);let hi=ft.getParameter(O.UNPACK_ROW_LENGTH),ne=ft.getParameter(O.UNPACK_IMAGE_HEIGHT),Xn=ft.getParameter(O.UNPACK_SKIP_PIXELS),ti=ft.getParameter(O.UNPACK_SKIP_ROWS),Xr=ft.getParameter(O.UNPACK_SKIP_IMAGES);ft.pixelStorei(O.UNPACK_ROW_LENGTH,ge.width),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge.height),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,Et),ft.pixelStorei(O.UNPACK_SKIP_ROWS,kt),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,Zt);let Cn=b.isDataArrayTexture||b.isData3DTexture,$n=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let ie=Ct.get(b),Je=Ct.get(D),Gi=Ct.get(ie.__renderTarget),Ee=Ct.get(Je.__renderTarget);ft.bindFramebuffer(O.READ_FRAMEBUFFER,Gi.__webglFramebuffer),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let qe=0;qe<xt;qe++)Cn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(b).__webglTexture,H,Zt+qe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(D).__webglTexture,dt,Le+qe)),O.blitFramebuffer(Et,kt,Et+yt,kt+ht,Mt,Kt,Mt+yt,Kt+ht,O.DEPTH_BUFFER_BIT,O.NEAREST);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Ct.has(b)){let ie=Ct.get(b),Je=Ct.get(D);ft.bindFramebuffer(O.READ_FRAMEBUFFER,C),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let Gi=0;Gi<xt;Gi++)Cn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ie.__webglTexture,H,Zt+Gi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ie.__webglTexture,H),$n?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Je.__webglTexture,dt,Le+Gi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Je.__webglTexture,dt),H!==0?O.blitFramebuffer(Et,kt,Et+yt,kt+ht,Mt,Kt,Mt+yt,Kt+ht,O.COLOR_BUFFER_BIT,O.NEAREST):$n?O.copyTexSubImage3D(St,dt,Mt,Kt,Le+Gi,Et,kt,yt,ht):O.copyTexSubImage2D(St,dt,Mt,Kt,Et,kt,yt,ht);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else $n?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(St,dt,Mt,Kt,Le,yt,ht,xt,fe,Qe,ge.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(St,dt,Mt,Kt,Le,yt,ht,xt,fe,ge.data):O.texSubImage3D(St,dt,Mt,Kt,Le,yt,ht,xt,fe,Qe,ge):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,dt,Mt,Kt,yt,ht,fe,Qe,ge.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,dt,Mt,Kt,ge.width,ge.height,fe,ge.data):O.texSubImage2D(O.TEXTURE_2D,dt,Mt,Kt,yt,ht,fe,Qe,ge);ft.pixelStorei(O.UNPACK_ROW_LENGTH,hi),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ne),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,Xn),ft.pixelStorei(O.UNPACK_SKIP_ROWS,ti),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,Xr),dt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(St),ft.unbindTexture()},this.initRenderTarget=function(b){Ct.get(b).__webglFramebuffer===void 0&&Ot.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ot.setTextureCube(b,0):b.isData3DTexture?Ot.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ot.setTexture2DArray(b,0):Ot.setTexture2D(b,0),ft.unbindTexture()},this.resetState=function(){W=0,q=0,nt=null,ft.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var Qt={uTime:{value:0},uDist:{value:0},uCurve:{value:new Ut},uA:{value:new _t},uB:{value:new _t},uC:{value:new _t},uFog:{value:new _t},uOD:{value:0},uSpeed:{value:0},uBeat:{value:0},uWarn:{value:0},uSun:{value:new U(0,1,0)},uSunC:{value:new _t},uAmb:{value:new _t}},Jo=`
  uniform float uTime, uDist, uOD, uSpeed, uBeat, uWarn;
  uniform vec3 uA, uB, uC, uFog;
  float hash(float n){ return fract(sin(n*127.1)*43758.5453); }
  float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x), mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x), f.y); }
`,Dv=`
  uniform vec2 uCurve; uniform float uMirror;
  varying float vDepth;
  // The world bends away from the player; at z = 0 the bend is zero, so collisions stay exact.
  vec4 place(vec3 w){
    w.y *= uMirror;
    float d = max(0., -w.z); vDepth = d;
    w.xy += uCurve * d * d;
    return projectionMatrix * viewMatrix * vec4(w, 1.);
  }
`,Nv=`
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
`;function yd({vs:s,fs:t,uniforms:e={},mirror:i=!1,...n}){return new li({uniforms:{...Qt,uMirror:{value:i?-1:1},...e},vertexShader:Jo+Dv+s,fragmentShader:Jo+Nv+t,side:i?he:zi,...n})}var Ge={transparent:!0,depthWrite:!1,blending:Mn},Yc=new Set;function qt(s,t,e,{reflect:i=!0,order:n=2}={}){let r=new je(t,yd(e));if(r.frustumCulled=!1,r.renderOrder=n,s.add(r),i){let a=new je(t,yd({...e,mirror:!0}));a.frustumCulled=!1,a.renderOrder=n-10,s.add(a),r.userData.mirror=a,Yc.add(a)}return r}var Ce=class{constructor(t,e,i,n=!0){let r=this.geo=new Ar;r.index=t.index;for(let a in t.attributes)r.setAttribute(a,t.attributes[a]);this.max=i,this.n=0,this.a={};for(let[a,o]of Object.entries(e)){let l=new Vs(new Float32Array(i*o),o);n&&l.setUsage(ps),r.setAttribute(a,l),this.a[a]=l}r.instanceCount=0}reset(){this.n=0}set(t,e,i,n,r,a){let o=this.a[t],l=e*o.itemSize,c=o.array;c[l]=i,o.itemSize>1&&(c[l+1]=n),o.itemSize>2&&(c[l+2]=r),o.itemSize>3&&(c[l+3]=a)}next(){return this.n<this.max?this.n++:-1}commit(){this.geo.instanceCount=this.n;for(let t in this.a){let e=this.a[t];e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}}};function Hi(s){let t=s.index?s.toNonIndexed():s;t.computeVertexNormals();let e=t.attributes.position.count,i=new Float32Array(e*3);for(let n=0;n<e;n++)i[n*3+n%3]=1;return t.setAttribute("bary",new Re(i,3)),t}var ue=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i));var Ov="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Zc=(s,t,e={})=>new li({vertexShader:Ov,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,...e}),jo=class{constructor(t){this.r=t,this.scene=new ss,this.cam=new cs,this.quad=new je(new Be(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e=()=>({value:null});this.down=Zc(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c = min(max(texture2D(tex, vUv + o*px).rgb, vec3(0.)), vec3(24.)); return first > .5 ? c/(1. + .6*max(c.r, max(c.g, c.b))) : c; } // tame lone bright pixels, or the glow twinkles
      void main(){
        vec3 c = s(vec2(0))*.25 + (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125
               + (s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;
        if(first > .5){ float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.35, 1.1, l); }
        gl_FragColor = vec4(c, 1.);
      }`,{tex:e(),px:{value:new Ut},first:{value:0}}),this.up=Zc(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float gain;
      vec3 s(vec2 o){ return texture2D(tex, vUv + o*px).rgb; }
      void main(){
        vec3 c = s(vec2(0))*4. + (s(vec2(-1,0))+s(vec2(1,0))+s(vec2(0,-1))+s(vec2(0,1)))*2.
               + s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1));
        gl_FragColor = vec4(c/16.*gain, 1.);
      }`,{tex:e(),px:{value:new Ut},gain:{value:1}},{blending:Mn,transparent:!0}),this.u={uCRT:{value:1},tex:e(),bloom:e(),uBloom:{value:.9},uBlur:{value:0},uChroma:{value:0},uCenter:{value:new Ut(.5,.55)},uFlash:{value:new ae(1,1,1,0)},uVig:{value:1},uHurt:{value:0},uTime:{value:0},uAspect:{value:1.7},uShock:{value:new ae(.5,.4,0,0)},uOD:{value:0},uStyle:{value:0},uTint:{value:new _t},uSat:{value:1},uFade:{value:1},uWarp:{value:0},uRain:{value:0},uNova:{value:0}},this.comp=Zc(`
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
      }`,this.u,{defines:{SAMPLES:8}}),this.mips=[],this.bloomOn=!0}configure({samples:t,msaa:e,bloom:i}){this.comp.defines.SAMPLES=t,this.comp.needsUpdate=!0,this.msaa=e,this.bloomOn=i,this.w&&this.resize(this.w,this.h,!0)}resize(t,e,i){if(t=Math.max(2,Math.round(t)),e=Math.max(2,Math.round(e)),!i&&t===this.w&&e===this.h)return;this.w=t,this.h=e,this.rt?.dispose(),this.mips.forEach(o=>o.dispose()),this.mips=[];let n={type:Ai,minFilter:Ye,magFilter:Ye};this.rt=new ri(t,e,{...n,samples:this.msaa,depthBuffer:!0});let r=t,a=e;for(let o=0;o<6;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.mips.push(new ri(r,a,{...n,depthBuffer:!1}));this.u.uAspect.value=t/e}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e){let i=this.r;if(i.autoClear=!0,i.setRenderTarget(this.rt),i.render(t,e),this.bloomOn){let r=this.rt,a=this.down.uniforms,o=this.up.uniforms;this.mips.forEach((l,c)=>{a.tex.value=r.texture,a.px.value.set(1/r.width,1/r.height),a.first.value=c?0:1,this.draw(this.down,l),r=l}),i.autoClear=!1;for(let l=this.mips.length-1;l>0;l--){let c=this.mips[l];o.tex.value=c.texture,o.px.value.set(1/c.width,1/c.height),o.gain.value=.82,this.draw(this.up,this.mips[l-1])}i.autoClear=!0}this.u.tex.value=this.rt.texture,this.u.bloom.value=this.mips[0].texture;let n=this.u.uBloom.value;this.bloomOn||(this.u.uBloom.value=0),this.draw(this.comp,null),this.u.uBloom.value=n}};var Qo=`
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
`;var js=s=>{let t=s.index?s.toNonIndexed():s;return t.computeVertexNormals(),t},Js=s=>js(s.translate(0,.5,0)),bd=(s,t=12)=>new oi(.42,.08,6,t,s);function Uv(){let s=[],e=n=>[n,.34*Math.sin(n*2.3)-.62*n*n*n,.17*Math.sin(Math.PI*Math.min(1,n*.92+.08))];for(let n=0;n<5;n++){let[r,a,o]=e(n/5),[l,c,h]=e((n+1)/5);for(let u of[-1,1])s.push(r,a,0,l,c,0,l,c-h*.5,u*h,r,a,0,l,c-h*.5,u*h,r,a-o*.5,u*o)}let i=new ve;return i.setAttribute("position",new $t(s,3)),i.computeVertexNormals(),i}var Fv={box:()=>Js(new ai(1,1,1)),cyl:()=>Js(new ki(.42,.5,1,7)),rod:()=>Js(new ki(.5,.5,1,10)),hex:()=>Js(new ki(.5,.5,1,6)),cone:()=>Js(new $i(.5,1,8)),pyr:()=>Js(new $i(.7071,1,4).rotateY(Math.PI/4)),dome:()=>js(new ls(.5,12,5,0,Math.PI*2,0,Math.PI/2).scale(1,2,1)),ball:()=>js(new wi(.5,2)),gem:()=>js(new di(.5)),ring:()=>js(bd(Math.PI*2,18)),arch:()=>js(bd(Math.PI)),frond:Uv},fi=class{constructor(){this.lists={}}add(t,e,i,n,r,a,{yaw:o=0,tilt:l=0,sway:c=0,spin:h=0,bob:u=0,glow:d=0,stripe:f=0,ph:p=e*1.7+n*.37}={}){(this.lists[t]||=[]).push([e,i,n,o,r,a,d,c,h,u,l,f,p])}build(t,e){for(let i in this.lists){let n=this.lists[i],r=new Ce(Fv[i](),{iPos:4,iSize:4,iCol:4,iMove:4,iPh:1},n.length,!1);n.forEach(([a,o,l,c,h,u,d,f,p,x,m,g,_],E)=>{r.set("iPh",E,_),r.set("iPos",E,a,o,l,c),r.set("iSize",E,h[0],h[1],h[2],g),r.set("iCol",E,u[0],u[1],u[2],d),r.set("iMove",E,f,p,x,m)}),r.n=n.length,r.commit(),qt(t,r.geo,{uniforms:{uLoop:{value:e},uSun:Qt.uSun,uSunC:Qt.uSunC,uAmb:Qt.uAmb},side:i==="frond"?he:zi,vs:Bv,fs:kv},{reflect:!1,order:1})}}},Bv=`
  attribute vec4 iPos, iSize, iCol, iMove; attribute float iPh; uniform float uLoop; varying vec3 vN, vL; varying vec4 vC; varying float vSt;
  void main(){
    float z = mod(iPos.z + uDist, uLoop) - uLoop + 40., ph = iPh;
    vec3 q = position*iSize.xyz, n = normal/iSize.xyz; float c = cos(iMove.w), s = sin(iMove.w); mat2 t = mat2(c,s,-s,c); q.xy = t*q.xy; n.xy = t*n.xy;
    float a = iPos.w + uTime*iMove.y; c = cos(a); s = sin(a); mat2 y = mat2(c,s,-s,c); q.xz = y*q.xz; n.xz = y*n.xz;
    float lift = q.y*q.y/max(iSize.y*iSize.y, 1.); q.x += sin(uTime*1.3 + ph)*iMove.x*min(lift, 1.5); q.y += sin(uTime*.9 + ph)*iMove.z;
    vN = n; vL = position; vC = iCol; vSt = iSize.w; gl_Position = place(vec3(iPos.xy, z) + q);
  }`,kv=`
  varying vec3 vN, vL; varying vec4 vC; varying float vSt; uniform vec3 uSun, uSunC, uAmb;
  void main(){
    vec3 n = normalize(vN), col = vC.rgb; if(!gl_FrontFacing) n = -n;
    if(vSt > .5){ float k = fract(vL.y*vSt + atan(vL.z, vL.x)*.159); col = mix(col, vec3(.80,.80,.76), mix(.5, smoothstep(.46,.52,k)*smoothstep(1.,.94,k), near(50., 140.))); }
    float l = max(0., dot(n, uSun)*.6 + .4);
    vec3 c = col*(uAmb*(.75 + .25*n.y) + uSunC*l*l) + vC.rgb*vC.w;
    gl_FragColor = vec4(fog(c, 235.), 1.);
  }`;var z=(s,t,e)=>[s,t,e],Xt=(s,t,e=.2)=>{let i=s.range(1-e,1+e);return[t[0]*i,t[1]*i,t[2]*i]},wd={coast:{sky:4,a:"#4fe3ff",b:"#ff8a3c",c:"#ffc46b",fog:[.42,.13,.085],sun:[[.15,.45,-.9],[.95,.5,.28],[.24,.17,.26]],air:{color:[1,.7,.4],size:.07,fall:-.2,drift:.8,alpha:.35}},reef:{sky:5,a:"#4ff0ff",b:"#3ad6b8",c:"#ffd27a",fog:[.012,.135,.185],sun:[[.2,1,.1],[.42,.75,.72],[.1,.23,.28]],air:{color:[.6,.95,1],size:.16,fall:-2.4,drift:.7,alpha:.35,ring:1}},dune:{sky:6,a:"#6fe9ff",b:"#ffb35c",c:"#ff8f4a",fog:[.4,.205,.09],sun:[[-.45,.6,-.5],[.95,.62,.34],[.24,.17,.15]],air:{color:[.9,.62,.35],size:.07,fall:.2,drift:7,alpha:.4}},frost:{sky:7,a:"#7fe8ff",b:"#8fb8ff",c:"#d8ecff",fog:[.27,.36,.49],sun:[[.4,.6,-.5],[.52,.52,.58],[.22,.28,.4]],air:{color:[.92,.96,1],size:.13,fall:3.2,drift:1.8,alpha:.75}},candy:{sky:8,a:"#5ff5ff",b:"#8dffb0",c:"#ffe27a",fog:[.17,.35,.36],sun:[[-.3,.8,.5],[.62,.6,.55],[.26,.26,.34]],air:{color:[1,.95,.7],size:.12,fall:.8,drift:1.2,alpha:.5}},haunt:{sky:9,a:"#8dffcf",b:"#8ae05a",c:"#ffae4a",fog:[.034,.072,.052],sun:[[.35,.7,-.6],[.26,.36,.26],[.05,.075,.1]],air:{color:[.75,1,.45],size:.1,fall:-.3,drift:1,alpha:.7}},caldera:{sky:10,a:"#ffc48a",b:"#ff7a2a",c:"#ffb04a",fog:[.155,.036,.014],sun:[[0,.25,-1],[.75,.25,.1],[.11,.07,.08]],air:{color:[1,.45,.1],size:.1,fall:-3.2,drift:1.6,alpha:.9}},cloud:{sky:12,a:"#5fe8ff",b:"#7fb8ff",c:"#ffd88a",fog:[.085,.15,.3],sun:[[.35,.75,-.5],[.8,.74,.62],[.22,.27,.4]],air:{color:[1,1,1],size:.22,fall:.3,drift:3.2,alpha:.22}},lunar:{sky:13,a:"#8fe9ff",b:"#a6b4ff",c:"#ffd27a",fog:[.016,.018,.03],sun:[[-.6,.45,-.4],[.95,.95,.9],[.07,.08,.12]],air:{color:[.8,.85,1],size:.06,fall:-.15,drift:.4,alpha:.3}},sakura:{sky:14,a:"#7ff0ff",b:"#ff8fc0",c:"#ffc27a",fog:[.36,.17,.2],sun:[[.1,.3,-.95],[.95,.62,.55],[.22,.16,.24]],air:{color:[1,.62,.78],size:.14,fall:1.1,drift:2.4,alpha:.8}},rust:{sky:15,a:"#6fe6ff",b:"#ff9a3c",c:"#ffcf6a",fog:[.17,.085,.04],sun:[[.3,.5,-.8],[.8,.46,.22],[.12,.09,.08]],air:{color:[1,.55,.2],size:.08,fall:-1.2,drift:1.4,alpha:.75}},canopy:{sky:11,a:"#7dffd8",b:"#b6e04a",c:"#ffe08a",fog:[.13,.19,.065],sun:[[.3,.8,-.45],[.6,.56,.28],[.1,.16,.1]],air:{color:[.9,1,.5],size:.09,fall:-.2,drift:.8,alpha:.65}}};function Md(s,t,e,i,n){let r=t.range(-.22,.22),a=[e-Math.sin(r)*n,Math.cos(r)*n];s.add("cyl",e,0,i,[.55,n,.55],Xt(t,z(.17,.085,.05)),{tilt:r});for(let o=0,l=t.next()*6;o<8;o++){let c=t.range(3.4,4.6);s.add("frond",a[0],a[1]-.1,i,[c,c*.8,c],Xt(t,z(.045,.16,.085),.35),{yaw:l+o*.785,sway:.25})}}function zv(s,t,e,i,n){let r=Xt(t,z(.035,.115,.095),.3);s.add("cyl",e,0,i,[n*.08,n*.3,n*.08],z(.07,.04,.03));for(let a=0;a<3;a++){let o=n*(.48-a*.12),l=n*(.14+a*.24);s.add("cone",e,l,i,[o,n*.42,o],r,{yaw:a}),s.add("cone",e,l+n*.2,i,[o*.56,n*.235,o*.56],z(.55,.63,.72),{yaw:a})}}function Hv(s,t,e,i,n){let r=z(.03,.034,.036),a=t.range(-.12,.12);s.add("cyl",e,0,i,[.8,n*.62,.8],r,{tilt:a});for(let o=0;o<6;o++){let l=n*t.range(.28,.6),c=n*t.range(.25,.5);s.add("cyl",e-Math.sin(a)*l,l,i,[.3,c,.3],r,{tilt:t.range(.5,1.15)*(o%2?1:-1),yaw:t.range(-1,1)})}}function Gv(s,t,e,i,n){s.add("cyl",e,0,i,[n*.11,n,n*.11],Xt(t,z(.085,.062,.036)));for(let r=0;r<4;r++)s.add("ball",e+t.range(-.2,.2)*n,n*t.range(.78,1.08),i+t.range(-.2,.2)*n,[n*t.range(.45,.7),n*t.range(.22,.34),n*t.range(.45,.7)],Xt(t,z(.045,.13,.035),.4));for(let r=0;r<2;r++)s.add("rod",e+t.range(-.25,.25)*n,n*.35,i,[.12,n*.5,.12],z(.05,.12,.03),{sway:.5})}function Kc(s,t,e,i,n){let r=z(.085,.125,.075),a=z(.13,.16,.09),o={ph:t+e,sway:0},l=Math.PI/2;s.add("ball",t,7*i,e,[5.2*i,5.6*i,11*i],r,o),s.add("ball",t,6.2*i,e+.5*i,[4.6*i,4.4*i,9.4*i],a,o);for(let[c,h]of[[-1.6,-3.2],[1.6,-3.2],[-1.6,3.4],[1.6,3.4]])s.add("cyl",t+c*i,0,e+h*i,[1.9*i,6.4*i,1.9*i],r,o);s.add("cyl",t,8*i,e+3.6*i,[1.7*i,11.5*i,1.7*i],r,{...o,tilt:-.55,yaw:l,sway:.06}),s.add("ball",t,17.4*i,e+10.4*i,[1.9*i,1.7*i,3.6*i],r,{...o,sway:.06}),s.add("ball",t+.55*i,17.9*i,e+11.6*i,[.35*i,.35*i,.35*i],z(.9,.8,.3),{...o,glow:.4,sway:.06}),s.add("ball",t-.55*i,17.9*i,e+11.6*i,[.35*i,.35*i,.35*i],z(.9,.8,.3),{...o,glow:.4,sway:.06}),s.add("cone",t,6.6*i,e-4.6*i,[2.8*i,14*i,2.8*i],r,{...o,tilt:1.42,yaw:l});for(let c=0;c<5;c++)s.add("pyr",t,9.1*i-Math.abs(c-2)*.4*i,e+(c-2)*2.2*i,[.9*i,1.3*i,.9*i],z(.35,.16,.06),o)}function Sd(s,t,e,i,n){let r=z(.035,.085,.13),a={bob:1.2,ph:t+i};s.add("ball",t,e,i,[7*n,6*n,22*n],r,a),s.add("ball",t,e-.9*n,i+2*n,[6*n,5*n,17*n],z(.16,.24,.27),a),s.add("ball",t,e+.4*n,i-11*n,[2.4*n,2.2*n,9*n],r,a);for(let o of[-1,1])s.add("ball",t+o*2.4*n,e+.5*n,i-15*n,[5*n,.6*n,2.4*n],r,a),s.add("ball",t+o*4.4*n,e-1.6*n,i+4*n,[5*n,.6*n,2.2*n],r,a)}var Dt=(s,t)=>{for(let e=0;e<s;e++)t(e%2?1:-1,e/s,e)},Ed={coast(s){let t=new pe(101),e=640,i=new fi;Dt(46,(n,r)=>Md(i,t,n*t.range(9.5,13),r*e+t.range(-3,3),t.range(8,13))),Dt(30,(n,r)=>{if(n>0)Md(i,t,t.range(18,60),r*e,t.range(8,15));else{let a=t.range(6,22);i.add("dome",-t.range(55,150),-.5,r*e,[a*1.5,a*t.range(.3,.9),a],Xt(t,z(.13,.07,.1)))}});for(let n=0;n<7;n++){let r=t.range(30,60);i.add("dome",t.range(95,150),-1,n*92,[r,r*t.range(.35,.6),r*1.4],Xt(t,z(.12,.085,.075)))}for(let n=0;n<6;n++){let r=t.range(34,52),a=n*106+40,o=t.range(9,14),l=t.range(12,26);i.add("box",r,0,a,[o,l,o],z(.36,.22,.2));for(let c=2.4;c<l;c+=3)i.add("box",r,c,a,[o*1.06,.8,o*1.06],z(.9,.46,.16),{glow:.25})}for(let n=0;n<6;n++){let r=-t.range(26,70),a=n*107+20,o={bob:.25};i.add("ball",r,.3,a,[2.4,1.6,7],z(.5,.45,.42),o),i.add("rod",r,.5,a,[.15,8,.15],z(.4,.3,.2),o),i.add("pyr",r,1.8,a+1.2,[.2,6,4.4],z(.85,.65,.5),o)}Dt(32,(n,r,a)=>{a%4<2&&(i.add("rod",n*8,0,r*e,[.12,2.2,.12],z(.4,.3,.25)),i.add("cone",n*8,1.9,r*e,[2.6,.9,2.6],a%8<4?z(.75,.32,.08):z(.06,.42,.5)))}),i.build(s,e)},reef(s){let t=new pe(103),e=600,i=new fi,n=[z(.62,.2,.1),z(.55,.38,.08),z(.1,.42,.34),z(.2,.22,.52)];Dt(150,(r,a)=>{let o=r*t.range(8.6,34),l=a*e+t.range(-4,4),c=t.pick(n),h=t.range(1,4.6),u=t.int(0,3);if(u===0)for(let d=0;d<5;d++)i.add("cone",o,0,l,[h*.22,h*t.range(.7,1.2),h*.22],Xt(t,c),{tilt:t.range(-.7,.7),yaw:t.next()*6});else if(u===1)i.add("dome",o,0,l,[h,h*.55,h],Xt(t,c));else if(u===2)i.add("cyl",o,0,l,[h*.2,h*.6,h*.2],Xt(t,c)),i.add("ball",o,h*.65,l,[h*1.2,h*.25,h*1.2],Xt(t,c));else for(let d=0;d<3;d++)i.add("cyl",o+d*.5,0,l+d%2*.6,[.5,h*t.range(.5,1),.5],Xt(t,c))}),Dt(70,(r,a)=>{let o=r*t.range(9.5,46),l=t.range(6,19);for(let c=0;c<2;c++)i.add("cone",o+c*.8,0,a*e+c,[.6,l*(1-c*.2),.25],Xt(t,z(.05,.22,.1)),{sway:2.2})}),Dt(44,(r,a)=>{let o=t.range(6,20);i.add("dome",r*t.range(34,110),-1,a*e,[o,o*t.range(.6,1.8),o],Xt(t,z(.06,.12,.15)))}),Dt(26,(r,a)=>{let o=r*t.range(8,34),l=t.range(7,20),c=a*e,h=t.range(1.4,3.6),u=t.chance(.5)?z(.3,.75,.85):z(.75,.55,.85),d=o+c;i.add("dome",o,l,c,[h,h*.7,h],u,{glow:.35,bob:1.4,ph:d});for(let f=0;f<5;f++)i.add("cone",o+Math.cos(f*1.26)*h*.28,l+.05,c+Math.sin(f*1.26)*h*.28,[.16,h*1.4,.16],u,{tilt:Math.PI,glow:.2,bob:1.4,ph:d})});for(let r=0;r<8;r++){let a=(r%2?1:-1)*t.range(10,24),o=t.range(5,13),l=r*75,c=t.pick([z(.9,.55,.1),z(.75,.8,.85)]);for(let h=0;h<12;h++)i.add("gem",a+t.range(-4,4),o+t.range(-1.6,1.6),l+t.range(-5,5),[.22,.5,1.1],c,{bob:.8})}for(let r=0;r<2;r++)i.add("arch",0,-1,r*300+90,[38,36,30],z(.085,.15,.16));Sd(i,-34,24,220,1.5),Sd(i,46,30,500,1.9),i.build(s,e)},dune(s){let t=new pe(107),e=640,i=new fi,n=z(.42,.24,.11);for(let[r,a,o]of[[-78,60,70],[92,190,92],[-110,330,110],[70,470,60],[-64,560,44]])i.add("pyr",r,-1,a,[o,o*.64,o],z(.4,.22,.1)),i.add("pyr",r,o*.5-1,a,[o*.222,o*.145,o*.222],z(.85,.6,.2),{glow:.2});Dt(56,(r,a,o)=>{let l=r*t.range(10.5,15),c=a*e,h=t.chance(.35)?t.range(2,5):9;i.add("box",l,0,c,[2.2,.8,2.2],Xt(t,n)),i.add("rod",l,.8,c,[1.5,h,1.5],Xt(t,n,.1)),h===9&&(i.add("box",l,9.8,c,[2.3,.9,2.3],Xt(t,n)),o%4<2&&i.add("box",l,10.7,c+e/56,[2,1.1,e/28+2],Xt(t,n)))}),Dt(14,(r,a)=>{let o=r*t.range(18,26),l=a*e+12;i.add("box",o,0,l,[2,15,2],z(.34,.19,.09)),i.add("pyr",o,15,l,[2,2.2,2],z(.9,.62,.2),{glow:.3})}),Dt(40,(r,a)=>{let o=t.range(18,50);i.add("dome",r*t.range(40,120),-2,a*e,[o,t.range(4,12),o*.8],Xt(t,z(.36,.19,.085),.1),{yaw:t.next()*3})}),Dt(34,(r,a)=>{let o=r*t.range(8.4,30),l=a*e+5,c=t.range(2,4),h=Xt(t,z(.09,.16,.07));i.add("cyl",o,0,l,[.7,c,.7],h);for(let u of[-1,1])i.add("cyl",o,c*.45,l,[.4,1,.4],h,{tilt:u*1.5}),i.add("cyl",o+u*.95,c*.45,l,[.4,c*.4,.4],h)});for(let r of[0,320]){for(let a of[-1,1])i.add("box",a*14,0,r,[6,19,7],z(.38,.21,.1)),i.add("box",a*14,19,r,[7,1.6,8],n),i.add("box",a*14,4,r+3.6,[2.4,9,.5],z(.95,.55,.15),{glow:.25});i.add("box",0,17,r,[24,4,5],z(.38,.21,.1)),i.add("ball",0,23,r,[4,4,1],z(1,.65,.2),{glow:.5})}i.build(s,e)},frost(s){let t=new pe(109),e=640,i=new fi,n=z(.46,.55,.66),r=z(1,.62,.22);Dt(110,(a,o)=>zv(i,t,a*(t.chance(.5)?t.range(10.5,22):t.range(24,75)),o*e+t.range(-3,3),t.range(7,19))),Dt(60,(a,o)=>{let l=t.range(3,20);i.add("dome",a*(6.6+l/2+t.range(0,60)),-.4,o*e,[l,l*t.range(.12,.3),l*1.2],Xt(t,n,.1))}),Dt(34,(a,o)=>{let l=a*t.range(8.5,14),c=t.range(2,6);for(let h=0;h<3;h++)i.add("cone",l+h*.6,0,o*e+4,[c*.22,c*(1-h*.28),c*.22],z(.22,.48,.66),{tilt:(h-1)*.3,glow:.15})});for(let a=0;a<10;a++){let o=a%2?1:-1,l=o*t.range(19,30),c=a*64+20;i.add("box",l,0,c,[7,4,8],z(.16,.085,.05)),i.add("pyr",l,4,c,[9.6,4.4,10.6],z(.6,.68,.78)),i.add("box",l+2,6,c,[1,3,1],z(.2,.14,.12));for(let h of[-2,2])i.add("box",l-o*3.55,1.3,c+h,[.2,1.4,1.4],r,{glow:.8}),i.add("box",l+h,1.3,c+4.05,[1.3,1.4,.2],r,{glow:.8})}Dt(40,(a,o)=>{i.add("rod",a*7.6,0,o*e,[.16,2.4,.16],z(.12,.08,.06)),i.add("ball",a*7.6,2.5,o*e,[.5,.5,.5],z(1,.7,.3),{glow:.9})});for(let a=0;a<5;a++)i.add("cone",(a%2?1:-1)*t.range(80,130),-3,a*128,[80,t.range(45,75),80],z(.2,.26,.36));i.build(s,e)},candy(s){let t=new pe(113),e=600,i=new fi,n=[z(.1,.5,.3),z(.68,.46,.08),z(.1,.34,.62),z(.62,.22,.1),z(.5,.5,.52)],r=z(.75,.75,.7);Dt(60,(a,o)=>{let l=a*t.range(9,26),c=o*e,h=t.range(4,12),u=t.range(2.4,5.4),d=h+u*.4;i.add("rod",l,0,c,[.3,h,.3],r),i.add("ball",l,d,c,[u,u,u*.34],t.pick(n)),i.add("ring",l,d,c,[u*.72,u*.72,u*.95],r),i.add("ball",l,d,c,[u*.24,u*.24,u*.42],r)}),Dt(40,(a,o,l)=>{let c=a*8.6,h=o*e+6,u=4.4,d=l%4<2?n[3]:n[0];i.add("rod",c,0,h,[.5,u,.5],d,{stripe:5}),i.add("arch",c+a*.85,u,h,[2.02,2.3,1.6],d,{stripe:3})}),Dt(70,(a,o)=>{let l=t.range(2,7);i.add("dome",a*t.range(13,60),0,o*e+3,[l,l*.85,l],Xt(t,t.pick(n),.15))}),Dt(22,(a,o)=>{let l=a*t.range(24,46),c=o*e,h=t.range(7,13);i.add("ring",l,h*.46,c,[h,h,h*1.1],z(.48,.27,.11)),i.add("ring",l,h*.46,c+.3,[h*1.01,h*1.01,h*.95],t.pick(n))}),Dt(16,(a,o)=>{let l=a*t.range(42,85),c=o*e,h=t.range(12,22);i.add("cone",l,h*1.5,c,[h,h*1.5,h],z(.46,.27,.11),{tilt:Math.PI}),i.add("ball",l,h*1.6,c,[h*1.1,h,h*1.1],z(.62,.6,.5)),i.add("ball",l,h*2.15,c,[h*.85,h*.8,h*.85],t.pick(n)),i.add("ball",l,h*2.65,c,[h*.2,h*.2,h*.2],z(.7,.12,.08))});for(let a of[80,380])i.add("arch",0,0,a,[30,34,20],n[3],{stripe:4});i.build(s,e)},haunt(s){let t=new pe(127),e=640,i=new fi,n=z(.03,.034,.045),r=z(.022,.024,.036),a=z(1,.62,.12);Dt(64,(o,l)=>Hv(i,t,o*t.range(10,34),l*e+t.range(-3,3),t.range(8,17))),Dt(90,(o,l)=>{let c=o*t.range(7.6,20),h=l*e+2,u=t.range(1,2.2),d=Xt(t,z(.11,.13,.13)),f=t.range(-.18,.18);t.chance(.6)?i.add("box",c,0,h,[1.2,u,.35],d,{tilt:f}):(i.add("box",c,0,h,[.35,u*1.4,.3],d,{tilt:f}),i.add("box",c-Math.sin(f)*u,u*.85,h,[1.3,.35,.3],d,{tilt:f}))}),Dt(40,(o,l)=>{let c=o*t.range(7.8,16),h=l*e+7,u=t.range(.9,1.9);i.add("ball",c,u*.4,h,[u,u*.8,u],z(.7,.24,.03),{glow:.2}),i.add("cyl",c,u*.72,h,[u*.16,u*.3,u*.16],z(.06,.12,.04));for(let d of[-.2,.2])i.add("gem",c+d*u,u*.48,h+u*.45,[u*.2,u*.2,u*.16],a,{glow:1});i.add("box",c,u*.18,h+u*.43,[u*.5,u*.1,u*.12],a,{glow:1})});for(let[o,l,c]of[[-46,110,1],[50,300,1.25],[-58,470,1.4],[42,600,.9]]){i.add("box",o,0,l,[22*c,15*c,14*c],n),i.add("pyr",o,15*c,l,[25*c,9*c,17*c],r);for(let h of[-1,1]){let u=o+h*12*c;i.add("box",u,0,l,[6*c,23*c,6*c],n),i.add("pyr",u,23*c,l,[7.4*c,12*c,7.4*c],r);for(let d=0;d<3;d++)i.add("box",u,(4+d*6.5)*c,l+3.05*c,[1.5*c,2.8*c,.2],a,{glow:.55})}for(let h=0;h<8;h++)t.chance(.7)&&i.add("box",o+(h%4-1.5)*4.4*c,(3+(h>>2)*6)*c,l+7.05*c,[1.8*c,3*c,.2],a,{glow:.5})}Dt(20,(o,l)=>{let c=o*t.range(9,24),h=t.range(3.5,8.5),u=l*e+12,d=t.range(1.6,2.8),f=z(.5,.7,.62),p={bob:1.1,glow:.2,ph:c+u};i.add("ball",c,h,u,[d,d,d],f,p),i.add("rod",c,h-d*.85,u,[d*.98,d*.85,d*.98],f,p);for(let x=0;x<4;x++){let m=x/4*Math.PI*2+.4;i.add("cone",c+Math.cos(m)*d*.3,h-d*.85,u+Math.sin(m)*d*.3,[d*.42,d*.38,d*.42],f,{...p,tilt:Math.PI})}for(let x of[-.2,.2])i.add("ball",c+x*d,h+d*.08,u+d*.44,[d*.17,d*.26,d*.12],z(.01,.01,.02),{bob:1.1,ph:c+u});i.add("ball",c,h-d*.22,u+d*.45,[d*.14,d*.18,d*.1],z(.01,.01,.02),{bob:1.1,ph:c+u})});for(let o of[-1,1]){for(let l=0;l<e;l+=5)i.add("rod",o*6.9,0,l,[.1,1.5,.1],n),i.add("cone",o*6.9,1.5,l,[.24,.4,.24],n);for(let l=0;l<e;l+=40)i.add("box",o*6.9,1.1,l,[.08,.08,40],n)}i.build(s,e)},caldera(s){let t=new pe(131),e=600,i=new fi,n=z(.075,.055,.058),r=z(1,.3,.03),a=z(.05,.034,.036);Dt(120,(o,l)=>{let c=o*t.range(9,20),h=l*e+t.range(-2,2),u=t.range(2,11);for(let d=0;d<3;d++)i.add("hex",c+o*d*1.6,0,h+d%2*1.5,[1.9,u*t.range(.6,1.3),1.9],Xt(t,n,.35))}),Dt(46,(o,l)=>{let c=t.range(14,44),h=t.range(8,18);i.add("cone",o*t.range(26,62),-1,l*e,[h,c,h],Xt(t,z(.06,.042,.045),.3),{tilt:t.range(-.15,.15),yaw:t.next()*6})});for(let[o,l,c]of[[-105,80,90],[120,250,110],[-120,430,105]])i.add("cone",o,-2,l,[c,c*.6,c],a),i.add("cone",o,c*.4,l,[c*.33,c*.205,c*.33],r,{glow:.4});Dt(26,(o,l)=>{let c=o*t.range(12,30),h=l*e,u=t.range(8,20);i.add("box",c,0,h,[5,u,3],Xt(t,n)),i.add("box",c,0,h+1.4,[1.4,u*.98,.5],r,{glow:.75}),i.add("dome",c,-.1,h+2.5,[5,.5,5],r,{glow:.6})}),Dt(50,(o,l)=>{let c=t.range(.8,3.2);i.add("gem",o*t.range(8,30),c*.2,l*e+5,[c,c*1.2,c],Xt(t,n,.3),{yaw:t.next()*6,tilt:t.next()})});for(let o of[50,250,450])for(let l of[-1,1])i.add("cone",l*13,-1,o,[7,26,7],n,{tilt:l*.32}),i.add("cone",l*15,-1,o+8,[5,17,5],n,{tilt:l*.3});i.build(s,e)},canopy(s){let t=new pe(137),e=640,i=new fi,n=z(.2,.19,.13);Dt(60,(r,a)=>Gv(i,t,r*t.range(15,46),a*e+t.range(-3,3),t.range(14,30))),Dt(110,(r,a)=>{let o=r*t.range(8.4,15),l=a*e,c=t.range(1.4,2.6),h=t.next()*6;for(let u=0;u<5;u++)i.add("frond",o,.2,l,[c,c*1.1,c],Xt(t,z(.055,.19,.045),.35),{yaw:h+u*1.26,sway:.2})}),Dt(44,(r,a)=>{let o=r*t.range(9.5,26),l=a*e+6,c=t.range(1.4,6.5);i.add("cyl",o,0,l,[c*.2,c,c*.2],z(.42,.4,.28)),i.add("dome",o,c*.9,l,[c*1.05,c*.45,c*1.05],t.pick([z(.6,.32,.06),z(.12,.5,.44),z(.55,.16,.07)]),{glow:.12})});for(let[r,a,o]of[[-50,130,1],[58,330,1.3],[-62,520,1.5]]){for(let l=0;l<6;l++)i.add("box",r,l*4*o,a,[(34-l*5)*o,4*o,(34-l*5)*o],Xt(t,n,.12));i.add("box",r,24*o,a,[7*o,5*o,7*o],n),i.add("box",r,25*o,a+3.55*o,[2*o,3.4*o,.2],z(.9,.75,.2),{glow:.6});for(let l=0;l<12;l++)i.add("box",r,l*2*o,a+(18.4-l*1.28)*o,[5*o,2*o,1.3*o],z(.27,.25,.17))}for(let r of[20,340]){for(let a of[-1,1])i.add("box",a*10.5,0,r,[3.4,11,3.4],n),i.add("box",a*10.5,5.5,r+1.75,[1.4,2.4,.2],z(.15,.8,.6),{glow:.4});i.add("box",0,11,r,[26,2.6,4],n),i.add("box",0,13.6,r,[12,2,3.4],n);for(let a=0;a<9;a++){let o=2+a%3*.6;i.add("rod",(a-4)*2.6,11-o,r+1.6,[.12,o,.12],z(.05,.14,.035))}}Kc(i,-27,240,1.15,-1),Kc(i,31,440,1.35,1),Kc(i,25,70,.75,1),i.build(s,e)},cloud(s){let t=new pe(139),e=640,i=new fi,n=z(.13,.15,.21),r=z(.16,.42,.14),a=z(.3,.24,.22);Dt(70,(o,l)=>{let c=t.range(4,12);i.add("ball",o*t.range(9,40),t.range(-2.5,.5),l*e+t.range(-4,4),[c*1.6,c*.5,c],Xt(t,n,.08))}),Dt(18,(o,l,c)=>{let h=o*t.range(26,70),u=t.range(10,30),d=l*e,f=t.range(8,18),p={bob:1.4,ph:h+d};i.add("cone",h,u-f*1.3,d,[f,f*1.3,f],Xt(t,a),{...p,tilt:Math.PI}),i.add("dome",h,u-.2,d,[f*1.04,f*.12,f*1.04],r,p);for(let x=0;x<3;x++){let m=t.next()*6,g=t.range(0,f*.3);i.add("cyl",h+Math.cos(m)*g,u,d+Math.sin(m)*g,[.5,f*.35,.5],z(.2,.12,.07),p),i.add("ball",h+Math.cos(m)*g,u+f*.4,d+Math.sin(m)*g,[f*.3,f*.24,f*.3],Xt(t,z(.12,.36,.1),.2),p)}c%3===0&&(i.add("box",h,u,d,[f*.3,f*.25,f*.3],z(.75,.7,.62),p),i.add("pyr",h,u+f*.25,d,[f*.42,f*.2,f*.42],z(.55,.16,.1),p))}),Dt(14,(o,l)=>{let c=o*t.range(16,44),h=t.range(12,26),u=l*e+20,d=t.range(4,6),f=t.pick([z(.8,.2,.12),z(.95,.6,.1),z(.15,.45,.8),z(.6,.2,.6)]),p={bob:1.6,ph:c*3+u};i.add("ball",c,h,u,[d,d*1.15,d],f,{...p,stripe:6}),i.add("cone",c,h-d*.95,u,[d*.5,d*.4,d*.5],f,{...p,tilt:Math.PI}),i.add("box",c,h-d*1.45,u,[1,.9,1],z(.35,.22,.12),p)});for(let o=0;o<9;o++){let l=t.range(40,90);i.add("ball",(o%2?1:-1)*t.range(90,160),t.range(-8,4),o*72,[l*1.4,l*.4,l],z(.17,.2,.27))}for(let o of[60,380])i.add("ring",0,12,o,[34,34,18],z(.85,.75,.45),{glow:.15}),i.add("ring",0,12,o,[30,30,10],z(.3,.7,.95),{glow:.35});Dt(30,(o,l)=>{i.add("rod",o*7.8,-1,l*e,[.18,2.8,.18],z(.85,.82,.75)),i.add("ball",o*7.8,1.9,l*e,[.6,.6,.6],z(1,.85,.5),{glow:.8,bob:.2})}),i.build(s,e)},lunar(s){let t=new pe(149),e=640,i=new fi,n=z(.18,.18,.2),r=z(.07,.07,.085),a=z(.5,.85,1);Dt(60,(o,l)=>{let c=o*t.range(10,60),h=l*e,u=t.range(4,16);i.add("dome",c,-.1,h,[u,u*.07,u],Xt(t,n,.1)),i.add("dome",c,-.05,h,[u*.78,u*.072,u*.78],r)}),Dt(60,(o,l)=>{let c=t.range(.8,3);i.add("gem",o*t.range(8,30),c*.25,l*e+3,[c,c*.8,c],Xt(t,n,.25),{yaw:t.next()*6,tilt:t.next()})});for(let o=0;o<6;o++){let l=o%2?1:-1,c=l*t.range(20,34),h=o*106+30,u=t.range(8,13);i.add("dome",c,0,h,[u,u*.45,u],z(.55,.58,.62)),i.add("dome",c,0,h,[u*.7,u*.62,u*.7],z(.25,.45,.6),{glow:.35}),i.add("rod",c-l*u*.5,1,h,[1.4,1.4,14],z(.6,.6,.64),{tilt:Math.PI/2});for(let d=0;d<6;d++){let f=d/6*6.28;i.add("box",c+Math.cos(f)*u*.5,1,h+Math.sin(f)*u*.5,[1.2,.6,1.2],a,{glow:.9})}i.add("rod",c+l*6,0,h+8,[.25,9,.25],z(.6,.6,.62)),i.add("dome",c+l*6,9,h+8,[3.5,.8,3.5],z(.8,.8,.82),{tilt:.6,spin:.4})}for(let[o,l]of[[-48,200],[54,520]]){i.add("box",o,0,l,[14,1,14],z(.22,.22,.24)),i.add("rod",o,1,l,[3.4,26,3.4],z(.82,.82,.85)),i.add("cone",o,27,l,[3.4,7,3.4],z(.8,.22,.12));for(let c=0;c<4;c++)i.add("pyr",o+Math.cos(c*1.57)*2.2,1,l+Math.sin(c*1.57)*2.2,[1.4,6,.3],z(.8,.22,.12),{yaw:c*1.57});for(let c=0;c<5;c++)i.add("box",o+4,c*5.5+1,l,[.4,.5,.4],z(1,.2,.15),{glow:1});i.add("box",o+4,0,l,[1.2,28,1.2],z(.35,.35,.38))}Dt(40,(o,l,c)=>{i.add("rod",o*7.6,0,l*e,[.14,1.6,.14],z(.5,.5,.55)),i.add("box",o*7.6,1.6,l*e,[.4,.4,.4],c%4?a:z(1,.3,.2),{glow:1})});for(let o=0;o<6;o++){let l=t.range(60,120);i.add("dome",(o%2?1:-1)*t.range(110,170),-2,o*110,[l,l*t.range(.25,.45),l*1.3],z(.17,.17,.19))}Dt(6,(o,l)=>{let c=o*t.range(14,30),h=l*e+50;i.add("box",c,.8,h,[2.6,1,3.6],z(.75,.74,.7)),i.add("dome",c,1.8,h+.6,[1.6,.6,1.4],z(.3,.55,.7),{glow:.3});for(let u of[-1,1])for(let d of[-1,1])i.add("ring",c+u*1.5,.55,h+d*1.3,[1.1,1.1,.8],z(.15,.15,.16),{yaw:Math.PI/2})}),i.build(s,e)},sakura(s){let t=new pe(151),e=640,i=new fi,n=z(.62,.08,.05),r=z(.16,.08,.07),a=[z(.95,.52,.66),z(.85,.4,.58),z(.98,.7,.78)],o=(l,c,h)=>{let u=t.range(-.2,.2);i.add("cyl",l,0,c,[h*.09,h*.75,h*.09],r,{tilt:u});for(let d=0;d<6;d++)i.add("ball",l-Math.sin(u)*h*.7+t.range(-.35,.35)*h,h*t.range(.65,.95),c+t.range(-.3,.3)*h,[h*t.range(.3,.5),h*t.range(.22,.32),h*t.range(.3,.5)],Xt(t,t.pick(a),.1),{sway:.15})};Dt(64,(l,c)=>o(l*t.range(10,40),c*e+t.range(-3,3),t.range(6,11))),Dt(70,(l,c)=>{let h=l*t.range(8.6,30),u=c*e;for(let d=0;d<4;d++)i.add("rod",h+d*.45,0,u+d%2*.4,[.22,t.range(5,11),.22],Xt(t,z(.16,.36,.1)),{sway:.4})});for(let l of[20,180,340,500]){for(let c of[-1,1])i.add("cyl",c*9.5,0,l,[1.1,11,1.1],n),i.add("box",c*9.5,0,l,[1.6,.8,1.6],z(.1,.08,.08));i.add("box",0,8,l,[21,.8,.8],n),i.add("box",0,10.6,l,[25,1,1.4],z(.08,.06,.06)),i.add("box",0,10,l,[23,.7,1.1],n),i.add("box",0,8.8,l+.5,[2.4,1.6,.2],z(.9,.75,.3),{glow:.3})}for(let[l,c,h]of[[-46,110,1],[52,300,1.2],[-58,470,1.4],[44,610,1]]){for(let u=0;u<5;u++){let d=(12-u*1.6)*h,f=u*5.6*h;i.add("box",l,f,c,[d*.7,4*h,d*.7],z(.55,.42,.32)),i.add("pyr",l,f+3.6*h,c,[d*1.25,2.2*h,d*1.25],z(.12,.1,.12)),i.add("box",l,f+1.2*h,c+d*.36,[d*.4,1.4*h,.2],z(1,.7,.35),{glow:.55})}i.add("rod",l,28*h,c,[.3,6*h,.3],z(.7,.55,.2))}Dt(36,(l,c)=>{let h=l*8,u=c*e+9;i.add("box",h,0,u,[.9,.6,.9],z(.4,.4,.42)),i.add("rod",h,.6,u,[.4,1,.4],z(.4,.4,.42)),i.add("box",h,1.6,u,[.8,.7,.8],z(1,.66,.3),{glow:.9}),i.add("pyr",h,2.3,u,[1.3,.6,1.3],z(.35,.35,.38))}),Dt(16,(l,c)=>{let h=l*t.range(14,30),u=t.range(5,9),d=c*e+30;i.add("rod",h,u,d,[.02,3,.02],z(.1,.1,.1)),i.add("ball",h,u-.6,d,[1.1,1.5,1.1],z(1,.42,.2),{glow:.8,bob:.3})});for(let l=0;l<5;l++){let c=t.range(70,110);i.add("cone",(l%2?1:-1)*t.range(100,160),-2,l*128,[c,c*.45,c],z(.3,.16,.24))}i.build(s,e)},rust(s){let t=new pe(157),e=640,i=new fi,n=z(.16,.1,.08),r=z(.22,.2,.21),a=z(1,.42,.08),o=z(.85,.6,.05);for(let l=0;l<10;l++){let c=l%2?1:-1,h=c*t.range(30,70),u=l*64+10,d=t.range(30,55);i.add("cyl",h,0,u,[5,d,5],Xt(t,n)),i.add("cyl",h,d,u,[4.4,.8,4.4],a,{glow:.8});for(let f=1;f<4;f++)i.add("rod",h,d*f/4,u,[5.4,.6,5.4],o);i.add("box",h,d+.5,u,[.5,.5,.5],z(1,.15,.1),{glow:1})}Dt(36,(l,c)=>{let h=l*t.range(12,30),u=c*e,d=t.int(1,3);for(let f=0;f<d;f++)i.add("box",h+t.range(-.4,.4),f*2.6,u,[2.4,2.6,6],t.pick([z(.45,.1,.06),z(.08,.2,.35),z(.5,.32,.06),z(.12,.28,.14)]),{stripe:3})}),Dt(60,(l,c)=>{let h=t.range(1,3.5);i.add(t.pick(["gem","box","cyl"]),l*t.range(8.5,22),0,c*e+4,[h,h*.8,h*1.3],Xt(t,t.pick([n,r]),.3),{yaw:t.next()*6,tilt:t.range(-.5,.5)})});for(let[l,c]of[[-26,90],[30,300],[-30,500]]){let h=Math.sign(l);i.add("box",l,0,c,[3,34,3],o,{stripe:2}),i.add("box",l-h*12,34,c,[36,2.4,2.4],o),i.add("box",l+h*6,32,c,[6,4,4],r),i.add("rod",l-h*22,18,c,[.15,16,.15],z(.1,.1,.1)),i.add("box",l-h*22,15,c,[3.5,3,3.5],z(.3,.3,.32),{bob:.6})}for(let l of[40,250,460]){for(let c of[-1,1])i.add("box",c*10,0,l,[1.4,9,1.4],r);i.add("rod",0,9.6,l,[1.6,22,1.6],n,{tilt:Math.PI/2}),i.add("rod",0,8.4,l+2,[1,22,1],z(.3,.32,.2),{tilt:Math.PI/2});for(let c of[-6,0,6])i.add("box",c,8.8,l-1,[.5,.5,.5],a,{glow:1})}Dt(10,(l,c)=>{let h=l*t.range(24,40),u=c*e+32;i.add("box",h,0,u,[12,7,10],n),i.add("box",h-l*6.05,.5,u,[.2,5,6],a,{glow:.9})}),Dt(40,(l,c,h)=>{i.add("rod",l*7.4,0,c*e,[.3,1.4,.3],h%2?o:z(.1,.1,.1))}),i.build(s,e)}};var Vv=new ai(1,1,1),tl=s=>new _t(s),Jc={meridian:{sky:0,a:"#19e3ff",b:"#ff2fa8",c:"#7b3cff",fog:"#0a0620"},hexcore:{sky:1,a:"#7d6bff",b:"#18d8ff",c:"#ff2fa8",fog:"#07051c"},prism:{sky:2,a:"#a56bff",b:"#ff46b8",c:"#22dcff",fog:"#0b0824"},blackline:{sky:3,a:"#dfe9ff",b:"#ff2f9a",c:"#8f9cc8",fog:"#06070d"},...wd},Rd={};for(let s in Jc){let t=Jc[s];Rd[s]={sky:t.sky,tint:Te[s].tint,a:tl(t.a),b:tl(t.b),c:tl(t.c),fog:Array.isArray(t.fog)?new _t().setRGB(...t.fog):tl(t.fog)}}var il=s=>Rd[s],Cd=`
  uniform float uLoop;
  float scroll(float z){ return mod(z + uDist, uLoop) - uLoop + 40.; }   // recycled once behind the camera
`;function Wv(s){let t={value:0},e=new je(new ls(900,32,20),new li({uniforms:{...Qt,uSky:t},side:ke,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position = p.xyww; }",fragmentShader:`${Jo} varying vec3 vD; uniform float uSky; ${Qo}
      void main(){ vec3 d = normalize(vD), c = sky(d, uSky, uA, uB, uC, uFog);
        c += (uA*.5+vec3(.3))*exp(-abs(d.y)*22.)*uOD*.4*smoothstep(0.,.3,-d.z); gl_FragColor = vec4(c, 1.); }`}));return e.frustumCulled=!1,e.renderOrder=-100,s.add(e),t}function qv(s){let t=new Be(1,1,40,110);t.rotateX(-Math.PI/2);let e={uStyle:{value:0},uPlayer:{value:0},uGloss:{value:1},uPB:{value:-1}};return{mesh:qt(s,t,{uniforms:e,transparent:!0,vs:"varying vec3 vW; void main(){ float s = .5 - position.z; s = s*s; vec3 w = vec3(position.x*420., 0., 24. - s*480.); w.x *= mix(.4,1.,s); vW = w; gl_Position = place(w); }",fs:`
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
      }`},{reflect:!1,order:0}),u:e}}function Xv(s,t){let e=new Be(1,1),i=new Ce(e,{i0:4},t,!1),n=new pe(4);for(let o=0;o<t;o++){let l=n.range(-.25,Math.PI+.25),c=n.range(6.5,26);i.set("i0",o,Math.cos(l)*c,Math.max(.3,Math.sin(l)*c*.7+.6),n.range(0,260),n.next())}i.n=t,i.commit();let r={value:4},a={value:0};return qt(s,i.geo,{uniforms:{uLen:r,uAmt:a},...Ge,side:he,vs:`attribute vec4 i0; uniform float uLen; varying vec2 vU; varying float vS;
      void main(){ vU = uv; vS = i0.w; float z = mod(i0.z + uDist*(1.15 + i0.w*.5), 260.) - 240.;
        vec2 side = normalize(vec2(-i0.y + 1.5, i0.x)); vec3 w = vec3(i0.xy + side*position.x*(.025 + .03*i0.w), z + position.y*uLen*(.5 + i0.w));
        gl_Position = place(w); }`,fs:`varying vec2 vU; varying float vS; uniform float uAmt;
      void main(){ float a = smoothstep(0.,.5,vU.y)*smoothstep(1.,.5,vU.y)*smoothstep(200.,60.,vDepth);
        vec3 c = vS < .55 ? uA : (vS < .85 ? vec3(.9,.95,1.) : uB); gl_FragColor = vec4(c*a*uAmt*(.35+uOD*1.1), 1.); }`},{reflect:!1,order:6}),{len:r,amt:a}}function $v(s,t){let e=new Ce(new Be(1,1),{i0:4},t,!1),i=new pe(8);for(let a=0;a<t;a++)e.set("i0",a,i.next(),i.next(),i.next(),i.next());e.n=t,e.commit();let n={uTint:{value:new _t},uAir:{value:new ae},uRing:{value:0}};return{mesh:qt(s,e.geo,{uniforms:n,transparent:!0,depthWrite:!1,side:he,vs:`attribute vec4 i0; uniform vec4 uAir; varying vec2 vU; varying float vA;
      void main(){ vU = uv*2.-1.; float z = mod(i0.z*130. + uDist*.85, 130.) - 122., k = .6 + i0.w*.8;
        vec3 w = vec3(mod(i0.x*90. + uTime*uAir.z*k, 90.) - 45. + sin(uTime*1.1 + i0.w*40.)*.6, mod(i0.y*26. - uTime*uAir.y*k, 26.), z);
        w.x += (w.x < 0. ? -6.2 : 6.2)*smoothstep(8.,0.,abs(w.x));           // keep the racing line clear
        vA = smoothstep(122.,70.,-z)*smoothstep(-2.,10.,-z)*smoothstep(0.,2.,w.y)*smoothstep(26.,20.,w.y);
        vec3 e = normalize(cross(vec3(0.,1.,0.), cameraPosition - w)); float sz = max(uAir.x*k, -z*.0022);
        gl_Position = place(w + e*position.x*sz*2. + vec3(0.,position.y*sz*2.,0.)); }`,fs:`varying vec2 vU; varying float vA; uniform vec3 uTint; uniform vec4 uAir; uniform float uRing;
      void main(){ float r = length(vU), a = mix(smoothstep(1.,.2,r), smoothstep(.3,.1,abs(r-.7)) + .15*step(r,.7), uRing); gl_FragColor = vec4(uTint, a*vA*uAir.w*(1.-uOD*.5)); }`},{reflect:!1,order:6}),u:n}}var Yv=`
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
  }`,Zv=Cd+`
  attribute vec4 iPos, iInfo; attribute vec3 iSize; varying vec3 vP, vS, vN; varying vec4 vI;
  void main(){ float sz = scroll(iPos.z), thin = iInfo.x > .5 && iInfo.x < 1.5 ? max(0., -sz)*.0034 : 0.;
    vec3 size = max(iSize, vec3(thin)); vI = iInfo; vI.z = min(1., (min(iSize.x, iSize.y) + .02)/max(min(size.x, size.y), .01)); // thin lights keep at least a pixel of width, dimmed to match
    vP = position; vS = size; vN = normal; float a = iPos.w, c = cos(a), s = sin(a);
    vec3 q = position*size; q.xy = mat2(c,s,-s,c)*q.xy;
    gl_Position = place(vec3(iPos.xy, 0.) + vec3(q.xy, q.z + sz)); }`;function el(s,t,e){let i=new Ce(Vv,{iPos:4,iSize:3,iInfo:4},e.length,!1);e.forEach((n,r)=>{i.set("iPos",r,n[0],n[1],n[2],n[3]),i.set("iSize",r,n[4],n[5],n[6]),i.set("iInfo",r,n[7],n[8],0,0)}),i.n=e.length,i.commit(),qt(s,i.geo,{uniforms:{uLoop:{value:t}},vs:Zv,fs:Yv},{order:1})}var Kv={vs:Cd+`attribute vec4 iPos, iInfo; attribute vec3 iSize, bary; varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vB = bary; vSeed = iInfo.y; vH = position.y; float t = iPos.w + uTime*iInfo.z, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
      vec3 q = position*iSize; q.xz = m*q.xz; float k = iInfo.w, ck = cos(k), sk = sin(k); q.xy = mat2(ck,sk,-sk,ck)*q.xy;
      vN = normal; vN.xz = m*vN.xz; gl_Position = place(vec3(iPos.x, iPos.y + sin(uTime*.7 + iInfo.y*30.)*.6, scroll(iPos.z)) + q); }`,fs:`varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vec3 tint = vSeed < .4 ? uA : (vSeed < .75 ? uB : uC); vec3 w = fwidth(vB); vec3 l = smoothstep(vec3(0.), w*1.6 + .012, vB);
      float e = mix(.3, 1. - min(l.x, min(l.y, l.z)), near(40., 130.)); float li = .5 + .5*dot(normalize(vN), normalize(vec3(.5,.7,.6)));
      vec3 c = tint*(.05 + .42*li*li*li) + uC*.07*(1.-li) + mix(tint,vec3(1.),.35)*e*1.2 + tint*smoothstep(.5,0.,abs(vH))*.12*(1.+uBeat*.3);
      c = mix(vec3(dot(c, vec3(.3,.5,.2))), c, .65)*.45; gl_FragColor = vec4(fog(c, 255.), 1.); }`},Td={meridian(s){let t=new pe(11),e=640,i=[];for(let n=0;n<210;n++){let r=n%2?1:-1,a=t.weighted([[0,3],[1,3],[2,2]]),o=t.range(6,13),l=t.range(8,20),c=[t.range(8,26),t.range(22,58),t.range(50,125)][a],h=r*([t.range(17,24),t.range(34,52),t.range(66,120)][a]+o/2),u=n/210*e+t.range(-6,6),d=t.next();i.push([h,c/2,u,0,o,c,l,0,d]),a&&t.chance(.35)&&i.push([h,c+3.5,u,0,.35,7,.35,1,d]),a<2&&t.chance(.4)&&i.push([h-r*(o/2+.5),c*t.range(.4,.75),u,0,.7,c*.3,2.6,2,t.next()])}for(let n=0;n<e;n+=160)for(let[r,a,o,l,c]of[[-10.5,5.5,.16,.45,12],[10.5,5.5,-.16,.45,12],[0,11.6,0,18.4,.45],[0,12.6,0,13,.16]])i.push([r,a,n,o,l,c,.5,1,n%320?.1:.6]);for(let n=0;n<e;n+=16)for(let r of[-1,1])i.push([r*8.2,.9,n,0,.12,1.8,.12,1,n%64?.1:.6]);el(s,e,i)},hexcore(s){let t=new pe(23),e=480,i=[],n=15;for(let r=0;r<e;r+=24){let a=r%96===0;for(let o=0;o<6;o++){let l=o*Math.PI/3+Math.PI/2,c=Math.cos(l)*n,h=5.5+Math.sin(l)*n;if(i.push([c,h,r,l+Math.PI/2,n*1.16,a?.34:.16,a?.6:.2,1,a?.6:.1]),o!==3){for(let u=-1;u<=1;u++)if(t.chance(.8)){let d=l+Math.PI/2;i.push([c*1.1+Math.cos(d)*u*5.6,h+Math.sin(l)*1.5+Math.sin(d)*u*5.6,r+12,d,5.2,t.range(.5,2),21,3,t.next()])}}}}for(let r=0;r<e;r+=12)for(let a of[-1,1])i.push([a*8.4,.35,r,0,.3,.7,5,1,r%48?.9:.6]);el(s,e,i)},prism(s){let t=new pe(31),e=600,i=190,n=new Ce(Hi(new di(1)),{iPos:4,iSize:3,iInfo:4},i,!1);for(let a=0;a<i;a++){let o=a%2?1:-1,l=t.chance(.3),c=l?t.range(4,10):t.range(.7,2.6),h=c*t.range(1.8,4.2),u=!l&&t.chance(.35);n.set("iPos",a,o*(l?t.range(26,95):t.range(11,40)),u?t.range(9,30):h*t.range(.25,.8),a/i*e,t.next()*6),n.set("iSize",a,c,h,c),n.set("iInfo",a,0,t.next(),u?t.range(-.8,.8):0,t.range(-.35,.35))}n.n=i,n.commit(),qt(s,n.geo,{uniforms:{uLoop:{value:e}},...Kv},{order:1});let r=[];for(let a=0;a<e;a+=150)for(let o of[-1,1])r.push([o*6.3,8.2,a,o*.65,.3,19,.3,1,.1],[o*4.6,14,a+3,o*.65,.14,12,.14,1,.6]);for(let a=0;a<e;a+=15)for(let o of[-1,1])r.push([o*7.6,.5,a,.78,.42,.42,.42,1,.9]);el(s,e,r)},blackline(s){let t=new pe(47),e=600,i=[];for(let n=0;n<150;n++){let r=n%2?1:-1,a=t.range(10,80),o=t.range(1.2,3);i.push([r*t.range(13,80),a/2-2,n/150*e,t.chance(.2)?r*.3:0,o,a,t.range(8,26),3,t.chance(.07)?.6:.1])}for(let n=0;n<e;n+=50){let r=n%200===0,a=r?12:10,o=r?.6:.1;i.push([-a,7,n,0,.14,14,.14,1,o],[a,7,n,0,.14,14,.14,1,o],[0,14,n,0,a*2,.14,.14,1,o])}el(s,e,i)},...Ed},nl=class{constructor(t){this.scene=t,this.sky=Wv(t),this.floor=qv(t),this.streaks=Xv(t,160),this.air=$v(t,420),this.groups={},this.id=null,this.target=il("meridian"),this.curveT=0;for(let e in Td){let i=this.groups[e]=new Ui;Td[e](i),i.visible=!1,t.add(i)}}set(t){if(this.id===t)return;this.id&&(this.groups[this.id].visible=!1),this.id=t,this.groups[t].visible=!0,this.target=il(t);let e=Jc[t],i=e.air;this.sky.value=e.sky,this.floor.u.uStyle.value=e.sky,e.sun&&(Qt.uSun.value.set(...e.sun[0]).normalize(),Qt.uSunC.value.setRGB(...e.sun[1]),Qt.uAmb.value.setRGB(...e.sun[2])),this.air.mesh.visible=!!i,i&&(this.air.u.uTint.value.setRGB(...i.color),this.air.u.uAir.value.set(i.size,i.fall,i.drift,i.alpha),this.air.u.uRing.value=i.ring||0),this.snap()}snap(){for(let[t,e]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]])Qt[t].value.copy(this.target[e])}update(t,{od:e,odPal:i,speed:n,playerX:r,curve:a}){for(let[c,h]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]]){let u=Qt[c].value,d=this.target[h],f=1-Math.exp(-t*(e>.5?9:2.5));i&&e>.02?(Ad.copy(d).lerp(i[h],Math.min(1,e*1.1)),u.lerp(Ad,f)):u.lerp(d,f)}this.curveT+=t*.12*a;let o=Qt.uCurve.value,l=this.curveT;o.x=ue(o.x,(Math.sin(l*2.1)+Math.sin(l*1.27+1))*22e-5*a,2,t),o.y=ue(o.y,(-16e-5+Math.sin(l*1.7)*13e-5)*a,2,t),this.floor.u.uPlayer.value=r,this.streaks.len.value=2+n*9+e*12,this.streaks.amt.value=Math.max(0,n*.8-.15)+e*.7}},Ad=new _t;var Jv=2.72,jv=5.6,Qv=5.3,tx=2.85,jc=330,Qc=(s="")=>`varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow, uX;
  void main(){ vU = position.xy; vec3 w = vec3(uX, ${Qv.toFixed(2)}, uZ) + (position*vec3(${Jv}, ${jv}, 1.)${s})*uGrow; vW = w; gl_Position = place(w); }`,sl=class{constructor(t){let e=()=>({value:new _t});this.sides=[-1,1].map(n=>{let r={uZ:{value:0},uGrow:{value:0},uOn:{value:0},uX:{value:n*tx},uK:{value:0},uPA:e(),uPB:e(),uPC:e(),uPF:e(),uTint:e()},a=qt(t,new Sr(1,48),{uniforms:r,depthWrite:!1,vs:Qc(),fs:`varying vec2 vU; varying vec3 vW; uniform float uK, uOn; uniform vec3 uPA, uPB, uPC, uPF, uTint; ${Qo}
          void main(){ float r = length(vU); vec3 d = normalize(vec3(vU.x*.55, vU.y*.42 + .22, -1.)); d.xy += vU*.04*sin(r*9. - uTime*2.)*smoothstep(.35,1.,r);
            vec3 c = sky(normalize(d), uK, uPA, uPB, uPC, uPF)*1.2 + uTint*(pow(r,5.)*.6 + .04);
            gl_FragColor = vec4(c*(.72 + .28*uOn), 1.); }`},{reflect:!1,order:1.5}),o=qt(t,new oi(1,.07,8,72),{uniforms:r,vs:Qc(),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float a = atan(vU.y, vU.x), s = smoothstep(.1,.2,abs(fract(a*1.9099 + uTime*.35) - .5)); gl_FragColor = vec4(mix(uTint, vec3(1.), .35)*(.7 + s*.6 + uOn*.7), 1.); }`}),l=qt(t,new Be(2,2),{uniforms:r,...Ge,vs:Qc(" + vec3(position.xy*vec2(1.7, 2.2), 0.)"),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float r = length(vU*vec2(1.62,1.54)), a = exp(-abs(r-1.)*5.)*step(1.,r)*smoothstep(1.55,1.1,r); gl_FragColor = vec4(uTint*a*(.22+.3*uOn)*arrive(), 1.); }`},{reflect:!1,order:5});return{u:r,meshes:[a,o,l]}});let i=this.frame={uZ:{value:0},uGrow:{value:0},uX:{value:0},uTint:e(),uTint2:e()};this.sides.push({u:null,meshes:[qt(t,new oi(1,.035,6,96),{uniforms:i,vs:"varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow; void main(){ vU = position.xy; vec3 w = vec3(0., 5., uZ) + position*vec3(9.6, 10.4, 12.)*uGrow; vW = w; gl_Position = place(w); }",fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint, uTint2;
        void main(){ gl_FragColor = vec4(mix(uFog, mix(mix(uTint, uTint2, smoothstep(-.35,.35,vU.x)), vec3(1.), .12)*.95, arrive()), 1.); }`},{reflect:!1})]}),this.show(!1)}show(t){for(let e of this.sides)for(let i of e.meshes)i.visible=t,i.userData.mirror&&(i.userData.mirror.visible=t&&this.reflect!==!1)}update(t,e,i,n){let r=t?t.s-e:1e9,a=r>-2&&r<jc;if(this.show(a),!a)return;let o=this.frame;o.uZ.value=-r,o.uGrow.value=Math.min(1,(jc-r)/60),o.uTint.value.set(i(t.worlds[0]).tint),o.uTint2.value.set(i(t.worlds[1]).tint),this.sides.forEach(({u:l},c)=>{if(!l)return;let h=i(t.worlds[c]);l.uZ.value=-r,l.uGrow.value=Math.min(1,(jc-r)/60),l.uK.value=h.sky,l.uTint.value.set(h.tint),l.uOn.value+=((n===c?1:0)-l.uOn.value)*.18,l.uPA.value.copy(h.a),l.uPB.value.copy(h.b),l.uPC.value.copy(h.c),l.uPF.value.copy(h.fog)})}};function th(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Pd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Pd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Pd(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Re(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var ex={magnet:()=>new oi(.46,.17,5,12,Math.PI*1.2).rotateZ(-Math.PI*.1+Math.PI),double:()=>th([new di(.36).translate(-.3,0,0),new di(.36).translate(.3,0,0)]),warp:()=>th([new $i(.42,.5,6).translate(0,.25,0).rotateX(Math.PI),new $i(.42,.5,6).translate(0,.25,0)].map(s=>s.toNonIndexed())).translate(0,0,0),barrier:()=>new wr(.5),charge:()=>new di(.4).scale(.6,1.5,.6)},Hr=`
  const vec3 HOT = vec3(1.,.05,.30), JUMPC = vec3(.02,.80,1.), SLIDEC = vec3(.50,.16,1.);
  vec3 charged(vec3 c){ return mix(c, vec3(1.,.96,1.)*max(c.r,max(c.g,c.b)), uOD*.4); } // brittle and white-hot in OVERDRIVE
`,Id=`
  attribute vec4 iPos; attribute vec4 iSize; varying vec3 vP, vS, vN; varying float vKind;
  void main(){ vP = position; vS = iSize.xyz; vN = normal; vKind = iSize.w;
    gl_Position = place(iPos.xyz + vec3(0., iSize.y*.5, -iSize.z*.5) + position*iSize.xyz); }`,eh={orb:()=>new wi(.36,1),shard:()=>new di(.42).scale(.72,1.25,.72),cube:()=>new ai(.5,.5,.5).rotateX(.615).rotateZ(Math.PI/4),halo:()=>new oi(.34,.085,4,6),delta:()=>new Er(.5),star:()=>{let s=new wi(.2,0).attributes.position,t=[];for(let i=0;i<s.count;i+=3){let n=[0,1,2].map(a=>new U().fromBufferAttribute(s,i+a)),r=n[0].clone().add(n[1]).add(n[2]).normalize().multiplyScalar(.52);for(let a=0;a<3;a++)t.push(...n[a],...n[(a+1)%3],...r)}let e=new ve;return e.setAttribute("position",new $t(t,3)),e}},rl=class{constructor(t){let e=new ai(1,1,1),i={iPos:4,iSize:4};this.solid=new Ce(e,i,120),qt(t,this.solid.geo,{vs:Id,fs:Hr+`varying vec3 vP, vS, vN; varying float vKind;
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
        }`}),this.field=new Ce(e,i,120),qt(t,this.field.geo,{transparent:!0,depthWrite:!1,side:he,vs:Id,fs:Hr+`varying vec3 vP, vS, vN; varying float vKind;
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
        }`},{order:4}),this.ball=new Ce(Hi(new wi(1,0)),{iPos:4,iSpin:4},40),qt(t,this.ball.geo,{vs:`attribute vec4 iPos, iSpin; attribute vec3 bary; varying vec3 vB, vN; varying float vK;
        void main(){ vB = bary; vK = iSpin.w; float a = iSpin.y, c = cos(a), s = sin(a); mat2 m = mat2(c,s,-s,c);
          vec3 q = position; q.yz = m*q.yz; vN = normal; vN.yz = m*vN.yz; q *= iSpin.x;
          if(iSpin.w > .5){ q.xy += position.xy*.0; } gl_Position = place(iPos.xyz + q); }`,fs:Hr+`varying vec3 vB, vN; varying float vK;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.22,.0,length(vB-.3333));
          vec3 c = HOT*.30 + HOT*(.5+.5*n.y)*(.5+.5*n.y)*.25 + mix(HOT,vec3(1.),.3)*e*2.0 + HOT*core*(1.+uBeat*.3)*1.2*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mover=new Ce(Hi(new di(1)),{iPos:4},24),qt(t,this.mover.geo,{vs:`attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
        void main(){ vB = bary; float t = uTime*3.4 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*vec3(1.18,1.36,1.18); q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:Hr+`varying vec3 vB, vN;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.25,.0,length(vB-.3333));
          vec3 c = HOT*.35 + HOT*(.5+.5*n.y)*(.5+.5*n.y)*.28 + mix(HOT,vec3(1.),.25)*e*2.2 + HOT*core*(1.+uBeat*.3)*1.4*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mark=new Ce(new Be(1,1).rotateX(-Math.PI/2),i,240),qt(t,this.mark.geo,{...Ge,vs:`attribute vec4 iPos, iSize; varying vec2 vP, vS; varying vec2 vK;
        void main(){ vP = position.xz*iSize.xz; vS = iSize.xz*.5; vK = vec2(iSize.w, iPos.w); gl_Position = place(vec3(iPos.x,.03,iPos.z) + position*vec3(iSize.x,1.,iSize.z)); }`,fs:Hr+`varying vec2 vP, vS; varying vec2 vK;
        void main(){ vec3 c = vK.x < .5 ? HOT : (vK.x < 1.5 ? JUMPC : (vK.x < 2.5 ? SLIDEC : HOT)); float a;
          if(vK.x > 5.5){ vec2 q = vP/vS; float ch = step(.5, fract(-vP.y*.5 - abs(vP.x)*.55 + uTime*3.)), e = max(abs(q.x), abs(q.y));
            c = mix(vec3(1.,.78,.15), vec3(.4,1.,.5), .5+.5*sin(uTime*6.)); a = (ch*.9 + smoothstep(.8,.98,e)*1.6)*step(e,1.)*vK.y;
            gl_FragColor = vec4(c*a*exp(-vDepth*vDepth/62500.), 1.); return; }
          if(vK.x < 3.){ vec2 q = vP/vS; a = pow(max(0.,1.-dot(q,q)),2.)*.65; }
          else { vec2 e = vS - abs(vP); float ed = min(e.x,e.y); float st = mix(.5, step(.5,fract((vP.x+vP.y*.35)*.8 - uTime*1.2)), near(30., 90.));
            a = (smoothstep(.12,.04,ed)*1.6 + st*.45*smoothstep(0.,.1,ed))*(.85+.15*sin(uTime*7.))*vK.y; }
          gl_FragColor = vec4(charged(c)*a*exp(-vDepth*vDepth/62500.), 1.); }`},{reflect:!1,order:3}),this.core=new Ce(Hi(eh.orb()),{iPos:4,iLook:4},260),this.coreMesh=qt(t,this.core.geo,this.coreSpec={vs:`attribute vec4 iPos, iLook; attribute vec3 bary; varying vec3 vB, vN; varying vec4 vL;
        void main(){ vB = bary; vL = iLook; float t = uTime*2.6 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*iLook.x; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:`varying vec3 vB, vN; varying vec4 vL;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float nr = near(35., 110.), e = mix(.35, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 tint = vL.y > 1.5 ? vec3(1.,.70,.12) : mix(vec3(.06,.72,1.), vec3(1.,.14,.62), vL.y); tint = mix(tint, vec3(1.,.97,1.), uOD*.6);
          float f = mix(.75, .5+.5*normalize(vN).z, nr); vec3 c = tint*(.12 + f*f*.6) + mix(tint,vec3(1.),.25)*e*.6 + vec3(.12)*pow(max(f,0.),6.)*nr;
          gl_FragColor = vec4(fog(c*mix(.55, 1., near(60., 200.)), 290.), 1.); }`}),this.halo=new Ce(new Be(1,1),{iPos:4,iLook:4},260),qt(t,this.halo.geo,{...Ge,side:he,vs:`attribute vec4 iPos, iLook; varying vec2 vU; varying vec4 vL;
        void main(){ vU = uv*2.-1.; vL = iLook; gl_Position = place(iPos.xyz + vec3(position.xy*iLook.x*(2.1+uBeat*.2), .0)); }`,fs:`varying vec2 vU; varying vec4 vL;
        void main(){ float r = length(vU); float a = exp(-r*r*5.)*.20*near(60., 200.);
          if(vL.y > .5){ float an = atan(vU.y,vU.x)+uTime*1.5; a += smoothstep(.07,.0,abs(r-.72))*step(.3,fract(an*.955))*1.1; }
          vec3 tint = vL.y > 1.5 ? vec3(1.,.72,.15) : mix(vec3(.1,.75,1.), vec3(1.,.2,.8), vL.y); gl_FragColor = vec4(tint*a*smoothstep(1.,.8,r)*exp(-vDepth*vDepth/62500.)*(1.+uOD*.5), 1.); }`},{order:5}),this.pow=sr.map(n=>{let r=ex[n](),a=new Ce(Hi(r.index?r.toNonIndexed():r),{iPos:4},8);return qt(t,a.geo,{uniforms:{uPc:{value:new _t(ii[n].tint)}},vs:`attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
          void main(){ vB = bary; float t = uTime*2.2 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
            vec3 q = position*1.25; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:`uniform vec3 uPc; varying vec3 vB, vN;
          void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), f = .5+.5*normalize(vN).z;
            vec3 c = uPc*(.25 + f*.7) + mix(uPc, vec3(1.), .5)*e*(1.4 + .6*sin(uTime*8.)) + vec3(.2)*pow(f, 8.);
            gl_FragColor = vec4(fog(c, 300.), 1.); }`},{reflect:!1,order:3}),a}),this.cage=new Ce(new Be(1,1),{iPos:4,iCol:4},24),qt(t,this.cage.geo,{...Ge,side:he,vs:`attribute vec4 iPos, iCol; varying vec2 vU; varying vec4 vC;
        void main(){ vU = uv*2.-1.; vC = iCol; gl_Position = place(iPos.xyz + vec3(position.xy*iPos.w, 0.)); }`,fs:`varying vec2 vU; varying vec4 vC;
        void main(){ float r = length(vU), an = atan(vU.y, vU.x);
          float ring = smoothstep(.05, .0, abs(r - .78))*step(.45, fract(an*1.273 + uTime*.9)) + smoothstep(.035, .0, abs(r - .62))*step(.5, fract(-an*.955 + uTime*1.4))*.8;
          float a = (exp(-r*r*4.)*.35 + ring*1.3)*smoothstep(1., .85, r)*(.85 + .15*sin(uTime*10.));
          gl_FragColor = vec4(vC.rgb*a*exp(-vDepth*vDepth/62500.), 1.); }`},{order:5}),this.powC=sr.map(n=>new _t(ii[n].tint)),this.y={y0:0,y1:0,k:1}}setOrb(t){let e=Hi((eh[t]||eh.orb)());for(let i in this.core.geo.attributes)this.core.a[i]||this.core.geo.deleteAttribute(i);for(let i in e.attributes)this.core.geo.setAttribute(i,e.attributes[i]);this.core.geo.setDrawRange(0,e.attributes.position.count)}update(t,e,i=null){let n=(p,x,m,g,_)=>i&&Math.abs(p-i.x)<g+2.2&&Math.abs(m-_/2-i.z)<_/2+2.6&&x<i.y+1.4,{solid:r,field:a,mover:o,mark:l,core:c,halo:h,ball:u}=this,d=this.y;for(let p of[r,a,o,l,c,h,u,this.cage,...this.pow])p.reset();let f=(p,x,m,g,_,E,M,T,w)=>{let v=p.next();v>=0&&(p.set("iPos",v,x,m,g,_),p.set("iSize",v,E,M,T,w))};for(let p of t.gen.obstacles){if(p.dead)continue;let x=p.s-t.dist;if(x>335)break;let m=p.roll?-x*(1+p.roll):-x,g=nr(p,x);ea(p,x,d);let _=p.hw*2,E=d.y1-d.y0;if(!n(g,d.y0,m,p.hw,p.len)){if(p.type==="low"||p.type==="high")f(a,g,d.y0,m,0,_,E,p.len,p.type==="low"?3:4),f(l,g,0,m-p.len/2,1,_*1.1,1,5,p.type==="low"?1:2);else if(p.type==="mover"){let M=o.next();M>=0&&o.set("iPos",M,g,1.42,m-p.len/2,p.id),f(l,g,0,m-p.len/2,1,4.4,1,5,0)}else if(p.type==="roller"){let M=u.next();M>=0&&(u.set("iPos",M,g,1.45,m-p.len/2,0),u.set("iSpin",M,1.65,(t.dist+x*2)*-.6%6.2832,0,0)),f(l,g,0,-x-p.len/2,1,4.2,1,5,0)}else if(p.type==="pendulum"){let M=u.next();M>=0&&(u.set("iPos",M,g,1.6,m-p.len/2,0),u.set("iSpin",M,1.45,e*.6%6.2832,0,1)),f(r,g,3,m-p.len/2+.06,0,.12,9,.12,2),f(l,g,0,m-p.len/2,1,4.2,1,5,0)}else p.type==="laser"?(f(a,g,d.y0,m,0,_,E,p.len,3),f(a,g,.45,m,0,_,.08,.08,3),f(l,g,0,m-p.len/2,1,_*1.1,1,5,1)):p.type==="pit"?(f(r,g,0,m,0,_,.05,p.len,6),f(a,g,0,m,0,_,.42,.12,3),f(a,g,0,m-p.len+.12,0,_,.7,.12,3),f(l,g,0,m-p.len/2,1,_*1.1,1,5,1)):(E>.02&&f(r,g,d.y0,m,0,_,E,p.len,p.type==="popup"||p.type==="drop"?1:p.type==="wall"||p.type==="crusher"?2:0),E>.4&&f(l,g,0,m-p.len/2,1,4.2,1,p.len+4.5,0));if(p.type==="mover"||p.type==="popup"||p.type==="crusher"||p.type==="drop"||p.type==="roller"||p.type==="pendulum"||p.type==="laser"){let M=Math.min(9,t.speed*.14);f(l,p.x,0,m-p.len/2,Math.min(1,Math.max(0,(p.settle1*1.5-x)/(p.settle1*.4))),2,1,M,5)}}}for(let p of t.gen.pads){let x=p.s-t.dist;if(x>300)break;x>-4&&f(l,p.x,0,-x+1.6,p.got?.25:1,2.4,1,3.2,6)}for(let p of t.gen.orbs){if(p.got)continue;let x=p.s-t.dist;if(x>300)break;if(n(p.px,p.py-.4,-x,.4,.4))continue;let m=c.next();if(m<0)break;h.next();let g=(p.prism?1.9:1)*Math.min(1,(300-x)/40),_=p.prism?Math.sin(e*3+p.id)*.12:0;c.set("iPos",m,p.px,p.py+_,-x,p.id*.35),c.set("iLook",m,g*(p.strike?1.7:1),p.strike?2:p.prism?1:0,0,0),h.set("iPos",m,p.px,p.py+_,-x,0),h.set("iLook",m,g*(p.strike?1.7:1),p.strike?2:p.prism?1:0,0,0)}for(let p of t.gen.pows){if(p.got)continue;let x=p.s-t.dist;if(x>300)break;if(x<-3)continue;let m=sr.indexOf(p.kind),g=this.pow[m],_=g.next(),E=this.cage.next(),M=Math.sin(e*3+p.id)*.15,T=this.powC[m];_>=0&&g.set("iPos",_,p.x,p.y+M,-x,p.id),E>=0&&(this.cage.set("iPos",E,p.x,p.y+M,-x,3.4),this.cage.set("iCol",E,T.r,T.g,T.b,0))}for(let p of[r,a,o,l,c,h,u,this.cage,...this.pow])p.commit()}};var te={ico:(s,t=1)=>new wi(s,t),oct:s=>new di(s),ring:(s,t)=>new oi(s,t,5,18),box:(s,t,e)=>new ai(s,t,e),cyl:(s,t,e,i=8)=>new ki(s,t,e,i),cone:(s,t,e=6)=>new $i(s,t,e)},ee=(s,t,e=[0,0,0],i=0,n=0,r=0,a=0)=>({g:s,o:t,r:e,ax:i,sp:n,look:r,sway:Array.isArray(a)?a:[a*3,a%1]}),ix=[{tint:"#ff2f9a",glow:"#ffd2ee",parts:[ee(te.ico(2.6,1),[0,0,0],[0,0,0],2,.4,2),ee(te.ring(5.4,.45),[0,0,0],[0,0,0],1,.7,1),ee(te.ring(7.2,.35),[0,0,0],[0,0,.5],1,-.45,1),...[[-1,1],[1,1],[-1,-1],[1,-1]].map(([s,t])=>ee(te.oct(1.5),[s*9.5,t*3.5,1],[0,0,0],2,1.6,0)),ee(te.box(22,.6,2.4),[0,-.2,1.5],[0,0,0],0,0,0),ee(te.box(.6,12,1.6),[0,0,1.5],[0,0,0],0,0,0)]},{tint:"#ff8a2a",glow:"#ffe3b0",parts:[ee(te.box(13,4.5,9),[0,0,0]),ee(te.box(9,2.6,7),[0,3.4,-.5]),ee(te.cone(5.5,3.5,4),[0,-1.2,5.8],[Math.PI/2,Math.PI/4,0],0,0,0),...[-1,1].map(s=>ee(te.cyl(.9,.9,9),[s*3,3.6,5],[Math.PI/2,0,0],0,0,1)),...[-1,1].map(s=>ee(te.cyl(2.6,2.6,2,10),[s*7.4,-1.6,0],[0,0,Math.PI/2],3,4,0)),ee(te.ico(1.4,1),[0,3.6,3.2],[0,0,0],2,.6,2)]},{tint:"#3dffb0",glow:"#d0fff0",parts:[ee(te.ico(4.2,1),[0,-1,0],[0,0,0],2,.2,0),...[-1,0,1].flatMap((s,t)=>[0,1,2,3].map(e=>ee(te.ico(1.6-e*.15,1),[s*(2.2+e*1.5),2+e*2.1,1+e*.6],[0,0,0],0,0,0,t*10+(e+1)*.22))),...[-1,0,1].map((s,t)=>ee(te.cone(1.4,3.2,5),[s*8.2,10.6,4],[Math.PI/2,0,0],0,0,2,t*10+.88)),...[-1,1].map(s=>ee(te.cone(1.6,5,4),[s*5,-2,-2],[0,0,s*2.2],0,0,1))]},{tint:"#6d8bff",glow:"#e2e8ff",parts:[ee(te.oct(1).scale(13,1.3,6),[0,0,0]),ee(te.oct(1).scale(5,1.9,4),[0,.7,1]),...[-1,1].map(s=>ee(te.oct(.9),[s*2.2,.9,3.6],[0,0,0],2,1.2,2)),...[-1,1].flatMap(s=>[0,1,2].map(t=>ee(te.box(2.6,.25,.35),[s*(4.5+t*1.6),.3,2.2-t*.6],[0,s*.35,0],0,0,1))),...[0,1,2,3,4].map(s=>ee(te.cone(.55-s*.08,2.6,4),[0,0,-6-s*2.3],[-Math.PI/2,0,0],0,0,s===4?1:0,[-s*.7,.15+s*.12])),...[-1,1].map(s=>ee(te.cone(1.2,4,4),[s*12.6,0,-1],[0,0,-s*Math.PI/2],0,0,0,30+s+.3))]},{tint:"#ffb43a",glow:"#fff0c8",parts:[ee(te.box(8,9,7),[0,0,0]),ee(te.box(9,1.4,7.6),[0,2.2,.4]),ee(te.box(3.2,2.4,1.2),[0,-2.4,3.6]),...[-1,1].map(s=>ee(te.box(2.2,.9,.6),[s*2,.9,3.7],[0,0,s*.2],0,0,2)),...[-2,-1,0,1,2].map(s=>ee(te.cone(.9,3-Math.abs(s)*.6,4),[s*1.8,5.6-Math.abs(s)*.3,0],[0,0,0],2,.8,1)),...[-1,1].flatMap(s=>[ee(te.box(4.2,4.6,4.2),[s*10,-2.5,2],[0,0,s*.2],0,0,0,40+(s+1)*5+.7),ee(te.box(4.4,1,1),[s*10,-.6,4.2],[0,0,s*.2],0,0,1,40+(s+1)*5+.7)])]},{tint:"#ff4b3a",glow:"#ffd9c8",parts:[ee(te.ico(2.2,1).scale(1.1,.9,1.5),[-9,0,3],[0,0,0],0,0,0,[.9,.9]),ee(te.cone(1.6,3.6,5),[-9,-.2,6],[Math.PI/2,0,0],0,0,0,[.9,.9]),...[-1,1].map(s=>ee(te.oct(.6),[-9+s*1.1,.8,5],[0,0,0],2,2,2,[.9,.9])),...[-1,1].map(s=>ee(te.cone(.5,3.4,4),[-9+s*1.5,2.3,1.6],[-.7,0,-s*.5],0,0,1,[.9,.9])),...[0,1,2,3,4,5,6,7].flatMap(s=>[ee(te.ico(1.9-s*.13,1),[-6.4+s*2.5,0,1-s*.3],[0,0,0],0,0,0,[-(s+1)*.8,.95]),ee(te.ring(1.95-s*.13,.22),[-6.4+s*2.5,0,1-s*.3],[0,Math.PI/2,0],3,1.5,1,[-(s+1)*.8,.95])])]}],nx=`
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
  }`,sx=`
  uniform vec3 uTint, uGlow; uniform float uHit, uHP; varying vec3 vB, vN; varying float vLook;
  void main(){
    vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float e = 1.-min(l.x,min(l.y,l.z)), n = .5+.5*normalize(vN).y;
    vec3 c = vec3(.035,.03,.05)*(.6+n) + uTint*e*(.9 + uBeat*.4);
    if(vLook > .5) c = uTint*(1.1 + .5*sin(uTime*6.)) + uGlow*e;
    if(vLook > 1.5) c = mix(uGlow, uTint, .35)*(1.6 + .8*sin(uTime*9.)) * (.4 + .6*uHP);
    c += vec3(1.)*uHit*1.6;
    gl_FragColor = vec4(fog(c, 520.), 1.);
  }`,al=class{constructor(t){this.group=new Ui,t.add(this.group),this.u={uBoss:{value:new ae(0,40,-400,0)},uHit:{value:0},uHP:{value:1},uTint:{value:new _t},uGlow:{value:new _t}},this.models=ix.map(i=>{let n=new Ui;n.visible=!1,this.group.add(n);for(let r of i.parts){let a={...this.u,uPart:{value:new ae(r.ax,r.sp,1,r.look)},uOff:{value:new U(...r.o)},uRot:{value:new U(...r.r)},uSway:{value:new Ut(...r.sway)}};qt(n,Hi(r.g),{vs:nx,fs:sx,uniforms:a},{reflect:!1,order:2})}return{g:n,tint:new _t(i.tint),glow:new _t(i.glow)}}),this.kind=-1,this.t=0,this.state="off",this.pos=new U(0,40,-400),this.hit=0,this.beam=0;let e=new ai(1,1,1).translate(0,0,-.5);this.bu={uP0:{value:new U},uP1:{value:new U},uOn:{value:0}},qt(this.group,e,{uniforms:this.bu,transparent:!0,depthWrite:!1,blending:Mn,vs:"uniform vec3 uP0, uP1; varying float vT; void main(){ vT = -position.z; vec3 p = mix(uP0, uP1, vT); p.xy += position.xy*mix(.5, 2.2, vT); gl_Position = place(p); }",fs:"uniform float uOn; varying float vT; void main(){ gl_FragColor = vec4(vec3(1.,.82,.3)*uOn*(1.2 - vT*.5), 1.); }"},{reflect:!1,order:6})}get z(){return this.pos.z}update(t,e,i){let n=e.boss;if(n&&this.state==="off"&&(this.kind=n.kind,this.state="in",this.t=0,this.pos.set(0,46,-420),this.models.forEach((l,c)=>{l.g.visible=c===n.kind}),this.u.uTint.value.copy(this.models[n.kind].tint),this.u.uGlow.value.copy(this.models[n.kind].glow)),this.state==="off")return null;this.t+=t,n&&this.state==="in"&&n.down&&(this.state="down"),!n&&this.state==="in"&&(this.state="out");let r=Math.sin(this.t*.7)*4+Math.sin(this.t*1.9)*1,a=11+Math.sin(this.t*1.3)*.7;this.state==="in"?(this.pos.x=ue(this.pos.x,r,2,t),this.pos.y=ue(this.pos.y,a,1.6,t),this.pos.z=ue(this.pos.z,-68,1.3,t)):this.state==="out"?(this.pos.y+=t*18,this.pos.z-=t*160,this.pos.z<-600&&this.off()):this.state==="down"&&(this.pos.y-=t*(6+this.t),this.pos.z+=t*30,this.u.uBoss.value.w+=t*1.5,this.pos.y<-14&&this.off()),this.hit=Math.max(0,this.hit-t*5),this.beam=Math.max(0,this.beam-t*4);let o=this.u;return o.uBoss.value.x=this.pos.x,o.uBoss.value.y=this.pos.y,o.uBoss.value.z=this.pos.z,this.state==="in"&&(o.uBoss.value.w=Math.sin(this.t*.9)*.12),o.uHit.value=this.hit,o.uHP.value=n?n.hp/n.max:0,this.bu.uP0.value.set(i.x,i.y+.4,-1),this.bu.uP1.value.copy(this.pos),this.bu.uOn.value=this.beam,this.pos}struck(){this.hit=1,this.beam=1}off(){this.state="off",this.models.forEach(t=>{t.g.visible=!1}),this.u.uBoss.value.w=0,this.bu.uOn.value=0}};var ih=320,ol=9,ll=36,cl=class{constructor(t){this.u={uAmt:{value:0},uP1:{value:new _t},uP2:{value:new _t},uRun:{value:0},uTier:{value:0}};let e=new ki(15,15,ih,64,1,!0).rotateX(Math.PI/2).translate(0,2.5,-ih/2);qt(t,e,{...Ge,side:ke,uniforms:this.u,vs:"varying vec3 vW; void main(){ vW = position; gl_Position = place(position); }",fs:`uniform float uAmt, uRun, uTier; uniform vec3 uP1, uP2; varying vec3 vW;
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
        }`.replace(/LEN/g,ih.toFixed(1))},{reflect:!1,order:4}),this.rings=[];let i=new oi(9.5,.16,3,6).rotateZ(Math.PI/6);for(let l=0;l<ol;l++){let c={...this.u,uZ:{value:-l*ll}};qt(t,i,{...Ge,uniforms:c,vs:`uniform float uZ, uTier, uRun; void main(){ float a = step(3.5, uTier)*(uRun*2. + uZ*.03); vec3 p = position; p.xy = mat2(cos(a), -sin(a), sin(a), cos(a))*p.xy;
          gl_Position = place(p + vec3(0., 3.2, uZ)); }`,fs:`uniform float uAmt, uZ, uTier, uRun; uniform vec3 uP1, uP2;
          void main(){ vec3 col = uTier > 3.5 ? .55 + .45*cos(6.283*(uZ*.01 + uRun*.3 + vec3(0.,.33,.67))) : uP1; float f = smoothstep(2., 20., -uZ)*smoothstep(${(ol*ll).toFixed(1)}, ${(ol*ll*.6).toFixed(1)}, -uZ);
            gl_FragColor = vec4(mix(col, vec3(1.), .3)*2.2*f*uAmt, 1.); }`},{reflect:!1,order:4}),this.rings.push(c.uZ)}this.au={uPos:{value:new U},uOd:{value:0},uBar:{value:0},uPop:{value:0},uP1:this.u.uP1},qt(t,new wi(1,3),{...Ge,uniforms:this.au,vs:`uniform vec3 uPos; uniform float uPop; varying vec3 vN, vV, vP;
        void main(){ vP = position; vec3 w = uPos + position*vec3(1.55, 1.05, 2.0)*(1. + uPop*1.5); vN = normal;
          vec4 v = modelViewMatrix*vec4(w, 1.); vV = -v.xyz; gl_Position = place(w); }`,fs:`uniform float uOd, uBar, uPop; uniform vec3 uP1; varying vec3 vN, vV, vP;
        void main(){
          float fr = pow(1. - abs(dot(normalize(vN), normalize(vec3(0., .25, 1.)))), 2.2);
          vec2 g = vec2(atan(vP.z, vP.x)*3., vP.y*5.); vec2 c = fract(g) - .5; float cell = smoothstep(.36, .46, max(abs(c.x)*1.15 + abs(c.y)*.6, abs(c.y)*1.2));
          float wave = .6 + .4*sin(vP.y*9. - uTime*7.);
          vec3 od = mix(uP1, vec3(1.), .25)*fr*wave*uOd*1.1;
          vec3 bar = vec3(.25, 1., .6)*(fr*.6 + cell*fr*.9 + cell*.05)*uBar;
          gl_FragColor = vec4((od + bar)*(1. - uPop*.6), 1.);
        }`},{reflect:!1,order:6});let n=7,r=9,a=new Float32Array(n*r*6*3),o=new Float32Array(n*r*6*2);this.ag=new ve,this.ag.setAttribute("position",new Re(a,3).setUsage(ps)),this.ag.setAttribute("fade",new Re(o,2)),this.arcU={uArc:{value:0},uP1:this.u.uP1},this.arcN=n,this.arcS=r,this.arcT=0,qt(t,this.ag,{...Ge,side:he,uniforms:this.arcU,vs:"attribute vec2 fade; varying vec2 vF; void main(){ vF = fade; gl_Position = place(position); }",fs:"uniform float uArc; uniform vec3 uP1; varying vec2 vF; void main(){ float x = abs(vF.y), core = smoothstep(.35, 0., x), glow = (1. - x)*(1. - x); gl_FragColor = vec4((mix(uP1, vec3(1.), .3)*glow*1.2 + vec3(1.)*core*1.6)*vF.x*uArc, 1.); }"},{reflect:!1,order:7}),this.bu={uBlast:{value:0},uR:{value:45},uNovaC:{value:0},uP1:this.u.uP1},qt(t,new oi(1,.06,4,48),{...Ge,uniforms:this.bu,vs:`uniform float uBlast, uR; varying float vA; void main(){ float k = 1. - pow(1. - uBlast, 2.);
        vec3 p = position*(2.5 + k*9.); p.y = max(p.y, -.2); vA = 1. - uBlast; gl_Position = place(p + vec3(0., 1.4, -k*uR)); }`,fs:`uniform float uBlast, uNovaC; uniform vec3 uP1; varying float vA;
        void main(){ vec3 c = mix(mix(uP1, vec3(1.), .5), .6 + .4*cos(6.283*(uBlast*2. + vec3(0.,.33,.67))), uNovaC); gl_FragColor = vec4(c*3.*vA*step(.001, uBlast), 1.); }`},{reflect:!1,order:7}),this.blastT=0,this.run=0,this.amt=0,this.pop=0}blast(t,e){this.blastT=1,this.bu.uR.value=t,this.bu.uNovaC.value=e?1:0}arcs(t,e){let i=this.ag.attributes.position.array,n=this.ag.attributes.fade.array,r=this.arcN,a=this.arcS,o=0,l=0;for(let c=0;c<r;c++){let h=e&&Math.random()<.8,u=Math.random()*Math.PI*2,d=1.4+Math.random()*2.2,f=.05+Math.random()*.04,p=t.x+Math.cos(u)*.7,x=t.y+.45+Math.sin(u)*.35,m=(Math.random()-.3)*1.6,g=Math.cos(u)*d/a,_=Math.sin(u)*d/a*.8,E=(Math.random()-.5)*d/a;for(let M=0;M<a;M++){let T=p+g+(Math.random()-.5)*.38,w=Math.max(.05,x+_+(Math.random()-.5)*.38),v=m+E+(Math.random()-.5)*.25,S=-(w-x),L=T-p,R=Math.hypot(S,L)||1,I=S/R*f,N=L/R*f,V=h?1-M/a:0,C=[[p-I,x-N,m],[p+I,x+N,m],[T+I,w+N,v],[p-I,x-N,m],[T+I,w+N,v],[T-I,w-N,v]],G=[-1,1,1,-1,1,-1];for(let W=0;W<6;W++){let q=C[W];i[o++]=q[0],i[o++]=q[1],i[o++]=q[2],n[l++]=V,n[l++]=G[W]}p=T,x=w,m=v}}this.ag.attributes.position.needsUpdate=!0,this.ag.attributes.fade.needsUpdate=!0}update(t,e,i,n){let r=e.odBlend,a=e.odTier||0;this.u.uTier.value=a,this.arcU.uArc.value=ue(this.arcU.uArc.value,e.od>0&&a>=1?1:0,8,t),this.arcU.uArc.value>.01&&(this.arcT-=t)<=0&&(this.arcT=.045,this.arcs(i,e.od>0)),this.blastT=Math.max(0,this.blastT-t*1.6),this.bu.uBlast.value=this.blastT>0?1-this.blastT:0,this.amt=ue(this.amt,e.od>0?1:0,e.od>0?5:2.5,t),this.u.uAmt.value=this.amt*(.85+.15*Math.sin(this.run*40)),this.u.uP1.value.copy(n.a),this.u.uP2.value.copy(n.b),this.run+=t*(.8+r*1.6),this.u.uRun.value=this.run;for(let l of this.rings)l.value+=e.speed*t*1.25,l.value>4&&(l.value-=ol*ll);this.pop=Math.max(0,this.pop-t*2.5);let o=this.au;o.uPos.value.set(i.x,i.y+.45,.1),o.uOd.value=ue(o.uOd.value,r,8,t),o.uBar.value=ue(o.uBar.value,e.bubble?1:this.pop,10,t),o.uPop.value=this.pop>0?1-this.pop:0}burst(){this.pop=1}};function nh(s,t=0,e=t){let i=[],n=[],r=([l,c,h,u,d,f=0])=>[[f,h,l],[f+c*.62,u+(h-u)*.62,l],[f+c,u,l],[f+c*.5,d,l],[f-c*.5,d,l],[f-c,u,l],[f-c*.62,u+(h-u)*.62,l]],a=(l,c,h,u)=>{i.push(...l,...c,...h),n.push(u,u,u)};for(let l=0;l<s.length-1;l++){let c=r(s[l]),h=r(s[l+1]);for(let u=0;u<7;u++){let d=(u+1)%7;a(c[u],h[u],h[d],t),a(c[u],h[d],c[d],t)}}let o=r(s[s.length-1]);for(let l=1;l<6;l++)a(o[0],o[l],o[l+1],e);return{pos:i,glow:n}}function hl(s,t,e=0){let i=[],n=[],r=s.map(l=>[l[0],l[1]+t,l[2]]),a=s.map(l=>[l[0],l[1]-t,l[2]]),o=(l,c,h)=>{i.push(...l,...c,...h),n.push(e,e,e)};for(let l=1;l<s.length-1;l++)o(r[0],r[l],r[l+1]),o(a[0],a[l+1],a[l]);for(let l=0;l<s.length;l++){let c=(l+1)%s.length;o(r[l],a[l],a[c]),o(r[l],a[c],r[c])}return{pos:i,glow:n}}function rx(){let s=[nh([[-1.95,.02,.2,.18,.16],[-1.2,.17,.34,.22,.12],[-.3,.3,.5,.28,.08],[.6,.32,.48,.28,.1],[1.05,.2,.38,.28,.16]],0,1),nh([[-.95,.02,.38,.36,.34],[-.45,.13,.57,.46,.4],[.15,.13,.6,.48,.4],[.7,.03,.5,.46,.4]],.55)];for(let e of[-1,1])s.push(hl([[e*.26,.27,-.75],[e*.95,.2,.45],[e*1.02,.2,.95],[e*.3,.27,.8]],.025),hl([[e*.93,.2,.2],[e*1.06,.2,.5],[e*1.08,.2,1.25],[e*.98,.2,1.1]],.05,1),hl([[e*.17,.27,-1.35],[e*.4,.23,-.95],[e*.2,.27,-.85]],.02,1),nh([[-.25,.04,.34,.28,.22,e*.5],[.15,.15,.42,.28,.14,e*.5],[.95,.15,.4,.28,.16,e*.5],[1.15,.11,.36,.28,.2,e*.5]],0,1),(()=>{let i=hl([[0,0,.35],[0,0,1.1],[.46,0,1.3],[.46,0,1.02]],.018);for(let n=0;n<i.pos.length;n+=3){let[r,a]=[i.pos[n],i.pos[n+1]];i.pos[n]=e*(.46+r*.45+a),i.pos[n+1]=.38+r*.9}return i})());let t=new ve;return t.setAttribute("position",new $t(s.flatMap(e=>e.pos),3)),t.setAttribute("glow",new $t(s.flatMap(e=>e.glow),1)),Hi(t)}var Ld={ion:{style:0,off:[-.5,.5],width:.16,len:1},helix:{style:1,off:[0,0],width:.13,len:1.2,helix:.62},ribbon:{style:2,off:[0],width:1,len:1.1},spectrum:{style:3,off:[-.95,-.32,.32,.95],width:.13,len:1.25},pulse:{style:4,off:[-1,1],width:.3,len:1.1},comet:{style:5,off:[-.5,0,.5],width:.42,len:1.5},prismatic:{style:6,off:[0],width:.85,len:1.4}},hn=44,ul=class{constructor(t){this.group={x:0,y:0,roll:0,pitch:0,yaw:0,squash:1},this.m={value:new Se},this.heat={value:0},this.vis={value:1},this.shield={value:0};let e="uniform mat4 uM; vec3 ship(vec3 p){ return (uM*vec4(p,1.)).xyz; }";this.meshes=[],this.paint={uHull:{value:new _t},uS1:{value:new _t},uS2:{value:new _t},uPaint:{value:new U(-1,0,0)},uShow:{value:0}};let i=qt(t,rx(),{uniforms:{uM:this.m,uHeat:this.heat,uVis:this.vis,uShield:this.shield,...this.paint},side:he,vs:e+`attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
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
          gl_FragColor = vec4(uMirror < 0. ? c*.42 : c, 1.); }`},{order:3}),n=[],r=[];for(let[f,p]of[[-.5,.17],[.5,.17],[0,.2]])for(let x of[0,1]){let m=x?[[f-p,.28],[f+p,.28]]:[[f,.28-p],[f,.28+p]],g=1.08,_=[[...m[0],g,0,0],[...m[1],g,1,0],[...m[1],g+1,1,1],[...m[0],g+1,0,1]];for(let E of[0,1,2,0,2,3])n.push(_[E][0],_[E][1],_[E][2]),r.push(_[E][3],_[E][4])}let a=new ve;a.setAttribute("position",new $t(n,3)),a.setAttribute("uv",new $t(r,2)),this.flame={value:1};let o=qt(t,a,{uniforms:{uM:this.m,uLen:this.flame,uVis:this.vis},...Ge,side:he,vs:e+"uniform float uLen; varying vec2 vU; void main(){ vU = uv; vec3 p = position; p.z = 1.08 + (p.z-1.08)*uLen; gl_Position = place(ship(p)); }",fs:`varying vec2 vU; uniform float uVis; void main(){ if(uVis < .5) discard; float r = abs(vU.x-.5)*2., t = vU.y;
        float n = noise(vec2(vU.x*4., t*5. - uTime*26.)); float a = smoothstep(1.-t*.75,0.,r)*pow(max(0.,1.-t),1.4)*(.65+.7*n);
        gl_FragColor = vec4(mix(uA, vec3(1.), smoothstep(.55,1.2,a)*.7 + uOD*.3)*a*(.6+uOD*.7), 1.); }`},{order:6});this.meshes.push(i,o),this.hist=[],this.trailMeshes=[];let l=4,c=this.tg=new ve,h=l*(hn+1)*2,u=[];c.setAttribute("position",new Re(new Float32Array(h*3),3).setUsage(ps));let d=new Float32Array(h*3);for(let f=0;f<l;f++)for(let p=0;p<=hn;p++)for(let x=0;x<2;x++){let m=(f*(hn+1)+p)*2+x;d.set([x*2-1,p/hn,f],m*3),p<hn&&!x&&u.push(m,m+1,m+2,m+1,m+3,m+2)}c.setAttribute("tuv",new Re(d,3)),c.setIndex(u),this.tStyle={value:0},this.trail=qt(t,c,{uniforms:{uStyle:this.tStyle,uVis:this.vis},...Ge,side:he,vs:"attribute vec3 tuv; varying vec3 vT; void main(){ vT = tuv; gl_Position = place(position); }",fs:`varying vec3 vT; uniform float uStyle, uVis;
        void main(){ if(uVis < .5) discard; float r = abs(vT.x), t = vT.y, a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t); vec3 c = uA;
          if(uStyle < .5) a *= exp(-r*r*3.);
          else if(uStyle < 1.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : uB; }
          else if(uStyle < 2.5){ a *= .16 + smoothstep(.12,.0,abs(r-.93))*.9 + .3*step(.7,fract(t*16.-uTime*5.)); c = mix(uA,uB,t); }
          else if(uStyle < 3.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : (vT.z < 1.5 ? uC*1.3 : (vT.z < 2.5 ? uB : vec3(.9,.95,1.))); }
          else if(uStyle < 4.5){ a *= step(.42,fract(t*9. - uTime*3.5 + r*.22))*smoothstep(1.,.75,r)*1.1; c = mix(uB,vec3(1.),.15); }
          else { a *= exp(-r*r*4.)*(.35+.9*noise(vec2(vT.x*3.+vT.z*7., t*13.-uTime*16.))); c = mix(vec3(1.),uA,smoothstep(0.,.35,t)); c = mix(c,uB,smoothstep(.3,1.,t)); }
          if(uStyle > 5.5){ a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t)*(.5+.5*smoothstep(1.,.7,r)); c = .55+.45*cos(6.283*(vT.x*.42+t*.8-uTime*.5+vec3(0.,.67,.33))); }
          c = mix(c, vec3(1.), uOD*.35); gl_FragColor = vec4(c*a*(.30+uOD*.45), 1.); }`},{order:5}),this.setTrail("ion")}setPaint(t){let e=fn[t]||fn.stock,i=this.paint;i.uHull.value.set(e[2]),i.uS1.value.set(e[3]),i.uS2.value.set(e[4]),i.uPaint.value.set(e[5],{4:.9,0:.35,7:.15,6:.1}[e[5]]??.3,0)}setTrail(t){this.t=Ld[t]||Ld.ion,this.tStyle.value=this.t.style,this.tg.setDrawRange(0,this.t.off.length*hn*6)}reset(){this.hist.length=0}update(t,e,{time:i,visible:n,hover:r=1}){let a=e.p,o=this.group,l=a.slide>0;o.x=a.x,o.y=ue(o.y,a.y+(l?.02:.3+Math.sin(i*5)*.035*r),a.ground?22:60,t),o.roll=ue(o.roll,Math.max(-.95,Math.min(.95,-a.vx*.032)),16,t),o.yaw=ue(o.yaw,Math.max(-.4,Math.min(.4,-a.vx*.012)),14,t),o.pitch=ue(o.pitch,a.ground?l?-.05:0:Math.max(-.4,Math.min(.45,a.vy*.026)),14,t),o.squash=ue(o.squash,l?.6:1,24,t),this.m.value.compose(ax.set(o.x,o.y,0),ox.setFromEuler(lx.set(o.pitch,o.yaw,o.roll)),cx.set(l?1.2:1.12,o.squash*1.12,1.08));let c=e.invuln>0&&e.alive&&Math.sin(i*48)<-.2&&!e.mode.zen;for(this.vis.value=n&&!c?1:0,this.heat.value=ue(this.heat.value,e.invuln>0?1:0,8,t),this.shield.value=ue(this.shield.value,e.grace>0?1.2*(.5+.5*Math.sin(i*30)):e.shield?.12:0,12,t),this.flame.value=.8+Qt.uSpeed.value*1.3+e.odBlend*1.8+Math.sin(i*70)*.08,this.trail.visible=n,this.trail.userData.mirror.visible=n,this.hist.unshift({t:i,x:o.x,y:o.y+.28,r:o.roll});this.hist.length>2&&this.hist[this.hist.length-2].t<i-1.1;)this.hist.pop();let h=this.tg.attributes.position,u=h.array,d=this.t,f=.5*d.len,p=17+e.odBlend*6,x=0,m=0;for(let g=0;g<=hn;g++){let _=g/hn*f,E=i-_;for(;x<this.hist.length-2&&this.hist[x+1].t>E;)x++;let M=this.hist[x],T=this.hist[x+1]||M,w=M.t>T.t?Math.min(1,Math.max(0,(M.t-E)/(M.t-T.t))):0,v=M.x+(T.x-M.x)*w,S=M.y+(T.y-M.y)*w,L=M.r+(T.r-M.r)*w,R=1.15+_*p,I=Math.cos(L),N=Math.sin(L);for(let V=0;V<d.off.length;V++){m=(V*(hn+1)+g)*6;let C=d.off[V],G=0,W=d.width*(d.style===2?1-g/hn*.5:1);if(d.helix){let q=E*17+V*Math.PI;C=Math.cos(q)*d.helix,G=Math.sin(q)*d.helix*.5}u[m]=v+(C-W)*I-G*N,u[m+1]=Math.max(.06,S+(C-W)*N+G*I),u[m+2]=R,u[m+3]=v+(C+W)*I-G*N,u[m+4]=Math.max(.06,S+(C+W)*N+G*I),u[m+5]=R}}h.needsUpdate=!0}},ax=new U,ox=new Fi,lx=new an,cx=new U;var Qs=3e3,me={spark:0,shard:1,ring:2,pixel:3,glow:4},dl=class{constructor(t){this.inst=new Ce(new Be(1,1),{p0:4,p1:4,p2:4,p3:4},Qs),this.inst.n=Qs,this.inst.commit(),this.head=0,this.lo=Qs,this.hi=-1,this.density=1,qt(t,this.inst.geo,{...Ge,side:he,vs:`attribute vec4 p0, p1, p2, p3; varying vec2 vU; varying vec4 vC; varying float vSh, vT;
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
          gl_FragColor = vec4(vC.rgb*vC.a*a*(uMirror < 0. ? .4 : 1.), 1.); }`},{order:7})}emit(t,e,i,n,r,a,o,l,c,h,u=0,d=.25,f=0){let p=this.head,x=this.inst;this.head=(p+1)%Qs,x.set("p0",p,t,e,i,Qt.uTime.value),x.set("p1",p,n,r,a,o),x.set("p2",p,l.r*c,l.g*c,l.b*c,h),x.set("p3",p,d,Qt.uDist.value,f,u),this.lo=Math.min(this.lo,p),this.hi=Math.max(this.hi,p)}burst(t,e){t=Math.round(t*this.density);let{x:i,y:n,z:r=0,w:a=0,h:o=0,d:l=0,speed:c=8,up:h=0,back:u=0,life:d=.6,colors:f,gain:p=1.6,size:x=.4,shape:m=0,scroll:g=.25,gravity:_=0}=e;for(let E=0;E<t;E++){let M=Math.random()*6.283,T=Math.acos(Math.random()*2-1),w=c*(.35+Math.random()*.9);this.emit(i+(Math.random()-.5)*a,n+(Math.random()-.5)*o,r-Math.random()*l,Math.sin(T)*Math.cos(M)*w,Math.cos(T)*w+h,Math.sin(T)*Math.sin(M)*w+u,d*(.5+Math.random()*.8),f[Math.random()*f.length|0],p*(.6+Math.random()*.7),x*(.5+Math.random()),m,g,_)}}flush(){if(!(this.hi<0)){for(let t in this.inst.a){let e=this.inst.a[t];e.clearUpdateRanges(),e.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),e.needsUpdate=!0}this.lo=Qs,this.hi=-1}}clear(){this.inst.a.p1.array.fill(0),this.lo=0,this.hi=Qs-1}};var Vr={low:{name:"LOW",pr:.75,samples:1,msaa:0,reflect:!1,particles:.4},medium:{name:"MEDIUM",pr:1,samples:4,msaa:2,reflect:!0,particles:.75},high:{name:"HIGH",pr:1.5,samples:8,msaa:4,reflect:!0,particles:1},ultra:{name:"ULTRA",pr:2,samples:12,msaa:4,reflect:!0,particles:1.5}},_e=s=>new _t(s),Gr=(s,t,e,i)=>({a:_e(s),b:_e(t),c:_e(e),fog:_e(i)}),Dd={hyperlight:{style:0,pal:Gr("#8df2ff","#19c8ff","#3b6bff","#061233"),tint:_e("#2fd0ff")},singularity:{style:1,pal:Gr("#b98cff","#7a35ff","#ff4fd0","#10042c"),tint:_e("#8a3dff")},fracture:{style:2,pal:Gr("#ff6cc0","#ff2f9a","#b34dff","#1c0418"),tint:_e("#ff2f8a")},whiteout:{style:3,pal:Gr("#ffffff","#ffd2ec","#b9c0e0","#15161f"),tint:_e("#cfd6ff")},solar:{style:0,pal:Gr("#ffd58a","#ff9a2e","#ff5a2a","#2a0d02"),tint:_e("#ff9a3a")}},hx={sparks:me.spark,shards:me.shard,rings:me.ring,pixels:me.pixel},Ri=_e("#2fe4ff"),Ze=_e("#ff2f8e"),Tn=_e("#9a5cff"),Ft=_e("#ffffff"),Nd=new _t(1,.72,.15),sh={block:[Ze,Ze,Ft],popup:[Ze,Ft],wall:[Ze,Tn],mover:[Ze,Ft,Tn],low:[Ri,Ft],high:[Tn,Ft],pit:[Ri,Ft],crusher:[Ze,Tn,Ft],drop:[Ze,Ft],roller:[Ze,Ft,Tn],pendulum:[Ze,Ft],laser:[Ri,Ft]},fl=class{constructor(t){this.r=new Yo({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.r.outputColorSpace=ns,this.scene=new ss,this.cam=new ui(72,16/9,.1,1200),this.env=new nl(this.scene),this.portals=new sl(this.scene),this.ents=new rl(this.scene),this.boss=new al(this.scene),this.warp=new cl(this.scene),this.ship=new ul(this.scene),this.parts=new dl(this.scene),this.post=new jo(this.r),this.fx={trauma:0,flash:0,flashC:Ft,shock:0,shockR:9,punch:0,hurt:0,kick:0,chroma:0},this.opt={blur:.25,shake:.5,flash:.6,bloom:.45,fov:66},this.camT=0,this.garage=0,this.offset=0,this.orbit=0,this.look=new U(0,1.2,-14),this.spin=2.3,this.gP=new U(5,1.4,-1),this.gL=new U(0,.8,-1.5),this.time=0,this.scale=1,this.dead=!1,this.fxShape=0,this.x=0,this.y=0,this.setOD("hyperlight")}setOD(t){this.odStyle=Dd[t]||Dd.hyperlight,this.post.u.uStyle.value=this.odStyle.style,this.post.u.uTint.value.copy(this.odStyle.tint)}equip(t){this.env.set(t.env),this.ship.setPaint(t.paint),this.ship.setTrail(t.trail),this.ents.setOrb(t.orb),this.fxShape=hx[t.fx]??0,this.setOD(t.od)}configure(t){let e=this.q=Vr[t.quality]||Vr.high;Object.assign(this.opt,{blur:t.blur,shake:t.shake,flash:t.flash,bloom:t.bloom,fov:t.fov}),this.post.configure({samples:t.blur>.01?e.samples:1,msaa:e.msaa,bloom:t.bloom>.01}),this.parts.density=e.particles,this.env.floor.u.uGloss.value=e.reflect?1:0,this.reflect=this.portals.reflect=e.reflect;for(let i of Yc)i.visible=e.reflect;this.resize()}resize(){let t=window.innerWidth||1280,e=window.innerHeight||720;this.r.setPixelRatio(1);let i=window.devicePixelRatio||1,n=this.q.pr,r=(n>1.5?Math.min(2,i*1.25):n>1?Math.min(i,n):n)*this.scale;this.r.setSize(t*r,e*r,!1),this.post.resize(t*r,e*r),this.cam.aspect=t/e,this.w=t,this.h=e}setScale(t){this.scale=t,this.resize()}shake(t){this.fx.trauma=Math.min(1,this.fx.trauma+t)}flash(t,e){this.fx.flashC=t,this.fx.flash=Math.max(this.fx.flash,e)}shock(t=1){this.fx.shock=t,this.fx.shockR=0}reset(){this.dead=!1,this.ship.reset(),this.boss.off(),this.parts.clear(),Object.assign(this.fx,{hurt:0,trauma:0,chroma:0}),this.env.floor.u.uPB.value=-1}on(t,e){let i=e.p,n=this.parts,r=i.y+.5,a=this.fx,o=this.fxShape;switch(t.type){case"orb":{let l=t.prism?[Ze,Ft,Tn]:[Ri,Ft];n.burst(t.prism?46:9,{x:t.o.px,y:t.o.py,z:-.6,speed:t.prism?11:6,back:-6,life:t.prism?.7:.4,colors:l,size:(t.prism?.45:.3)*(o===me.ring?.7:1),gain:1.7,shape:o,scroll:.12}),n.emit(t.o.px,t.o.py,-.7,0,0,0,.26,l[0],1.1,t.prism?1.1:.5,me.ring,.05),t.prism&&(this.flash(Ze,.1),a.punch+=.35,this.shake(.12));break}case"near":{let l=i.x+t.side*.95;n.burst(26,{x:l,y:t.side?.9:r+(t.o.type==="high"?.5:-.3),z:.2,h:t.side?1.6:.2,w:t.side?.1:1.6,speed:5,back:16,up:2,life:.5,colors:sh[t.o.type],size:.42,gain:2.2,shape:me.spark,scroll:.35,gravity:-9}),a.kick=-t.side*.6,a.punch+=.4,a.chroma=Math.max(a.chroma,.6),this.shake(.2),this.flash(Ft,.07);break}case"perfect":this.flash(Ri,.14),a.punch+=.5,n.burst(50,{x:i.x,y:r,speed:12,life:.7,colors:[Ri,Ft,Tn],size:.4,shape:o,scroll:.05}),n.emit(i.x,r,0,0,0,-8,.6,Ft,1,2.4,me.ring,0);break;case"mult":t.up&&(a.punch+=.3,n.emit(i.x,r,0,0,0,-4,.45,Tn,1.3,1.6,me.ring,0));break;case"ready":n.emit(i.x,r,0,0,0,0,.6,Ri,1.2,2,me.ring,0),this.flash(Ri,.08);break;case"overdrive":{let l=t.tier||0;if(this.flash(Ft,.75),this.shock(1.5+l*.15),a.punch+=2.4+l*.3,a.chroma=2.2+l*.4,this.shake(.85),l>=1)for(let c=0;c<l+1;c++)n.emit(i.x,r,0,0,0,0,.5+c*.12,c%2?this.odStyle.pal.b:Ft,1.4,3.5+c*2.2,me.ring,0);l>=4&&n.burst(120,{x:i.x,y:r,speed:34,life:1.1,colors:[_e("#ff3fa8"),_e("#ffd21a"),_e("#4dff3a"),_e("#19e3ff"),_e("#9a5cff")],size:.55,gain:2.6,shape:o,scroll:.05})}n.burst(170,{x:i.x,y:r,speed:26,life:.9,colors:[Ft,this.odStyle.pal.a,this.odStyle.pal.b],size:.6,gain:2.4,shape:o,scroll:.1});for(let l=0;l<4;l++)n.emit(i.x,r,-l*4,0,0,-20-l*14,.8,l%2?Ft:this.odStyle.pal.a,1.3,3+l,me.ring,0);break;case"odend":this.shock(.6),a.punch-=1.2,a.chroma=.8;break;case"blast":{this.warp.blast(t.range,t.nova),this.shock(t.nova?2:1.3),this.shake(t.nova?.7:.45),a.chroma=Math.max(a.chroma,t.nova?2.5:1.4),t.nova&&(this.flash(Ft,.55),a.punch+=1.5),n.burst(t.nova?160:90,{x:i.x,y:.6,z:-2,w:7,h:.4,speed:9,back:-60,up:3,life:.8,colors:t.nova?[Ft,_e("#ff3fa8"),_e("#ffd21a"),_e("#19e3ff")]:[Ft,this.odStyle.pal.a,this.odStyle.pal.b],size:.5,gain:2.4,shape:o,scroll:.1});break}case"smash":{let l=t.o,c=Math.min(l.hw*2,6);n.burst(34,{x:t.x,y:(l.y0+Math.min(l.y1,3))/2,z:-1,w:c,h:Math.min(3,l.y1-l.y0),speed:13,back:-18,up:4,life:.85,colors:sh[l.type],size:.75,gain:1.7,shape:me.shard,scroll:.45,gravity:-20}),n.burst(16,{x:i.x,y:r,z:-1.4,speed:20,back:6,life:.4,colors:[Ft,this.odStyle.pal.a],size:.5,gain:2.4,scroll:.3}),n.emit(i.x,r,-1.5,0,0,0,.35,Ft,1.3,1.9,me.ring,.1),this.shake(.3),a.chroma=Math.max(a.chroma,.9),this.flash(Ft,.09),a.punch+=.25;break}case"hit":case"ghost":{let l=t.type==="ghost",c=t.o;n.burst(l?20:60,{x:t.x,y:1.2,z:-.8,w:Math.min(4,c.hw*2),h:1.8,speed:l?5:15,back:l?0:-8,up:2,life:.8,colors:sh[c.type],size:l?.4:.6,gain:l?1:2,shape:me.shard,scroll:.3,gravity:l?0:-16}),l||(this.shake(.8),a.hurt=1,a.chroma=2.4,this.flash(Ze,.35),a.punch-=1.4,this.shock(.8));break}case"scrape":n.burst(18,{x:t.x,y:.7,z:-.4,h:.5,speed:4,back:18,up:3,life:.4,colors:[Ze,Ft],size:.35,gain:2.2,scroll:.3,gravity:-14}),this.shake(.15);break;case"death":this.dead=!0,this.shake(1),a.hurt=1,a.chroma=3,this.flash(Ft,.8),this.shock(1.8),a.punch-=2,n.burst(150,{x:i.x,y:r,speed:17,back:-4,up:3,life:1.6,colors:[Ft,Ri,Ze],size:.75,gain:2,shape:me.shard,scroll:.2,gravity:-9}),n.burst(120,{x:i.x,y:r,speed:28,life:1.1,colors:[Ft,Ri,Qt.uA.value.clone()],size:.6,gain:2.6,scroll:.1});for(let l=0;l<3;l++)n.emit(i.x,r,0,0,0,0,.9+l*.3,l?Ze:Ft,1.4,3+l*2,me.ring,0);n.emit(i.x,r,0,0,0,0,.5,Ft,3,9,me.glow,0);break;case"portal":{let l=_e(Te[t.world].tint);this.env.set(t.world),this.flash(l.clone().multiplyScalar(.7),.8),this.shock(1.4),a.punch+=2.2,a.chroma=1.4,this.shake(.4);for(let c=0;c<5;c++)n.emit(i.x,r+.6,-c*5,0,0,-16-c*12,.8,c%2?Ft:l,1.1,3+c,me.ring,0);n.burst(120,{x:i.x,y:r,speed:22,life:.9,colors:[Ft,l],size:.5,gain:1.8,shape:o,scroll:.1});break}case"best":this.flash(Ft,.3),a.punch+=.8,n.burst(110,{x:i.x,y:r+1,z:-3,w:8,speed:15,up:6,life:1.3,colors:[Ft,Ri,Ze,Tn],size:.5,shape:me.shard,scroll:.05,gravity:-14});break;case"shield":n.emit(i.x,r,0,0,0,0,.6,Ri,1.2,1.8,me.ring,0);break;case"land":n.burst(8,{x:i.x,y:.1,z:.2,w:1.4,speed:4,back:8,life:.3,colors:[Qt.uA.value.clone()],size:.3,scroll:.3}),this.shake(.05);break;case"jump":n.emit(i.x,.15,.4,0,0,0,.3,Ri,.7,1.1,me.ring,.3);break;case"power":{let l=_e(ii[t.kind].tint);this.flash(l,.07),a.punch+=.6,a.chroma=Math.max(a.chroma,.8),n.burst(50,{x:i.x,y:r,z:-1,speed:7,back:-14,up:3,life:.55,colors:[l,Ft],size:.36,gain:1.6,shape:me.shard,scroll:.05});for(let c=0;c<3;c++)n.emit(i.x,r,-c*1.5,0,0,-3-c*4,.55,c%2?Ft:l,1.3,2+c,me.ring,0);break}case"bubble":this.warp.burst(),this.flash(_e("#46ff9c"),.12),this.shake(.4),a.chroma=1.6,n.burst(60,{x:i.x,y:r,z:-1,speed:9,back:-12,up:3,life:.6,colors:[_e("#46ff9c"),Ft],size:.4,gain:1.6,shape:me.shard,scroll:.2});break;case"bossIn":this.shake(.25),this.flash(Ze,.12);break;case"strike":{this.boss.struck();let l=this.boss.pos;n.burst(30,{x:l.x,y:l.y,z:l.z,w:3,h:3,speed:14,life:.6,colors:[Nd,Ft],size:1.2,gain:2,scroll:0}),this.shake(.08);break}case"bossDown":{let l=this.boss.pos;for(let c=0;c<3;c++)n.burst(80,{x:l.x,y:l.y,z:l.z,w:10,h:6,d:6,speed:26,life:1.4,colors:[Nd,Ft,Ze],size:1.6,gain:2.4,scroll:0,gravity:9});this.flash(Ft,.5),this.shock(1),this.shake(.6);break}}}update(t,e,i,{mode:n,beat:r,intensity:a}){let o=this.fx,l=this.opt,c=i.p,h=i.odBlend,u=this.cam;this.time+=t,Qt.uTime.value=this.time,Qt.uDist.value=i.dist,Qt.uBeat.value=r;let d=Math.min(1,Math.max(0,(Jn(i.speed)-330)/820));Qt.uSpeed.value=ue(Qt.uSpeed.value,d,6,e);let f=i.od>0&&i.od<1.2?.82+.18*Math.sin(this.time*15):1;Qt.uOD.value=h*f,this.env.update(e,{od:h,odPal:this.odStyle.pal,speed:Qt.uSpeed.value,playerX:c.x,curve:n==="garage"?.2:1}),this.ents.update(i,this.time,n==="garage"?this.cam.position:null),this.portals.update(n==="game"?i.portal:null,i.dist,il,i.portalSide),this.ship.update(t,i,{time:this.time,visible:!this.dead}),this.bossPos=this.boss.update(t,i,c),this.warp.update(t,i,this.ship.group,this.odStyle.pal),!this.dead&&t>0&&(c.slide>0&&Math.random()<t*70&&this.parts.burst(2,{x:c.x,y:.1,z:.9,w:1.1,speed:2.5,back:12,up:4,life:.35,colors:[Ft,Qt.uA.value.clone()],size:.3,gain:2,scroll:.3,gravity:-18}),h>.4&&Math.random()<t*90&&this.parts.burst(2,{x:c.x,y:c.y+.5,z:1.2,w:1.8,h:.5,speed:3,back:18,life:.5,colors:[this.odStyle.pal.a,Ft],size:.4,gain:2,shape:this.fxShape===me.ring?0:this.fxShape,scroll:.2})),this.parts.flush();for(let[R,I]of[["trauma",1.5],["flash",5.5],["hurt",1.8],["chroma",3.2]])o[R]=R==="trauma"?Math.max(0,o[R]-I*e):o[R]*Math.exp(-I*e);o.punch*=Math.exp(-4.5*e),o.kick*=Math.exp(-6*e),o.shockR+=e*1.7,o.shock*=Math.exp(-2.6*e);let p=n==="game";this.camT=ue(this.camT,p?1:0,p?5.5:3,e),this.garage=ue(this.garage,n==="garage"?1:0,4,e),this.x=ue(this.x,c.x,11,e),this.y=ue(this.y,c.y,7,e),this.orbit+=e*(n==="garage"?.32:.1);let x=this.camT,m=this.garage,g=this.dead?-1.4:0,_=m>.01?-.55+Math.sin(this.orbit)*1.1*m-.1:-.62+Math.sin(this.orbit)*.1,E=5.6-m*1.7;if(rh.set(c.x*.6+Math.sin(_)*E,1.35+m*.45+Math.sin(this.orbit*1.3)*.12,Math.cos(_)*E),ah.set(c.x*.6,.75-m*.25,-1.5+m*1.4),m>.01){this.spin+=e*.28;let R=this.spin,I=this.x,N=this.y,V=4.9+Math.sin(R*.5)*.5;this.gP.set(I+Math.sin(R)*V,1.05+Math.sin(R*.7+1)*.5+N*.6,Math.cos(R)*V+.2),this.gL.set(I,.48+N*.8,.2),this.gF=33,rh.lerp(this.gP,m),ah.lerp(this.gL,m)}this.ship.paint.uShow.value=m,Od.set(this.x*.78,5.3+this.y*.25-(c.slide>0?.35:0)-h*.35,7.6+g+h*.5),Ud.set(this.x*.6,.55+this.y*.15,-14),u.position.lerpVectors(rh,Od,x),this.look.lerpVectors(ah,Ud,x);let M=o.trauma*o.trauma*l.shake,T=this.time*31,w=(Qt.uSpeed.value*.012+h*.03)*l.shake*x;u.position.x+=(Math.sin(T*1.1)+Math.sin(T*2.3))*(.22*M+w*.4),u.position.y+=(Math.sin(T*1.7+2)+Math.sin(T*2.9))*(.2*M+w*.4),u.position.y=Math.max(.4,u.position.y),u.lookAt(this.look),u.rotateZ((-c.vx*.0024+o.kick*.035*l.shake)*x+Math.sin(T*1.3)*.035*M);let v=Math.min(1,this.w/this.h/1.6);u.fov=46+(l.fov-46)*x-(46-(this.gF||46))*m*(1-x)+x*(Qt.uSpeed.value*9+h*12-o.punch*4.5*(o.punch>0?1:.6))+(1-v)*14,u.fov=Math.max(30,Math.min(128,u.fov)),this.offset=(1-x)*(this.w>900?.17+m*.07:.05),this.offset>.002?u.setViewOffset(this.w,this.h,-this.w*this.offset,0,this.w,this.h):u.view&&u.clearViewOffset(),u.updateProjectionMatrix(),u.updateMatrixWorld();let S=this.post.u;oh.set(Qt.uCurve.value.x*14400,1.2+Qt.uCurve.value.y*14400,-120).project(u);let L=R=>Number.isFinite(R)?Math.max(-1,Math.min(2,R)):.5;S.uCenter.value.set(L(oh.x*.5+.5),L(oh.y*.5+.5)),S.uTime.value=this.time,S.uOD.value=h,S.uBloom.value=l.bloom*(.62+h*.3+r*.05),S.uBlur.value=l.blur*x*(Qt.uSpeed.value*.16+h*.2+Math.max(0,o.punch)*.06),S.uChroma.value=(4e-4+Qt.uSpeed.value*6e-4+h*.003+o.chroma*.011)*(h>.2&&this.odStyle.style===2?1.8:1),S.uFlash.value.set(o.flashC.r,o.flashC.g,o.flashC.b,Math.min(.85,o.flash*l.flash)),S.uHurt.value=o.hurt*(.3+.7*l.flash),S.uShock.value.set(this.scr(0),this.scr(1),o.shockR,o.shock),S.uRain.value=ue(S.uRain.value,i.od>0&&i.odTier>=4?1:0,4,e),this.nova=ue(this.nova||0,i.od>0&&i.odTier>=5?h:0,3,e),S.uNova.value=this.nova*Math.min(1,l.flash*2+.3),S.uSat.value=ue(S.uSat.value,this.dead?.25:(this.env.air.mesh.visible?1.25:1)*(1-i.warpBlend*.35),3,e),S.uWarp.value=i.warpBlend}scr(t){return t?lh.y*.5+.5:(lh.set(this.ship.group.x,this.ship.group.y+.3,0).project(this.cam),lh.x*.5+.5)}render(){this.post.render(this.scene,this.cam)}warm(){this.r.compile(this.scene,this.cam);let t=this.ents;for(let i of[t.solid,t.field,t.mover,t.mark,t.core,t.halo,t.ball,t.cage,...t.pow])i.geo.instanceCount||(i.geo.instanceCount=1);for(let i of this.boss.models)i.g.visible=!0;let e=this.env.id;this.portals.show(!0);for(let i in Te)this.env.set(i),this.render();this.portals.show(!1),this.env.set(e),this.boss.off()}},rh=new U,Od=new U,ah=new U,Ud=new U,oh=new U,lh=new U;var xi=Math.PI*2,pi=()=>Math.random()*2-1;function Pe(s,t,e,i=1){let n=s.sampleRate,r=Math.floor(n*t),a=s.createBuffer(i,r,n);for(let o=0;o<i;o++){let l=a.getChannelData(o),c=e(n,o),h=0;for(let d=0;d<r;d++)l[d]=c(d/n,d),h=Math.max(h,Math.abs(l[d]));let u=Math.min(r,200);for(let d=0;d<u;d++)l[r-1-d]*=d/u;if(h>0)for(let d=0;d<r;d++)l[d]/=h}return a}function ji(s){let t=0,e=0;return(i,n,r)=>{let a=2*Math.sin(Math.PI*Math.min(n,s/6.5)/s);t+=a*e;let o=i-t-r*e;return e+=a*o,{l:t,b:e,h:o}}}function Fd(s){let t={};t.kick=Pe(s,.42,()=>{let r=0;return a=>{let o=46+190*Math.exp(-a*42)+60*Math.exp(-a*12);return r+=xi*o/s.sampleRate,Math.tanh((Math.sin(r)*Math.exp(-a*7.5)+pi()*Math.exp(-a*420)*.5)*2.6)}}),t.softkick=Pe(s,.4,()=>{let r=0;return a=>(r+=xi*(44+80*Math.exp(-a*30))/s.sampleRate,Math.sin(r)*Math.exp(-a*9))}),t.clap=Pe(s,.36,r=>{let a=ji(r);return o=>{let l=0;for(let h of[0,.011,.023])o>=h&&(l=Math.max(l,Math.exp(-(o-h)*130)));l=Math.max(l,o>.032?Math.exp(-(o-.032)*17)*.75:0);let c=a(pi(),1500,.55);return Math.tanh((c.b+c.h*.25)*l*2.4)}},2),t.snare=Pe(s,.28,r=>{let a=ji(r),o=0;return l=>(o+=xi*(185+120*Math.exp(-l*50))/r,Math.tanh(Math.sin(o)*Math.exp(-l*24)*.9+a(pi(),3800,.8).h*Math.exp(-l*19)*.8))});let e=(r,a)=>{let o=ji(r),l=[3120,4170,5320,6410,7730,8890];return c=>{let h=0;for(let u of l)h+=Math.sign(Math.sin(xi*u*c));return o(h*.12+pi()*.75,7200,.7).h*Math.exp(-c*a)}};t.hat=Pe(s,.09,r=>e(r,62)),t.openhat=Pe(s,.3,r=>e(r,13)),t.crash=Pe(s,1.9,r=>e(r,2.3),2),t.bell=Pe(s,.42,r=>{let a=ji(r),o=ji(r);return l=>{let c=Math.sign(Math.sin(xi*554.4*l))+Math.sign(Math.sin(xi*831.6*1.003*l))*.8,h=a(c,1650,.5),u=o(c,900,.8);return Math.tanh((h.b*.9+u.b*.55)*(Math.exp(-l*40)*1.1+Math.exp(-l*9)*.75)*1.7)}}),t.impact=Pe(s,1.7,r=>{let a=ji(r),o=0;return l=>(o+=xi*(28+95*Math.exp(-l*7))/r,Math.tanh(Math.sin(o)*Math.exp(-l*2.4)*2.2+a(pi(),300+5200*Math.exp(-l*9),.9).l*Math.exp(-l*5)*1.6))},2),t.crunch=Pe(s,.5,r=>{let a=ji(r),o=0;return(l,c)=>(c%Math.floor(3+l*70)===0&&(o=pi()),Math.tanh(a(o,900+4200*Math.exp(-l*14),.7).l*Math.exp(-l*9)*3.2))},2),t.glass=Pe(s,.55,r=>{let a=ji(r),o=Array.from({length:11},()=>[1900+Math.random()*6200,Math.random()*.07,14+Math.random()*26]);return l=>{let c=0;for(let[h,u,d]of o)l>u&&(c+=Math.sin(xi*h*(l-u))*Math.exp(-(l-u)*d)*.22);return c+a(pi(),4600,.9).h*Math.exp(-l*34)*.55}},2),t.whoosh=Pe(s,.42,r=>{let a=ji(r);return o=>{let l=o/.42,c=Math.sin(Math.PI*Math.pow(l,.55))**2;return a(pi(),380+3400*Math.sin(Math.PI*Math.pow(l,.6)),.42).b*c}}),t.riser=Pe(s,1.1,r=>{let a=ji(r);return o=>a(pi(),300+7e3*(o/1.1)**2,.35).b*(o/1.1)**2},2),t.tom=Pe(s,.36,()=>{let r=0;return a=>(r+=xi*(118+95*Math.exp(-a*26))/s.sampleRate,Math.tanh(Math.sin(r)*Math.exp(-a*12)*1.5+pi()*Math.exp(-a*260)*.5))}),t.rim=Pe(s,.09,()=>r=>(Math.sin(xi*1720*r)+Math.sin(xi*2310*r)*.6)*Math.exp(-r*85)+pi()*Math.exp(-r*500)*.4);let i=r=>()=>{let a=0;return(o,l)=>(l%r===0&&(a=pi()>0?1:-1),a)};t.chipnoise=Pe(s,.2,()=>{let r=i(5)();return(a,o)=>r(a,o)*Math.exp(-a*20)}),t.chiphat=Pe(s,.05,()=>{let r=i(2)();return(a,o)=>r(a,o)*Math.exp(-a*75)}),t.marimba=Pe(s,.8,()=>r=>Math.sin(xi*440*r)*Math.exp(-r*7)+Math.sin(xi*1760*r)*Math.exp(-r*26)*.4+Math.sin(xi*4350*r)*Math.exp(-r*70)*.16);let n=(r,a,o,l)=>{let c=Math.round(r/a),h=new Float32Array(c),u=0;for(let f=0;f<c;f++)u+=(pi()-u)*l,h[f]=u;let d=0;return()=>{let f=h[d],p=h[(d+1)%c];return h[d]=(f+p)*.5*o,d=(d+1)%c,f}};return t.oud=Pe(s,1.1,r=>{let a=n(r,220,.994,.55),o=n(r,220.9,.994,.45);return l=>Math.tanh((a()+o())*1.5)*Math.exp(-l*1.6)}),t.chug=Pe(s,.3,r=>{let a=n(r,82.41,.975,.8),o=n(r,123.6,.975,.8),l=n(r,164.8,.97,.7),c=ji(r);return h=>c(Math.tanh((a()+o()+l()*.7)*9),2700,.9).l*Math.exp(-h*7)}),t.noise=Pe(s,2,()=>()=>pi()),t}function Bd(s,t=1.9){let e=Math.floor(s.sampleRate*t),i=s.createBuffer(2,e,s.sampleRate);for(let n=0;n<2;n++){let r=i.getChannelData(n),a=0;for(let o=0;o<e;o++){let l=o/e;a+=(pi()-a)*(.75-.55*l),r[o]=a*(1-l)**2.6*(o<600?o/600:1)}}return i}function ch(s,t){let e=s.createWaveShaper(),i=new Float32Array(1025);for(let n=0;n<1025;n++){let r=n/512-1;i[n]=Math.tanh(r*t+.08*r*r*t)}return e.curve=i,e.oversample="2x",e}var Wn=s=>440*2**((s-69)/12);var gs="9...9...9...9...",An="....9.......9...",kd={coast:{name:"GOLDEN HOUR LOOP",key:33,bpm:122,lead:2.1,gain:1,scale:[0,3,5,7,10],drums:{k:gs,s:An,h:"5.7.5.7.5.7.5.75",o:"..6...6...6...6.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,null,0,0,12,null,0,null,0,null,0,0,12,null,0,10,0,null,0,0,12,null,0,null,0,null,0,0,12,null,7,10],hookVoice:"supersaw",hooks:{A:[12,null,null,null,null,null,10,null,7,null,null,null,3,null,5,null,7,null,null,null,null,null,5,null,3,null,null,null,2,null,3,null],B:[15,null,null,14,null,null,12,null,null,null,10,null,12,null,null,null,7,null,null,10,null,null,12,null,null,null,14,null,10,null,null,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:.9,arpVoice:"pluck",arp:[0,1,2,3,2,1,0,2]},reef:{name:"BLUE HOUR ROLLERS",key:29,bpm:172,push:.4,lead:.95,gain:1,scale:[0,3,5,7,10],drums:{k:"9.........8.....",s:An,h:"7.5.6.5.7.5.6.57",p:".......3.2.....3",od:{k:"9.....7...8....."}},snare:"snare",perc:"rim",bassVoice:"reese",bassLen:5,bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,3,null,0,null,null,null,null,null,0,null,null,null,-5,null,null,null,-2,null],hookVoice:"keys",hooks:{A:[14,null,null,null,12,null,null,10,null,null,7,null,null,null,null,null,10,null,null,null,7,null,null,5,null,null,3,null,null,null,null,null],B:[7,null,null,10,null,null,14,null,null,null,null,null,15,null,14,null,10,null,null,7,null,null,12,null,null,null,null,null,null,null,10,null]},chords:[[0,"m9"],[-4,"M9"],[-2,"M"],[-5,"m9"]],pad:1.2,arpVoice:"soft",arp:[2,0,3,1]},dune:{name:"SERPENT ROAD",key:30,bpm:144,lead:1.75,gain:1,scale:[0,1,4,5,7],drums:{k:"9.....7...8.....",s:"........9.......",h:"7.5.7.5.7.5575.5",p:"8..55.6.8.5.6.55",od:{k:"9..9..7...8..9.."}},snare:"clap",perc:"tom",bassVoice:"808",bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,null,null,0,null,null,null,null,null,1,null,null,null,0,null,null,null,4,null],hookVoice:"oud",hooks:{A:[12,null,13,12,null,null,10,null,8,null,7,null,5,4,null,null,5,null,7,null,8,7,5,null,4,null,1,null,0,null,null,null],B:[0,null,4,null,5,null,7,null,8,7,8,null,10,null,8,null,7,null,null,8,7,5,4,null,5,4,1,null,0,null,null,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[0,"5"]],pad:.7,arpVoice:"oud",arp:[0,1,2,1]},frost:{name:"NORTHERN ENGINE",key:30,bpm:138,lead:2.4,gain:1,scale:[0,3,5,7,10],drums:{k:gs,s:An,h:"3.5.3.5.3.5.3.5.",o:"..8...8...8...8."},snare:"clap",bassVoice:"saw",bass:[null,null,0,0,null,null,0,0,null,null,0,0,null,null,0,12,null,null,0,0,null,null,0,0,null,null,0,0,null,null,12,0],hookVoice:"supersaw",hooks:{A:[7,null,null,7,null,null,10,null,null,12,null,null,10,null,7,null,8,null,null,8,null,null,7,null,null,5,null,null,3,null,5,null],B:[12,null,null,12,null,null,14,null,null,15,null,null,14,null,12,null,10,null,null,10,null,null,12,null,null,7,null,null,8,null,10,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:1.1,arpVoice:"pluck",arp:[0,2,3,1,2,3,0,3]},candy:{name:"LEVEL SUGAR",key:36,bpm:156,lead:2.7,gain:.9,scale:[0,2,4,7,9],drums:{k:"9...9...9...9.7.",s:An,h:"6.4.6.4.6.4.6.44",od:{k:"9.9.9.9.9.9.9.9."}},snare:"chipnoise",hat:"chiphat",bassVoice:"pulse",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,7,0,null,12,null,0,null,12,null,0,null,12,null,7,null,12,null],hookVoice:"chip",hooks:{A:[12,null,16,null,19,null,16,null,21,null,19,null,16,14,12,null,14,null,17,null,21,null,17,null,19,null,17,16,14,null,null,null],B:[24,null,23,null,19,null,16,null,21,null,null,19,null,null,16,null,17,null,21,null,24,null,21,null,23,null,21,19,17,null,14,null]},chords:[[0,"M"],[-5,"M"],[-3,"m"],[5,"M"]],arpVoice:"chip",arp:[0,1,2,3],arpMin:0},haunt:{name:"MIDNIGHT MANSION",key:31,bpm:124,swing:.34,lead:1.8,gain:1,scale:[0,3,5,7,11],drums:{k:gs,s:"....8.......8..4",h:"7.457.457.457.45",p:"..5...5...5...5.",od:{s:"....9..5....9.55"}},snare:"snare",perc:"rim",bassVoice:"upright",bass:[0,null,null,null,7,null,null,null,3,null,null,null,7,null,null,null,0,null,null,null,7,null,null,6,5,null,null,null,7,null,10,null],hookVoice:"brass",hooks:{A:[7,null,null,6,7,null,3,null,null,null,0,null,2,3,null,null,5,null,null,4,5,null,2,null,null,null,-1,null,0,null,null,null],B:[12,null,11,12,null,null,7,null,8,null,7,8,null,null,3,null,5,null,3,5,null,null,2,null,3,null,2,-1,0,null,null,null]},chords:[[0,"m"],[5,"m"],[-5,"7"],[0,"m"]],compVoice:"organ",comp:"..7...7...7..57.",arpVoice:"organ",arp:[3,2,1,2],arpMin:.6},caldera:{name:"MOLTEN THRONE",key:28,bpm:160,lead:1.9,gain:.72,scale:[0,3,5,7,10],drums:{k:"9.7.9.779.7.9.77",s:An,h:"8...8...8...8...",o:"....3.......3...",od:{k:"9797979797979797"}},snare:"snare",bassVoice:"pick",bass:[0,null,0,0,null,0,null,0,0,null,0,null,0,0,null,0,0,null,0,0,null,0,null,0,0,null,0,null,3,null,1,null],hookVoice:"guitar",hooks:{A:[12,null,null,null,15,null,14,null,12,null,null,null,7,null,null,null,8,null,null,null,10,null,8,null,7,null,null,null,3,null,1,null],B:[0,7,12,7,15,7,12,7,0,7,12,7,14,7,12,7,1,8,13,8,15,8,13,8,3,10,15,10,17,15,14,10]},chords:[[0,"5"],[0,"5"],[-4,"5"],[1,"5"]],compVoice:"chug",comp:"9.69.6.69.6.96.6",arpVoice:null},canopy:{name:"ROOTS OF THE SUN",key:33,bpm:126,lead:1.6,gain:1,scale:[0,3,5,7,10],drums:{k:gs,s:"............7...",h:"4564456445644564",p:"8..6..7...6.7.5.",o:"..5...5...5...5.",od:{s:An}},snare:"clap",perc:"tom",perc2:["rim","7..7...7..7.7..."],bassVoice:"round",bass:[0,null,null,0,null,null,0,null,null,null,7,null,null,10,null,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,3,null,null],hookVoice:"marimba",hooks:{A:[12,null,null,10,null,7,null,null,10,null,12,null,null,7,null,null,12,null,null,10,null,14,null,null,12,null,10,null,7,null,5,null],B:[0,null,7,null,12,7,null,10,null,7,null,5,7,null,3,null,0,null,7,null,12,7,null,15,null,14,null,12,10,null,7,null]},chords:[[0,"m"],[0,"m"],[5,"M"],[3,"M"]],pad:.7,arpVoice:"marimba",arp:[0,2,1,3,2]},cloud:{name:"SKY HIGH DRIFT",key:33,bpm:156,lead:2.2,gain:.95,scale:[0,3,5,7,10],drums:{k:gs,s:An,h:"..7...7...7...7.",o:"..5...5...5...5.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,10,12],hookVoice:"supersaw",hooks:{A:[12,null,12,null,14,null,15,null,null,null,14,null,12,null,10,null,12,null,null,null,7,null,null,null,10,null,12,null,14,null,15,null],B:[19,null,17,null,15,null,14,null,15,null,17,null,19,null,null,null,22,null,19,null,17,null,15,null,14,null,12,null,14,null,null,null]},chords:[[0,"m"],[-4,"M"],[-2,"M"],[3,"M"]],pad:.8,arpVoice:"pluck",arp:[0,1,2,3,2,1,2,3]},lunar:{name:"LOW ORBIT BOOGIE",key:29,bpm:118,lead:1.9,gain:1,scale:[0,3,5,7,10],drums:{k:gs,s:An,h:"5.7.5.7.5.7.5.7.",o:"..8...8...8...8.",p:"...5.....5..5...",od:{k:"9...9...9...9.9."}},snare:"clap",perc:"rim",bassVoice:"round",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,10,0,null,12,null,0,null,12,null,3,null,15,null,5,null,17,null],hookVoice:"keys",hooks:{A:[12,null,null,10,12,null,15,null,null,null,12,null,10,null,7,null,10,null,null,7,null,5,null,3,null,null,5,null,7,null,null,null],B:[15,null,15,null,17,null,15,null,12,null,null,null,10,null,12,null,15,null,15,null,19,null,17,null,15,null,12,null,10,null,null,null]},chords:[[0,"m9"],[5,"M9"],[3,"M9"],[-2,"M"]],compVoice:"stab",comp:"..7..7....7..7..",arpVoice:"soft",arp:[0,2,1,3],arpMin:.3},sakura:{name:"PETAL FREEWAY",key:34,bpm:112,lead:1.8,gain:1,scale:[0,2,4,7,9],drums:{k:"9.....7.9.......",s:An,h:"6.5.6.5.6.5.6.56",o:"..............6.",od:{k:"9.....7.9.7....."}},snare:"snare",bassVoice:"round",bass:[0,null,null,0,null,null,7,null,12,null,null,7,null,null,5,null,0,null,null,0,null,null,7,null,9,null,null,7,null,5,4,null],hookVoice:"keys",hooks:{A:[16,null,null,14,null,null,12,null,14,null,16,null,19,null,null,null,21,null,null,19,null,null,16,null,14,null,12,null,14,null,null,null],B:[12,null,14,null,16,null,null,19,null,null,16,null,14,null,12,null,9,null,12,null,14,null,null,16,null,null,14,null,12,null,null,null]},chords:[[0,"M9"],[-3,"m9"],[5,"M9"],[7,"7"]],pad:.9,arpVoice:"pluck",arp:[0,2,1,3,2,1],arpMin:.25},rust:{name:"IRON LUNG",key:28,bpm:136,push:.3,lead:1.5,gain:.9,scale:[0,1,3,7,10],drums:{k:"9.....9.9.....7.",s:"....9..5....9...",h:"7.5.7.5.7.5.7.57",p:"...6.......6..6.",od:{k:"9..9..9.9..9..7.",s:"....9..5.5..9.55"}},snare:"snare",perc:"tom",bassVoice:"reese",bassLen:3,bass:[0,null,null,0,null,null,0,null,null,null,1,null,null,null,3,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,null,-5,null],hookVoice:"stab",hooks:{A:[12,null,null,12,null,null,13,null,null,null,12,null,10,null,null,null,7,null,null,7,null,null,8,null,null,null,7,null,3,null,null,null],B:[0,null,12,null,0,null,13,null,0,null,15,null,13,null,12,null,0,null,12,null,0,null,10,null,0,null,8,null,7,null,3,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[-2,"5"]],compVoice:"chug",comp:"9..9..9...9..9..",arpVoice:null},hexcore:{name:"REACTOR HYMN",key:28,bpm:140,lead:1.35,gain:1,scale:[0,3,5,7,10],drums:{k:gs,s:"....6.......6...",h:"4.4.4.4.4.4.4.44",o:"..9...9...9...9.",p:"...5..5....5..5."},snare:"clap",perc:"rim",bassVoice:"rumble",bass:[null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,1,0],hookVoice:"acid",hooks:{A:[0,null,0,12,null,0,3,null,0,0,null,12,0,null,1,null,0,null,0,12,null,0,3,null,0,7,null,12,10,null,1,null],B:[12,0,null,0,15,null,0,12,null,0,0,null,13,null,0,null,12,0,null,0,15,null,0,18,null,12,0,null,13,null,1,0]},chords:[[0,"m"],[0,"m"],[1,"M"],[0,"m"]],pad:.5,arpVoice:null,compVoice:"stab",comp:"...6..6.....6..."}};var F=null,pl={meridian:{name:"DEAD STAR DRIFT",key:30,bpm:144,riffs:{A:[0,F,F,0,F,F,3,F,0,F,-2,F,0,F,F,7,0,F,F,0,F,F,5,F,3,F,2,F,-2,F,F,F],B:[7,F,7,F,F,5,F,3,F,F,5,F,3,F,2,F,0,F,0,F,F,3,F,2,F,F,-2,F,0,F,F,F],C:[12,F,F,10,F,F,7,F,8,F,7,F,5,F,3,F,5,F,F,3,F,F,2,F,3,F,2,F,0,F,-2,F]},chords:{A:[0,0,-4,-2],B:[0,3,-4,-2],C:[-4,-2,0,0]}},prism:{name:"AURORA SLIP",key:33,bpm:140,riffs:{A:[7,F,F,3,F,F,5,F,F,7,F,F,10,F,7,F,5,F,F,3,F,F,0,F,F,2,F,F,3,F,F,F],B:[0,F,F,7,F,F,12,F,F,10,F,F,7,F,5,F,3,F,F,7,F,F,10,F,F,7,F,F,5,F,2,F],C:[15,F,14,F,12,F,F,7,F,F,10,F,12,F,F,F,14,F,12,F,10,F,F,5,F,F,7,F,3,F,F,F]},chords:{A:[0,-4,3,-2],B:[-4,-2,0,3],C:[5,0,-4,-2]}},blackline:{name:"ZERO LIGHT",key:29,bpm:152,riffs:{A:[0,F,F,F,0,F,0,F,F,F,6,F,5,F,F,F,0,F,F,F,0,F,0,F,F,F,3,F,-1,F,F,F],B:[12,F,0,F,11,F,0,F,7,F,0,F,6,F,5,F,12,F,0,F,11,F,0,F,7,F,0,F,3,F,2,F],C:[0,3,F,0,F,5,F,0,F,6,F,5,F,3,F,F,0,3,F,0,F,7,F,0,F,6,F,5,F,3,2,F]},chords:{A:[0,0,0,-1],B:[0,0,-4,-5],C:[5,5,0,-1]}},...kd},zd=[0,3,5,7,10],ux={m:[0,3,7,12],M:[0,4,7,12],5:[0,7,12,19],7:[0,4,7,10],m9:[0,3,10,14],M9:[0,4,11,14]},Hd=Object.fromEntries(Object.entries(pl).map(([s,t])=>[s,t.name])),dx="AABACCBADUCCBACA",fx="AABACCBADUBBCCAB",vs=4,px={A:"x...x...x...x...",B:"x...x..x..x.x...",C:"x..x..x...x.x..x"},mx=(s,t)=>s.map(e=>{if(e===null)return null;let i=Math.floor(e/12),n=(e%12+12)%12,r=t.findIndex(a=>a>=n);return r<0&&(r=t.length),r+1<t.length?i*12+t[r+1]:(i+1)*12+t[(r+1)%t.length]}),gx={A:[0,3,6,10,14],B:[0,2,6,8,11,14],C:[0,3,6,8,10,13]},ml=class{constructor(t,e,i,n){Object.assign(this,{ctx:t,S:e,intensity:0,od:0,style:"menu",on:!1,beats:[],step:0,nextT:0,tempo:144,speed:0}),this.song=pl.meridian;let r=(d,f)=>{let p=t.createGain();return p.gain.value=d,p.connect(f),p};this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=900,this.filter.Q.value=.6,this.out=r(1,i),this.trim=r(1,this.out),this.filter.connect(this.trim),this.duck=r(1,this.filter),this.L={drums:r(.9,this.filter),perc:r(0,this.filter),bass:r(.6,this.duck),bell:r(0,this.duck),pad:r(.2,this.duck),arp:r(0,this.duck),lead:r(0,this.duck)},this.rev=r(.5,n);for(let d of["bell","pad","lead","arp"])this.L[d].connect(this.rev);this.clap=r(.22,n),this.L.perc.connect(this.clap),this.sub=t.createOscillator(),this.sub.type="sine",this.sub.frequency.value=46,this.saw=t.createOscillator(),this.saw.type="sawtooth",this.saw.frequency.value=46;let a=r(.22,this.bassEnv=r(0,this.drive=ch(t,3.4)));this.sub.connect(this.bassEnv),this.saw.connect(a),this.bassLP=t.createBiquadFilter(),this.bassLP.type="lowpass",this.bassLP.frequency.value=420,this.drive.connect(this.bassLP),this.bassLP.connect(this.L.bass),this.sub.start(),this.saw.start();let o=ch(t,7),l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=3600,this.amp=t.createGain(),this.amp.connect(o),o.connect(l),l.connect(r(.3,this.L.bell));let c=new Float32Array(24),h=new Float32Array(24);for(let d=1;d<24;d++)c[d]=2/(d*Math.PI)*Math.sin(d*Math.PI*.25);this.thin=t.createPeriodicWave(h,c);let u=new Float32Array(9);for(let[d,f]of[[1,1],[2,.7],[3,.45],[4,.35],[6,.2],[8,.16]])u[d]=f;this.organ=t.createPeriodicWave(new Float32Array(9),u)}setSong(t){this.song=pl[t]||pl.meridian}secOf(t,e){return this.boss?Math.floor(t/vs)%2?"B":"C":e[Math.floor(t/vs)%e.length]}hookC(t){return t._c||=[...mx(t.hooks.A.slice(0,16),t.scale||zd),...t.hooks.B.slice(16)]}get key(){return this.song.key}get scale(){return this.song.scale||zd}travel(t){let e=this.ctx.currentTime;this.setSong(t),this.step=0,this.nextT=e+.06,this.beats.length=0,this.arrived=!0,this.bassEnv.gain.cancelScheduledValues(e),this.bassEnv.gain.setTargetAtTime(0,e,.02)}start(t,{restart:e=!0}={}){let i=this.ctx.currentTime;this.style=t,(e||!this.on)&&(this.step=0,this.nextT=i+.04,this.beats.length=0,this.arrived=!1),this.on=!0,this.out.gain.cancelScheduledValues(i),this.out.gain.setTargetAtTime(1,i,.02),this.mix(.05)}stop(t=.5){let e=this.ctx.currentTime;this.on=!1,this.filter.frequency.cancelScheduledValues(e),this.filter.frequency.setTargetAtTime(90,e,t*.35),this.out.gain.setTargetAtTime(0,e+t*.5,t*.3),this.bassEnv.gain.cancelScheduledValues(e),this.bassEnv.gain.setTargetAtTime(0,e,.08),this.sub.frequency.setTargetAtTime(20,e,.2)}muffle(t){this.muffled=t,this.mix(.08)}set(t,e,i){this.intensity=t,this.od=e,this.speed=i}mix(t=.25){let e=this.ctx.currentTime,i=this.intensity,n=this.od,r=this.L,a=(h,u)=>h.gain.setTargetAtTime(u,e,t),o=this.style,l=(h,u)=>Math.min(1,Math.max(0,(i-h)/(u-h))),c=18e3;o==="menu"?(a(r.drums,.45),a(r.perc,.5),a(r.bass,.22),a(r.bell,.42),a(r.pad,.3),a(r.arp,.1),a(r.lead,0),c=2100):o==="zen"?(a(r.drums,.4),a(r.perc,.26),a(r.bass,.2),a(r.bell,.16),a(r.pad,.75),a(r.arp,.62),a(r.lead,n*.22),c=3800+n*9e3):this.song.drums?(a(r.drums,.62),a(r.perc,.72+.2*l(0,.5)),a(r.bass,.34+n*.04),a(r.bell,.6+.1*l(0,.5)),a(r.pad,.34+.12*l(.2,.8)),a(r.arp,.3+.3*l(.1,.6)),a(r.lead,.25*l(.5,1)+n*.4),c=11e3+7e3*Math.max(l(0,.4),n)):(a(r.drums,.58+.1*l(0,.4)),a(r.perc,.55+.55*l(.03,.4)+n*.1),a(r.bass,.25+.08*l(.1,.8)+n*.04),a(r.bell,.46+.3*l(0,.35)),a(r.pad,.16+.34*l(.25,.8)+n*.14),a(r.arp,.5*l(.25,.6)+n*.16),a(r.lead,.42*l(.65,1)+n*.5),c=5200+12e3*Math.max(l(0,.3),n)),this.trim.gain.setTargetAtTime(this.song.gain||1,e,.03),this.muffled&&(c=420),a(this.rev,this.muffled?.04:.5),a(this.clap,this.muffled?.02:.22),this.filter.frequency.setTargetAtTime(c,e,t),this.bassLP.frequency.setTargetAtTime(380+500*i+900*n,e,t)}tick(t=.14){if(!this.on)return;let e=this.ctx.currentTime;for(this.nextT<e-.3&&(this.nextT=e+.02),e-(this.lastMix||0)>.1&&(this.lastMix=e,this.mix());this.nextT<e+t;)this.tempo=this.style==="zen"?this.song.drums?this.song.bpm*.86:118:this.song.bpm+(this.style==="menu"?-8:(this.speed*20+this.od*5)*(this.song.push??1)+(this.boss?6:0)),this.song.drums?this.playGenre(this.step,this.nextT):this.play(this.step,this.nextT),this.step++,this.nextT+=15/this.tempo}one(t,e,i,n,{rate:r=1,pan:a=0}={}){let o=this.ctx.createBufferSource(),l=this.ctx.createGain();if(o.buffer=t,o.playbackRate.value=r,l.gain.value=i,o.connect(l),a){let c=this.ctx.createStereoPanner();c.pan.value=a,l.connect(c),c.connect(n)}else l.connect(n);o.start(e)}tone(t,e,i,n,r,a,{cut:o=3e3,q:l=1,det:c=0,att:h=.004,sweep:u=1}={}){let d=this.ctx,f=d.createOscillator(),p=d.createGain(),x=d.createBiquadFilter();typeof t=="string"?f.type=t:f.setPeriodicWave(t),f.frequency.value=Wn(e),f.detune.value=c,x.type="lowpass",x.Q.value=l,x.frequency.setValueAtTime(o*u,i),x.frequency.exponentialRampToValueAtTime(Math.max(80,o),i+n*.6),p.gain.setValueAtTime(0,i),p.gain.linearRampToValueAtTime(r,i+h),p.gain.setTargetAtTime(0,i+n*.55,n*.2),f.connect(x),x.connect(p),p.connect(a),f.start(i),f.stop(i+n*1.6)}play(t,e){let{S:i,L:n,song:r}=this,a=this.intensity,o=this.od>.5||this.boss,l=this.style==="menu",c=this.style==="zen",h=t%16,u=Math.floor(t/16),d=l||c?"A":this.secOf(u,dx),f=u%vs,p=15/this.tempo,x=d==="D",m=d==="U",g=x||m?"A":d;if(m){this.build(t,e,f,h,p);return}let _=r.riffs[g],E=r.chords[g][u%4],M=r.key,T=f===vs-1&&h>=8&&!l&&!c&&!o&&!x,w=u%4===3;if(x||c?h%8===0:o?h%4===0||h===14&&u%2:px[g][h]==="x"&&!T){this.one(c||l||x?i.softkick:i.kick,e,c?.8:.95,n.drums);let R=this.duck.gain;R.cancelScheduledValues(e),R.setValueAtTime(c?.75:.34,e),R.linearRampToValueAtTime(1,e+p*3.1),this.beats.push(e)}f===0&&h===0&&(u>0||this.arrived)&&!c&&this.one(i.crash,e,l?.15:.34,n.drums),(h===4||h===12)&&!x&&this.one(i.clap,e,c?.3:.85,n.perc),T&&this.one(i.snare,e,.3+(h-8)*.07,n.perc,{rate:1+(h-8)*.035}),u%8===7&&h===0&&!l&&!c&&this.one(i.riser,e,.2,n.drums,{rate:1.1*this.tempo/240});let S=h%2?p*.08:0;if((x?h%2===0:h%2===0||a>.25&&(h*7+u)%5<2||o)&&this.one(i.hat,e+S,(h%4===2?.34:.18)*(.85+Math.random()*.3),n.perc,{pan:h%4===1?-.3:.18,rate:.96+Math.random()*.08}),h%4===2&&(a>.15||l)&&this.one(i.openhat,e,c?.08:.22,n.perc,{rate:1.05}),a>.5&&w&&h>=12&&this.one(i.hat,e+p/2,.2,n.perc,{rate:1.1,pan:.35}),!T&&(c||x?h===0||h===10&&!x:gx[g].includes(h)||o&&h%4===2)){let R=h===14&&u%2?12:h===10&&a>.3&&u%4===1?7:0,I=M+E+R,N=Wn(I),V=this.bassEnv.gain,C=p*(c?7:2.6);for(let G of[this.sub,this.saw])G.frequency.cancelScheduledValues(e),G.frequency.setTargetAtTime(N,e,h===0?.004:.018);V.cancelScheduledValues(e),V.setTargetAtTime(c?.5:.92,e,.004),V.setTargetAtTime(0,e+C*.6,C*.3)}let L=_[t%32];if(L!==F&&!(l&&u%4===3&&h>8)){let R=2**((M+24+L+12-73)/12);if(n.bell.gain.value>.01&&(this.one(i.bell,e,.62,n.bell,{rate:R,pan:-.06}),this.one(i.bell,e+p*3,.13,n.bell,{rate:R,pan:.5}),a>.45&&f>=vs/2&&this.one(i.bell,e,.2,n.bell,{rate:R*2,pan:.2})),o||a>.7&&!c)for(let I of[-13,0,12])this.tone("sawtooth",M+36+L,e,p*2.4,.15,n.lead,{det:I,cut:2600+a*2500,sweep:2.2,q:3})}if(h===0){let R=[0,5,-5].includes(E)?3:4,I=p*15;for(let[N,V]of[0,R,7,12].entries())for(let C of[-9,8])this.tone("sawtooth",M+24+E+V,e,I,x?.19:.085,n.pad,{det:C+N,cut:c?1300:900+a*900,att:I*.2,q:1.5})}if(a>.28||c||o||l){let R=[0,5,-5].includes(E)?3:4,I=[0,7,12,R+12,7,12,R,19][(t*3+u%2*2)%8];(c?h%2===0:(h*5+u)%8!==3)&&this.tone(c?"triangle":"square",M+36+E+I+(c?12:0),e+S,p*(c?3:1.2),c?.34:.13,n.arp,{cut:900+2600*a+(c?900:0),sweep:2,q:4})}}voice(t,e,i,n,r,a){let o=15/this.tempo,l=n*o,c=this.intensity,h=(u,d,f)=>this.one(this.S[u],i,r*f,a,{rate:2**((e-d)/12)});switch(t){case"supersaw":for(let u of[-16,-6,7,15])this.tone("sawtooth",e,i,l*1.1,r*.2,a,{det:u,cut:2600+c*3500,sweep:1.5,q:.8,att:.01});break;case"pluck":this.tone("sawtooth",e,i,o*1.5,r*.42,a,{cut:700+c*900,sweep:4.5,q:3});break;case"soft":this.tone("triangle",e,i,o*3,r*.5,a,{cut:2600});break;case"keys":this.tone("sine",e,i,o*5,r*.62,a,{cut:6e3}),this.tone("triangle",e+12,i,o*2,r*.2,a,{cut:5e3}),this.tone("sine",e+24,i,o,r*.12,a,{cut:9e3});break;case"chip":this.tone(this.thin,e,i,Math.min(l,o*1.5),r*.5,a,{cut:9e3,q:.3,att:.001});break;case"brass":for(let u of[-8,7])this.tone("sawtooth",e,i,l*.9,r*.36,a,{det:u,cut:1900,sweep:.5,q:1.4,att:.022});this.tone("square",e,i,l*.8,r*.1,a,{cut:1400,att:.02});break;case"organ":this.tone(this.organ,e,i,Math.min(l,o*2),r*.34,a,{cut:4200,q:.4});break;case"stab":for(let u of[-10,9])this.tone("sawtooth",e,i,o*1.4,r*.24,a,{det:u,cut:900,sweep:3,q:3});break;case"acid":this.tone("sawtooth",e,i,o*1.7,r*.42,a,{cut:260+c*700+420*(1+Math.sin(this.step*.11)),sweep:4.2,q:13});break;case"guitar":for(let u of[-5,4])this.tone("sawtooth",e,i,l*1.2,r*.5,this.amp,{det:u,cut:5200,q:.5});break;case"chug":h("chug",40,.5);break;case"oud":h("oud",57,.75);break;case"marimba":h("marimba",69,.85);break}}bassNote(t,e,i,n,r){let a=15/this.tempo,o=this.L.bass,l=n*a;if(t==="808"){let c=Wn(e),h=this.bassEnv.gain;for(let u of[this.sub,this.saw])u.frequency.cancelScheduledValues(i),u.frequency.setTargetAtTime(c,i,.012);h.cancelScheduledValues(i),h.setTargetAtTime(r,i,.004),h.setTargetAtTime(0,i+a*2.4,a*1.4);return}if(t==="saw")this.tone("sawtooth",e,i,a*1.1,r*.95,o,{cut:420+this.intensity*500,sweep:3,q:2}),this.tone("sine",e,i,a*1.2,r*.8,o);else if(t==="reese"){for(let c of[-18,17])this.tone("sawtooth",e+12,i,l,r*.5,o,{det:c,cut:360+this.intensity*300,q:1});this.tone("sine",e,i,l,r*1.1,o)}else t==="pulse"?this.tone("triangle",e,i,a*1.6,r*1.5,o,{cut:5e3}):t==="upright"?(this.tone("triangle",e,i,a*3.2,r*1.3,o,{cut:700,sweep:2.5}),this.tone("sine",e,i,a*3,r*.8,o)):t==="pick"?(this.tone("sawtooth",e,i,a*1.1,r*.9,o,{cut:900,sweep:2}),this.tone("sine",e,i,a*1.2,r*.6,o)):t==="round"?(this.tone("sine",e,i,a*2.6,r*1.5,o,{cut:900}),this.tone("triangle",e+12,i,a*1.2,r*.35,o,{cut:800})):t==="rumble"&&(this.tone("sine",e,i,a,r*1.2,o,{cut:300}),this.tone("sawtooth",e,i,a*.9,r*.4,o,{cut:240,q:2}))}playGenre(t,e){let{S:i,L:n,song:r}=this,a=this.intensity,o=this.od>.5||this.boss,l=this.style==="menu",c=this.style==="zen",h=t%16,u=Math.floor(t/16),d=15/this.tempo,f=e+(h%2?d*(r.swing||0):0),p=r.key,x=l||c?"A":this.secOf(u,fx),m=x==="D";if(x==="U"){this.build(t,e,u%vs,h,d,r);return}let g=o&&r.drums.od?{...r.drums,...r.drums.od}:r.drums,_=C=>C&&C[h]!=="."?+C[h]/9:0,E=(C,G)=>{let W=1;for(;W<8&&C[(G+W)%32]===null;)W++;return W},M=u%4===3&&h>=12&&!l&&!c,T=m?0:_(g.k);if(T&&!(c&&h%8)&&(this.one(c||l?i.softkick:i.kick,f,.95*T,n.drums),h%4===0&&this.beats.push(f),T>.8)){let C=this.duck.gain;C.cancelScheduledValues(f),C.setValueAtTime(c?.8:.45,f),C.linearRampToValueAtTime(1,f+d*2.8)}h===0&&u%8===0&&(u||this.arrived)&&!c&&this.one(i.crash,f,l?.12:.32,n.drums);let w=m?0:_(g.s);M&&!m&&(w=Math.max(w,.4+(h-12)*.12)),w&&this.one(i[r.snare],f,w*(c?.35:.85),n.perc),(w=_(g.h)*(m?h%4===2?.7:0:1))&&this.one(i[r.hat||"hat"],f,w*.42*(.88+Math.random()*.24),n.perc,{pan:h%4===1?-.3:.2,rate:.96+Math.random()*.08}),(w=_(g.o))&&!m&&this.one(i.openhat,f,w*.3,n.perc,{rate:1.05}),(w=_(g.p))&&r.perc&&!m&&this.one(i[r.perc],f,w*.62,n.perc,{rate:[1,1.34,.89,1.12][(h*5+u)%4],pan:Math.sin(h*2.1)*.5}),r.perc2&&!m&&(w=_(r.perc2[1]))&&this.one(i[r.perc2[0]],f,w*.36,n.perc,{pan:.35});let[v,S]=r.chords[x==="C"?(u+2)%4:u%4],L=ux[S],R=t%32,I=x==="B"?r.hooks.B:x==="C"?this.hookC(r):r.hooks.A,N=m?h===0?0:null:r.bass[R];if(N!==null&&!(c&&h%4)&&this.bassNote(r.bassVoice,p+v+N,f,r.bassLen||E(r.bass,R),.6),h===0&&(r.pad||c||m))for(let[C,G]of L.entries())for(let W of[-9,8])this.tone("sawtooth",p+24+v+G,f,d*15,.14*(r.pad||.8)*(m?1.6:1),n.pad,{det:W+C,cut:1e3+a*1200,att:d*2.5,q:.9});if(r.comp&&!m&&(w=_(r.comp))&&!(c&&h%4))if(r.compVoice==="chug")this.voice("chug",p+12+v,f,1,w*(l?.5:1),n.pad);else for(let C of L.slice(0,3))this.voice(r.compVoice,p+24+v+C,f,1,w*.62,n.pad);let V=I[R];if(V!==null){let C=p+24+V+(r.key<33?12:0)+(m?12:0),G=E(I,R);if(m){this.voice("soft",C,f,G,.5*r.lead,n.bell),this.voice("soft",C,f+d*6,G,.16*r.lead,n.bell);return}if(this.voice(r.hookVoice,C,f,G,.62*r.lead,n.bell),r.hookVoice!=="guitar"&&this.voice(r.hookVoice,C,f+d*3,Math.min(G,2),.13*r.lead,n.bell),o||a>.7)for(let W of[-12,11])this.tone("sawtooth",C+12,f,d*Math.min(G,3),.11,n.lead,{det:W,cut:2600+a*2500,sweep:2,q:2})}if(r.arpVoice&&(a>(r.arpMin??.08)||c||l)&&!(c&&h%2)){let C=L[r.arp[t%r.arp.length]];this.voice(r.arpVoice,p+36+v+C,f,1,h%4===0?.85:.62,n.arp)}}build(t,e,i,n,r,a=null){let{S:o,L:l}=this,c=this.song.key,h=a?a.chords[0][0]:this.song.chords.A[0];if(i===vs-1&&n>=14)return;i===0&&n===0&&this.one(o.riser,e,.3,l.drums,{rate:.95*this.tempo/240}),n%(i<2?4:2)===0&&(this.one(o.kick,e,.8,l.drums),this.beats.push(e));let u=[4,2,1,1][i],d=i*16+n;if(n%u===0&&this.one(o[a?.snare||"snare"],e,.22+d/64*.6,l.perc,{rate:1+d/64*.25}),n%2===0&&this.tone("sawtooth",c+12+h,e,r*1.2,.2+i*.05,l.bass,{cut:300+d*30,q:3}),n===0)for(let f of[0,7,12])this.tone("sawtooth",c+24+h+f,e,r*15,.06,l.pad,{cut:600+i*900,att:r*6,q:2})}pulse(){let t=this.ctx.currentTime;for(;this.beats.length>1&&this.beats[1]<=t;)this.beats.shift();let e=this.beats[0];return e!==void 0&&e<=t?Math.exp(-(t-e)*7.5):0}};var xs=s=>1+(Math.random()*2-1)*s,Gd={whoosh:["chipnoise",1.6,.55],glass:["chiphat",.8,.8],crunch:["chipnoise",.7,.9],riser:["chipnoise",2.2,.35],crash:["chipnoise",.5,.5],bell:["chiphat",1.4,.7]},Wr=class{constructor(t=null){this.vol={master:.8,music:.75,sfx:.85},t&&this.build(t)}init(){if(!this.ctx)try{this.build(new AudioContext({latencyHint:"interactive"}))}catch{return}this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume()}get ready(){return!!this.ctx}build(t){this.ctx=t,this.S=Fd(t);let e=(a,o)=>{let l=t.createGain();return l.gain.value=a,l.connect(o),l},i=t.createDynamicsCompressor();i.threshold.value=-8,i.ratio.value=12,i.knee.value=6,i.attack.value=.002,i.release.value=.14,i.connect(t.destination),this.master=e(this.vol.master,i),this.musicBus=e(1,this.master),this.sfxBus=e(1,this.master);let n=t.createConvolver();n.buffer=Bd(t),n.connect(e(.5,this.master)),this.send=n,this.musicSend=e(1,n),this.sfxSend=e(.35,n),this.sfxBus.connect(this.sfxSend),this.music=new ml(t,this.S,this.musicBus,this.musicSend),this.eng=e(0,this.sfxBus),this.engF=t.createBiquadFilter(),this.engF.type="lowpass",this.engF.frequency.value=240,this.engF.connect(this.eng),this.engO=[0,7].map(a=>{let o=t.createOscillator();return o.type="sawtooth",o.detune.value=a*2,o.frequency.value=48,o.connect(this.engF),o.start(),o}),this.wind=e(0,this.sfxBus),this.windF=t.createBiquadFilter(),this.windF.type="bandpass",this.windF.Q.value=.7,this.windF.frequency.value=700,this.windF.connect(this.wind);let r=t.createBufferSource();r.buffer=this.S.noise,r.loop=!0,r.connect(this.windF),r.start(),this.last={},this.setVolumes(this.vol)}setVolumes(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master**1.5,e,.03);for(let i of[this.musicBus,this.musicSend])i.gain.setTargetAtTime(this.vol.music**1.5*.8,e,.03);this.sfxBus.gain.setTargetAtTime(this.vol.sfx**1.5,e,.03)}suspend(t){this.paused=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}hit(t,e,{rate:i=1,pan:n=0,when:r=0,cut:a=0}={}){if(!this.ctx)return;let o=this.ctx,l=o.createBufferSource(),c=o.createGain(),h=o.createStereoPanner();if(this.retro&&Gd[t]){let[u,d,f]=Gd[t];t=u,i*=d,e*=f}if(l.buffer=this.S[t],l.playbackRate.value=i,c.gain.value=e,h.pan.value=n,a){let u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=a,l.connect(u),u.connect(c)}else l.connect(c);c.connect(h),h.connect(this.sfxBus),l.start(o.currentTime+r)}note(t,e,i,{type:n="sine",when:r=0,pan:a=0,to:o=null,det:l=0}={}){if(!this.ctx)return;e*=2,this.retro&&(n=n==="sawtooth"?"square":n==="sine"?"triangle":n,l=0,n==="square"&&(e*=.45));let c=this.ctx,h=c.currentTime+r,u=c.createOscillator(),d=c.createGain(),f=c.createStereoPanner();if(u.type=n,u.detune.value=l,u.frequency.setValueAtTime(Wn(t),h),o!==null&&this.retro){let p=Math.max(2,Math.round(i*30));for(let x=1;x<=p;x++)u.frequency.setValueAtTime(Wn(t+(o-t)*x/p),h+i*x/p)}else o!==null&&u.frequency.exponentialRampToValueAtTime(Wn(o),h+i);d.gain.setValueAtTime(0,h),d.gain.linearRampToValueAtTime(e,h+.004),d.gain.exponentialRampToValueAtTime(6e-4,h+i),f.pan.value=a,u.connect(d),d.connect(f),f.connect(this.sfxBus),u.start(h),u.stop(h+i+.02)}limit(t,e){let i=performance.now();return i-(this.last[t]||0)<e?!0:(this.last[t]=i,!1)}get penta(){return this.music?.scale||[0,3,5,7,10]}get root(){return(this.music?.key||30)+48}duckMusic(t,e,i=.25){let n=this.music.out.gain,r=this.ctx.currentTime;n.cancelScheduledValues(r),n.setTargetAtTime(t,r,.015),n.setTargetAtTime(1,r+e,i)}orb(t,e,i){if(e){[0,7,12,19,24].forEach((o,l)=>this.note(this.root+o,.15,.5,{type:"triangle",when:l*.045,pan:i*.5})),this.hit("glass",.16,{rate:1.3});return}if(this.limit("orb",34))return;let n=t-1,r=n<15?n:10+[0,2,1,3,4,2][n%6],a=this.penta[r%5]+12*Math.floor(r/5);this.note(this.root+a,.2,.22,{pan:i}),this.note(this.root+a+12,.07,.11,{type:"triangle",pan:i}),this.note(this.root+a+24,.02,.05,{type:"square",pan:i})}near(t,e){this.hit("whoosh",.62,{rate:1.15*xs(.08)+t*.05,pan:e*.75}),this.note(this.root+12+this.penta[Math.min(4,t-1)],.13,.28,{type:"triangle",when:.03,pan:e*.3}),this.note(this.root+(t>1?24:19)+(t>1?this.penta[Math.min(4,t-1)]:0),.09,.32,{type:"triangle",when:.085,pan:e*.3})}mult(t,e){if(!t){this.note(this.root-5,.1,.3,{type:"triangle",to:this.root-12});return}let i=this.penta;[0,i[1],i[3],i[4],12,12+i[1],12+i[3]].slice(0,2+Math.min(5,e-1)).forEach((r,a)=>{this.note(this.root+r,.1,.45,{type:"sawtooth",when:a*.035,det:-6}),this.note(this.root+r,.1,.45,{type:"triangle",when:a*.035})}),this.hit("clap",.25,{rate:1.2})}overdrive(t=0){this.hit("impact",1.15),this.hit("crash",.4,{rate:.8}),this.note(62,.24,1,{type:"sine",to:24});for(let[e,i]of[0,7,12,19,24].entries())for(let n of[-14,12])this.note(this.root-12+i,.075,1.1,{type:"sawtooth",det:n,when:e*.012,pan:n/20});this.hit("whoosh",.9,{rate:.5,when:.3}),this.hit("impact",.9,{rate:.7,when:.38}),this.note(this.root-24,.2,1.6,{type:"sawtooth",when:.38,to:this.root-12}),this.duckMusic(.12,.42,.05);for(let e=1;e<=t;e++)this.note(this.root+12+[0,7,12,19,24][e-1],.06,1.2,{type:e>3?"square":"triangle",when:.38+e*.06,pan:(e%2?-1:1)*.4});t>=5&&this.hit("riser",.5,{rate:1.4,when:.4})}blast(t){this.hit("impact",t?1.3:1,{rate:t?.55:.8}),this.hit("crash",t?.6:.35,{rate:.7}),this.hit("crunch",.7,{rate:.6,when:.05}),this.note(this.root-12,.18,.9,{type:"sawtooth",to:this.root-36})}power(t){let e={magnet:[0,4,7,12],double:[0,12,0,12,24],warp:[24,19,12,7,0],barrier:[0,7,12,19],charge:[0,5,7,12,17,19,24]}[t]||[0,12];e.forEach((i,n)=>this.note(this.root+12+i,.11,.35,{type:n%2?"square":"triangle",when:n*.045,pan:(n/e.length-.5)*.8})),this.hit("riser",.25,{rate:2.2}),this.hit("bell",.3,{rate:1.2})}bubble(){this.hit("glass",.9,{rate:.9}),this.hit("impact",.5,{rate:1.6}),[12,7,0].forEach((t,e)=>this.note(this.root+12+t,.1,.3,{type:"triangle",when:e*.05}))}powerEnd(){this.note(this.root+12,.06,.25,{type:"triangle",to:this.root})}odend(){this.note(this.root+12,.14,.6,{type:"sawtooth",to:this.root-24}),this.hit("whoosh",.5,{rate:.55})}ready_(){[0,7,12].forEach((t,e)=>this.note(this.root+12+t,.15,.4,{type:"square",when:e*.07})),this.hit("riser",.28,{rate:2})}smash(t,e){this.limit("smash",40)||(this.hit("crunch",.75,{rate:xs(.12),pan:e}),this.hit("glass",.4,{rate:xs(.2),pan:e}),this.note(this.root-24+this.penta[t%5],.22,.2,{type:"triangle"}))}warn(t,e){if(!this.limit("warn",110))if(t==="mover")this.note(this.root+18,.12,.07,{type:"square",pan:e}),this.note(this.root+24,.12,.07,{type:"square",pan:e,when:.09});else if(t==="popup")for(let i of[0,.07,.14])this.note(this.root-11,.15,.05,{type:"square",pan:e,when:i});else this.note(this.root,.1,.24,{type:"sawtooth",to:this.root+13,pan:e})}jump(){this.hit("whoosh",.24,{rate:1.9*xs(.06)}),this.note(this.root-12,.09,.16,{type:"triangle",to:this.root})}pad(){this.hit("whoosh",.5,{rate:1.6}),[0,7,12].forEach((t,e)=>this.note(this.root+12+t,.09,.14,{type:"square",when:e*.035}))}bossIn(){this.hit("impact",1);for(let t=0;t<4;t++)this.note(this.root+(t%2?6:0),.12,.3,{type:"square",when:t*.32,to:this.root+(t%2?0:6)});this.note(this.root-24,.2,1.4,{type:"sawtooth",to:this.root-12})}strike(){this.hit("crunch",.8,{rate:1.3}),this.hit("impact",.6,{rate:1.4}),this.note(this.root+24,.12,.25,{type:"square",to:this.root+12})}bossDown(){this.hit("impact",1.3,{rate:.6}),this.hit("crash",.7,{rate:.6}),this.hit("crunch",1,{rate:.5,when:.1}),this.best()}land(){this.hit("softkick",.35,{rate:1.5})}slide(){this.hit("whoosh",.34,{rate:.95*xs(.06),cut:2600})}lane(t){this.limit("lane",60)||this.hit("whoosh",.13,{rate:2.3*xs(.08),pan:t*.35})}scrape(t){this.hit("crunch",.3,{rate:1.7*xs(.1),pan:t})}collide(){this.hit("impact",.85,{rate:1.25}),this.hit("crunch",.85,{rate:.75}),this.hit("glass",.4,{rate:.7}),this.duckMusic(.2,.35,.3)}death(){this.hit("impact",1.3,{rate:.8}),this.hit("crunch",1,{rate:.5}),this.hit("glass",.6,{rate:.5,when:.05}),this.note(50,.2,1.4,{type:"sawtooth",to:22}),this.music.stop(.9)}ghost(){this.note(this.root-12,.07,.4,{type:"sine",to:this.root-17})}shield(){[0,5,12].forEach((t,e)=>this.note(this.root+t,.1,.4,{when:e*.06,type:"triangle"}))}perfect(){let t=this.penta;[12,12+t[1],12+t[3],24,24+t[1]].forEach((e,i)=>this.note(this.root+e,.1,.5,{type:"triangle",when:i*.05,pan:(i-2)*.25})),this.hit("crash",.14,{rate:1.5})}approach(){this.hit("riser",.5,{rate:1.15}),this.note(this.root-12,.05,.9,{type:"sawtooth",to:this.root+7})}portal(){this.hit("impact",.9),this.hit("whoosh",.8,{rate:.6}),this.hit("glass",.2,{rate:1.5}),this.note(80,.1,.5,{to:36})}sector(){this.hit("impact",.6,{rate:1.1}),this.hit("riser",.3,{rate:1.6}),[0,12,19].forEach(t=>this.note(this.root+t,.09,.9,{type:"sawtooth"}))}best(){[0,7,12,16,19,24,28,31].forEach((t,e)=>this.note(this.root+t,.11,.8,{type:"triangle",when:e*.06,pan:Math.sin(e)*.5})),this.hit("crash",.35)}tick(t){this.note(this.root+(t?12:24),.12,.12,{type:"square"})}unlock(){[0,4,7,12,16].forEach((t,e)=>this.note(this.root+12+t,.09,.6,{type:"triangle",when:e*.07}))}hover(){this.limit("hover",35)||this.note(this.root+12,.035,.05,{type:"triangle"})}click(){this.hit("bell",.16,{rate:1.5}),this.hit("softkick",.3,{rate:1.8})}back(){this.hit("bell",.12,{rate:1})}launch(){this.hit("impact",.8),this.hit("whoosh",.7,{rate:.7}),this.hit("crash",.3)}update({running:t,speed:e,od:i,intensity:n}){if(!this.ctx)return;this.music.set(n,i,e),this.music.tick();let r=this.ctx.currentTime,a=t?1:0;this.eng.gain.setTargetAtTime(a*(.05+i*.03),r,.1),this.engF.frequency.setTargetAtTime(170+e*340+i*600,r,.1);for(let o of this.engO)o.frequency.setTargetAtTime(40+e*42+i*26,r,.1);this.wind.gain.setTargetAtTime(a*(.012+e*.05+i*.05),r,.12),this.windF.frequency.setTargetAtTime(500+e*1500+i*1400,r,.12)}};var Ht=s=>Math.floor(s).toLocaleString("en-US"),Vd=20,vx=s=>{let t=(180+s*9+.9)*Math.PI/180,e=t+7.2*Math.PI/180,i=n=>`${(60+50*Math.cos(n)).toFixed(2)} ${(60+50*Math.sin(n)).toFixed(2)}`;return`<path d="M${i(t)}A50 50 0 0 1 ${i(e)}"/>`},xx={magnet:"MAGNET",double:"x2 SCORE",warp:"WARP",barrier:"BARRIER"},gl=class{constructor(t){t.innerHTML=`
      <div class="h-tl"><div class="lab">SCORE</div><div class="h-score" data-h="score">0</div>
        <div class="h-best"><i data-h="bestbar"></i></div><div class="h-bestt" data-h="best"></div></div>
      <div class="h-tr"><div class="lab" data-h="sector">WORLD 1</div><div class="h-dist"><b data-h="dist">0</b><span>M</span></div></div>
      <div class="h-time" data-h="time"></div>
      <div class="h-bl"><div class="h-speed"><b data-h="speed">0</b><span>KM/H</span></div><div class="h-sbar"><i data-h="sbar"></i></div></div>
      <div class="h-br" data-h="cbox"><div class="h-mult" data-h="mult">x1</div><div class="h-combo"><b data-h="combo">0</b> COMBO</div>
        <div class="h-cbar"><i data-h="cbar"></i></div><div class="h-nbar"><i data-h="nbar"></i></div></div>
      <div class="h-od" data-h="od"><div class="h-pws" data-h="pws"></div>
        <div class="h-dial"><svg viewBox="0 0 120 62"><path class="h-spin" d="M21 60A39 39 0 0 1 99 60"/><path class="h-spin2" d="M27 60A33 33 0 0 1 93 60"/><g class="h-segs">${Array.from({length:Vd},(e,i)=>vx(i)).join("")}</g></svg>
          <b data-h="odv">0</b><span data-h="odl">OVERDRIVE</span></div>
        <div class="h-side"><span class="h-shield" data-h="shield"></span></div></div>
      <div class="h-gate" data-h="gate"><div></div><div></div></div><div class="h-hint" data-h="hint"></div><div class="h-banner" data-h="banner"></div><div class="h-bossbar" data-h="bossbar"><b data-h="bossname"></b><i><s data-h="bosshp"></s></i></div><div class="h-pops" data-h="pops"></div><div class="h-toasts" data-h="toasts"></div><div class="h-frame"></div>`,this.root=t,this.e={},this.c={},t.querySelectorAll("[data-h]").forEach(e=>{this.e[e.dataset.h]=e}),this.segs=[...t.querySelectorAll(".h-segs path")],this.chips={},this.shown=0}txt(t,e){this.c[t]!==e&&(this.c[t]=e,this.e[t].textContent=e)}bar(t,e){e=Math.round(Math.max(0,Math.min(1,e))*400)/400,this.c["b"+t]!==e&&(this.c["b"+t]=e,this.e[t].style.transform=`scaleX(${e})`)}cls(t,e,i){let n=e+(t.dataset.h||"root");this.c[n]!==i&&(this.c[n]=i,t.classList.toggle(e,i))}reset(t,e){this.best=e,this.shown=0,this.e.pops.innerHTML="",this.e.banner.className="h-banner",this.e.banner.innerHTML="",this.hint(null),this.gate(null),this.e.time.style.display=t.mode.limit?"":"none",this.e.pws.innerHTML="",this.chips={},this.txt("best",e?`BEST ${Ht(e)}`:"SET A RECORD"),this.cls(this.root,"zen",!!t.mode.zen),this.cls(this.root,"record",!1)}update(t,e){this.shown+=(t.score-this.shown)*(1-Math.exp(-e*14)),t.score-this.shown<2&&(this.shown=t.score);{let c=String(Math.floor(this.shown)),h=Math.max(0,8-c.length);this.c.score!==c&&(this.c.score=c,this.e.score.innerHTML=`<i>${"0".repeat(h)}</i>${c}`)}this.bar("bestbar",this.best?t.score/this.best:1);{let c=t.boss;if(this.cls(this.e.bossbar,"on",!!c&&!c.down),c){this.txt("bossname",`${c.name}   ${c.hp} HITS LEFT`);let h=`${c.hp/c.max*100}%`;this.c.bw!==h&&(this.c.bw=h,this.e.bosshp.style.width=h)}}this.txt("dist",Ht(t.dist)),this.txt("sector",t.mode.length?`${Te[t.world].name}  ${Math.min(99,Math.floor(t.dist/t.mode.length*100))}%`:Te[t.world].name),this.txt("speed",String(Math.round(Jn(t.speed)/3)*3)),this.bar("sbar",(Jn(t.speed)-250)/1100),this.txt("mult",`x${t.multTotal}`),this.txt("combo",String(t.combo));let i=t.mult,n=Yn[i-1],r=Yn[i];this.bar("nbar",r?(t.combo-n)/(r-n):1),this.bar("cbar",t.od>0?1:t.combo?t.comboT/er:0),this.cls(this.e.cbox,"off",t.combo===0),this.cls(this.e.cbox,"low",t.combo>0&&t.od<=0&&t.comboT<1.3),this.c.tier!==i&&(this.c.tier=i,this.e.cbox.style.setProperty("--t",(i-1)/7));let a=t.od>0,o=a?t.od/Di.time:t.energy/100,l=Math.ceil(o*Vd-.001);this.c.seg!==l&&(this.c.seg=l,this.segs.forEach((c,h)=>c.classList.toggle("on",h<l))),this.cls(this.root,"od",a),this.cls(this.e.od,"ready",!a&&t.energy>=100),this.cls(this.e.od,"ending",a&&t.od<1.5),this.txt("odl",a?`LV${(t.odTier||0)+1} OVERDRIVE`:t.energy>=100?"PRESS E":"ENERGY"),this.txt("odv",a?t.od.toFixed(1):String(Math.floor(t.energy))),this.powers(t),this.txt("shield",t.mode.shield?t.shield?"SHIELD UP":t.mode.regen?`SHIELD ${Math.floor(t.shieldT/t.mode.regen*100)}%`:"SHIELD LOST":""),this.cls(this.e.shield,"down",!!t.mode.shield&&!t.shield),t.mode.limit&&(this.txt("time",t.timeLeft.toFixed(t.timeLeft<10?1:0)),this.cls(this.e.time,"low",t.timeLeft<10))}powers(t){let e=Object.keys(t.pw).filter(n=>t.pw[n]>0);t.bubble&&e.push("barrier");let i=this.e.pws;for(let n in this.chips)if(!e.includes(n)){let r=this.chips[n].el;r.classList.add("gone"),setTimeout(()=>r.remove(),250),delete this.chips[n]}for(let n of e){if(!this.chips[n]){let o=document.createElement("div");o.className="chip",o.style.setProperty("--c",ii[n].tint),o.innerHTML=`<b>${xx[n]}</b><i><s></s></i>`,i.append(o),this.chips[n]={el:o,bar:o.querySelector("s"),v:-1}}let r=this.chips[n],a=n==="barrier"?1:Math.round(t.pw[n]/ii[n].time*200)/200;r.v!==a&&(r.v=a,r.bar.style.transform=`scaleX(${a})`,r.el.classList.toggle("low",n!=="barrier"&&t.pw[n]<1.8))}}bump(t){let e=this.e[t];e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}pop(t,e,i,n,r="",a=""){let o=this.e.pops;for(;o.childElementCount>5;)o.firstChild.remove();let l=document.createElement("div");l.className=`pop ${r}`,l.style.left=`${i}px`,l.style.top=`${n}px`,a&&l.style.setProperty("--c",a),l.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,l.addEventListener("animationend",()=>l.remove()),o.append(l)}gate(t,e){let i=this.e.gate,n=t?t[0].id+t[1].id:"";this.c.gate!==n&&(this.c.gate=n,t&&t.forEach((r,a)=>{i.children[a].style.setProperty("--c",r.tint),i.children[a].innerHTML=`<b>${r.name}</b><span>${r.genre}</span>`}),i.classList.toggle("show",!!t)),t&&this.c.gside!==e&&(this.c.gside=e,i.children[0].classList.toggle("on",e===0),i.children[1].classList.toggle("on",e===1))}struck(){let t=this.e.bossbar;t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit")}bannerOn(){return performance.now()<this.bannerT}banner(t,e,i="",n=""){this.bannerT=performance.now()+1050;let r=this.e.banner;r.style.setProperty("--c",n||"#fff"),r.className="h-banner",r.offsetWidth,r.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,r.className=`h-banner show ${i}`}toast(t,e){let i=document.createElement("div");i.className="toast",i.innerHTML=`<b>${t}</b><span>${e}</span>`,i.addEventListener("animationend",()=>i.remove());let n=this.e.toasts;for(;n.childElementCount>2;)n.firstChild.remove();n.append(i)}hint(t){let e=t?t.key+t.text:"";this.c.hint!==e&&(this.c.hint=e,this.e.hint.innerHTML=t?`${t.key.split(" ").map(i=>`<kbd>${i}</kbd>`).join("")}<span>${t.text}</span>`:"",this.e.hint.classList.toggle("show",!!t))}};var _x=[...Ml,"levels"],yx={O:"M19 7H53V60L41 73H7V20Z",V:"M5 0L30 71L55 0",E:"M56 7H7V73H56M9 40H46",R:"M7 80V7H42L53 18V35L44 45H9M33 45L54 80",D:"M7 7H39L53 21V59L39 73H7Z",I:"M7 0V80"};function bx(){let s=0,t="";return[..."OVERDRIVE"].forEach((e,i)=>{let n=e==="I"?14:60;t+=`<path d="${yx[e]}" transform="translate(${s} 0)" stroke="url(#${i<4?"lg1":"lg2"})"/>`,s+=n+13}),`<svg class="logo" viewBox="-70 -6 690 92" role="img" aria-label="OVERDRIVE"><defs>
    <linearGradient id="lg1" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#7defff"/></linearGradient>
    <linearGradient id="lg2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset="0" stop-color="#ff8fcf"/><stop offset=".5" stop-color="#ff2f9a"/><stop offset="1" stop-color="#8a3dff"/></linearGradient>
    <mask id="cut" maskUnits="userSpaceOnUse" x="-80" y="-10" width="760" height="110"><rect x="-80" y="-10" width="760" height="110" fill="#fff"/><g fill="#000"><rect class="slit" x="-80" y="52" width="760" height="3.4"/><rect x="-80" y="61" width="760" height="2.2"/></g></mask></defs>
    <g transform="skewX(-14)" mask="url(#cut)"><g fill="none" stroke-width="14" stroke-linejoin="miter">${t}</g></g>
    <g transform="skewX(-14)" class="dash"><rect x="-52" y="18" width="46" height="5" fill="#19e3ff"/><rect x="-30" y="32" width="26" height="5" fill="#fff"/><rect x="-62" y="67" width="54" height="5" fill="#ff2f9a"/></g></svg>`}var Mx=[["GRAPHICS",[["quality","Quality","pick",Object.keys(Vr).map(s=>[s,Vr[s].name])],["dynamic","Adaptive resolution","bool"],["bloom","Bloom",0,1],["blur","Motion blur",0,1],["fov","Field of view",55,95],["fullscreen","Fullscreen","bool"],["fps","Show frame rate","bool"]]],["COMFORT",[["shake","Camera shake",0,1],["flash","Screen flashes",0,1]]],["RETRO",[["crt","CRT scanlines","bool"],["retro","Chiptune sound effects","bool"]]],["AUDIO",[["master","Master",0,1],["music","Music",0,1],["sfx","Effects",0,1]]],["CONTROLS",[["mouse","Mouse steering","bool"],["sens","Mouse sensitivity",.4,2],["rumble","Controller vibration","bool"]]]],Sx=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,wx=s=>s>=3600?`${(s/3600).toFixed(1)} h`:`${Math.floor(s/60)} min`,vl=class{constructor(t,e){this.root=t,this.api=e,this.screen=null,this.cat="paint",this.stab="records",t.addEventListener("click",i=>{let n=i.target.closest("[data-act]");n&&this.act(n.dataset.act,n.dataset.v,n)}),t.addEventListener("mouseover",i=>{let n=i.target.closest(".nav");n&&n!==this.sel&&this.select(n)}),t.addEventListener("input",i=>{i.target.dataset.set&&this.slider(i.target)})}get d(){return this.api.save.data}show(t,e){this.screen=t,this.data=e,this.root.dataset.screen=t||"",this.root.innerHTML=t?`<div class="screen s-${t}">${this[t](e)}</div>`:"",this.sel=null;let i=this.root.querySelector(".nav.first")||this.root.querySelector(".nav");i&&(this.select(i,!0),i.scrollIntoView({block:"nearest"}))}refresh(t){let e=this.sel?.dataset,i=this.root.querySelector(".scroll")?.scrollTop;this.show(this.screen,this.data),this.root.firstChild?.classList.add("still");let n=this.root.querySelector(".scroll");if(n&&i&&(n.scrollTop=i),e&&t!==!1){let r=[...this.root.querySelectorAll(".nav")].find(a=>a.dataset.act===e.act&&a.dataset.v===e.v&&a.dataset.set===e.set);r&&this.select(r,!0)}}select(t,e){this.sel&&this.sel.classList.remove("sel"),this.sel=t,t.classList.add("sel"),e||this.api.audio.hover()}key(t){if(!this.screen)return!1;let e={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]}[t];if(e&&this.sel){if(e[0]&&this.sel.matches("input")){let l=this.sel;return l.value=+l.value+e[0]*(l.max-l.min)*.05,this.slider(l),!0}let i=this.sel.getBoundingClientRect(),n=i.x+i.width/2,r=i.y+i.height/2,a=null,o=1e9;for(let l of this.root.querySelectorAll(".nav")){if(l===this.sel)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-n,u=c.y+c.height/2-r,d=h*e[0]+u*e[1],f=Math.abs(h*e[1])+Math.abs(u*e[0]);d>4&&d+f*(e[0]?4:.6)<o&&(!e[0]||f<40)&&(o=d+f*(e[0]?4:.6),a=l)}return a&&(this.select(a),a.scrollIntoView({block:"nearest"})),!0}return(t==="Enter"||t==="Space"||t==="NumpadEnter")&&this.sel?(this.screen==="over"&&performance.now()-this.shownAt<200||this.sel.matches("input")||this.sel.click(),!0):!1}act(t,e,i){let n=this.api,r=n.audio;if(t!=="play"&&t!=="resume"&&t!=="restart"&&(t==="back"||t==="menu"?r.back():r.click()),t==="mode"){if(this.d.mode===e){n.play();return}this.d.mode=e,n.save.write(),this.refresh()}else if(t==="cat")this.cat=e,n.prog.markSeen(e),n.save.write(),this.refresh(),n.preview(e);else if(t==="equip")n.prog.has(this.cat,e)?(this.d.equipped[this.cat]=e,n.save.write(),n.equip(this.cat),this.refresh()):(i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny"));else if(t==="diff")this.d.levelDiff=e,n.save.write(),this.refresh();else if(t==="deny"||t==="buy"&&!n.buy(e))i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny");else if(t!=="buy")if(t==="stab")this.stab=e,this.refresh();else if(t==="toggle")this.d.settings[e]=!this.d.settings[e],n.settings(e),this.refresh();else if(t==="pick"){let[a,o]=e.split(":");this.d.settings[a]=o,n.settings(a),this.refresh()}else t==="wipe"?i.dataset.arm?(n.save.reset(),n.equip(),this.refresh()):(i.dataset.arm=1,i.textContent="PRESS AGAIN TO ERASE EVERYTHING"):n[t]?.(e)}slider(t){let e=t.dataset.set;this.d.settings[e]=+t.value,t.style.setProperty("--p",(t.value-t.min)/(t.max-t.min)),t.nextElementSibling.textContent=this.val(e,+t.value),this.api.settings(e)}val(t,e){return t==="fov"?`${Math.round(e)}\xB0`:`${Math.round(e*100)}%`}menu(){let{prog:t}=this.api,e=this.d.mode,i=t.bestFor(e),n=this.api.dailyInfo(),r=t.newCount,a=t.next({...this.d.totals,dist:0,score:0,time:0,near:0,perfect:0,overdrives:0,orbs:0,cleanDist:0,mode:""}),o=e==="levels",l=o?"Twelve fixed courses, one per world. Easy, Medium or Hard, three stars each.":e==="daily"?`Today: <em>${n.name}</em>. ${n.desc}.`:tn[e].tag,c={classic:"CLASSIC",time:"TIME ATTACK",zen:"ZEN",daily:"DAILY",levels:"LEVELS"};return`<div class="col"><div class="brand">${bx()}</div>
      <button class="nav first play" data-act="play"><b>PLAY</b><span>${o?"LEVELS":tn[e].name}</span></button>
      <div class="modes">${_x.map(h=>`<button class="nav mode ${h===e?"on":""}" data-act="mode" data-v="${h}">${c[h]}</button>`).join("")}</div>
      <div class="mtag">${l}<br><span>${o?`${t.levelsDone()} of ${Ue.length} finished, ${t.starCount()} of ${Ue.length*9} stars`:i.score?`${e==="daily"?"Best today":"Your best"} <b>${Ht(i.score)}</b> at ${Ht(i.dist)} m`:"No score yet. Set the first one."}</span></div>
      <nav class="links"><button class="nav" data-act="garage">GARAGE${r?`<i>${r} NEW</i>`:""}</button><button class="nav" data-act="upgrades">UPGRADES<i class="fx">${Ht(this.d.flux||0)} FLUX</i></button><button class="nav" data-act="stats">STATISTICS</button><button class="nav" data-act="settingsOpen">SETTINGS</button><button class="nav" data-act="quit">QUIT</button></nav></div>
      <div class="keys"><span><kbd>A</kbd><kbd>D</kbd> move</span><span><kbd>SPACE</kbd> jump</span><span><kbd>SHIFT</kbd> or <kbd>S</kbd> slide</span><span><kbd>E</kbd> OVERDRIVE</span><span>Controllers work too</span></div>
      ${a?`<div class="target"><div class="lab">NEXT TARGET</div><b>${a.a.name}</b><span>${a.a.desc}${this.reward(a.a)}</span></div>`:""}`}reward(t){return t.reward?`<em>Unlocks ${yi[t.reward[0]].items[t.reward[1]][0]} ${yi[t.reward[0]].name.toLowerCase()}</em>`:""}garage(){let{prog:t}=this.api,e=this.cat,i=this.d.equipped[e];return`<div class="col wide"><h1>GARAGE</h1>
      <div class="tabs">${Object.entries(yi).map(([n,r])=>{let a=Object.keys(r.items).some(o=>t.isNew(n,o));return`<button class="nav tab ${n===e?"on":""}" data-act="cat" data-v="${n}">${r.name}${a?"<i></i>":""}</button>`}).join("")}</div>
      <div class="items ${e==="env"||e==="paint"?"many":""} ${e==="paint"?"paints":""}">${Object.entries(yi[e].items).map(([n,[r,a]])=>{let o=t.has(e,n),l=ar(e,n),c=e==="paint"?`<i class="sw" style="--h:${fn[n][2]};--s:${fn[n][3]};--t:${fn[n][4]}"></i>`:"";return`<button class="nav item ${n===i?"on first":""} ${o?"":"locked"}" data-act="equip" data-v="${n}">${c}<b>${r}</b><span>${o?a:l?`Locked: ${l.desc.toLowerCase()}`:"Locked: reach it through a portal"}</span><u>${n===i?"EQUIPPED":o?"EQUIP":"LOCKED"}</u></button>`}).join("")}</div>
      ${e==="od"?(()=>{let n=this.d.up.core|0;return`<p class="note">Your OVERDRIVE is <b>LV${n+1} ${Pn[n].name}</b>. ${n<5?`Next, LV${n+2} ${Pn[n+1].name}: ${Pn[n+1].adds.toLowerCase()}. Level it up with OVERDRIVE CORE in Upgrades.`:"Maximum level."}</p>`})():""}
      ${e==="env"?`<p class="note">Runs start here; portals take you onward. Now playing: ${Hd[i]} (${Te[i].genre.toLowerCase()})</p>`:""}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>
      <div class="livecam"><i></i>LIVE <b>SHOWROOM</b><span>${fn[this.d.equipped.paint]?.[0]||"STOCK"} PAINT  /  ${yi.trail.items[this.d.equipped.trail][0]} TRAIL  /  OVERDRIVE LV${(this.d.up.core|0)+1}</span></div>`}stats(){let t=this.d.totals,e=this.stab==="records",i=jn.filter(a=>this.d.ach[a.id]).length,n=(a,o)=>`<div><dt>${a}</dt><dd>${o}</dd></div>`,r=e?`<table><thead><tr><th>MODE</th><th>SCORE</th><th>DISTANCE</th><th>COMBO</th><th>TOP SPEED</th></tr></thead><tbody>${Ml.map(a=>{let o=this.d.best[a];return`<tr><th>${tn[a].name}</th>${o?`<td>${Ht(o.score)}</td><td>${Ht(o.dist)} m</td><td>${Ht(o.combo)}</td><td>${Ht(o.speed)} km/h</td>`:'<td colspan="4" class="dim">Not raced yet</td>'}</tr>`}).join("")}</tbody></table>
      <dl>${n("Runs",Ht(t.runs))}${n("Time raced",wx(t.time))}${n("Distance",`${(t.dist/1e3).toFixed(1)} km`)}${n("Energy collected",Ht(t.orbs))}${n("Prisms",Ht(t.prisms))}${n("Near misses",Ht(t.near))}${n("Perfect sequences",Ht(t.perfect))}${n("OVERDRIVES",Ht(t.overdrives))}${n("Hazards smashed",Ht(t.smashes))}${n("Best smash chain",Ht(t.bestSmash))}${n("Highest combo",Ht(t.maxCombo))}${n("Daily courses",Ht(Object.keys(this.d.daily).length))}</dl>`:`<div class="ach">${jn.map(a=>`<div class="${this.d.ach[a.id]?"got":""}"><b>${a.name}</b><span>${a.desc}${this.reward(a)}</span></div>`).join("")}</div>`;return`<div class="col xwide"><h1>STATISTICS</h1><div class="tabs"><button class="nav tab ${e?"on first":""}" data-act="stab" data-v="records">RECORDS</button><button class="nav tab ${e?"":"on first"}" data-act="stab" data-v="ach">ACHIEVEMENTS ${i}/${jn.length}</button></div>
      <div class="scroll">${r}</div><button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}settings(){let t=this.d.settings;return`<div class="col xwide"><h1>SETTINGS</h1><div class="scroll sets">${Mx.map(([e,i])=>`<section><h2>${e}</h2>${i.map(([n,r,a,o])=>`<div class="set"><label>${r}</label>${a==="bool"?`<button class="nav tog ${t[n]?"on":""}" data-act="toggle" data-v="${n}" role="switch" aria-checked="${!!t[n]}">${t[n]?"ON":"OFF"}</button>`:a==="pick"?`<div class="picks">${o.map(([l,c])=>`<button class="nav pick ${t[n]===l?"on":""}" data-act="pick" data-v="${n}:${l}">${c}</button>`).join("")}</div>`:`<input class="nav" type="range" tabindex="-1" aria-label="${r}" data-set="${n}" min="${a}" max="${o}" step="0.01" value="${t[n]}" style="--p:${(t[n]-a)/(o-a)}"><output>${this.val(n,t[n])}</output>`}</div>`).join("")}</section>`).join("")}
      <section><h2>DATA</h2><div class="set"><label>Scores, unlocks and statistics</label><button class="nav pick" data-act="wipe">ERASE PROGRESS</button></div></section></div>
      <button class="nav back first" data-act="back">BACK<kbd>ESC</kbd></button></div>`}pause(){return`<div class="center"><h1>PAUSED</h1><button class="nav first big" data-act="resume">RESUME</button><button class="nav big" data-act="restart">RESTART<kbd>R</kbd></button><button class="nav big" data-act="settingsOpen">SETTINGS</button>${this.data?.zen?'<button class="nav big" data-act="finish">FINISH RUN</button>':""}<button class="nav big" data-act="menu">MAIN MENU</button></div>`}levels(){let{prog:t}=this.api,e=this.d.levelDiff||"medium",i=Ue.map((r,a)=>({...r,i:a,open:t.levelOpen(a),r:this.d.levels[a]?.[e]})),n=this.lastLevel??Math.max(0,...i.filter(r=>r.open).map(r=>r.i));return`<div class="col xwide"><h1>LEVELS</h1>
      <div class="tabs">${Kn.map(r=>`<button class="nav tab ${r===e?"on":""}" data-act="diff" data-v="${r}">${Zn[r].name}</button>`).join("")}<span class="startot">${t.starCount()} / ${Ue.length*9} <s>&#9733;</s></span></div>
      <p class="note">${Zn[e].tag} Stars: finish, collect 70% of the energy, take no hits.</p>
      <div class="scroll lvscroll">${[0,12].map(r=>`<h2 class="circ">CIRCUIT ${r?"II":"I"}</h2><div class="levels">${i.slice(r,r+12).map(a=>{let o=Te[a.world],l=a.r?.stars||[0,0,0];return`<button class="nav lvl ${a.open?"":"locked"} ${a.i===n?"first":""}" data-act="${a.open?"playLevel":"deny"}" data-v="${a.i}" style="--c:${o.tint}"><em>${a.i+1}</em><b>${a.name}</b><span>${a.open?`${o.name}  /  ${o.genre}`:"Finish the previous level"}</span><i>${l.map(c=>`<s class="${c?"on":""}">&#9733;</s>`).join("")}</i><u>${a.r?.score?Ht(a.r.score):`${Ht(a.len)} m`}</u></button>`}).join("")}</div>`).join("")}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}upgrades(){let t=this.d,e=t.flux||0;return`<div class="col wide"><h1>UPGRADES</h1><div class="flux">FLUX <b>${Ht(e)}</b></div>
      <div class="items ups">${Eh.map((i,n)=>{let r=t.up[i.id]|0,a=r>=5,o=$r[r];return`<button class="nav item ${n?"":"first"} ${a?"on":e<o?"locked":""}" data-act="buy" data-v="${i.id}"><b>${i.name}</b><span>${a?i.show(r):`${i.show(r)}  >  ${i.show(r+1)}`}${i.next&&!a?`<em>Next: ${i.next(r)}</em>`:""}</span><i>${[0,1,2,3,4].map(l=>`<s class="${l<r?"on":""}"></s>`).join("")}</i><u>${a?"MAX":`${Ht(o)} FLUX`}</u></button>`}).join("")}</div>
      <p class="note">Every run earns FLUX; new level stars earn a bonus. Upgrades apply everywhere except the Daily Challenge, which stays the same for everyone.</p>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}over({run:t,res:e,unlocked:i,next:n,cause:r,flux:a=0,level:o=null}){let l=(x,m)=>`<div><dt>${x}</dt><dd>${m}</dd></div>`,c=e.previous-t.score,h=o?.got[0],u=o&&!h?`<div class="miss">${Ht(t.dist)} of ${Ht(Ue[o.i].len)} m</div>`:e.isBest?'<div class="pb">NEW PERSONAL BEST</div>':`<div class="miss">${c>0?`${Ht(c)} short of your best`:"Matched your best"}</div>`,d=o?`LEVEL ${o.i+1} ${Ue[o.i].name}  /  ${Zn[o.diff].name}`:tn[t.mode].name,f=o?`<div class="stars">${["FINISH","70% ENERGY","NO HITS"].map((x,m)=>`<div class="${o.got[m]?"on":""}" style="--i:${m}"><s>&#9733;</s><span>${x}</span></div>`).join("")}</div>`:"",p=o?`${o.next!==null?`<button class="nav first play" data-act="nextLevel"><b>NEXT LEVEL</b><span>${Ue[o.next].name}</span></button><div class="row"><button class="nav" data-act="restart">RETRY</button>`:'<button class="nav first play" data-act="restart"><b>RETRY</b><span>R</span></button><div class="row">'}<button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="menu">MAIN MENU</button></div>`:'<button class="nav first play" data-act="restart"><b>RACE AGAIN</b><span>SPACE</span></button><div class="row"><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="upgrades">UPGRADES</button><button class="nav" data-act="menu">MAIN MENU</button></div>';return`<div class="center over ${e.isBest?"isbest":""}"><div class="lab">${r} / ${d}</div><div class="final" data-n="${t.score}">0</div>${u}
      <dl>${l("Distance",`${Ht(t.dist)} m`)}${l("Max speed",`${Ht(t.maxSpeed)} km/h`)}${l("Highest combo",Ht(t.maxCombo))}${l("Near misses",t.near)}${l("Perfects",t.perfect)}${l("Time",Sx(t.time))}</dl>
      ${f}<div class="fluxwin">+${Ht(a)} FLUX</div>
      ${o?"":`<div class="route">${t.route.slice(-6).map(x=>`<span style="--c:${Te[x].tint}">${Te[x].name}</span>`).join("")}</div>`}
      ${i.length?`<div class="earned"><div class="lab">REWARDS EARNED</div>${i.map((x,m)=>`<div style="--i:${m}"><b>${x.name}</b><span>${x.desc}${this.reward(x)}</span></div>`).join("")}</div>`:""}
      ${n&&!o?`<div class="nexts"><span>Next: <b>${n.a.name}</b> ${n.a.desc}</span><i><u style="width:${Math.round(n.pct*100)}%"></u></i></div>`:""}
      ${p}</div>`}animateOver(){this.shownAt=performance.now();let t=this.root.querySelector(".final"),e=+t.dataset.n,i=performance.now(),n=()=>{if(!t.isConnected)return;let r=Math.min(1,(performance.now()-i)/380),a=1-(1-r)**4;t.textContent=Ht(e*a),r<1&&requestAnimationFrame(n)};n(),setTimeout(()=>{t.isConnected&&(t.textContent=Ht(e))},450)}bye(){return'<div class="center"><h1>SEE YOU OUT THERE</h1><p>Your progress is saved. You can close this window.</p><button class="nav first big" data-act="menu">BACK TO MENU</button></div>'}};var un=s=>document.getElementById(s),Ex={...tn.zen,id:"attract",v0:70,vMax:70,gapScale:1.2},Wd=["menu","garage","stats","settings","bye","levels","upgrades"],xl={rush:["ORB RUSH","Grab every orb"],surge:["SURGE","Double score. Stay clean"],boost:["BOOST LANE","Hit every pad"]},hh=class{constructor(){this.save=new Yr,this.prog=new na(this.save),this.audio=new Wr,this.input=new Kr,this.view=new fl(un("view")),this.hud=new gl(un("hud")),this.ui=new vl(un("ui"),{save:this.save,prog:this.prog,audio:this.audio,dailyInfo:()=>this.daily(),play:()=>this.play(),restart:()=>this.restart(),playLevel:t=>this.playLevel(+t),nextLevel:()=>this.playLevel(this.result.level.next,this.level.diff),levelsOpen:()=>{this.state==="over"&&this.attract(),this.go("levels")},upgrades:()=>this.go("upgrades"),buy:t=>this.buy(t),resume:()=>this.resume(),menu:()=>this.menu(),finish:()=>{this.ui.show(null),this.sim.alive=!1,this.finish("RUN COMPLETE")},garage:()=>{this.attract(),this.showroom(),this.go("garage")},stats:()=>this.go("stats"),settingsOpen:()=>{this.back=this.state,this.state="settings",this.ui.show("settings")},goBack:()=>this.goBack(),back:()=>this.goBack(),quit:()=>this.quit(),settings:t=>this.applySettings(t),equip:t=>{this.equip(),this.preview(t)},preview:t=>this.preview(t)}),this.state="menu",this.slowmo=1,this.slowT=0,this.frames=[],this.scaleUps=0,this.good=0,this.input.onKey=(t,e)=>this.key(t,e),this.input.onOverdrive=()=>this.trigger(),this.input.onMouseToggle=()=>{let t=this.save.data.settings;t.mouse=!t.mouse,this.applySettings("mouse"),this.hud.banner(t.mouse?"MOUSE STEERING":"KEYBOARD STEERING",t.mouse?"Click jumps, right-click slides":"")},addEventListener("resize",()=>this.view.resize()),addEventListener("pointerdown",()=>this.gesture(),!0),addEventListener("keydown",()=>this.gesture(),!0),addEventListener("blur",()=>this.pause()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.pause(),this.audio.suspend(document.hidden)}),document.addEventListener("fullscreenchange",()=>{!!document.fullscreenElement?navigator.keyboard?.lock?.(["Escape"]).catch(()=>{}):this.wantFS&&(this.wantFS=!1,this.save.data.settings.fullscreen=!1,this.save.write(),this.state==="settings"&&this.ui.refresh())}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.save.data.settings.mouse&&this.pause()}),this.applySettings(),this.equip(),this.attract(),this.ui.show("menu"),this.view.warm(),this.audio.init(),this.last=performance.now(),requestAnimationFrame(t=>this.loop(t)),requestAnimationFrame(()=>un("boot").classList.add("off"))}gesture(){let t=!this.audio.ready||this.audio.ctx.state!=="running";this.audio.init(),t&&this.audio.ready&&!this.audio.music.on&&this.startMenuMusic(),this.gestured||(this.gestured=!0,this.setFullscreen(this.save.data.settings.fullscreen))}setFullscreen(t){t&&!document.fullscreenElement?document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{this.wantFS=!0}).catch(()=>{}):!t&&document.fullscreenElement&&(this.wantFS=!1,document.exitFullscreen())}applySettings(t){let e=this.save.data.settings;(!t||["quality","blur","bloom","shake","flash","fov"].includes(t))&&(t==="quality"&&(this.view.scale=1,this.scaleUps=0),this.view.configure(e)),(!t||["master","music","sfx"].includes(t))&&this.audio.setVolumes({master:e.master,music:e.music,sfx:e.sfx}),t==="fullscreen"&&this.setFullscreen(e.fullscreen),t==="dynamic"&&!e.dynamic&&this.view.setScale(1),this.view.post.u.uCRT.value=e.crt===!1?0:1,this.audio.retro=e.retro!==!1,this.input.mouseOn=e.mouse,this.input.sens=e.sens,this.input.rumbleOn=e.rumble!==!1,un("fps").style.display=e.fps?"block":"none",t&&(clearTimeout(this.saveT),this.saveT=setTimeout(()=>this.save.write(),200))}equip(){let t=this.save.data.equipped;for(let e in t)(!yi[e].items[t[e]]||!this.prog.has(e,t[e]))&&(t[e]=Object.keys(yi[e].items)[0]);this.view.equip(t),this.audio.ready&&this.audio.music.song&&Wd.includes(this.state)&&this.startMenuMusic(!1)}startMenuMusic(t=!0){if(!this.audio.ready)return;let e=this.audio.music;e.setSong(this.save.data.equipped.env),e.muffle(!1),e.start("menu",{restart:t})}daily(){let t=_s(),e=Rh(`OVERDRIVE-${t}`),i=Sl[e%Sl.length];return{key:t,seed:e,...i,mod:i}}attract(){this.sim=new rr({...Ex},Math.random()*1e9|0),this.sim.dist=30,this.sim.boost=0,this.bot=new Ss,this.view.reset(),this.view.env.set(this.save.data.equipped.env),this.input.attach(null),this.hudOn(!1),this.slowT=0}go(t){this.state=t,this.ui.show(t),document.body.classList.remove("racing")}menu(){let t=this.state;this.attract(),this.go("menu"),(!["garage","stats","settings","bye"].includes(t)||!this.audio.music?.on)&&this.startMenuMusic()}goBack(){if(this.state==="garage"&&this.attract(),this.state==="settings"&&this.back==="pause"){this.state="pause",this.ui.show("pause",{zen:this.sim.mode.zen});return}this.go("menu"),this.audio.ready&&!this.audio.music.on&&this.startMenuMusic()}hudOn(t){un("hud").classList.toggle("show",t)}play(){let t=this.save.data,e=t.mode;if(e==="levels"){this.level=null,this.go("levels");return}let i={...tn[e]},n=Math.random()*2**31|0;if(this.level=null,e==="daily"){let r=this.daily();r.mod.apply(i),n=r.seed}else wl(i,t.up);this.run(i,n,t.equipped.env)}playLevel(t,e=this.save.data.levelDiff){this.level={i:t,diff:e},this.ui.lastLevel=t,this.run(wl(Mh(t,e),this.save.data.up),wh(t),Ue[t].world)}restart(){this.level?this.playLevel(this.level.i,this.level.diff):this.play()}run(t,e,i){let n=this.save.data,r=t.id,a=this.level;this.sim=new rr(t,e,i),this.audio.music&&(this.audio.music.boss=!1),this.bot=null,this.state="play",this.ui.show(null),document.body.classList.add("racing");let o=a?this.prog.levelBest(a.i,a.diff):this.prog.bestFor(r);if(this.best=o.score,this.beaten=!1,this.earned=[],this.checkT=0,this.tickN=11,this.slowT=0,this.lastHint=null,this.env=i,n.envs.includes(i)||n.envs.push(i),this.gateNear=0,this.view.reset(),this.view.env.set(this.env),this.view.env.floor.u.uPB.value=o.dist>60?o.dist:-1,this.hud.reset(this.sim,o.score),this.hud.update(this.sim,1),this.hudOn(!0),this.input.attach(this.sim),n.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}if(this.view.fx.punch=1.6,this.view.flash(this.view.env.target.a,.25),this.view.shake(.35),this.audio.ready){let l=this.audio.music;l.setSong(this.env),l.muffle(!1),l.start(t.zen?"zen":"game"),this.audio.launch()}a?this.hud.banner(Ue[a.i].name,`LEVEL ${a.i+1}  ${Zn[a.diff].name}  ${Ue[a.i].intro}`):r==="daily"?this.hud.banner(this.daily().name,this.daily().desc):this.hud.banner(t.name,o.score?`Beat ${Ht(o.score)}`:"")}pause(){this.state==="play"&&(this.state="pause",this.input.clear(),this.input.sim=null,this.ui.show("pause",{zen:this.sim.mode.zen}),document.body.classList.remove("racing"),document.exitPointerLock?.(),this.audio.ready&&this.audio.music.muffle(!0))}resume(){if(this.state==="pause"){if(this.state="play",this.ui.show(null),this.input.attach(this.sim),document.body.classList.add("racing"),this.slow(.6,.35),this.save.data.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}this.audio.ready&&this.audio.music.muffle(!1)}}slow(t,e){this.slowmo=t,this.slowT=this.slowDur=e}trigger(){this.state==="play"&&!this.sim.overdrive()&&this.sim.od<=0&&this.hud.bump("odl")}finish(t){let e=this.prog.snapshot(this.sim,this.env,!0),i=this.prog.check(e);this.earned.push(...i);let n=this.level?this.prog.commitLevel(e,this.level,this.sim):null,r=n?{isBest:n.isBest,previous:n.previous}:this.prog.commit(e);n&&this.earned.push(...this.prog.check(e));let a=Th(e)+(n?n.bonus:0);this.save.data.flux+=a,this.save.write(),this.result={run:e,res:r,unlocked:this.earned,next:this.prog.next(e),cause:t,flux:a,level:n},this.input.attach(null),this.state="dying",this.dyingT=this.sim.over||t==="RUN COMPLETE"?.3:.5,document.exitPointerLock?.()}showOver(){if(this.state="over",this.hudOn(!1),document.body.classList.remove("racing"),this.ui.show("over",this.result),this.ui.animateOver(),this.audio.ready){let t=this.audio.music;t.start("menu"),t.muffle(!1),this.result.res.isBest?this.audio.best():this.result.unlocked.length&&this.audio.unlock()}}buy(t){let e=this.save.data,i=e.up[t]|0,n=$r[i];return i>=5||e.flux<n?(this.audio.back(),!1):(e.flux-=n,e.up[t]=i+1,this.save.write(),this.audio.unlock(),this.ui.refresh(),!0)}quit(){this.save.write(),this.go("bye"),this.audio.music?.stop(.4),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),setTimeout(()=>window.close(),250)}showroom(){let t=this.sim;t.mode={...t.mode,zen:!0},t.grace=1e9,t.odTier=this.save.data.up.core|0,this.bot={update(){}},this.demoT=0}showcase(t){let e=this.sim,i=(this.demoT||0)+t,n=(a,o=0)=>Math.floor((i+o)/a)!==Math.floor((i+o-t)/a);this.demoT=i;for(let a of e.gen.obstacles)a.dead=!0;for(let a of e.gen.orbs)a.got=!0;for(let a of e.gen.pows)a.got=!0;e.setMouse(Math.sin(i*.5)*.32),e.grace=1e9,n(7.5,3)&&e.jump();let r=this.ui.cat;r==="od"&&n(8,6)&&e.od<=0&&this.preview("od",!0),r==="fx"&&n(2.2)&&this.preview("fx",!0)}preview(t,e){if(this.state!=="garage")return;let i=this.sim.p,n=this.view;if(t==="od"&&(this.sim.energy=100,this.sim.od=0,this.sim.overdrive(),this.sim.od=3.4),t==="fx")for(let r=0;r<3;r++)setTimeout(()=>n.on({type:"orb",prism:!0,o:{px:i.x+(r-1)*1.1,py:1.2}},this.sim),r*130)}key(t){let e=this.state;return t==="F11"?!0:t==="Escape"?(e==="play"?this.pause():e==="pause"?this.resume():e==="over"?this.level?this.ui.act("levelsOpen"):this.menu():["garage","stats","settings","bye","levels","upgrades"].includes(e)&&(this.audio.back(),this.goBack()),!0):t==="KeyR"&&["over","dying","pause"].includes(e)?(this.restart(),!0):e==="play"?!1:e==="dying"?!0:this.ui.key(t)}events(){let t=this.sim,e=this.state==="play",i=this.audio,n=this.hud,r=this.view;for(let a of t.events){if(!e&&a.type==="portal")continue;if(!e&&this.bot){["orb","smash","overdrive","odend","jump","land","blast"].includes(a.type)&&(i.ready&&a.type==="overdrive"&&i.overdrive(a.tier),i.ready&&a.type==="blast"&&i.blast(a.nova),r.on(a,t));continue}r.on(a,t);let o=innerWidth*Math.max(.12,Math.min(.88,r.scr(0))),l=innerHeight*(1-r.scr(1))-innerHeight*.13,c=Math.max(-.8,Math.min(.8,t.p.x/6));if(i.ready)switch(a.type){case"orb":i.orb(a.streak,a.prism,c);break;case"near":i.near(a.streak,a.side);break;case"mult":i.mult(a.up,a.mult);break;case"overdrive":i.overdrive(a.tier);break;case"blast":i.blast(a.nova);break;case"odend":i.odend();break;case"ready":i.ready_();break;case"smash":i.smash(a.n,c);break;case"warn":i.warn(a.o.type==="mover"||a.o.type==="crusher"?"mover":a.o.type==="popup"||a.o.type==="drop"?"popup":"shift",Math.max(-.9,Math.min(.9,a.x/5)));break;case"jump":i.jump();break;case"land":i.land();break;case"slide":i.slide();break;case"lane":i.lane(a.dir);break;case"scrape":i.scrape(a.side*-.7);break;case"hit":i.collide();break;case"ghost":i.ghost();break;case"death":i.death();break;case"shield":i.shield();break;case"perfect":i.perfect();break;case"event":i.sector();break;case"eventEnd":a.ok&&i.unlock();break;case"pad":i.pad();break;case"power":i.power(a.kind);break;case"bubble":i.bubble();break;case"powerEnd":i.powerEnd();break;case"bossIn":i.bossIn(),i.music.boss=!0;break;case"finish":i.music.boss=!1;break;case"strike":i.strike();break;case"bossDown":i.bossDown(),i.music.boss=!1;break;case"bossEscape":i.odend(),i.music.boss=!1;break;case"portal":i.portal(),i.music.travel(a.world);break}switch(a.type){case"orb":a.prism&&n.pop("PRISM",`+${Ht(a.pts)}`,o,l,"prism");break;case"near":n.pop(a.streak>1?`NEAR MISS x${a.streak}`:"NEAR MISS",`+${Ht(a.pts)}`,o+a.side*innerWidth*.06,l,"near");break;case"mult":a.up&&n.bump("mult");break;case"perfect":n.pop("PERFECT",`+${Ht(a.pts)}`,innerWidth/2,innerHeight*(n.bannerOn()?.44:.3),"perfect");break;case"bossIn":n.banner("WARNING",`${a.boss.name} APPROACHING`,"boss","#ff3b5c");break;case"strike":n.struck();break;case"bossDown":{let h=this.save.data;h.bossKinds=[...new Set([...h.bossKinds||[],a.boss.kind])]}n.banner(`${a.boss.name} DOWN`,`+${Ht(a.pts)}`,"event","#ffd45c");break;case"bossEscape":n.banner("IT GOT AWAY",`${a.boss.max-a.boss.hp} of ${a.boss.max} hits`,"");break;case"event":n.banner(xl[a.name][0],xl[a.name][1],"event","#ffd45c");break;case"eventEnd":n.banner(a.ok?`${xl[a.name][0]} CLEAR`:`${xl[a.name][0]} OVER`,a.ok?`+${Ht(a.pts)}  ${a.got} of ${a.of}`:`${a.got} of ${a.of}`,a.ok?"event":"",a.ok?"#ffd45c":"");break;case"pad":n.bump("mult");break;case"power":n.pop(ii[a.kind].name,ii[a.kind].desc,innerWidth/2,innerHeight*(n.bannerOn()?.5:.36),"power",ii[a.kind].tint);break;case"bubble":n.pop("BARRIER BROKEN","Combo saved",innerWidth/2,innerHeight*.36,"power",ii.barrier.tint);break;case"overdrive":n.banner("OVERDRIVE",`LV${a.tier+1} ${Pn[a.tier].name}`,"od"),this.slow(.2,.4);break;case"blast":a.nova?n.banner("HYPERNOVA",a.n?`${a.n} SMASHED`:"","od"):a.n&&n.pop("SHOCKWAVE",`${a.n} cleared`,innerWidth/2,innerHeight*.3,"power","#ff5fd2");break;case"odend":a.smashed>3&&n.banner(`${a.smashed} SMASHED`,"OVERDRIVE complete","good");break;case"smash":a.pts&&!a.blast&&n.pop(`SMASH ${a.n}`,`+${Ht(a.pts)}`,o+(Math.random()-.5)*160,l-20,"smash small");break;case"hit":n.pop(a.penalty?`-${a.penalty} SECONDS`:"SHIELD DOWN",a.lost>5?`${a.lost} combo lost`:"",innerWidth/2,innerHeight*.36,"bad");break;case"portal":this.enterWorld(a);break;case"shield":n.pop("SHIELD RESTORED","",innerWidth/2,innerHeight*.4,"small");break;case"death":this.slow(.4,.3),this.finish("CRASHED");break;case"timeup":i.ready&&(i.music.stop(.6),i.sector()),this.finish("TIME UP"),this.coast();break;case"finish":i.ready&&(i.perfect(),i.portal()),n.banner("FINISH","","world",Te[t.world].tint),this.finish("LEVEL COMPLETE"),this.coast();break}switch(a.type){case"hit":this.input.rumble(.7,220);break;case"death":this.input.rumble(1,450);break;case"overdrive":this.input.rumble(.45,350);break;case"near":this.input.rumble(.18,70);break;case"pad":this.input.rumble(.3,90);break;case"power":this.input.rumble(.35,120);break;case"bubble":this.input.rumble(.6,200);break;case"strike":this.input.rumble(.5,120);break;case"bossDown":this.input.rumble(1,600);break;case"portal":case"finish":this.input.rumble(.4,220);break;case"scrape":this.input.rumble(.14,60);break}}t.events.length=0}enterWorld(t){let e=Te[t.world],i=this.save.data,n=!i.envs.includes(e.id);this.env=e.id,this.hud.banner(e.name,`${e.genre}  +${Ht(t.pts)}`,"world",e.tint),this.hud.gate(null),n&&(i.envs.push(e.id),this.save.write(),this.prog.viaPortal("env",e.id)&&this.hud.toast("NEW WORLD",`${e.name} unlocked as a start`))}gate(){let t=this.sim,e=t.portal.s-t.dist,i=e<t.speed*3;if(t.portal.finish){this.hud.gate(null);return}this.hud.gate(i?t.portal.worlds.map(n=>Te[n]):null,t.portalSide),e<t.speed*1.1&&this.gateNear!==t.sector&&(this.gateNear=t.sector,this.audio.ready&&this.audio.approach())}coast(){let t=this.sim;t.over=!1,t.mode={...t.mode,zen:!0,limit:0},t.grace=1e9,t.od=0,this.bot=new Ss}hints(){if(this.save.data.totals.runs>=3)return;let t=this.sim,e=t.gen.path.find(r=>r.end>t.dist),i=e?(e.s+e.end)/2-t.dist:1e9,n=null;t.energy>=100&&t.od<=0?n={key:"E",text:"OVERDRIVE"}:e&&t.od<=0&&i<t.speed*.95&&(e.action===_i&&t.p.ground&&i>t.speed*.12?n={key:"SPACE",text:"JUMP"}:e.action===Ln&&t.p.slide<=0?n={key:"SHIFT",text:"SLIDE"}:!e.action&&e.lane!==t.p.lane&&t.gen.obstacles.some(r=>Math.abs(r.s-e.s)<1&&Math.abs(r.x-t.p.x)<r.hw)&&(n=e.lane<t.p.lane?{key:"A",text:"LEFT"}:{key:"D",text:"RIGHT"})),this.hud.hint(n)}loop(t){requestAnimationFrame(i=>this.loop(i));let e=Math.min(.05,Math.max(5e-4,(t-this.last)/1e3));this.perf(t-this.last),this.last=t,this.frame(e)}frame(t){this.input.poll(t);let e=this.sim,i=this.state,n=1;if(this.slowT>0){this.slowT-=t;let u=Math.max(0,this.slowT/this.slowDur);n=this.slowmo+(1-this.slowmo)*(1-Math.min(1,u*1.6))**2}let r=i==="pause"||i==="settings"&&this.back==="pause"?0:t*n;r>0&&(this.bot?this.bot.update(e):i==="play"&&this.input.update(t),e.alive?e.update(r):(e.speed*=Math.exp(-r*1.6),e.dist+=e.speed*r,e.gen.ensure(e.dist+340),e.gen.prune(e.dist-16)),Wd.includes(i)&&e.od<=0&&e.dist>6e4&&(this.attract(),i==="garage"&&this.showroom())),this.events(),this.state==="play"&&this.live(t),i==="garage"?this.showcase(t):this.demoT=0,this.state==="dying"&&(this.dyingT-=t)<=0&&this.showOver();let a=this.state==="play",o=Math.min(1,Math.max(0,(e.speed-40)/75)),l=a?Math.min(1,e.dist/5200+(e.mult-1)*.055+.04):.1;this.audio.update({running:a||this.state==="dying",speed:a?o:.1,od:e.odBlend,intensity:l});let c=this.audio.ready&&this.audio.music.on?this.audio.music.pulse():0,h=["play","pause","dying","over"].includes(this.state)||this.state==="settings"&&this.back==="pause"?"game":this.state==="garage"?"garage":"menu";this.view.update(r,t,e,{mode:h,beat:c,intensity:l}),this.view.render()}live(t){let e=this.sim;if(this.hud.update(e,t),this.hints(),this.gate(),!this.beaten&&this.best>0&&e.score>this.best&&(this.beaten=!0,this.hud.cls(un("hud"),"record",!0),this.hud.txt("best","NEW RECORD"),this.hud.banner("NEW RECORD",`Old best ${Ht(this.best)}`,"rec"),this.view.on({type:"best"},e),this.audio.ready&&this.audio.best()),e.mode.limit){let i=Math.ceil(e.timeLeft);i<=10&&i<this.tickN&&(this.tickN=i,this.audio.ready&&i&&this.audio.tick(i>3))}if((this.checkT+=t)>.4){this.checkT=0;for(let i of this.prog.check(this.prog.snapshot(e,this.env)))this.earned.push(i),this.hud.toast(i.name,i.reward?`Unlocked ${yi[i.reward[0]].items[i.reward[1]][0]}`:i.desc),this.audio.ready&&this.audio.unlock()}}perf(t){if(document.hidden||t>250){this.frames.length=0;return}if(this.frames.push(t),this.frames.length<90)return;let e=this.frames.reduce((r,a)=>r+a)/this.frames.length;this.frames.length=0;let i=this.save.data.settings,n=this.view;i.fps&&(un("fps").textContent=`${Math.round(1e3/e)} FPS  ${Math.round(n.scale*100)}%`),i.dynamic&&(e>19.5&&n.scale>.5?(n.setScale(Math.max(.5,n.scale*.85)),this.good=0):e<17.2&&n.scale<1&&++this.good>8&&this.scaleUps<2&&(this.scaleUps++,this.good=0,n.setScale(Math.min(1,n.scale/.85))))}};try{let s=new hh;location.search.includes("debug")&&(window.game=s,window.Bot=Ss,window.AudioRig=Wr)}catch(s){console.error(s),un("fail").style.display="grid",un("boot").remove()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
